# AGENTS.md — Web Report Template Architecture & Design System Guide

This repository is a multi-page design-report template built with **Astro**, **React**, **TypeScript**, **Tailwind CSS v4**, **Style Dictionary**, **Keystatic CMS**, and **Figma Code Connect**. It is designed to be edited via CMS (No-Code), extended via Figma MCP (AI-Assisted), and exported cleanly to **Framer** via the _HTML to Framer_ plugin.

---

## Development with Astro

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## 1. Source of Truth & Figma MCP Protocol

- **Figma File Key:** `3s63eWot7dAS0x5yJDQZ4A`
- **Node ID Format:** Convert URL format `1-378` to colon-delimited `1:378` when querying Figma MCP.
- **First Step on Any Figma Task:**
  1. Identify the requested deliverable, page type (`Landing`, `Overview`, `Application`, `Device`, `Project outputs`, `Credits`), theme (`Light` / `Dark`), and viewport (`Desktop · 1512 px` / `Mobile · 360 px`).
  2. Inspect the `WRT-00` rules index on the **UI Kit** page in Figma before implementing or extending components.
  3. Follow the Figma hierarchy strictly:
     - **01 · Atoms:** Brand, navigation, buttons, badges, list items, proportional media slots.
     - **02 · Molecules:** Copy blocks, cards, profiles, app screens, panels.
     - **03 · Organisms:** Page openings, site chrome (Desktop header / Mobile drawer), CTAs, collections, media, content sections, credits.
     - **04 · Utilities:** Prototype section slots for composing full-width organisms.
- **Conflict Resolution:** If a written rule and live Figma design/variables disagree, report the mismatch explicitly instead of silently guessing or hard-coding values. Treat unverified bindings or prototype interactions as unverified and ask before inventing behavior.

---

## 2. Design Tokens & Styling Rules (WRT-01 → WRT-04)

- **Pipeline:** Figma JSON exports live in `/tokens/`. Running `npm run tokens` compiles them via `build-tokens.mjs` (Style Dictionary v4) into `src/styles/tokens.css`, which is mapped to Tailwind v4 utilities in `src/styles/global.css`.
- **Never Hard-Code Values:** Never use raw hex codes, arbitrary pixel values (`p-[37px]`), or palette primitives (`--color-indigo-600-base`) directly in components. Always use **semantic Tailwind tokens** defined in `src/styles/global.css`:
  - **Surfaces:** `bg-surface-canvas`, `bg-surface-primary`, `bg-surface-secondary`, `bg-surface-tinted`, `bg-surface-feature`, `bg-surface-accent`, `bg-surface-logo`
  - **Text:** `text-text-primary`, `text-text-secondary`, `text-text-supporting`, `text-text-muted`, `text-text-accent`, `text-text-inverse`, `text-text-badge`, `text-text-guidance`, `text-text-on-feature`
  - **Borders & Media:** `border-border-canvas`, `border-border-subtle`, `border-border-placeholder`, `bg-media-primary`, `bg-media-secondary`, `bg-media-neutral`, `bg-media-embed`
  - **Typography:** `text-display`, `text-page-title`, `text-cta`, `text-featured`, `text-section`, `text-subsection`, `text-navigation`, `text-body-intro`, `text-body-lead`, `text-body`, `text-body-compact`, `text-card-title`, `text-badge`
  - **Spacing:** `px-page-gutter`, `py-section-96` (and variants `48`, `64`, `80`, `112`, `144`, `176`, `224`), `p-card-32`, `p-panel-24`, `gap-stack-108`, `gap-section-gap-40`, `gap-cards-32`
- **Theme Inheritance (`WRT-01` & `WRT-02`):** `Light` is the default. `Dark` is activated via `data-theme="dark"` on the `<html>` root. Components must inherit tokens automatically without `dark:` prefix overrides. Note: `Semantic → Utilities` placeholder colors are local-only to Figma and must not be used in production UI.

---

## 3. Responsive Layout, Navigation & Media Rules (WRT-05 → WRT-08)

