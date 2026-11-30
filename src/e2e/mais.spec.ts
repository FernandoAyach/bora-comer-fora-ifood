import { expect, test } from "@playwright/test";

test("mostrar mais acrescenta opções novas sem repetir e avisa quando acabam", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel(/escreva com suas palavras/i).fill("opções demais");
  await page.getByRole("button", { name: "Bora!" }).click();

  const telas = page.getByRole("article");
  await expect(telas).toHaveCount(8);

  await page.getByRole("button", { name: "Mostrar mais 8" }).click();
  await expect(telas).toHaveCount(12);
  const nomes = await Promise.all((await telas.all()).map((tela) => tela.getAttribute("aria-label")));
  expect(new Set(nomes).size).toBe(12);

  await page.getByRole("button", { name: "Mostrar mais 8" }).click();
  await expect(page.getByRole("heading", { name: "Acabaram as opções abertas" })).toBeVisible();
  await expect(telas).toHaveCount(12);
});
