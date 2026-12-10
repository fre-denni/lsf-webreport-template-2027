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
- **Theme Inheritance (`WRT-01` & `WRT-02`):** The theme follows the visitor's `prefers-color-scheme` (`BaseLayout.astro` sets `data-theme="light"`/`"dark"` on `<html>` before first paint; `light` without JavaScript). Components must inherit tokens automatically without `dark:` prefix overrides. Note: `Semantic → Utilities` placeholder colors are local-only to Figma and must not be used in production UI.

---

## 3. Responsive Layout, Navigation & Media Rules (WRT-05 → WRT-08)

- **Endpoints & Fluidity (`WRT-05`):** Reference endpoints are `360px` (Mobile) and `1512px` (Desktop). Token values automatically adapt at `<= 768px` in `tokens.css`. Stack multi-column grids cleanly on mobile (`grid-cols-1 md:grid-cols-3`) while preserving exact section and reading order.
- **Navigation (`WRT-08`):**
  - Desktop uses the horizontal site header.
  - Mobile (`< 768px`) must use the **Mobile site header** with a **Menu button (Open/Close)** triggering a **right-side drawer** (`Mobile side menu`). Do not simply shrink the desktop navigation bar.
  - The header is fixed (desktop) or sticky (mobile), transparent with `backdrop-blur-header`. It fills with `bg-surface-primary` on hover or focus-within (desktop), or while the drawer is open (mobile).
  - Menu items come from `buildNavigation()`: the fixed `NAVIGATION` plus New Pages.
- **Media Slots (`WRT-06`):** Every image goes through `src/components/atoms/MediaSlot.astro`, using one of the **12 presets** below. The preset fixes the aspect ratio (`aspect-*` tokens in `global.css`) and the fit. The list is defined once as `MediaPreset` in `src/types/report.ts`; `MEDIA_PRESET_OPTIONS` in `keystatic.config.ts` and the spec table in `MediaSlot.astro` must use the same 12 values.

  | Preset (`MediaPreset`) | Ratio | Fit | Use |
  |---|---|---|---|
  | `hero-circle` | 1:1 circle | Fill/Crop (`object-cover`) | Standalone round photo (not the Hero background) |
  | `feature` | 14:11 | Fill/Crop | Feature section photo |
  | `scenario` | 369:208 | Fill/Crop | Scenario card photo |
  | `square` | 1:1 | Fill/Crop | Card / panel photo |
  | `portrait` | 1:1 circle | Fill/Crop | Team portrait |
  | `poster` | 420:593 | Fit (`object-contain`) | Posters, boards |
  | `wide-diagram` | 1000:563 | Fit | Architecture / system diagram |
  | `tall-screen` | 6:13 | Fit | Tall flow / journey diagram |
  | `phone` | 65:141 | Fit | App screen |
  | `embed` | 3:2 | Fit | Video / prototype embed |
  | `presentation` | 352:199 | Fit | Slides |
  | `institution-logo` | 163:120 | Fit | Institution / lab logo |

  - Fill/Crop is for photography only. Fit is for UI screens, diagrams, posters, logos and embeds, where cropping would hide information.
  - Never stretch an image. An empty slot shows a dashed placeholder ("Add media · ratio"); never present it as a final deliverable.
  - The Hero background (`HeroSection.astro`) is not a preset. It is full-bleed `object-cover` with a focal point and the theme-aware `hero-scrim`.
  - The fixed PoliMi logo (`InstitutionSection.astro`) is an inline SVG in a 163:120 frame on `bg-surface-logo`, coloured with `text-icon-primary` so it follows Light/Dark.

---

## 4. Page Routing, Content Structure & Keystatic CMS Integration

### Routing — `src/pages/[...slug].astro` (the only page route)

There are no per-page `.astro` files. One catch-all route resolves every URL, in this order:

1. **Fixed report pages:** `REPORT_PAGES` in `src/config/site.ts` (key, URL slug, page title, Figma template). Each one is a Keystatic **singleton** with the same key:

   | URL | Singleton key | Content file | Figma template | Page title |
   |---|---|---|---|---|
   | `/` | `landing` | `src/content/pages/landing.json` | Landing 1:378 | — (Hero instead) |
   | `/process` | `process` | `src/content/pages/process.json` | Overview 1:387 | Process |
   | `/system/app` | `systemApp` | `src/content/pages/system/app.json` | Application 1:395 | App |
   | `/system/device` | `systemDevice` | `src/content/pages/system/device.json` | Device 1:403 | Device |
   | `/project-outputs` | `projectOutputs` | `src/content/pages/project-outputs.json` | Project outputs 1:410 | Project Outputs |
   | `/credits` | `credits` | `src/content/pages/credits.json` | Credits 1:417 | Credits |

   Their name, URL and template are fixed in code. Students edit only their content.
2. **New Pages:** the `newPages` singleton, stored in `src/content/new-pages.json` (`pages[]`, in list order). `src/lib/pages.ts` builds each URL from `slugify(name)`:
   - `menuPlacement: "top"` → `/<slug>`, added to the menu before Credits.
   - `menuPlacement: "system"` → `/system/<slug>`, added to the System dropdown after App and Device.

   A duplicate name means the first one wins. A list that no longer matches the schema is skipped with a console warning, so the rest of the site keeps working.
3. **Fallbacks:**
   - `/landing` redirects to `/`.
   - A dropdown parent with no page of its own (`/system`) redirects to its first sub-item (`/system/app`).
   - Anything else redirects to `/404`.

