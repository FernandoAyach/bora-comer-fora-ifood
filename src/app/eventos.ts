import type { Evento, NomeDoEvento } from "../shared/contrato";

const CHAVE_DA_SESSAO = "bora:sessao";
const CHAVE_DOS_CRIADOS = "bora:convites-criados";
const LEMBRAR_ATE = 50;

/** ID anônimo, por aba, sem cookie. */
function sessao(): string {
  const existente = sessionStorage.getItem(CHAVE_DA_SESSAO);
  if (existente) return existente;
  const nova = crypto.randomUUID();
  sessionStorage.setItem(CHAVE_DA_SESSAO, nova);
  return nova;
}

/** Fire-and-forget: medir nunca atrapalha a pessoa. */
export function registrar(evento: NomeDoEvento, extra: Pick<Evento, "convite" | "criador"> = {}) {
  const corpo: Evento = { evento, sessao: sessao(), ...extra };
  fetch("/api/eventos", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(corpo), keepalive: true }).catch(() => {});
}

const conviteCriados = (): string[] => JSON.parse(localStorage.getItem(CHAVE_DOS_CRIADOS) ?? "[]");

/** O navegador lembra os convites que criou, para a abertura pelo próprio criador não contar como conversão. */
export function lembrarConviteCriado(id: string) {
  localStorage.setItem(CHAVE_DOS_CRIADOS, JSON.stringify([...conviteCriados(), id].slice(-LEMBRAR_ATE)));
}

export const criouOConvite = (id: string) => conviteCriados().includes(id);
