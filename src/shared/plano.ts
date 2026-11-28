// O plano do convite e o tamanho do grupo: usados pelo Worker (economia) e pela interface (plano sugerido).
import type { Entendimento, Plano } from "./contrato";

export const DIAS_DA_SEMANA = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

const GRUPO_POR_COMPANHIA: Record<string, number> = { sozinho: 1, "a dois": 2 };
const GRUPO_PADRAO = 4;

export function tamanhoDoGrupo({ grupo, companhia }: Pick<Entendimento, "grupo" | "companhia">): number {
  if (grupo) return Math.max(1, Math.round(grupo));
  return GRUPO_POR_COMPANHIA[companhia ?? ""] ?? GRUPO_PADRAO;
}

/** Dia da semana (0 é domingo) de uma data AAAA-MM-DD, sem depender do fuso. */
export function diaDaSemana(data: string): number {
  const [ano, mes, dia] = data.split("-").map(Number);
  return new Date(Date.UTC(ano!, mes! - 1, dia)).getUTCDay();
}

/** "sábado, 05/12 às 20:00 · 4 pessoas" */
export function descreverPlano({ data, horario, pessoas }: Plano): string {
  const [, mes, dia] = data.split("-");
  return `${DIAS_DA_SEMANA[diaDaSemana(data)]}, ${dia}/${mes} às ${horario} · ${pessoas} ${pessoas === 1 ? "pessoa" : "pessoas"}`;
}