**How a page is rendered:**
- Inside `BaseLayout.astro` (header + `<main>` + footer), with the navigation from `buildNavigation()`.
- `PageOpening` (Page title, WRT-07) is always first, using the page name. The exception is the home page, which opens with its Hero.
- Section-based pages go through `SectionRenderer.astro`.
- Credits-template pages go through `CreditsRenderer.astro`, which has a fixed order: Conclusions → Team → Teaching team (fixed) → References → Institution credits (fixed).

### Content structure

**`src/content/settings/site.json`** is the `siteSettings` singleton ("Global variables → Project Details"). Type: `SiteSettings` in `src/types/report.ts`.

```json
{ "figmaFileUrl": "", "wordmark": "WRT26", "people": [{ "name": "…", "email": "…", "portrait": null }] }
```

- `figmaFileUrl`: optional student copy of the Figma file. `src/keystatic/figma-link.ts` (`figmaDevLink()`) points every Keystatic "Figma ↗" link at it, falling back to the template file.
- `wordmark`: the project name, used by the header and the footer's `{projectName}`.
- `people`: one profile each in the Credits Team (portrait, name, email), and listed in the footer's `{students}`.

**`src/content/pages/*.json`** (App and Device in `pages/system/`):
- Section pages: `{ "sections": [{ "discriminant": "<block>", "value": { … } }] }`.
- `credits.json`: `{ "conclusions": { … }, "team": { "heading" }, "references": { … } }`.
- There is no title, slug, template or theme field. All of those are fixed in code.

**Fixed in code (`src/config/site.ts`), not in the CMS:**
- `REPORT_PAGES` and `NAVIGATION`.
- `TEACHING_TEAM` (Figma 1:421) and `INSTITUTION` (Figma 1:423).
- `FOOTER_DEFAULTS`: three lines with the `{currentYear}`, `{projectName}` and `{students}` placeholders, filled in by `BaseLayout`.

**Theme:** always follows `prefers-color-scheme`. An inline script in `BaseLayout` sets `data-theme` before first paint. There is no per-page override and no accent override; colours come only from `/tokens` → `npm run tokens`.

### Storage & deployment

- **Storage switches automatically** in `keystatic.config.ts`; never hard-code it:
  - `npm run dev` → `{ kind: "local" }`.
  - Production build (`import.meta.env.PROD`) and `npm run setup:github` (`astro dev --mode github`) → `{ kind: "github", repo: { owner, name } }` from `PUBLIC_GITHUB_REPO_OWNER` / `PUBLIC_GITHUB_REPO_NAME`.
- **Env schema:** all variables are optional `envField`s in `astro.config.mjs` and documented in `.env.example`. `PUBLIC_*` values are inlined at build time, so a change needs a redeploy.
- **GitHub App creation:** Keystatic only allows it in development (`npm run setup:github`), never on the deployed site.
- **Content files:** the route reads `src/content/**/*.json` at request time via `createReader(process.cwd())`. The adapter must ship them: `vercel({ includeFiles: contentFiles })` (Netlify: `netlify({ includeFiles })`).

### Keystatic schema (`keystatic.config.ts`)

- **Sidebar:** "Global variables" (`siteSettings`), then "Pages" (the six singletons in menu order, then `newPages`).
- **Section blocks (`SECTION_BLOCKS`):** hero, featureSection, wideCta, compactCta, scenariosSection, summaryCardsSection, detailCardsSection, textCardsSection, postersSection, appScreensSection, mediaSection, technologySection, feedbackSection, testingSection, conclusionsSection, teamSection, referencesSection.
  - New Pages use `extraPageBlocks`, which is the same list without `hero`.
  - The Page title, Teaching team and Institution credits are **not** blocks.
- **`figma` helper field:** every block, card and page schema starts with `figmaLink(…)`, a Keystatic field that shows Dev Mode links and stores nothing. `StripFigma<>` in `src/types/sections.ts` removes it from organism prop types.
- **Organism props:** derived from the schema (`SectionProps<K>`, `CreditsContent` in `src/types/sections.ts`), so a schema change that breaks a component fails `npx astro check`.

### Components & sync rules

- **Component folders:**
  - `src/components/atoms/`: Button, Tag, StepBadge, ListItem, NavLink, Wordmark, MenuButton, MediaSlot.
  - `src/components/molecules/`: SectionIntro, FeatureCopy, TextCard, AbstractCard, MediaCard, InfoCard, InfoPanel, AppScreenFrame, ProfileCard.
  - `src/components/organisms/`: one per block, plus the site chrome (SiteHeader, MobileDrawer, SiteFooter) and the non-block organisms (PageOpening, AcknowledgementsSection, InstitutionSection).
  - `src/components/SectionRenderer.astro` and `src/components/CreditsRenderer.astro`.
- **CMS Sync Rule:** whenever a block organism is created or its props change, you MUST update:
  1. The organism `.astro` file in `src/components/organisms/`.
  2. Its block in `SECTION_BLOCKS` (`keystatic.config.ts`), with a `figma: figmaLink(…)` first field.
  3. Its case in `src/components/SectionRenderer.astro`.
  4. Its Code Connect file (`ComponentName.figma.ts`).
- **Adding or renaming a report page** touches three places, which must stay in sync: `REPORT_PAGES` (and `NAVIGATION`) in `src/config/site.ts`, the singleton in `keystatic.config.ts`, and its JSON file in `src/content/pages/`.
- **Icons:** use `@phosphor-icons/react` exclusively for UI icons.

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
