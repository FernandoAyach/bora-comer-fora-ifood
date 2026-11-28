// Fake do OpenRouter: respostas gravadas, escolhidas por uma palavra do pedido.
// Usado pelos testes de API (no lugar do fetch) e pelo E2E (como servidor).

const ENTENDIMENTO_VAZIO = { comida: null, experiencia: null, orcamentoPorPessoa: null, companhia: null, grupo: null, quando: null, onde: null };

const experiencia = (id: string, compatibilidade = "Combina muito") => ({
  id,
  titulo: `Rolê no ${id}`,
  narrativa: "Mesa cheia, conversa solta e ninguém olhando o relógio.",
  porQueCombina: "Cabe no bolso e tem espaço para a galera.",
  compatibilidade,
});

const UNIVERSITARIA = {
  entendimento: { ...ENTENDIMENTO_VAZIO, comida: "bar ou lanche", experiencia: "descontraído", orcamentoPorPessoa: 40, companhia: "amigos", grupo: 4 },
  experiencias: [
    experiencia("pastel-do-japones"),
    experiencia("divino-botequim"),
    experiencia("burger-pub"),
    experiencia("exp-burgers", "Combina bem"),
    experiencia("feira-central", "Alternativa"),
  ],
};

const CENARIOS: Record<string, object> = {
  galera: UNIVERSITARIA,
  "hambúrguer": {
    entendimento: { ...ENTENDIMENTO_VAZIO, comida: "hambúrguer", experiencia: "lugar novo" },
    experiencias: [experiencia("safari-burger"), experiencia("bufalo-beef-burger"), experiencia("burger-rocks", "Combina bem")],
  },
  inventado: {
    entendimento: ENTENDIMENTO_VAZIO,
    experiencias: [experiencia("restaurante-fantasma"), experiencia("safari-burger"), experiencia("safari-burger")],
  },
  "só fantasma": { entendimento: ENTENDIMENTO_VAZIO, experiencias: [experiencia("restaurante-fantasma")] },
  demais: {
    entendimento: ENTENDIMENTO_VAZIO,
    experiencias: ["kyoodai", "feira-central", "safari-burger", "bufalo-beef-burger", "york-sandwich-shop", "burger-pub", "michellis-hamburgueria", "exp-burgers", "burger-rocks", "mercearia-bar", "choppao", "imakay"].map((id) => experiencia(id)),
  },
};

export async function responderFake(request: Request): Promise<Response> {
  const corpo = (await request.json()) as { messages: { content: string }[] };
  const pedido = corpo.messages.at(-1)!.content;

  if (pedido.includes("falha")) return Response.json({ error: { message: "fora do ar", code: 500 } }, { status: 500 });

  const cenario = Object.entries(CENARIOS).find(([palavra]) => pedido.includes(palavra))?.[1] ?? UNIVERSITARIA;
  const conteudo = pedido.includes("json quebrado") ? "{ isto não é json" : JSON.stringify(cenario);

  return Response.json({
    id: "fake-1",
    object: "chat.completion",
    created: 0,
    model: "fake",
    system_fingerprint: "fake",
    choices: [{ index: 0, finish_reason: "stop", message: { role: "assistant", content: conteudo } }],
  });
}
