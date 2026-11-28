// Localização: usada pelo Worker (distâncias, "onde") e pela interface (seletor de bairro).
import BAIRROS from "./bairros.json";

export interface Coordenadas {
  lat: number;
  lng: number;
}

export type Bairro = (typeof BAIRROS)[number];
export { BAIRROS };

export const CENTRO: Bairro = BAIRROS[0]!;
export const RAIO_DE_CAMPO_GRANDE_M = 30_000;

const RAIO_DA_TERRA_M = 6_371_000;
const radianos = (graus: number) => (graus * Math.PI) / 180;

export function distanciaEmMetros(de: Coordenadas, ate: Coordenadas): number {
  const dLat = radianos(ate.lat - de.lat);
  const dLng = radianos(ate.lng - de.lng);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(radianos(de.lat)) * Math.cos(radianos(ate.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * RAIO_DA_TERRA_M * Math.asin(Math.sqrt(a));
}

export const bairroPorNome = (nome: string | null) => BAIRROS.find((bairro) => bairro.nome === nome);
