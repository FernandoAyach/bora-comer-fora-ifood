import { expect, test } from "@playwright/test";

test("do Centro, a distância é medida do GPS", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel(/escreva com suas palavras/i).fill("lugar barato pra comer com a galera");
  await page.getByRole("button", { name: "Bora!" }).click();

  await expect(page.getByRole("article").first()).toContainText("R$ 25 por pessoa · 790 m");
});

test("perto da faculdade, o onde é a UFMS e a distância é medida de lá", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel(/escreva com suas palavras/i).fill("perto da faculdade");
  await page.getByRole("button", { name: "Bora!" }).click();

  await expect(page.getByRole("article").first()).toContainText("4,7 km");
  await page.getByRole("button", { name: /resumo do pedido/i }).click();
  await expect(page.getByRole("dialog", { name: "Resumo do pedido" })).toContainText("UFMS");
});

test.describe("de fora de Campo Grande", () => {
  test.use({ geolocation: { latitude: -23.55, longitude: -46.63 } });

  test("o feed mostra o bairro do lugar, sem distância", async ({ page }) => {
    await page.goto("/");
    await page.getByLabel(/escreva com suas palavras/i).fill("lugar barato pra comer com a galera");
    await page.getByRole("button", { name: "Bora!" }).click();

    const primeira = page.getByRole("article").first();
    await expect(primeira).toContainText("Pastel do Japonês · Centro");
    await expect(primeira.getByText(/por pessoa/)).toHaveText("R$ 25 por pessoa");
  });
});
