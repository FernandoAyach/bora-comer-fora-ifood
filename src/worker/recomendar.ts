import { OpenRouter } from "@openrouter/sdk";
import * as z from "zod";
import { COMPATIBILIDADES, type Experiencia, type OfertaExibida, type Recomendacao } from "../shared/contrato";
import BAIRROS from "./bairros.json";
import CATALOGO from "./catalogo.json";

const MAXIMO_DE_EXPERIENCIAS = 8;
const TEMPO_LIMITE_MS = 25_000;
const ORIGEM = "Centro";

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

const ESQUEMA_DE_SAIDA = z.toJSONSchema(SaidaDoLlm);
delete ESQUEMA_DE_SAIDA.$schema;

const INSTRUCOES = `Você é o BoraComerFora: a pessoa diz o que está a fim de viver e você escolhe onde, em Campo Grande (MS).

Responda só com JSON no esquema pedido.

"entendimento": o que você entendeu do pedido. Use null para o que a pessoa não disse.
- comida e experiencia: textos curtos, como "hambúrguer" e "descontraído, lugar novo".
- orcamentoPorPessoa: em reais, por pessoa.
- companhia: "sozinho", "a dois", "amigos" ou "família". grupo: número de pessoas, se der para saber.
- quando: como a pessoa disse ou resolvido, como "hoje à noite" ou "sábado 20h".
- onde: um dos bairros de referência, quando o pedido citar um lugar ("perto da faculdade" é UFMS).

"experiencias": até ${MAXIMO_DE_EXPERIENCIAS} restaurantes do catálogo, do que mais combina para o que menos combina.
- Use só IDs do catálogo, sem repetir.
- Respeite o orçamento: nada acima do orçamento por pessoa nas primeiras posições.
- Ranqueie pela vontade da pessoa, nunca pelo tamanho do desconto.
- titulo: o programa, não o nome do restaurante ("Pastel e caldo de cana depois da aula").
- narrativa: uma frase curta que faz a pessoa imaginar o rolê.
- porQueCombina: uma frase curta ligando o lugar ao que a pessoa pediu.
- compatibilidade: "Combina muito", "Combina bem" ou "Alternativa".
- Não escreva preços, descontos nem distâncias nos textos: a tela mostra esses números.

Bairros de referência: ${BAIRROS.join(", ")}.

Catálogo:
${JSON.stringify(CATALOGO)}`;

export class FalhaDoLlm extends Error {}

export async function recomendar(pedido: string, env: Env): Promise<Recomendacao> {
  const saida = await perguntarAoLlm(pedido, env);
  const experiencias = validarExperiencias(saida.experiencias);
  if (experiencias.length === 0) throw new FalhaDoLlm("nenhuma experiência válida");

  return { entendimento: saida.entendimento, experiencias };
}

async function perguntarAoLlm(pedido: string, env: Env): Promise<SaidaDoLlm> {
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
          { role: "user", content: `Agora: ${agoraEmCampoGrande()}. Origem: ${ORIGEM}.\nPedido: ${pedido}` },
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

function validarExperiencias(sugeridas: SaidaDoLlm["experiencias"]): Experiencia[] {
  const vistos = new Set<string>();
  const validas: Experiencia[] = [];

  for (const sugerida of sugeridas) {
    const restaurante = POR_ID.get(sugerida.id);
    if (!restaurante || vistos.has(sugerida.id)) continue;
    vistos.add(sugerida.id);
    validas.push({
      ...sugerida,
      nome: restaurante.nome,
      bairro: restaurante.bairro,
      foto: restaurante.foto,
      precoPorPessoa: restaurante.precoPorPessoa,
      oferta: exibirOferta(restaurante.oferta),
    });
  }

  return validas.slice(0, MAXIMO_DE_EXPERIENCIAS);
}

function exibirOferta(oferta: Restaurante["oferta"]): OfertaExibida {
  return { destaque: oferta.tipo === "2por1" ? "2 por 1" : `${oferta.percentual}% off`, regras: oferta.regras };
}

function agoraEmCampoGrande(): string {
  return new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Campo_Grande", dateStyle: "full", timeStyle: "short" }).format(new Date());
}
