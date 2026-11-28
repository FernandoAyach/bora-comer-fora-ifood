// Regras determinísticas: o LLM escolhe e escreve, o código calcula.
import type { Economia, Entendimento } from "../shared/contrato";

const FUSO = "America/Campo_Grande";
const DATA_HORA = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/;
const FORMATO_DATA_HORA = new Intl.DateTimeFormat("sv-SE", { timeZone: FUSO, dateStyle: "short", timeStyle: "short" });

/** Dia da semana (0 é domingo) e minuto do dia, no fuso de Campo Grande. */
export interface Momento {
  dia: number;
  minuto: number;
}

/** Agora em Campo Grande, em AAAA-MM-DDTHH:MM. */
export const agoraEmCampoGrande = (agora = new Date()) => FORMATO_DATA_HORA.format(agora).replace(" ", "T");

export const dataHoraValida = (dataHora: string | null) => (dataHora && DATA_HORA.test(dataHora) ? dataHora : null);

export function momentoDe(dataHora: string): Momento {
  const [, ano, mes, dia, hora, minuto] = DATA_HORA.exec(dataHora)!.map(Number);
  return { dia: new Date(Date.UTC(ano!, mes! - 1, dia)).getUTCDay(), minuto: hora! * 60 + minuto! };
}

const minutos = (hora: string) => {
  const [h, m] = hora.split(":").map(Number);
  return h! * 60 + m!;
};

/** "11:00-15:00 18:00-23:00" vira [[660, 900], [1080, 1380]]. */
const intervalos = (dia: string | undefined) =>
  (dia ?? "")
    .split(" ")
    .filter(Boolean)
    .map((faixa) => faixa.split("-").map(minutos) as [number, number]);

/** horarios: 7 textos, de domingo a sábado. Uma faixa que fecha antes de abrir passa da meia-noite. */
export function abertoEm(horarios: string[], { dia, minuto }: Momento): boolean {
  const passaDaMeiaNoite = (abre: number, fecha: number) => fecha <= abre;
  const hoje = intervalos(horarios[dia]).some(([abre, fecha]) => minuto >= abre && (passaDaMeiaNoite(abre, fecha) || minuto < fecha));
  const restoDeOntem = intervalos(horarios[(dia + 6) % 7]).some(([abre, fecha]) => passaDaMeiaNoite(abre, fecha) && minuto < fecha);
  return hoje || restoDeOntem;
}

const GRUPO_POR_COMPANHIA: Record<string, number> = { sozinho: 1, "a dois": 2 };
const GRUPO_PADRAO = 4;

export function tamanhoDoGrupo({ grupo, companhia }: Entendimento): number {
  if (grupo) return Math.max(1, Math.round(grupo));
  return GRUPO_POR_COMPANHIA[companhia ?? ""] ?? GRUPO_PADRAO;
}

interface Oferta {
  tipo: string;
  percentual?: number;
}

const centavos = (valor: number) => Math.round(valor * 100) / 100;

export function economia(oferta: Oferta, precoPorPessoa: number, grupo: number): Economia {
  const mesa = oferta.tipo === "2por1" ? precoPorPessoa * Math.floor(grupo / 2) : (precoPorPessoa * grupo * (oferta.percentual ?? 0)) / 100;
  return { grupo, porPessoa: centavos(mesa / grupo), mesa: centavos(mesa) };
}
