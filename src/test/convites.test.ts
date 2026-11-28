import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import type { Convite, ConviteCriado, PedidoDeConvite } from "../shared/contrato";

const opcao = (id: string) => ({ id, titulo: `Rolê no ${id}`, narrativa: "Mesa cheia.", porQueCombina: "Cabe no bolso.", compatibilidade: "Combina muito" });

// Sábado: o 2 por 1 do Pastel do Japonês vale; o do Divino Botequim só vale de segunda a quinta.
const PEDIDO: PedidoDeConvite = {
  plano: { data: "2026-12-05", horario: "20:00", pessoas: 4 },
  opcoes: [opcao("pastel-do-japones"), opcao("divino-botequim")] as PedidoDeConvite["opcoes"],
};

const chamar = (caminho: string, init?: RequestInit) => exports.default.fetch(`https://bora.test${caminho}`, init);
const criar = (corpo: unknown) =>
  chamar("/api/convites", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(corpo) });

async function criarValido() {
  const resposta = await criar(PEDIDO);
  expect(resposta.status).toBe(201);
  return ((await resposta.json()) as ConviteCriado).id;
}

describe("convite", () => {
  it("guarda o plano e os textos, e recalcula preço e economia do catálogo para o plano", async () => {
    const id = await criarValido();
    const convite = (await (await chamar(`/api/convites/${id}`)).json()) as Convite;

    expect(convite.plano).toEqual(PEDIDO.plano);
    expect(convite.experiencias.map((experiencia) => experiencia.titulo)).toEqual(["Rolê no pastel-do-japones", "Rolê no divino-botequim"]);
    expect(convite.experiencias[0]).toMatchObject({ nome: "Pastel do Japonês", precoPorPessoa: 25, oferta: { economia: { grupo: 4, mesa: 50 } } });
    expect(convite.experiencias[1]!.oferta).toMatchObject({ valeNoHorario: false, economia: null });
  });

  it("aceita convite com uma opção só", async () => {
    expect((await criar({ ...PEDIDO, opcoes: PEDIDO.opcoes.slice(0, 1) })).status).toBe(201);
  });

  it("devolve 404 para um convite que não existe", async () => {
    const resposta = await chamar("/api/convites/naoexiste");

    expect(resposta.status).toBe(404);
    expect(await resposta.json()).toEqual({ erro: "convite_inexistente" });
  });

  it.each([
    ["nenhuma opção", { ...PEDIDO, opcoes: [] }],
    ["quatro opções", { ...PEDIDO, opcoes: ["pastel-do-japones", "divino-botequim", "kyoodai", "choppao"].map(opcao) }],
    ["opção fora do catálogo", { ...PEDIDO, opcoes: [opcao("pastel-do-japones"), opcao("restaurante-fantasma")] }],
    ["opção repetida", { ...PEDIDO, opcoes: [opcao("pastel-do-japones"), opcao("pastel-do-japones")] }],
    ["horário inválido", { ...PEDIDO, plano: { ...PEDIDO.plano, horario: "25:00" } }],
    ["zero pessoas", { ...PEDIDO, plano: { ...PEDIDO.plano, pessoas: 0 } }],
  ])("recusa convite com %s", async (_caso, corpo) => {
    const resposta = await criar(corpo);

    expect(resposta.status).toBe(400);
    expect(await resposta.json()).toEqual({ erro: "convite_invalido" });
  });

  it("a página do convite traz a prévia do link com o plano, a foto e o aviso", async () => {
    const id = await criarValido();
    const html = await (await chamar(`/c/${id}`)).text();

    expect(html).toContain('<meta property="og:title" content="Bora comer fora? sábado, 05/12 às 20:00 · 4 pessoas">');
    expect(html).toContain("Pastel do Japonês, Divino Botequim. Dados simulados: ofertas e preços não são reais.");
    expect(html).toContain('<meta property="og:image" content="https://bora.test/fotos/pastel.webp">');
  });
});
