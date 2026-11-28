import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: "./wrangler.jsonc" },
      miniflare: { bindings: { OPENROUTER_API_KEY: "chave-de-teste", OPENROUTER_BASE_URL: "https://fake.openrouter/api/v1" } },
    }),
  ],
  // O primeiro pedido de cada arquivo carrega o Worker inteiro (SDK + zod) e passa de 5 s.
  test: { include: ["test/**/*.test.ts"], testTimeout: 20_000 },
});
