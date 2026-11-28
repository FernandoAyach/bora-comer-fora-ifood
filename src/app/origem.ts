import { CENTRO, RAIO_DE_CAMPO_GRANDE_M, distanciaEmMetros, type Coordenadas } from "../shared/lugar";

const OPCOES_DO_GPS: PositionOptions = { timeout: 8_000, maximumAge: 5 * 60_000 };

/** O GPS, se a pessoa permitir e estiver em Campo Grande. Sem ele, o feed mostra só o bairro de cada lugar. */
export async function descobrirOrigem(): Promise<Coordenadas | undefined> {
  const posicao = await lerGps().catch(() => undefined);
  return posicao && distanciaEmMetros(posicao, CENTRO) <= RAIO_DE_CAMPO_GRANDE_M ? posicao : undefined;
}

function lerGps(): Promise<Coordenadas> {
  return new Promise((resolver, rejeitar) => {
    if (!("geolocation" in navigator)) return rejeitar(new Error("sem GPS"));
    navigator.geolocation.getCurrentPosition(({ coords }) => resolver({ lat: coords.latitude, lng: coords.longitude }), rejeitar, OPCOES_DO_GPS);
  });
}
