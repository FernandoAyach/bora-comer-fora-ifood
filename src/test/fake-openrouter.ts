// Fake do OpenRouter: respostas gravadas, escolhidas por uma palavra do pedido.
// Usado pelos testes de API (no lugar do fetch) e pelo E2E (como servidor).
// Toda resposta traz um dataHora fixo, para o filtro de abertos não depender do relógio.

import type { Entendimento } from "../shared/contrato";

interface Cenario {
  entendimento: Entendimento;
  experiencias: object[];
}

const SEXTA_20H = "2026-12-04T20:00";
const ENTENDIMENTO_VAZIO: Entendimento = { comida: null, experiencia: null, orcamentoPorPessoa: null, companhia: null, grupo: null, quando: "sexta 20h", dataHora: SEXTA_20H, onde: null };

const experiencia = (id: string, compatibilidade = "Combina muito") => ({
  id,
  titulo: `Rolê no ${id}`,
  narrativa: "Mesa cheia, conversa solta e ninguém olhando o relógio.",
  porQueCombina: "Cabe no bolso e tem espaço para a galera.",
  compatibilidade,
});

const UNIVERSITARIA: Cenario = {
  entendimento: { ...ENTENDIMENTO_VAZIO, comida: "bar ou lanche", experiencia: "descontraído", orcamentoPorPessoa: 40, companhia: "amigos", grupo: 4 },
  experiencias: [
    experiencia("pastel-do-japones"),
    experiencia("divino-botequim"),
    experiencia("burger-pub"),
    experiencia("exp-burgers", "Combina bem"),
    experiencia("feira-central", "Alternativa"),
  ],
};

const FECHADO_NO_SABADO = "almoco-e-tal";


const CENARIOS: Record<string, Cenario> = {
  galera: UNIVERSITARIA,
  "hambúrguer": {
    entendimento: { ...ENTENDIMENTO_VAZIO, comida: "hambúrguer", experiencia: "lugar novo" },
    experiencias: [experiencia("safari-burger"), experiencia("bufalo-beef-burger"), experiencia("burger-rocks", "Combina bem")],
  },
  inventado: {
    entendimento: ENTENDIMENTO_VAZIO,
    experiencias: [experiencia("restaurante-fantasma"), experiencia("safari-burger"), experiencia("safari-burger")],
  },
  "sábado": {
    entendimento: { ...ENTENDIMENTO_VAZIO, experiencia: "bonito e tranquilo, aceita criança", companhia: "a dois", quando: "sábado à noite", dataHora: "2026-12-05T20:00" },
    experiencias: [experiencia("cantina-romana"), experiencia(FECHADO_NO_SABADO), experiencia("ryori-sushi-bar", "Combina bem"), experiencia("fogo-caipira", "Alternativa")],
  },
  madrugada: {
    entendimento: { ...ENTENDIMENTO_VAZIO, quando: "sábado 1h", dataHora: "2026-12-05T01:00" },
    experiencias: [experiencia("divino-botequim"), experiencia("choppao"), experiencia(FECHADO_NO_SABADO)],
  },
  faculdade: {
    entendimento: { ...ENTENDIMENTO_VAZIO, onde: "UFMS" },
    experiencias: [experiencia("pastel-do-japones")],
  },
  "sem hora": {
    entendimento: { ...ENTENDIMENTO_VAZIO, quando: null, dataHora: null },
    experiencias: [experiencia("mercearia-bar"), experiencia("divino-botequim")],
  },
  namorada: {
    entendimento: { ...ENTENDIMENTO_VAZIO, orcamentoPorPessoa: 60, companhia: "a dois" },
    experiencias: [experiencia("taiyo-sushi-bar"), experiencia("pizzaria-romana"), experiencia("imakay", "Alternativa"), experiencia("choppao", "Alternativa")],
  },
  "só fantasma": { entendimento: ENTENDIMENTO_VAZIO, experiencias: [experiencia("restaurante-fantasma")] },
  demais: {
    entendimento: ENTENDIMENTO_VAZIO,
    experiencias: ["kyoodai", "feira-central", "safari-burger", "bufalo-beef-burger", "york-sandwich-shop", "burger-pub", "michellis-hamburgueria", "exp-burgers", "burger-rocks", "mercearia-bar", "choppao", "imakay"].map((id) => experiencia(id)),
  },
};

export async function responderFake(request: Request): Promise<Response> {
  const corpo = (await request.json()) as { messages: { content: string }[] };
  const pedido = /<pedido>([\s\S]*)<\/pedido>/.exec(corpo.messages.at(-1)!.content)![1]!;

  if (pedido.includes("falha")) return Response.json({ error: { message: "fora do ar", code: 500 } }, { status: 500 });

  const cenario = Object.entries(CENARIOS).find(([palavra]) => pedido.includes(palavra))?.[1] ?? UNIVERSITARIA;
  const conteudo = pedido.includes("json quebrado") ? "{ isto não é json" : JSON.stringify(comGrupoDoPedido(cenario, pedido));

  return Response.json({
    id: "fake-1",
    object: "chat.completion",
    created: 0,
    model: "fake",
    system_fingerprint: "fake",
    choices: [{ index: 0, finish_reason: "stop", message: { role: "assistant", content: conteudo } }],
  });
}

/** "grupo de 3" no pedido troca o tamanho do grupo do cenário. */
function comGrupoDoPedido(cenario: Cenario, pedido: string): Cenario {
  const grupo = /grupo de (\d+)/.exec(pedido)?.[1];
  return grupo ? { ...cenario, entendimento: { ...cenario.entendimento, grupo: Number(grupo) } } : cenario;
}
