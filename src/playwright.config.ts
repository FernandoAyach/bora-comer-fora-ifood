import { defineConfig, devices } from "@playwright/test";

const url = "http://localhost:4173";

export default defineConfig({
  testDir: "e2e",
  forbidOnly: Boolean(process.env.CI),
  // GPS no Centro de Campo Grande; e2e/onde.spec.ts testa de fora.
  use: { baseURL: url, geolocation: { latitude: -20.4636, longitude: -54.6155 }, permissions: ["geolocation"] },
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
      env: { CLOUDFLARE_ENV: "e2e", OPENROUTER_API_KEY: "chave-de-teste" },
    },
  ],
});
