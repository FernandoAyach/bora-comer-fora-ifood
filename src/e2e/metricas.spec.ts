import { expect, test, type APIRequestContext } from "@playwright/test";
import type { Metricas } from "../shared/contrato";

// O D1 local guarda os eventos de todos os E2E, então o teste compara antes e depois.
const metricas = async (request: APIRequestContext) => (await (await request.get("/api/metricas")).json()) as Metricas;

test.use({ permissions: ["geolocation", "clipboard-read", "clipboard-write"] });

test("busca, compartilhamento, convidado abrindo e Comer Fora aparecem nas métricas", async ({ page, browser, request }) => {
  const antes = await metricas(request);

  await page.goto("/");
  await page.getByLabel(/escreva com suas palavras/i).fill("lugar barato pra comer com a galera");
  await page.getByRole("button", { name: "Bora!" }).click();
  await page.getByRole("article").first().getByRole("button", { name: /usar no restaurante/i }).click();
  const comoUsar = page.getByRole("dialog", { name: "Como usar o Comer Fora" });
  await comoUsar.getByRole("button", { name: "Compartilhar com alguém" }).click();
  await comoUsar.getByRole("button", { name: "Fechar" }).click();
  await page.getByRole("button", { name: "Ver o separado" }).click();
  await page.getByRole("dialog", { name: "Pra compartilhar" }).getByRole("button", { name: "Compartilhar 1 benefício" }).click();
  await page.getByRole("button", { name: "Criar convite" }).click();
  const convite = page.getByRole("dialog", { name: "Convite pronto" });
  const link = (await convite.getByRole("status").textContent())!;
  await convite.getByRole("button", { name: "Copiar link" }).click();
  await expect(convite.getByRole("button", { name: "Link copiado" })).toBeVisible();

  // O criador abre o próprio convite: não conta como conversão.
  await page.goto(link);
  await expect(page.getByRole("article")).toHaveCount(1);

  const convidado = await (await browser.newContext()).newPage();
  await convidado.goto(link);
  await convidado.getByRole("article").first().getByRole("button", { name: /usar no restaurante/i }).click();
  await expect(convidado.getByRole("dialog", { name: "Como usar o Comer Fora" })).toBeVisible();

  await expect.poll(async () => (await metricas(request)).comerFora.doConvite).toBe(antes.comerFora.doConvite + 1);
  const depois = await metricas(request);
  expect(depois.compartilhamento.sessoesComFeed).toBe(antes.compartilhamento.sessoesComFeed + 1);
  expect(depois.compartilhamento.sessoesQueCompartilharam).toBe(antes.compartilhamento.sessoesQueCompartilharam + 1);
  expect(depois.conversao.convidadosQueAbriram).toBe(antes.conversao.convidadosQueAbriram + 1);
  expect(depois.conversao.convidadosQueSeguiram).toBe(antes.conversao.convidadosQueSeguiram + 1);

  await page.goto("/metricas");
  await expect(page.getByText("Taxa de compartilhamento")).toBeVisible();
  await expect(page.getByText("Amigos por convite (K)")).toBeVisible();
  await expect(page.getByText(`${depois.conversao.convidadosQueSeguiram} de ${depois.conversao.convidadosQueAbriram} convidados`)).toBeVisible();
});
