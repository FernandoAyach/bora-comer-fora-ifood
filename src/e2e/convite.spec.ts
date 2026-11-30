import { expect, test, type Locator, type Page } from "@playwright/test";

// O compartilhar mora dentro do "Como usar": abre o desconto da tela, separa e fecha.
async function separar(page: Page, tela: Locator) {
  await tela.getByRole("button", { name: /usar no restaurante/i }).click();
  const comoUsar = page.getByRole("dialog", { name: "Como usar o Comer Fora" });
  await comoUsar.getByRole("button", { name: "Compartilhar com alguém" }).click();
  await comoUsar.getByRole("button", { name: "Fechar" }).click();
}

test("separar 3 lugares, criar o convite e abrir o link sem login", async ({ page, browser }) => {
  await page.goto("/");
  await page.getByLabel(/escreva com suas palavras/i).fill("lugar barato pra comer com a galera, uns 40 reais cada");
  await page.getByRole("button", { name: "Bora!" }).click();

  const telas = page.getByRole("article");
  await expect(telas).toHaveCount(5);
  for (const posicao of [0, 1, 2]) await separar(page, telas.nth(posicao));
  await telas.nth(3).getByRole("button", { name: /usar no restaurante/i }).click();
  const comoUsar = page.getByRole("dialog", { name: "Como usar o Comer Fora" });
  await expect(comoUsar.getByRole("button", { name: "Compartilhar com alguém" })).toBeDisabled();
  await comoUsar.getByRole("button", { name: "Fechar" }).click();

  await page.getByRole("button", { name: "Ver os 3 separados" }).click();
  const separados = page.getByRole("dialog", { name: "Pra compartilhar" });
  await separados.getByRole("button", { name: /^Tirar / }).first().click();
  await expect(separados.getByRole("listitem")).toHaveCount(3); // 2 lugares e 1 vaga
  await separados.getByRole("button", { name: "+ Separar mais um lugar" }).click();
  await separar(page, telas.nth(0));
  await page.getByRole("button", { name: "Ver os 3 separados" }).click();
  await separados.getByRole("button", { name: "Compartilhar 3 benefícios" }).click();
  const plano = page.getByRole("dialog", { name: "Plano do rolê" });
  await expect(plano.getByLabel("Quantas pessoas")).toHaveValue("4");
  await expect(plano.getByLabel("Quando")).toHaveValue("2026-12-04");
  await plano.getByRole("button", { name: "Criar convite" }).click();

  const link = await page.getByRole("dialog", { name: "Convite pronto" }).getByRole("status").textContent();
  expect(link).toMatch(/\/c\/[\w-]+$/);

  // Outro "aparelho": um contexto novo, sem nada do criador.
  const convidado = await (await browser.newContext()).newPage();
  await convidado.goto(link!);
  await expect(convidado.getByText("sexta, 04/12 às 20:00 · 4 pessoas")).toBeVisible();
  await expect(convidado.getByRole("list", { name: "Opções" }).getByRole("listitem")).toHaveText([/Pastel do Japonês/, /Divino Botequim/, /Burger Pub/]);

  await convidado.getByRole("button", { name: "Ver as 3 opções" }).click();
  await expect(convidado.getByRole("article").first()).toBeInViewport();
  await expect(convidado.getByRole("article")).toHaveCount(3);
  await expect(convidado.getByRole("article").first()).toContainText("Rolê no pastel-do-japones");
});

test("um convite inexistente mostra a tela de não encontrado", async ({ page }) => {
  await page.goto("/c/naoexiste");

  await expect(page.getByRole("heading", { name: "Convite não encontrado" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Contar a minha vontade" })).toHaveAttribute("href", "/");
});

test("Comer Fora abre a explicação com o aviso de dados fictícios", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel(/escreva com suas palavras/i).fill("lugar barato pra comer com a galera");
  await page.getByRole("button", { name: "Bora!" }).click();

  await page.getByRole("article").first().getByRole("button", { name: /usar no restaurante/i }).click();
  const tela = page.getByRole("dialog", { name: "Como usar o Comer Fora" });
  await expect(tela).toContainText("Dados fictícios");
  await expect(tela).toContainText("Pastel do Japonês");
  await expect(tela).toContainText("check-in");
});
