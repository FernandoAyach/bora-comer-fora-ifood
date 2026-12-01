import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import type { Evento, Metricas } from "../shared/contrato";

const chamar = (caminho: string, init?: RequestInit) => exports.default.fetch(`https://bora.test${caminho}`, init);
const registrar = (evento: Partial<Evento> | Record<string, unknown>) =>
  chamar("/api/eventos", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(evento) });
const metricas = async () => (await (await chamar("/api/metricas")).json()) as Metricas;

const CRIADOR = "sessao-do-criador";
const CONVIDADO = "sessao-do-convidado";

describe("métricas", () => {
  // Os testes rodam em ordem e dividem o mesmo D1.
  it("busca, compartilhamento, abertura por um convidado e Comer Fora dão 100% e 1 abertura vinda do convite", async () => {
    await registrar({ evento: "feed_exibido", sessao: CRIADOR });
    await registrar({ evento: "convite_compartilhado", sessao: CRIADOR, convite: "abc123" });
    await registrar({ evento: "convite_aberto", sessao: CONVIDADO, convite: "abc123", criador: false });
    await registrar({ evento: "comer_fora_clicado", sessao: CONVIDADO, convite: "abc123", criador: false });

    expect(await metricas()).toEqual({
      compartilhamento: { taxa: 1, sessoesComFeed: 1, sessoesQueCompartilharam: 1 },
      conversao: { taxa: 1, convidadosQueAbriram: 1, convidadosQueSeguiram: 1 },
      comerFora: { taxa: 0, sessoesQueAbriram: 0, total: 1, doFeed: 0, doConvite: 1 },
      amigosPorConvite: 1,
    });
  });

  it("o criador abrindo o próprio convite não muda a conversão", async () => {
    const antes = await metricas();
    await registrar({ evento: "convite_aberto", sessao: "outra-aba-do-criador", convite: "abc123", criador: true });
    await registrar({ evento: "comer_fora_clicado", sessao: "outra-aba-do-criador", convite: "abc123", criador: true });

    expect((await metricas()).conversao).toEqual(antes.conversao);
  });

  it("o Comer Fora aberto antes do convite não conta como conversão", async () => {
    const antes = await metricas();
    await registrar({ evento: "comer_fora_clicado", sessao: "sessao-apressada", convite: "abc123" });
    await registrar({ evento: "convite_aberto", sessao: "sessao-apressada", convite: "abc123" });

    expect((await metricas()).conversao).toEqual({ taxa: 1 / 2, convidadosQueAbriram: antes.conversao.convidadosQueAbriram + 1, convidadosQueSeguiram: 1 });
  });

  it("separa as aberturas do Comer Fora vindas do feed", async () => {
    const antes = await metricas();
    await registrar({ evento: "comer_fora_clicado", sessao: CRIADOR });

    expect((await metricas()).comerFora.doFeed).toBe(antes.comerFora.doFeed + 1);
  });

  it("a taxa do Comer Fora conta sessões do feed, não aberturas", async () => {
    await registrar({ evento: "comer_fora_clicado", sessao: CRIADOR });

    expect((await metricas()).comerFora).toMatchObject({ taxa: 1, sessoesQueAbriram: 1 });
  });

  it.each([
    ["evento desconhecido", { evento: "clicou_em_tudo", sessao: CRIADOR }],
    ["sem sessão", { evento: "feed_exibido" }],
    ["sessão com caracteres estranhos", { evento: "feed_exibido", sessao: "<script>alert(1)</script>" }],
    ["campo a mais", { evento: "feed_exibido", sessao: CRIADOR, ip: "10.0.0.1" }],
  ])("recusa %s", async (_caso, evento) => {
    const resposta = await registrar(evento);

    expect(resposta.status).toBe(400);
    expect(await resposta.json()).toEqual({ erro: "evento_invalido" });
  });

  // Por último: depois dele, este IP fica sem escrita até o fim do minuto.
  it("limita a 60 escritas por minuto por IP", async () => {
    const ip = { "cf-connecting-ip": "203.0.113.7", "content-type": "application/json" };
    const corpo = JSON.stringify({ evento: "feed_exibido", sessao: "sessao-do-limite" });
    const status = [];
    for (let evento = 1; evento <= 61; evento += 1) status.push((await chamar("/api/eventos", { method: "POST", headers: ip, body: corpo })).status);

    expect(status).toEqual([...Array(60).fill(204), 429]);
  });
});
