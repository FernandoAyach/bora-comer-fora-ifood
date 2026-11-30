import { OpenRouter } from "@openrouter/sdk";
import * as z from "zod";
import { COMPATIBILIDADES, type Entendimento, type Experiencia, type PedidoDeRecomendacao, type Recomendacao } from "../shared/contrato";
import { BAIRROS, bairroPorNome, distanciaEmMetros, type Coordenadas } from "../shared/lugar";
import { DIAS_DA_SEMANA, tamanhoDoGrupo } from "../shared/plano";
import { CATALOGO, POR_ID, montarExperiencia, type Contexto } from "./experiencia";
import { agoraEmCampoGrande, dataHoraValida, momentoDe, quandoPadrao } from "./regras";
import modeloDoPrompt from "../../docs/prompts/recomendar-experiencias.md?raw";

const MAXIMO_DE_EXPERIENCIAS = 8;
const TEMPO_LIMITE_MS = 25_000;
// O prompt pede o orçamento como teto, com até 20% de folga; o LLM nem sempre obedece, então o código garante.
const FOLGA_DO_ORCAMENTO = 1.2;

const texto = z.string().nullable();
const SaidaDoLlm = z.strictObject({
  entendimento: z.strictObject({
    comida: texto,
    experiencia: texto,
    orcamentoPorPessoa: z.number().nullable(),
    companhia: texto,
    grupo: z.number().nullable(),
    quando: texto,
    dataHora: texto,
    onde: texto,
  }),
  experiencias: z.array(
    z.strictObject({
      id: z.string(),
      titulo: z.string(),
      narrativa: z.string(),
      porQueCombina: z.string(),
      compatibilidade: z.enum(COMPATIBILIDADES),
    }),
  ),
});
type SaidaDoLlm = z.infer<typeof SaidaDoLlm>;

// Coordenadas e foto não ajudam o LLM a escolher; a distância é calculada no código.
const CAMPOS_FORA_DO_PROMPT = new Set(["lat", "lng", "foto"]);

const ESQUEMA_DE_SAIDA = z.toJSONSchema(SaidaDoLlm);
delete ESQUEMA_DE_SAIDA.$schema;

// O prompt fica em docs/prompts: as instruções, depois a mensagem do usuário, depois o histórico de versão
// (após o "---"), que não vai para o LLM.
const [MODELO_DAS_INSTRUCOES, MODELO_DA_MENSAGEM] = modeloDoPrompt.split("\n---\n")[0]!.split("<!-- mensagem do usuário");

/** Troca cada {{CHAVE}} pelo valor; em função, para que "$" nos valores não vire padrão de substituição. */
const preencher = (modelo: string, valores: Record<string, string>) => modelo.replace(/\{\{(\w+)\}\}/g, (_marca, chave: string) => valores[chave]!);

const INSTRUCOES = preencher(MODELO_DAS_INSTRUCOES!, {
  MAXIMO_DE_EXPERIENCIAS: String(MAXIMO_DE_EXPERIENCIAS),
  BAIRROS: BAIRROS.map((bairro) => bairro.nome).join(", "),
  CATALOGO: JSON.stringify(CATALOGO, (campo, valor: unknown) => (CAMPOS_FORA_DO_PROMPT.has(campo) ? undefined : valor)),
}).trim();

const MENSAGEM = MODELO_DA_MENSAGEM!.slice(MODELO_DA_MENSAGEM!.indexOf("-->") + 3).trim();

export class FalhaDoLlm extends Error {}

