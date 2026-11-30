import { expect, test } from "@playwright/test";

test("o Casal pede sábado e só vê lugares abertos no sábado à noite", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel(/escreva com suas palavras/i).fill("sábado, lugar bonito e tranquilo, que aceite criança");
  await page.getByRole("button", { name: "Bora!" }).click();

  await expect(page.getByRole("article")).toHaveCount(3);
  await expect(page.getByRole("main")).not.toContainText("Almoço e Tal");
  await expect(page.getByRole("status")).toHaveText("Abertos sábado, 05/12 às 20:00");

  await page.getByRole("button", { name: /resumo do pedido/i }).click();
  await expect(page.getByRole("dialog", { name: "Resumo do pedido" })).toContainText("sábado à noite");
});

test("a Universitária vê a economia em reais e o aviso quando o benefício não vale", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel(/escreva com suas palavras/i).fill("lugar barato pra comer com a galera, uns 40 reais cada");
  await page.getByRole("button", { name: "Bora!" }).click();

  await expect(page.getByRole("article").first()).toContainText("Você economiza R$ 12,50 · a mesa de 4, R$ 50");
  const botequim = page.getByRole("article").filter({ hasText: "Divino Botequim" });
  await expect(botequim).toContainText("Benefício não vale neste horário");
  await expect(botequim).not.toContainText("Você economiza");
});

test("sem horário no pedido, o feed diz qual horário escolheu e deixa mudar", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel(/escreva com suas palavras/i).fill("cerveja com os amigos, sem hora");
  await page.getByRole("button", { name: "Bora!" }).click();

  await expect(page.getByRole("status")).toContainText("Sem horário: abertos");
  await page.getByRole("status").getByRole("button", { name: /mudar/i }).click();
  await expect(page.getByLabel(/escreva com suas palavras/i)).toBeVisible();
});
