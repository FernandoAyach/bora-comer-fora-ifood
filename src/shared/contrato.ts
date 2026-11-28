// Contrato da API, usado pelo Worker e pela interface.

export const TAMANHO_MAXIMO_PEDIDO = 500;

export const COMPATIBILIDADES = ["Combina muito", "Combina bem", "Alternativa"] as const;
export type Compatibilidade = (typeof COMPATIBILIDADES)[number];

export interface PedidoDeRecomendacao {
  pedido: string;
}

export interface Entendimento {
  comida: string | null;
  experiencia: string | null;
  orcamentoPorPessoa: number | null;
  companhia: string | null;
  grupo: number | null;
  quando: string | null;
  onde: string | null;
}

export interface OfertaExibida {
  destaque: string;
  regras: string;
}

export interface Experiencia {
  id: string;
  nome: string;
  bairro: string;
  foto: string;
  titulo: string;
  narrativa: string;
  porQueCombina: string;
  compatibilidade: Compatibilidade;
  precoPorPessoa: number;
  oferta: OfertaExibida;
}

export interface Recomendacao {
  entendimento: Entendimento;
  experiencias: Experiencia[];
}

export type CodigoDeErro = "pedido_invalido" | "limite" | "llm_indisponivel" | "rota_inexistente";

export interface ErroDaApi {
  erro: CodigoDeErro;
}
