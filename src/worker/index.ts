import { TAMANHO_MAXIMO_PEDIDO, type CodigoDeErro, type PedidoDeRecomendacao } from "../shared/contrato";
import type { Coordenadas } from "../shared/lugar";
import { FalhaDoLlm, recomendar } from "./recomendar";

const erro = (codigo: CodigoDeErro, status: number) => Response.json({ erro: codigo }, { status });

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/saude") return Response.json({ status: "ok" });
    if (pathname === "/api/recomendar" && request.method === "POST") return rotaRecomendar(request, env);

    return erro("rota_inexistente", 404);
  },
} satisfies ExportedHandler<Env>;

async function rotaRecomendar(request: Request, env: Env): Promise<Response> {
  const ip = request.headers.get("cf-connecting-ip") ?? "local";
  const { success } = await env.LIMITE_BUSCA.limit({ key: ip });
  if (!success) return erro("limite", 429);

  const pedido = await lerPedido(request);
  if (!pedido) return erro("pedido_invalido", 400);

  try {
    return Response.json(await recomendar(pedido, env));
  } catch (falha) {
    if (!(falha instanceof FalhaDoLlm)) throw falha;
    console.error(falha, falha.cause);
    return erro("llm_indisponivel", 502);
  }
}

async function lerPedido(request: Request): Promise<PedidoDeRecomendacao | null> {
  const corpo = (await request.json().catch(() => null)) as { pedido?: unknown; origem?: unknown } | null;
  if (typeof corpo?.pedido !== "string") return null;

  const limpo = corpo.pedido.trim();
  if (!limpo || limpo.length > TAMANHO_MAXIMO_PEDIDO) return null;
  return { pedido: limpo, origem: lerOrigem(corpo.origem) };
}

/** Origem ausente ou inválida vira undefined, e a recomendação sai sem distâncias. */
function lerOrigem(origem: unknown): Coordenadas | undefined {
  const { lat, lng } = (origem ?? {}) as Partial<Record<keyof Coordenadas, unknown>>;
  const valida = typeof lat === "number" && typeof lng === "number" && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
  return valida ? { lat, lng } : undefined;
}
