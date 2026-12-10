# CLAUDE.md — Claude Code Project Instructions

Always read and follow @AGENTS.md as the primary architectural and Figma MCP specification.

## Project Commands & Environment
- **Dev server & Keystatic CMS:** `npm run dev` (CMS available at `http://localhost:4321/keystatic`)
- **Compile Design Tokens:** `npm run tokens` (runs `build-tokens.mjs` via Style Dictionary v4 from `/tokens/*.json` into `src/styles/tokens.css`)
- **Type & Astro Validation:** `npx astro check`
- **Figma Code Connect Publish:** `npx figma connect publish`

## Key Project Files
- Design System & MCP Rules: @AGENTS.md
- Token Mapping (Tailwind v4 `@theme`): @src/styles/global.css
- CMS Schema & Blocks: @keystatic.config.ts
- Block Renderer: @src/components/SectionRenderer.astro
- Shared Types & Media Presets: @src/types/report.ts

## Claude Code Workflow Rules
1. **Verify Before Finishing:** After creating or editing any `.astro`, `.tsx`, or `.ts` file, always run `npx astro check` via Bash to verify zero type or template errors.
2. **Atomic & CMS Sync:** Never create an Organism in `src/components/organisms/` without checking that its `Props` match `keystatic.config.ts` and that it is registered in `src/components/SectionRenderer.astro`.
3. **Strict Token Discipline:** Never use raw hex colors, arbitrary pixel values, or `--primitives-*` variables. Always use semantic utilities from `src/styles/global.css` (`bg-surface-*`, `text-text-*`, `py-section-*`, `gap-cards-*`).
4. **Handoff Trace:** End every implementation task with the required trace (Template/Node referenced, Components & Semantic Tokens used, `WRT-*` rules applied).