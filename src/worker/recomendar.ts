import { OpenRouter } from "@openrouter/sdk";
import * as z from "zod";
import { COMPATIBILIDADES, type Entendimento, type Experiencia, type PedidoDeRecomendacao, type Recomendacao } from "../shared/contrato";
import { BAIRROS, bairroPorNome, distanciaEmMetros, type Coordenadas } from "../shared/lugar";
import { DIAS_DA_SEMANA, tamanhoDoGrupo } from "../shared/plano";
import { CATALOGO, POR_ID, montarExperiencia, type Contexto } from "./experiencia";
import { abertoEm, agoraEmCampoGrande, dataHoraValida, momentoDe } from "./regras";

const MAXIMO_DE_EXPERIENCIAS = 8;
const TEMPO_LIMITE_MS = 25_000;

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
- Use só IDs do catálogo, sem repetir e sem os "já vistos".
- Só restaurantes abertos no dataHora (ou agora). horarios tem 7 textos, de domingo a sábado; vazio é fechado e uma faixa que fecha antes de abrir passa da meia-noite.
- Prefira os mais perto da origem, ou do onde, quando a pessoa citar um lugar.
- Respeite o orçamento: nada acima do orçamento por pessoa nas primeiras posições.
- Ranqueie pela vontade da pessoa, nunca pelo tamanho do desconto.
- titulo: o programa, não o nome do restaurante ("Pastel e caldo de cana depois da aula").
- narrativa: uma frase curta que faz a pessoa imaginar o rolê.
- porQueCombina: uma frase curta ligando o lugar ao que a pessoa pediu.
- compatibilidade: "Combina muito", "Combina bem" ou "Alternativa".
- Não escreva preços, descontos nem distâncias nos textos: a tela mostra esses números.
- Nos textos, cite só características que estão no catálogo daquele restaurante. Não invente música ao vivo, vista, pratos ou ambiente.

Bairros de referência: ${BAIRROS.map((bairro) => bairro.nome).join(", ")}.

Catálogo:
${JSON.stringify(CATALOGO, (campo, valor: unknown) => (CAMPOS_FORA_DO_PROMPT.has(campo) ? undefined : valor))}`;

export class FalhaDoLlm extends Error {}

export async function recomendar({ pedido, origem, vistos = [] }: PedidoDeRecomendacao, env: Env): Promise<Recomendacao> {
  const agora = agoraEmCampoGrande();
  const diaDeHoje = DIAS_DA_SEMANA[momentoDe(agora).dia];
  const saida = await perguntarAoLlm(
    [
      `Agora: ${diaDeHoje}, ${agora}. Origem: ${origem ? `perto de ${bairroMaisProximo(origem).nome}` : "desconhecida"}.`,
      vistos.length ? `Já vistos: ${vistos.join(", ")}.` : "",
      `Pedido: ${pedido}`,
    ]
      .filter(Boolean)
      .join("\n"),
    env,
  );

  const dataHora = dataHoraValida(saida.entendimento.dataHora);
  const entendimento: Entendimento = { ...saida.entendimento, dataHora, quando: saida.entendimento.quando ?? "agora" };
  // O "onde" do pedido ("perto da faculdade") vale mais que o GPS.
  const contexto: Contexto = { origem: bairroPorNome(entendimento.onde) ?? origem, momento: momentoDe(dataHora ?? agora), grupo: tamanhoDoGrupo(entendimento) };

  const experiencias = validarExperiencias(saida.experiencias, contexto, new Set(vistos));
  // No "mostrar mais", nada novo quer dizer que acabaram as opções abertas, e não que o LLM falhou.
  if (experiencias.length === 0 && vistos.length === 0) throw new FalhaDoLlm("nenhuma experiência válida");

  return { entendimento, experiencias };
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

/** Descarta IDs fora do catálogo, repetidos, já vistos e fechados no momento pedido. */
function validarExperiencias(sugeridas: SaidaDoLlm["experiencias"], contexto: Contexto, vistos: Set<string>): Experiencia[] {
  const validas: Experiencia[] = [];

  for (const sugerida of sugeridas) {
    const restaurante = POR_ID.get(sugerida.id);
    if (!restaurante || vistos.has(sugerida.id) || !abertoEm(restaurante.horarios, contexto.momento)) continue;
    vistos.add(sugerida.id);
    validas.push(montarExperiencia(sugerida, restaurante, contexto));
  }

  return validas.slice(0, MAXIMO_DE_EXPERIENCIAS);
}
