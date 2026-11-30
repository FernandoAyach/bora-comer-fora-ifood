// Contrato da API, usado pelo Worker e pela interface.
import type { Coordenadas } from "./lugar";

export const TAMANHO_MAXIMO_PEDIDO = 280;

export const COMPATIBILIDADES = ["Combina muito", "Combina bem", "Alternativa"] as const;
export type Compatibilidade = (typeof COMPATIBILIDADES)[number];

export const CURTIDAS_PARA_CONVIDAR = { minimo: 1, maximo: 3 } as const;

export interface PedidoDeRecomendacao {
  pedido: string;
  origem?: Coordenadas;
  /** IDs já mostrados no feed, para o "mostrar mais 8" não repetir. */
  vistos?: string[];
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
  /** null quando está aberto no horário pedido; senão, quando abre ("abre quarta às 18:00"). */
  abreEm: string | null;
  oferta: OfertaExibida;
}

export interface Recomendacao {
  entendimento: Entendimento;
  /** true quando a pessoa não disse quando e o horário foi escolhido pelo código. */
  horarioSuposto: boolean;
  /** Vazio quando nada aberto combina com o pedido, ou quando acabaram as opções no "mostrar mais". */
  experiencias: Experiencia[];
}

/** O que o LLM escreveu para cada lugar: o convite guarda isto e recalcula o resto do catálogo. */
export type TextosDaExperiencia = Pick<Experiencia, "id" | "titulo" | "narrativa" | "porQueCombina" | "compatibilidade">;

export interface Plano {
  /** AAAA-MM-DD */
  data: string;
  /** HH:MM */
  horario: string;
  pessoas: number;
}

export interface PedidoDeConvite {
  plano: Plano;
  opcoes: TextosDaExperiencia[];
}

export interface ConviteCriado {
  id: string;
}

export interface Convite {
  id: string;
  plano: Plano;
  experiencias: Experiencia[];
}

export const EVENTOS = ["feed_exibido", "convite_compartilhado", "convite_aberto", "comer_fora_clicado"] as const;
export type NomeDoEvento = (typeof EVENTOS)[number];

/** Anônimo: sem IP, sem texto do pedido. */
export interface Evento {
  evento: NomeDoEvento;
  /** ID gerado no navegador, por aba, sem cookie. */
  sessao: string;
  convite?: string;
  /** true quando quem abre o convite é o navegador que o criou: não conta como conversão. */
  criador?: boolean;
}

export interface Metricas {
  compartilhamento: { taxa: number | null; sessoesComFeed: number; sessoesQueCompartilharam: number };
  conversao: { taxa: number | null; convidadosQueAbriram: number; convidadosQueSeguiram: number };
  /** M3: sessões que abriram o Comer Fora a partir do feed ÷ sessões com feed. */
  comerFora: { taxa: number | null; sessoesQueAbriram: number; total: number; doFeed: number; doConvite: number };
  /** K: convidados que abriram ÷ sessões que compartilharam. */
  amigosPorConvite: number | null;
}

export type CodigoDeErro =
  | "pedido_invalido"
  | "limite"
  | "llm_indisponivel"
  | "convite_invalido"
  | "convite_inexistente"
  | "evento_invalido"
  | "rota_inexistente";

export interface ErroDaApi {
  erro: CodigoDeErro;
}
