import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: "./wrangler.jsonc" },
      miniflare: {
        bindings: { OPENROUTER_API_KEY: "chave-de-teste", OPENROUTER_BASE_URL: "https://fake.openrouter/api/v1" },
        // Os assets vêm do build do Vite, que os testes de API não rodam: um index.html mínimo basta.
        serviceBindings: { ASSETS: () => new Response("<!doctype html><html><head></head><body></body></html>", { headers: { "content-type": "text/html" } }) },
      },
    }),
  ],
  // O primeiro pedido de cada arquivo carrega o Worker inteiro (SDK + zod) e passa de 5 s.
  test: { include: ["test/**/*.test.ts"], testTimeout: 20_000 },
});
