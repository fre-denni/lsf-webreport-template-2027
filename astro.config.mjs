// @ts-check
import { defineConfig, envField } from "astro/config";

import react from "@astrojs/react";
import keystatic from "@keystatic/astro";
import tailwindcss from "@tailwindcss/vite";

import vercel from "@astrojs/vercel";
import { readdirSync } from "node:fs";

// Pages read Keystatic content (src/content/**/*.json) from disk at request
// time, so the Vercel function must ship those files with it.
const contentFiles = readdirSync("src/content", { recursive: true })
  .map(String)
  .filter((file) => file.endsWith(".json"))
  .map((file) => `src/content/${file}`);

// https://astro.build/config
export default defineConfig({
  output: "server",
  adapter: vercel({ includeFiles: contentFiles }),
  env: {
    schema: {
      KEYSTATIC_GITHUB_CLIENT_ID: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      KEYSTATIC_GITHUB_CLIENT_SECRET: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      KEYSTATIC_SECRET: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      PUBLIC_KEYSTATIC_GITHUB_APP_SLUG: envField.string({
        context: 'client',
        access: 'public',
        optional: true,
      }),
      // Keystatic GitHub storage (keystatic.config.ts): your repository.
      PUBLIC_GITHUB_REPO_OWNER: envField.string({
        context: 'client',
        access: 'public',
        optional: true,
      }),
      PUBLIC_GITHUB_REPO_NAME: envField.string({
        context: 'client',
        access: 'public',
        optional: true,
      }),
    },
  },
  integrations: [react(), keystatic()],

  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      exclude: ['@keystatic/astro'],
    }
  },
});
