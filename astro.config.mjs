// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import keystatic from "@keystatic/astro";
import tailwindcss from "@tailwindcss/vite";

import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  output: "server",
  adapter: vercel(),
  integrations: [react(), keystatic()],

  vite: {
    plugins: [tailwindcss()],
  },
});
