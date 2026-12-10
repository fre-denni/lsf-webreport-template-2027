Implement or update the Organism component specified by `$ARGUMENTS`.

Follow these exact steps:
1. Read `@AGENTS.md`, `@src/styles/global.css`, `@keystatic.config.ts`, and `@src/types/report.ts`.
2. Inspect the corresponding component and live variables on Figma (`fileKey: 3s63eWot7dAS0x5yJDQZ4A`) via the `figma` MCP server, following `WRT-00` through `WRT-08`.
3. Create or update `src/components/organisms/$ARGUMENTS.astro` using:
   - Semantic Tailwind v4 tokens (`bg-surface-*`, `text-text-*`, `py-section-*`, `gap-*`)
   - `@src/components/atoms/MediaSlot.astro` for any media slots (`WRT-06`)
   - `@phosphor-icons/react` for icons
   - Clean Flexbox/Grid layouts with explicit `gap` tokens and no `opacity: 0` initial states (for HTML-to-Framer compatibility).
4. Verify that `$ARGUMENTS` is properly mapped in `src/components/SectionRenderer.astro` and matches its block schema in `keystatic.config.ts`.
5. Run `npx astro check` and output the Handoff Trace.