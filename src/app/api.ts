import type { CodigoDeErro, Convite, ConviteCriado, ErroDaApi, Metricas, PedidoDeConvite, PedidoDeRecomendacao, Recomendacao } from "../shared/contrato";

export class FalhaNaBusca extends Error {
  constructor(readonly codigo: CodigoDeErro | "rede") {
    super(codigo);
  }
}

async function chamarApi<T>(caminho: string, corpo?: unknown): Promise<T> {
  const init: RequestInit | undefined = corpo === undefined ? undefined : { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(corpo) };
  const resposta = await fetch(caminho, init).catch(() => {
    throw new FalhaNaBusca("rede");
  });

  if (!resposta.ok) {
    const { erro } = (await resposta.json().catch(() => ({ erro: "llm_indisponivel" }))) as ErroDaApi;
    throw new FalhaNaBusca(erro);
  }
  return resposta.json();
}

export const buscarRecomendacao = (pedido: PedidoDeRecomendacao) => chamarApi<Recomendacao>("/api/recomendar", pedido);
export const criarConvite = (pedido: PedidoDeConvite) => chamarApi<ConviteCriado>("/api/convites", pedido);
export const lerMetricas = () => chamarApi<Metricas>("/api/metricas");
export const lerConvite = (id: string) => chamarApi<Convite>(`/api/convites/${encodeURIComponent(id)}`);
