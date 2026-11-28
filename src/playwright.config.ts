import { defineConfig, devices } from "@playwright/test";

const url = "http://localhost:4173";

export default defineConfig({
  testDir: "e2e",
  forbidOnly: Boolean(process.env.CI),
  use: { baseURL: url },
  projects: [{ name: "celular", use: { ...devices["Pixel 7"] } }],
  webServer: [
    {
      command: "node e2e/servidor-fake.ts",
      port: 4174,
      reuseExistingServer: !process.env.CI,
    },
    {
      command: "npm run preview -- --port 4173 --strictPort",
      url,
      reuseExistingServer: !process.env.CI,
      env: { E2E: "1", OPENROUTER_API_KEY: "chave-de-teste" },
    },
  ],
});