- **Endpoints & Fluidity (`WRT-05`):** Reference endpoints are `360px` (Mobile) and `1512px` (Desktop). Token values automatically adapt at `<= 768px` in `tokens.css`. Stack multi-column grids cleanly on mobile (`grid-cols-1 md:grid-cols-3`) while preserving exact section and reading order.
- **Navigation (`WRT-08`):**
  - Desktop uses the horizontal site header.
  - Mobile (`< 768px`) must use the **Mobile site header** with a **Menu button (Open/Close)** triggering a **right-side drawer** (`Mobile side menu`). Do not simply shrink the desktop navigation bar.
- **Media Slots (`WRT-06`):**
  - Preserve aspect-ratio containers for media slots.
  - Use `object-cover` (Fill/Crop) for photography and lifestyle renders.
  - Use `object-contain` (Fit) for UI screens, technical diagrams, posters, logos, and embeds where cropping hides critical information.
  - Never stretch images or claim placeholder assets represent final student deliverables.

---

## 4. Multi-Page Architecture & Keystatic CMS Integration

The template supports the 6 core report pages defined in the Figma Template Map:

1. `index.astro` (**Landing**): Hero, feature sections, summary cards, prominent CTA.
2. `overview.astro` (**Overview**): Scenarios, architecture, technology, demo media.
3. `application.astro` (**Application**): Brand introduction, app screens, testing, compact CTA.
4. `device.astro` (**Device**): Ergonomics, visual details, feedback.
5. `outputs.astro` (**Project outputs**): Posters, presentation, prototype media.
6. `credits.astro` (**Credits**): Conclusions, team, acknowledgements, references, institutions.

- **Component Organization:**
  - `src/components/atoms/` — Badges, Buttons, MediaSlot, Logo
  - `src/components/molecules/` — CopyBlock, InfoCard, ProfileCard, AppScreenFrame, Panel
  - `src/components/organisms/` — SiteHeader, MobileDrawer, PageOpening, HeroSection, TextMediaSection, CardsGridSection, ProcessStepsSection, GallerySection, CtaBannerSection, CreditsSection, SiteFooter
  - `src/components/SectionRenderer.astro` — Maps Keystatic `fields.blocks` discriminants to Organism components.
- **CMS Sync Rule:** Whenever a new Organism is created or its props change, you MUST update:
  1. The Organism `.astro` file in `src/components/organisms/`
  2. Its schema block in `keystatic.config.ts`
  3. Its case mapping in `src/components/SectionRenderer.astro`
  4. Its Figma Code Connect file (`ComponentName.figma.ts`) if linked to Figma.
- **Icons:** Use `@phosphor-icons/react` exclusively for UI icons.

---

## 5. HTML-to-Framer Export Compatibility Rules

All rendered HTML/CSS must import cleanly into Framer via the _HTML to Framer_ Chrome extension:

- **Layout Primitives:** Always use explicit `display: flex` (`flex`, `flex-col`, `flex-row`) or `display: grid` (`grid`) with explicit `gap-*` classes so Framer converts them into native Stacks and Grids.
- **No Hidden Initial States:** Never set `opacity: 0` or off-screen `transform` initial states for scroll-reveal animations; the Framer importer captures the static DOM snapshot and will import hidden elements as invisible.
- **Flat DOM:** Avoid unnecessary wrapper `<div>` elements around text or images.

---

## 6. Agent Execution & Handoff Checklist

Before completing any implementation or modification task:

1. **Plan from Reference:** Identify the target page type, theme mode, and applicable `WRT-*` rules.
2. **Reuse First:** Check `src/components/atoms`, `molecules`, and `organisms` before creating new files.
3. **Validate:** Verify Light/Dark token inheritance, Desktop (`1512px`) and Mobile (`360px`) stacking, media fit/cover ratios, and accessible labels (`aria-label`, `aria-expanded` on the mobile menu drawer).
4. **Leave a Trace:** In your final response, explicitly cite the template page, reused components/tokens, applicable `WRT-*` rules, and any intentional exceptions.
