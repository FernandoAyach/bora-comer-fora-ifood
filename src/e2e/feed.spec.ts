import { expect, test } from "@playwright/test";

const PEDIDO_DA_UNIVERSITARIA = "lugar barato pra comer com a galera, uns 40 reais cada";

test("o pedido da Universitária leva ao Entendi assim e ao feed", async ({ page }) => {
  await page.goto("/");

  await page.getByLabel(/sua vontade/i).fill(PEDIDO_DA_UNIVERSITARIA);
  await page.getByRole("button", { name: "Bora!" }).click();

  await expect(page.getByRole("heading", { name: "Entendi assim" })).toBeVisible();
  await expect(page.getByText("até R$ 40 por pessoa")).toBeVisible();
  await expect(page.getByText("sem preferência").first()).toBeVisible();

  const primeira = page.getByRole("article").first();
  await primeira.scrollIntoViewIfNeeded();
  await expect(primeira).toContainText("Pastel do Japonês");
  await expect(primeira).toContainText("R$ 25 por pessoa");
  await expect(primeira).toContainText("Comer Fora");
  await expect(primeira).toContainText("2 por 1");
  await expect(primeira).toContainText("dois pastéis pelo preço de um");
  await expect(page.getByText("dados simulados", { exact: false })).toBeVisible();
});

test("com o LLM falhando, a entrada oferece tentar de novo e guarda o pedido", async ({ page }) => {
  await page.goto("/");

  await page.getByLabel(/sua vontade/i).fill("isto vai dar falha");
  await page.getByRole("button", { name: "Bora!" }).click();

  await expect(page.getByText("Não consegui entender agora.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Tentar de novo" })).toBeVisible();
  await expect(page.getByLabel(/sua vontade/i)).toHaveValue("isto vai dar falha");
});
