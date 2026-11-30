// Monta a experiência que a tela mostra: os textos do LLM mais os números do catálogo.
import type { Experiencia, OfertaExibida, TextosDaExperiencia } from "../shared/contrato";
import { distanciaEmMetros, type Coordenadas } from "../shared/lugar";
import CATALOGO from "./catalogo.json";
import { abertoEm, economia, proximaAbertura, type Momento } from "./regras";

export { CATALOGO };
export type Restaurante = (typeof CATALOGO)[number];
export const POR_ID = new Map<string, Restaurante>(CATALOGO.map((restaurante) => [restaurante.id, restaurante]));

export interface Contexto {
  origem: Coordenadas | undefined;
  momento: Momento;
  grupo: number;
}

export function montarExperiencia(textos: TextosDaExperiencia, restaurante: Restaurante, contexto: Contexto): Experiencia {
  return {
    ...textos,
    nome: restaurante.nome,
    bairro: restaurante.bairro,
    foto: restaurante.foto,
    precoPorPessoa: restaurante.precoPorPessoa,
    distanciaEmMetros: contexto.origem ? Math.round(distanciaEmMetros(contexto.origem, restaurante)) : null,
    abreEm: abertoEm(restaurante.horarios, contexto.momento) ? null : proximaAbertura(restaurante.horarios, contexto.momento),
    oferta: exibirOferta(restaurante, contexto),
  };
}

function exibirOferta({ oferta, precoPorPessoa }: Restaurante, { momento, grupo }: Contexto): OfertaExibida {
  const valeNoHorario = abertoEm(oferta.horarios, momento);
  return {
    destaque: oferta.tipo === "2por1" ? "2 por 1" : `${oferta.percentual}% off`,
    regras: oferta.regras,
    valeNoHorario,
    economia: valeNoHorario ? economia(oferta, precoPorPessoa, grupo) : null,
  };
}
