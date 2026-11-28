import { cloudflare } from "@cloudflare/vite-plugin";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// No E2E, o Worker conversa com o fake do OpenRouter (e2e/servidor-fake.ts).
const VARS_DO_E2E = { OPENROUTER_BASE_URL: "http://localhost:4174/api/v1" };

export default defineConfig({
  plugins: [
    react(),
    cloudflare({ config: process.env.E2E ? (worker) => ({ vars: { ...worker.vars, ...VARS_DO_E2E } }) : undefined }),
  ],
});
