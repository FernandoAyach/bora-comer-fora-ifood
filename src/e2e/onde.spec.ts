import { expect, test } from "@playwright/test";

test("do Centro, a distância é medida do GPS e Como chegar abre a rota a pé", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel(/sua vontade/i).fill("lugar barato pra comer com a galera");
  await page.getByRole("button", { name: "Bora!" }).click();

  const primeira = page.getByRole("article").first();
  await expect(primeira).toContainText("R$ 25 por pessoa · 790 m");
  const rota = primeira.getByRole("link", { name: "Como chegar" });
  await expect(rota).toHaveAttribute("href", /google\.com\/maps\/dir\/.*travelmode=walking.*Pastel/);
});

test("perto da faculdade, o onde é a UFMS e a distância é medida de lá", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel(/sua vontade/i).fill("perto da faculdade");
  await page.getByRole("button", { name: "Bora!" }).click();

  await expect(page.getByRole("article").first()).toContainText("4,7 km");
  await page.getByRole("button", { name: /entendi assim/i }).click();
  await expect(page.getByRole("dialog", { name: "Entendi assim" })).toContainText("UFMS");
});

test.describe("de fora de Campo Grande", () => {
  test.use({ geolocation: { latitude: -23.55, longitude: -46.63 } });

  test("o seletor aparece e as distâncias mudam com o bairro", async ({ page }) => {
    await page.goto("/");
    await page.getByLabel(/sua vontade/i).fill("lugar barato pra comer com a galera");
    await page.getByRole("button", { name: "Bora!" }).click();

    await expect(page.getByText(/não achei você em campo grande/i)).toBeVisible();
    await page.getByLabel("Saindo de").selectOption("UFMS");
    await page.getByRole("button", { name: "Bora!" }).click();
    await expect(page.getByRole("article").first()).toContainText("4,7 km");

    await page.reload();
    await expect(page.getByLabel("Saindo de")).toHaveValue("UFMS");
    await page.getByLabel(/sua vontade/i).fill("lugar barato pra comer com a galera");
    await page.getByLabel("Saindo de").selectOption("Centro");
    await page.getByRole("button", { name: "Bora!" }).click();
    await expect(page.getByRole("article").first()).toContainText("790 m");
  });
});
