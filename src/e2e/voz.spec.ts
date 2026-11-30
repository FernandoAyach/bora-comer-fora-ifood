import { expect, test } from "@playwright/test";

// O E2E não simula microfone: um reconhecedor falso entrega a frase. A voz real fica no roteiro manual.
const FALA_DO_HOME_OFFICE = "almoço rápido perto de casa agora";

test("falar a vontade preenche o campo e busca sozinho", async ({ page }) => {
  await page.addInitScript((fala) => {
    // Sem campos de classe: o Playwright serializa esta função e um helper do transpilador não iria junto.
    function ReconhecedorFalso(this: { onresult?: (evento: unknown) => void; onend?: () => void; start: () => void; stop: () => void }) {
      this.start = () =>
        setTimeout(() => {
          this.onresult?.({ results: [[{ transcript: fala }]] });
          this.onend?.();
        }, 300);
      this.stop = () => {};
    }
    Object.assign(globalThis, { SpeechRecognition: ReconhecedorFalso, webkitSpeechRecognition: ReconhecedorFalso });
  }, FALA_DO_HOME_OFFICE);
  await page.goto("/");

  await page.getByRole("button", { name: "Falar a vontade" }).click();
  await expect(page.getByRole("button", { name: "Parar de ouvir" })).toBeVisible();

  await expect(page.getByRole("article").first()).toBeVisible();
  await page.getByRole("button", { name: /resumo do pedido/i }).click();
  await page.getByRole("dialog", { name: "Resumo do pedido" }).getByRole("button", { name: "Mudar o pedido" }).click();
  await expect(page.getByLabel(/escreva com suas palavras/i)).toHaveValue(FALA_DO_HOME_OFFICE);
});

test("sem suporte a voz, o botão de falar não aparece", async ({ page }) => {
  await page.addInitScript(() => {
    Object.assign(globalThis, { SpeechRecognition: undefined, webkitSpeechRecognition: undefined });
  });
  await page.goto("/");

  await expect(page.getByRole("button", { name: "Bora!" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Falar a vontade" })).toHaveCount(0);
});
