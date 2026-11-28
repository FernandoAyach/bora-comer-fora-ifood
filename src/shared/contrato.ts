// Contrato da API, usado pelo Worker e pela interface.
import type { Coordenadas } from "./lugar";

export const TAMANHO_MAXIMO_PEDIDO = 500;

export const COMPATIBILIDADES = ["Combina muito", "Combina bem", "Alternativa"] as const;
export type Compatibilidade = (typeof COMPATIBILIDADES)[number];

export interface PedidoDeRecomendacao {
  pedido: string;
  origem?: Coordenadas;
}

export interface Entendimento {
  comida: string | null;
  experiencia: string | null;
  orcamentoPorPessoa: number | null;
  companhia: string | null;
  grupo: number | null;
  quando: string | null;
  /** O "quando" resolvido, em AAAA-MM-DDTHH:MM no fuso de Campo Grande; null é agora. */
  dataHora: string | null;
  onde: string | null;
}

export interface Economia {
  grupo: number;
  porPessoa: number;
  mesa: number;
}

export interface OfertaExibida {
  destaque: string;
  regras: string;
  valeNoHorario: boolean;
  /** null quando a oferta não vale no horário pedido. */
  economia: Economia | null;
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
  /** null quando não se sabe de onde a pessoa sai. */
  distanciaEmMetros: number | null;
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
