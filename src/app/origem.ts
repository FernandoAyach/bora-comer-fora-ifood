import { CENTRO, RAIO_DE_CAMPO_GRANDE_M, bairroPorNome, distanciaEmMetros, type Coordenadas } from "../shared/lugar";

const CHAVE_DO_BAIRRO = "bora:bairro";
const OPCOES_DO_GPS: PositionOptions = { timeout: 8_000, maximumAge: 5 * 60_000 };

export const bairroSalvo = () => localStorage.getItem(CHAVE_DO_BAIRRO);

export function salvarBairro(nome: string | null) {
  if (nome) localStorage.setItem(CHAVE_DO_BAIRRO, nome);
  else localStorage.removeItem(CHAVE_DO_BAIRRO);
}

/** O bairro escolhido, ou o GPS se a pessoa estiver em Campo Grande. null pede o seletor de bairro. */
export async function descobrirOrigem(nomeDoBairro: string | null): Promise<Coordenadas | null> {
  const bairro = bairroPorNome(nomeDoBairro);
  if (bairro) return { lat: bairro.lat, lng: bairro.lng };

  const posicao = await lerGps().catch(() => null);
  return posicao && distanciaEmMetros(posicao, CENTRO) <= RAIO_DE_CAMPO_GRANDE_M ? posicao : null;
}

function lerGps(): Promise<Coordenadas> {
  return new Promise((resolver, rejeitar) => {
    if (!("geolocation" in navigator)) return rejeitar(new Error("sem GPS"));
    navigator.geolocation.getCurrentPosition(({ coords }) => resolver({ lat: coords.latitude, lng: coords.longitude }), rejeitar, OPCOES_DO_GPS);
  });
}
