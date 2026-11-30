import { expect, test } from "@playwright/test";

const PEDIDO_DA_UNIVERSITARIA = "lugar barato pra comer com a galera, uns 40 reais cada";

test("o pedido da Universitária leva ao Resumo do pedido e ao feed", async ({ page }) => {
  await page.goto("/");

  await page.getByLabel(/escreva com suas palavras/i).fill(PEDIDO_DA_UNIVERSITARIA);
  await page.getByRole("button", { name: "Bora!" }).click();

  const primeira = page.getByRole("article").first();
  await expect(primeira).toContainText("Pastel do Japonês");
  await expect(primeira).toContainText("R$ 25 por pessoa");
  await expect(primeira).toContainText("Comer Fora");
  await expect(primeira).toContainText("2 por 1");
  await expect(primeira).toContainText("dois pastéis pelo preço de um");
  await expect(page.getByText("dados simulados", { exact: false })).toBeVisible();

  await page.getByRole("button", { name: /resumo do pedido/i }).click();
  const gaveta = page.getByRole("dialog", { name: "Resumo do pedido" });
  await expect(gaveta).toContainText("até R$ 40 por pessoa");
  await expect(gaveta).toContainText("sem preferência");

  await gaveta.getByRole("button", { name: "Mudar o pedido" }).click();
  await expect(page.getByLabel(/escreva com suas palavras/i)).toHaveValue(PEDIDO_DA_UNIVERSITARIA);
});

test.describe("no computador", () => {
  test.use({ viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false });

  test("um momento em linha leva ao feed com a foto ao lado do texto", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: /com os amigos/i }).click();
    await page.getByRole("button", { name: "Bora!" }).click();

    const primeira = page.getByRole("article").first();
    await expect(primeira).toContainText("01 / 05");
    await expect(primeira).toContainText("Benefício iFood Comer Fora");
  });
});

test("com o LLM falhando, a entrada oferece tentar de novo e guarda o pedido", async ({ page }) => {
  await page.goto("/");

  await page.getByLabel(/escreva com suas palavras/i).fill("isto vai dar falha");
  await page.getByRole("button", { name: "Bora!" }).click();

  await expect(page.getByText("Não consegui entender agora.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Tentar de novo" })).toBeVisible();
  await expect(page.getByLabel(/escreva com suas palavras/i)).toHaveValue("isto vai dar falha");
});
