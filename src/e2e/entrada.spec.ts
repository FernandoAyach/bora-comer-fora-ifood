import { expect, test } from "@playwright/test";

test("a entrada convida a contar a vontade e avisa que os dados são simulados", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: /qual é a vontade de hoje/i })).toBeVisible();
  await expect(page.getByText(/dados simulados/i)).toBeVisible();

  await page.getByRole("button", { name: /com os amigos/i }).click();

  await expect(page.getByLabel(/sua vontade/i)).toHaveValue(/sair com meus amigos/i);
});

test("o baralho troca de momento pelas setas do teclado", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: /com os amigos/i }).focus();
  await page.keyboard.press("ArrowRight");

  await expect(page.getByRole("button", { name: /encontro a dois/i })).toBeVisible();
  await expect(page.getByText("2/4")).toBeVisible();
});
