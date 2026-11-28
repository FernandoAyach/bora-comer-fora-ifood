import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

const get = (path: string) => exports.default.fetch(`https://bora.test${path}`);

describe("API", () => {
  it("responde a rota de saúde", async () => {
    const resposta = await get("/api/saude");

    expect(await resposta.json()).toEqual({ status: "ok" });
  });

  it("devolve 404 em JSON para rota inexistente", async () => {
    const resposta = await get("/api/nao-existe");

    expect(resposta.status).toBe(404);
  });
});
