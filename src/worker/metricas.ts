// Eventos anônimos no D1, as três métricas da visão e o K do plano de teste.
import * as z from "zod";
import { EVENTOS, type Metricas } from "../shared/contrato";

const ESQUEMA = `CREATE TABLE IF NOT EXISTS eventos (
  id INTEGER PRIMARY KEY,
  evento TEXT NOT NULL,
  sessao TEXT NOT NULL,
  convite TEXT,
  criador INTEGER NOT NULL DEFAULT 0,
  criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
)`;

// ponytail: a tabela nasce na primeira chamada de cada isolate, porque o Workers Builds não roda
// migrations do D1. Se o esquema mudar, trocar por `wrangler d1 migrations` no deploy.
let esquemaPronto = false;
async function garantirEsquema(db: D1Database) {
  if (esquemaPronto) return;
  await db.prepare(ESQUEMA).run();
  esquemaPronto = true;
}

const EsquemaDoEvento = z.strictObject({
  evento: z.enum(EVENTOS),
  sessao: z.string().regex(/^[\w-]{8,64}$/),
  convite: z
    .string()
    .regex(/^[\w-]{1,16}$/)
    .optional(),
  criador: z.boolean().optional(),
});

/** false quando o evento é inválido. */
export async function registrarEvento(corpo: unknown, env: Env): Promise<boolean> {
  const evento = EsquemaDoEvento.safeParse(corpo);
  if (!evento.success) return false;

  const { evento: nome, sessao, convite = null, criador = false } = evento.data;
  await garantirEsquema(env.EVENTOS);
  await env.EVENTOS.prepare("INSERT INTO eventos (evento, sessao, convite, criador) VALUES (?, ?, ?, ?)")
    .bind(nome, sessao, convite, criador ? 1 : 0)
    .run();
  return true;
}

// Conversão: sessões de convidados que abriram um convite e, depois, abriram o Comer Fora desse convite.
const CONTAGENS = `SELECT
  (SELECT COUNT(DISTINCT sessao) FROM eventos WHERE evento = 'feed_exibido') AS sessoesComFeed,
  (SELECT COUNT(DISTINCT sessao) FROM eventos WHERE evento = 'convite_compartilhado') AS sessoesQueCompartilharam,
  (SELECT COUNT(DISTINCT sessao) FROM eventos WHERE evento = 'convite_aberto' AND criador = 0) AS convidadosQueAbriram,
  (SELECT COUNT(DISTINCT clique.sessao) FROM eventos clique
     JOIN eventos abertura ON abertura.sessao = clique.sessao AND abertura.convite = clique.convite
      AND abertura.evento = 'convite_aberto' AND abertura.criador = 0 AND abertura.id < clique.id
     WHERE clique.evento = 'comer_fora_clicado') AS convidadosQueSeguiram,
  (SELECT COUNT(DISTINCT sessao) FROM eventos WHERE evento = 'comer_fora_clicado' AND convite IS NULL) AS sessoesQueAbriram,
  (SELECT COUNT(*) FROM eventos WHERE evento = 'comer_fora_clicado' AND convite IS NULL) AS doFeed,
  (SELECT COUNT(*) FROM eventos WHERE evento = 'comer_fora_clicado' AND convite IS NOT NULL) AS doConvite`;

type Contagens = Record<
  "sessoesComFeed" | "sessoesQueCompartilharam" | "convidadosQueAbriram" | "convidadosQueSeguiram" | "sessoesQueAbriram" | "doFeed" | "doConvite",
  number
>;

const taxa = (parte: number, todo: number) => (todo ? parte / todo : null);

export async function lerMetricas(env: Env): Promise<Metricas> {
  await garantirEsquema(env.EVENTOS);
  const contagens = (await env.EVENTOS.prepare(CONTAGENS).first<Contagens>())!;
  const { sessoesComFeed, sessoesQueCompartilharam, convidadosQueAbriram, convidadosQueSeguiram, sessoesQueAbriram, doFeed, doConvite } = contagens;

  return {
    compartilhamento: { taxa: taxa(sessoesQueCompartilharam, sessoesComFeed), sessoesComFeed, sessoesQueCompartilharam },
    conversao: { taxa: taxa(convidadosQueSeguiram, convidadosQueAbriram), convidadosQueAbriram, convidadosQueSeguiram },
    comerFora: { taxa: taxa(sessoesQueAbriram, sessoesComFeed), sessoesQueAbriram, total: doFeed + doConvite, doFeed, doConvite },
    amigosPorConvite: taxa(convidadosQueAbriram, sessoesQueCompartilharam),
  };
}
