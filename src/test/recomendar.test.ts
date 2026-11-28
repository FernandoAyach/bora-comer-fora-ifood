import { exports } from "cloudflare:workers";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Recomendacao } from "../shared/contrato";
import { responderFake } from "./fake-openrouter";

const fetchOriginal = globalThis.fetch;
let ipDoTeste = 0;

beforeEach(() => {
  ipDoTeste += 1;
  vi.spyOn(globalThis, "fetch").mockImplementation((entrada, opcoes) => {
    const request = new Request(entrada, opcoes);
    return new URL(request.url).hostname === "fake.openrouter" ? responderFake(request) : fetchOriginal(request);
  });
});

function recomendar(corpo: unknown) {
  return exports.default.fetch("https://bora.test/api/recomendar", {
    method: "POST",
    headers: { "content-type": "application/json", "cf-connecting-ip": `10.0.0.${ipDoTeste}` },
    body: JSON.stringify(corpo),
  });
}

async function idsRecomendados(pedido: string) {
  const resposta = await recomendar({ pedido });
  const { experiencias } = (await resposta.json()) as Recomendacao;
  return experiencias.map((experiencia) => experiencia.id);
}

describe("recomendar", () => {
  it("devolve o entendimento e as experiências com preço e oferta do catálogo", async () => {
    const resposta = await recomendar({ pedido: "lugar barato pra comer com a galera, uns 40 reais cada" });
    const corpo = (await resposta.json()) as Recomendacao;

    expect(corpo.entendimento.orcamentoPorPessoa).toBe(40);
    expect(corpo.experiencias[0]).toMatchObject({
      id: "pastel-do-japones",
      nome: "Pastel do Japonês",
      foto: "/fotos/pastel.webp",
      precoPorPessoa: 25,
      oferta: { destaque: "2 por 1", regras: "Na primeira visita, dois pastéis pelo preço de um." },
    });
  });

  it("descarta IDs fora do catálogo e repetidos", async () => {
    expect(await idsRecomendados("um id inventado")).toEqual(["safari-burger"]);
  });

  it("devolve no máximo 8 experiências", async () => {
    expect(await idsRecomendados("opções demais")).toHaveLength(8);
  });

  it.each(["falha", "json quebrado", "só fantasma"])("devolve erro tipado quando o LLM traz %s", async (pedido) => {
    const resposta = await recomendar({ pedido });

    expect(resposta.status).toBe(502);
    expect(await resposta.json()).toEqual({ erro: "llm_indisponivel" });
  });

  it.each([{}, { pedido: "   " }, { pedido: "a".repeat(501) }])("recusa pedido inválido: %j", async (corpo) => {
    const resposta = await recomendar(corpo);

    expect(resposta.status).toBe(400);
    expect(await resposta.json()).toEqual({ erro: "pedido_invalido" });
  });

  it("limita a 10 buscas por minuto por IP", async () => {
    const respostas = [];
    for (let busca = 1; busca <= 11; busca += 1) respostas.push(await recomendar({ pedido: "galera" }));

    expect(respostas.map((resposta) => resposta.status)).toEqual([...Array(10).fill(200), 429]);
    expect(await respostas[10]!.json()).toEqual({ erro: "limite" });
  });
});