export async function recomendar({ pedido, origem, vistos = [] }: PedidoDeRecomendacao, env: Env): Promise<Recomendacao> {
  const agora = agoraEmCampoGrande();
  const diaDeHoje = DIAS_DA_SEMANA[momentoDe(agora).dia];
  const padrao = quandoPadrao(agora);
  const saida = await perguntarAoLlm(
    preencher(MENSAGEM, {
      AGORA: `${diaDeHoje}, ${agora}`,
      SEM_HORARIO: `agora, ${padrao.refeicao}` + (padrao.proxima ? `; se nada abrir agora, ${padrao.proxima.quando}, ${padrao.proxima.dataHora}` : ""),
      ORIGEM: origem ? `perto de ${bairroMaisProximo(origem).nome}` : "desconhecida",
      JA_VISTOS: vistos.length ? vistos.join(", ") : "nenhum",
      // Sem "<" e ">", o pedido não fecha a tag <pedido> nem abre outra.
      PEDIDO: pedido.replace(/[<>]/g, ""),
    }),
    env,
  );

  const horarioSuposto = !saida.entendimento.quando;
  let entendimento: Entendimento = { ...saida.entendimento, quando: saida.entendimento.quando ?? "agora", dataHora: dataHoraValida(saida.entendimento.dataHora) };
  const validarEm = (entendido: Entendimento) =>
    // O "onde" do pedido ("perto da faculdade") vale mais que o GPS.
    validarExperiencias(saida.experiencias.filter((sugerida) => cabeNoOrcamento(sugerida.id, entendido.orcamentoPorPessoa)), { origem: bairroPorNome(entendido.onde) ?? origem, momento: momentoDe(entendido.dataHora ?? agora), grupo: tamanhoDoGrupo(entendido) }, new Set(vistos));

  let experiencias = validarEm(entendimento);
  // Sem "quando" e nada aberto agora: a próxima refeição de hoje, se lá houver algo aberto.
  if (!experiencias.some(aberta) && horarioSuposto && padrao.proxima) {
    const naProxima = { ...entendimento, ...padrao.proxima };
    const experienciasNaProxima = validarEm(naProxima);
    if (experienciasNaProxima.some(aberta)) [entendimento, experiencias] = [naProxima, experienciasNaProxima];
  }

  // Nada que combine é um feed vazio, não uma falha: a tela explica e oferece mudar o pedido.
  return { entendimento, horarioSuposto, experiencias };
}

const bairroMaisProximo = (origem: Coordenadas) =>
  BAIRROS.reduce((perto, bairro) => (distanciaEmMetros(origem, bairro) < distanciaEmMetros(origem, perto) ? bairro : perto));

async function perguntarAoLlm(mensagem: string, env: Env): Promise<SaidaDoLlm> {
  const cliente = new OpenRouter({ apiKey: env.OPENROUTER_API_KEY, serverURL: env.OPENROUTER_BASE_URL, timeoutMs: TEMPO_LIMITE_MS, retryConfig: { strategy: "none" } });

  try {
    const inicio = Date.now();
    const resultado = await cliente.chat.send({
      chatRequest: {
        model: env.OPENROUTER_MODEL,
        stream: false,
        reasoning: { effort: "none" },
        messages: [
          { role: "system", content: [{ type: "text", text: INSTRUCOES, cacheControl: { type: "ephemeral" } }] },
          { role: "user", content: mensagem },
        ],
        responseFormat: { type: "json_schema", jsonSchema: { name: "recomendacao", strict: true, schema: ESQUEMA_DE_SAIDA } },
      },
    });
    console.log(JSON.stringify({ evento: "llm", modelo: env.OPENROUTER_MODEL, ms: Date.now() - inicio, uso: resultado.usage }));
    const conteudo = resultado.choices[0]?.message.content;
    if (typeof conteudo !== "string") throw new FalhaDoLlm("resposta sem texto");
    return SaidaDoLlm.parse(JSON.parse(conteudo));
  } catch (erro) {
    throw erro instanceof FalhaDoLlm ? erro : new FalhaDoLlm("chamada ao LLM falhou", { cause: erro });
  }
}

const aberta = (experiencia: Experiencia) => experiencia.abreEm === null;

const cabeNoOrcamento = (id: string, orcamento: number | null) =>
  orcamento === null || (POR_ID.get(id)?.precoPorPessoa ?? 0) <= orcamento * FOLGA_DO_ORCAMENTO;

/**
 * Descarta IDs fora do catálogo, repetidos e já vistos. Os fechados no momento pedido vão para o fim, com
 * quando abrem: no teste com usuário, esconder os fechados deixava o feed vazio numa segunda-feira.
 */
function validarExperiencias(sugeridas: SaidaDoLlm["experiencias"], contexto: Contexto, vistos: Set<string>): Experiencia[] {
  const validas: Experiencia[] = [];

  for (const sugerida of sugeridas) {
    const restaurante = POR_ID.get(sugerida.id);
    if (!restaurante || vistos.has(sugerida.id)) continue;
    vistos.add(sugerida.id);
    validas.push(montarExperiencia(sugerida, restaurante, contexto));
  }

  return validas.sort((a, b) => Number(!aberta(a)) - Number(!aberta(b))).slice(0, MAXIMO_DE_EXPERIENCIAS);
}
