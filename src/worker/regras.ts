// Regras determinísticas: o LLM escolhe e escreve, o código calcula.
import type { Economia } from "../shared/contrato";
import { DIAS_DA_SEMANA, diaDaSemana } from "../shared/plano";

const FUSO = "America/Campo_Grande";
const DATA_HORA = /^\d{4}-\d{2}-\d{2}T([01]\d|2[0-3]):[0-5]\d$/;
const FORMATO_DATA_HORA = new Intl.DateTimeFormat("sv-SE", { timeZone: FUSO, dateStyle: "short", timeStyle: "short" });

/** Dia da semana (0 é domingo) e minuto do dia, no fuso de Campo Grande. */
export interface Momento {
  dia: number;
  minuto: number;
}

/** Agora em Campo Grande, em AAAA-MM-DDTHH:MM. */
export const agoraEmCampoGrande = (agora = new Date()) => FORMATO_DATA_HORA.format(agora).replace(" ", "T");

export const dataHoraValida = (dataHora: string | null) => (dataHora && DATA_HORA.test(dataHora) ? dataHora : null);

const minutos = (hora: string) => {
  const [h, m] = hora.split(":").map(Number);
  return h! * 60 + m!;
};

export interface QuandoPadrao {
  /** A refeição da hora, para o LLM ("café da tarde"). */
  refeicao: string;
  /** Se nada estiver aberto agora: a próxima refeição grande de hoje. */
  proxima: { quando: string; dataHora: string } | null;
}

/** Sem "quando" no pedido, vale agora, na refeição da hora; se nada abrir, a próxima refeição grande de hoje. */
export function quandoPadrao(agora: string): QuandoPadrao {
  const { minuto } = momentoDe(agora);
  const hoje = agora.slice(0, 10);
  const almoco = { quando: "hoje no almoço", dataHora: `${hoje}T12:00` };
  const jantar = { quando: "hoje à noite", dataHora: `${hoje}T20:00` };
  if (minuto < minutos("06:00")) return { refeicao: "madrugada", proxima: null };
  if (minuto < minutos("11:00")) return { refeicao: "café da manhã", proxima: almoco };
  if (minuto < minutos("15:00")) return { refeicao: "almoço", proxima: jantar };
  if (minuto < minutos("18:00")) return { refeicao: "café da tarde", proxima: jantar };
  return { refeicao: "jantar", proxima: null };
}

export function momentoDe(dataHora: string): Momento {
  const [data, hora] = dataHora.split("T");
  return { dia: diaDaSemana(data!), minuto: minutos(hora!) };
}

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

const hora = (minuto: number) => `${String(Math.floor(minuto / 60)).padStart(2, "0")}:${String(minuto % 60).padStart(2, "0")}`;

/** Para um lugar fechado no momento: "abre às 18:00" no mesmo dia, ou "abre quarta às 18:00". */
export function proximaAbertura(horarios: string[], { dia, minuto }: Momento): string {
  for (let dias = 0; dias < 7; dias += 1) {
    const diaDaAbertura = (dia + dias) % 7;
    const abre = intervalos(horarios[diaDaAbertura])
      .map(([inicio]) => inicio)
      .filter((inicio) => dias > 0 || inicio > minuto)
      .sort((a, b) => a - b)[0];
    if (abre !== undefined) return dias === 0 ? `abre às ${hora(abre)}` : `abre ${DIAS_DA_SEMANA[diaDaAbertura]} às ${hora(abre)}`;
  }
  return "sem horário de abertura";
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
