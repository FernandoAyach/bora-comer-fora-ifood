// Convites: guardados no KV por 30 dias, com os textos do LLM. Preço, oferta e economia são recalculados
// do catálogo para o plano, então o convidado vê o mesmo que o criador viu, sem chamar o LLM de novo.
import * as z from "zod";
import { COMPATIBILIDADES, CURTIDAS_PARA_CONVIDAR, type Convite, type PedidoDeConvite } from "../shared/contrato";
import { descreverPlano } from "../shared/plano";
import { POR_ID, montarExperiencia } from "./experiencia";
import { momentoDe } from "./regras";

const TRINTA_DIAS_EM_SEGUNDOS = 30 * 24 * 60 * 60;
const AVISO = "Dados simulados: ofertas e preços não são reais.";
const textoCurto = z.string().min(1).max(300);

const EsquemaDoPedido = z.strictObject({
  plano: z.strictObject({
    data: z.iso.date(),
    horario: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
    pessoas: z.int().min(1).max(50),
  }),
  opcoes: z
    .array(
      z.strictObject({
        id: z.string().refine((id) => POR_ID.has(id)),
        titulo: textoCurto,
        narrativa: textoCurto,
        porQueCombina: textoCurto,
        compatibilidade: z.enum(COMPATIBILIDADES),
      }),
    )
    .min(CURTIDAS_PARA_CONVIDAR.minimo)
    .max(CURTIDAS_PARA_CONVIDAR.maximo)
    .refine((opcoes) => new Set(opcoes.map((opcao) => opcao.id)).size === opcoes.length),
});

/** null quando o pedido é inválido. */
export async function criarConvite(corpo: unknown, env: Env): Promise<string | null> {
  const pedido = EsquemaDoPedido.safeParse(corpo);
  if (!pedido.success) return null;

  const id = crypto.randomUUID().slice(0, 8);
  await env.CONVITES.put(id, JSON.stringify(pedido.data), { expirationTtl: TRINTA_DIAS_EM_SEGUNDOS });
  return id;
}

/** null quando o convite não existe ou já expirou. */
export async function lerConvite(id: string, env: Env): Promise<Convite | null> {
  const guardado = await env.CONVITES.get<PedidoDeConvite>(id, "json");
  if (!guardado) return null;

  const { plano, opcoes } = guardado;
  const contexto = { origem: undefined, momento: momentoDe(`${plano.data}T${plano.horario}`), grupo: plano.pessoas };
  return { id, plano, experiencias: opcoes.map((opcao) => montarExperiencia(opcao, POR_ID.get(opcao.id)!, contexto)) };
}

/** A página do convite com a prévia Open Graph do link, sem renderizar o React no servidor. */
export async function paginaDoConvite(id: string, request: Request, env: Env): Promise<Response> {
  const pagina = await env.ASSETS.fetch(new URL("/", request.url));
  const convite = await lerConvite(id, env);
  if (!convite) return pagina;

  const nomes = convite.experiencias.map((experiencia) => experiencia.nome).join(", ");
  const metas = {
    "og:title": `Bora comer fora? ${descreverPlano(convite.plano)}`,
    "og:description": `Opções: ${nomes}. ${AVISO}`,
    "og:image": new URL(convite.experiencias[0]!.foto, request.url).href,
    "og:url": request.url,
    "og:type": "website",
  };
  const html = Object.entries(metas)
    .map(([propriedade, valor]) => `<meta property="${propriedade}" content="${escapar(valor)}">`)
    .join("");

  return new HTMLRewriter()
    .on("head", { element: (head) => void head.append(html, { html: true }) })
    .transform(pagina);
}

const ENTIDADES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const escapar = (texto: string) => texto.replace(/[&<>"]/g, (caractere) => ENTIDADES[caractere]!);
