import { OpenRouter } from "@openrouter/sdk";
import * as z from "zod";
import { COMPATIBILIDADES, type Entendimento, type Experiencia, type OfertaExibida, type PedidoDeRecomendacao, type Recomendacao } from "../shared/contrato";
import { BAIRROS, bairroPorNome, distanciaEmMetros, type Coordenadas } from "../shared/lugar";
import CATALOGO from "./catalogo.json";
import { abertoEm, agoraEmCampoGrande, dataHoraValida, economia, momentoDe, tamanhoDoGrupo, type Momento } from "./regras";

const MAXIMO_DE_EXPERIENCIAS = 8;
const TEMPO_LIMITE_MS = 25_000;
const DIAS_DA_SEMANA = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

type Restaurante = (typeof CATALOGO)[number];
const POR_ID = new Map<string, Restaurante>(CATALOGO.map((restaurante) => [restaurante.id, restaurante]));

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

const INSTRUCOES = `Você é o BoraComerFora: a pessoa diz o que está a fim de viver e você escolhe onde, em Campo Grande (MS).

Responda só com JSON no esquema pedido.

"entendimento": o que você entendeu do pedido. Use null para o que a pessoa não disse.
- comida e experiencia: textos curtos, como "hambúrguer" e "descontraído, lugar novo".
- orcamentoPorPessoa: em reais, por pessoa.
- companhia: "sozinho", "a dois", "amigos" ou "família". grupo: número de pessoas, se der para saber.
- quando: como a pessoa disse ou resolvido, como "hoje à noite" ou "sábado 20h".
- dataHora: o quando resolvido em AAAA-MM-DDTHH:MM, horário de Campo Grande, a partir de "Agora". null se for agora ou se a pessoa não disse. Sem hora: almoço é 12:00 e o resto é 20:00 ("sábado" é o próximo sábado às 20:00).
- onde: um dos bairros de referência, quando o pedido citar um lugar ("perto da faculdade" é UFMS).

"experiencias": até ${MAXIMO_DE_EXPERIENCIAS} restaurantes do catálogo, do que mais combina para o que menos combina.
- Use só IDs do catálogo, sem repetir.
- Só restaurantes abertos no dataHora (ou agora). horarios tem 7 textos, de domingo a sábado; vazio é fechado e uma faixa que fecha antes de abrir passa da meia-noite.
- Prefira os mais perto da origem, ou do onde, quando a pessoa citar um lugar.
- Respeite o orçamento: nada acima do orçamento por pessoa nas primeiras posições.
- Ranqueie pela vontade da pessoa, nunca pelo tamanho do desconto.
- titulo: o programa, não o nome do restaurante ("Pastel e caldo de cana depois da aula").
- narrativa: uma frase curta que faz a pessoa imaginar o rolê.
- porQueCombina: uma frase curta ligando o lugar ao que a pessoa pediu.
- compatibilidade: "Combina muito", "Combina bem" ou "Alternativa".
- Não escreva preços, descontos nem distâncias nos textos: a tela mostra esses números.

Bairros de referência: ${BAIRROS.map((bairro) => bairro.nome).join(", ")}.

Catálogo:
${JSON.stringify(CATALOGO, (campo, valor: unknown) => (CAMPOS_FORA_DO_PROMPT.has(campo) ? undefined : valor))}`;

export class FalhaDoLlm extends Error {}

export async function recomendar({ pedido, origem }: PedidoDeRecomendacao, env: Env): Promise<Recomendacao> {
  const agora = agoraEmCampoGrande();
  const diaDeHoje = DIAS_DA_SEMANA[momentoDe(agora).dia];
  const saida = await perguntarAoLlm(`Agora: ${diaDeHoje}, ${agora}. Origem: ${origem ? `perto de ${bairroMaisProximo(origem).nome}` : "desconhecida"}.\nPedido: ${pedido}`, env);

  const dataHora = dataHoraValida(saida.entendimento.dataHora);
  const entendimento: Entendimento = { ...saida.entendimento, dataHora, quando: saida.entendimento.quando ?? "agora" };
  // O "onde" do pedido ("perto da faculdade") vale mais que o GPS.
  const contexto: Contexto = { origem: bairroPorNome(entendimento.onde) ?? origem, momento: momentoDe(dataHora ?? agora), grupo: tamanhoDoGrupo(entendimento) };

  const experiencias = validarExperiencias(saida.experiencias, contexto);
  if (experiencias.length === 0) throw new FalhaDoLlm("nenhuma experiência válida");

  return { entendimento, experiencias };
}

interface Contexto {
  origem: Coordenadas | undefined;
  momento: Momento;
  grupo: number;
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

function validarExperiencias(sugeridas: SaidaDoLlm["experiencias"], contexto: Contexto): Experiencia[] {
  const vistos = new Set<string>();
  const validas: Experiencia[] = [];

  for (const sugerida of sugeridas) {
    const restaurante = POR_ID.get(sugerida.id);
    if (!restaurante || vistos.has(sugerida.id) || !abertoEm(restaurante.horarios, contexto.momento)) continue;
    vistos.add(sugerida.id);
    validas.push({
      ...sugerida,
      nome: restaurante.nome,
      bairro: restaurante.bairro,
      foto: restaurante.foto,
      precoPorPessoa: restaurante.precoPorPessoa,
      distanciaEmMetros: contexto.origem ? Math.round(distanciaEmMetros(contexto.origem, restaurante)) : null,
      oferta: exibirOferta(restaurante, contexto),
    });
  }

  return validas.slice(0, MAXIMO_DE_EXPERIENCIAS);
}

function exibirOferta({ oferta, precoPorPessoa }: Restaurante, { momento, grupo }: Contexto): OfertaExibida {
  const valeNoHorario = abertoEm(oferta.horarios, momento);
  return {
    destaque: oferta.tipo === "2por1" ? "2 por 1" : `${oferta.percentual}% off`,
    regras: oferta.regras,
    valeNoHorario,
    economia: valeNoHorario ? economia(oferta, precoPorPessoa, grupo) : null,
  };
}
