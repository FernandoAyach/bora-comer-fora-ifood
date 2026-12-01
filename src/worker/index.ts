import { TAMANHO_MAXIMO_PEDIDO, type CodigoDeErro, type PedidoDeRecomendacao } from "../shared/contrato";
import type { Coordenadas } from "../shared/lugar";
import { criarConvite, lerConvite, paginaDoConvite } from "./convites";
import { lerMetricas, registrarEvento } from "./metricas";
import { FalhaDoLlm, recomendar } from "./recomendar";

const erro = (codigo: CodigoDeErro, status: number) => Response.json({ erro: codigo }, { status });

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const idDoConvite = /^\/(?:api\/convites|c)\/([\w-]{1,16})$/.exec(pathname)?.[1];

    if (pathname === "/api/saude") return Response.json({ status: "ok" });
    if (pathname === "/api/recomendar" && request.method === "POST") return rotaRecomendar(request, env);
    if (pathname === "/api/convites" && request.method === "POST") return rotaCriarConvite(request, env);
    if (pathname === "/api/eventos" && request.method === "POST") return rotaRegistrarEvento(request, env);
    if (pathname === "/api/metricas") return Response.json(await lerMetricas(env));
    if (idDoConvite && pathname.startsWith("/api/")) return rotaLerConvite(idDoConvite, env);
    if (idDoConvite) return paginaDoConvite(idDoConvite, request, env);

    return erro("rota_inexistente", 404);
  },
} satisfies ExportedHandler<Env>;

/** false quando o IP passou do limite por minuto. */
async function dentroDoLimite(limite: RateLimit, rota: string, request: Request): Promise<boolean> {
  const ip = request.headers.get("cf-connecting-ip") ?? "local";
  return (await limite.limit({ key: `${rota}:${ip}` })).success;
}

async function rotaRecomendar(request: Request, env: Env): Promise<Response> {
  if (!(await dentroDoLimite(env.LIMITE_BUSCA, "busca", request))) return erro("limite", 429);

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

async function rotaCriarConvite(request: Request, env: Env): Promise<Response> {
  if (!(await dentroDoLimite(env.LIMITE_ESCRITA, "convites", request))) return erro("limite", 429);
  const id = await criarConvite(await request.json().catch(() => null), env);
  return id ? Response.json({ id }, { status: 201 }) : erro("convite_invalido", 400);
}

async function rotaRegistrarEvento(request: Request, env: Env): Promise<Response> {
  if (!(await dentroDoLimite(env.LIMITE_ESCRITA, "eventos", request))) return erro("limite", 429);
  const valido = await registrarEvento(await request.json().catch(() => null), env);
  return valido ? new Response(null, { status: 204 }) : erro("evento_invalido", 400);
}

async function rotaLerConvite(id: string, env: Env): Promise<Response> {
  const convite = await lerConvite(id, env);
  return convite ? Response.json(convite) : erro("convite_inexistente", 404);
}

async function lerPedido(request: Request): Promise<PedidoDeRecomendacao | null> {
  const corpo = (await request.json().catch(() => null)) as { pedido?: unknown; origem?: unknown; vistos?: unknown } | null;
  if (typeof corpo?.pedido !== "string") return null;

  const limpo = corpo.pedido.trim();
  if (!limpo || limpo.length > TAMANHO_MAXIMO_PEDIDO) return null;
  return { pedido: limpo, origem: lerOrigem(corpo.origem), vistos: lerVistos(corpo.vistos) };
}

const MAXIMO_DE_VISTOS = 100;

function lerVistos(vistos: unknown): string[] {
  return Array.isArray(vistos) ? vistos.filter((id): id is string => typeof id === "string").slice(0, MAXIMO_DE_VISTOS) : [];
}

/** Origem ausente ou inválida vira undefined, e a recomendação sai sem distâncias. */
function lerOrigem(origem: unknown): Coordenadas | undefined {
  const { lat, lng } = (origem ?? {}) as Partial<Record<keyof Coordenadas, unknown>>;
  const valida = typeof lat === "number" && typeof lng === "number" && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
  return valida ? { lat, lng } : undefined;
}
