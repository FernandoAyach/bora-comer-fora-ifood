import type { CodigoDeErro, ErroDaApi, PedidoDeRecomendacao, Recomendacao } from "../shared/contrato";
import type { Coordenadas } from "../shared/lugar";

export class FalhaNaBusca extends Error {
  constructor(readonly codigo: CodigoDeErro | "rede") {
    super(codigo);
  }
}

export async function buscarRecomendacao(pedido: string, origem: Coordenadas | undefined): Promise<Recomendacao> {
  const corpo: PedidoDeRecomendacao = { pedido, origem };
  const resposta = await fetch("/api/recomendar", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(corpo),
  }).catch(() => {
    throw new FalhaNaBusca("rede");
  });

  if (!resposta.ok) {
    const { erro } = (await resposta.json().catch(() => ({ erro: "llm_indisponivel" }))) as ErroDaApi;
    throw new FalhaNaBusca(erro);
  }
  return resposta.json();
}
