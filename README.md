# Web Report Template

A ready-made website for your design project report. You fill it in through a
visual editor (**Keystatic**), with no code required. Every page follows the
course's Figma template, and the site works on phones and desktops in light and
dark mode.

---

## 1. Overview and architecture

Three pieces work together:

```
Figma UI Kit + templates  ──tokens/*.json──▶  Astro + Tailwind v4  ◀──content──  Keystatic CMS
 (design, WRT-00 → 08)        (variables)      (the website code)               (your text & images)
```

- **Figma** is the source of truth. The **UI Kit** page holds the components
  (01 · Atoms → 02 · Molecules → 03 · Organisms) and the rules **WRT-00 →
  WRT-08**: colour and type tokens (WRT-01 → 04), responsive layout (WRT-05),
  media frames (WRT-06), page openings (WRT-07) and navigation (WRT-08). The
  **Template** page shows the six report pages in Light and Dark, on desktop
  (1512 px) and mobile (360 px).
- **Astro + Tailwind v4** turn that design into the website. Figma variables
  are exported to `tokens/` and compiled into CSS variables
  (`npm run tokens`). Components only use **semantic** names such as
  `bg-surface-primary` or `text-text-secondary`, never raw colours. That is
  how one set of components works in both Light and Dark.
- **Keystatic** is the editor you use to fill in the report. Each section you
  add in Keystatic is one Figma organism, and **Code Connect** links every
  Figma component to its code, so Dev Mode shows the matching snippet.

You only need Keystatic to write your report. The rest is there so the site
always matches the design.

---

## 2. Quick start

You need **Node.js 22** or newer ([nodejs.org](https://nodejs.org)).

```bash
npm install      # once, after downloading the project
npm run dev      # starts the site on your computer
```

Then open in your browser:

| What | Address |
|---|---|
| Your report | <http://localhost:4321> |
| The editor (Keystatic) | <http://localhost:4321/keystatic> |

Everything you save in the editor is written to files in `src/content/`, and
the report updates as soon as you reload the page.

To stop the site, press `Ctrl + C` in the terminal.

---

## 3. Editing content and media

Open **<http://localhost:4321/keystatic>**. The dashboard has two groups:

- **Global variables → Project Details**: the project name, the people
  responsible for the project and your Figma file link (see below).
- **Pages**: the six report pages, in menu order, then **New Pages**.

### The six pages

| Page | Address | What goes there |
|---|---|---|
| Landing | `/` | Hero, key features, summary cards, a call to action |
| Process | `/process` | Scenarios, architecture diagram, technology, demo video |
| System · App | `/system/app` | Brand introduction, app screens, user testing |
| System · Device | `/system/device` | Ergonomics, visual details, user feedback |
| Project Outputs | `/project-outputs` | Posters, presentation, prototype video |
| Credits | `/credits` | Conclusions, team, references (+ fixed teaching team and institution) |

These pages are **fixed**: their name, address and template can't be changed,
and you only edit their content. Opening `/system` on its own takes visitors
to the first sub-page (App).

- **Page title.** Every page except Landing starts with its name as the title
  ("Process", "App", …). It is added automatically and always comes first.
- **Credits.** The order is fixed: Conclusions → Team → **Teaching team** →
  References → **Institution credits**. You edit Conclusions and References.
  The **Team** shows one profile (portrait, name, email) for each person in
  **Project Details → People Responsible for the Project**, so add each
  student's portrait there. The Teaching team and the Institution credits
  (Politecnico di Milano logo, "Final Synthesis Lab · Interaction Design
  Bachelor · Politecnico di Milano") are the same for every report and appear
  by themselves.

### Project Details

Open **Keystatic → Global variables → Project Details**.

| Setting | What it does |
|---|---|
| **Your Figma File URL** (optional) | The link of your own copy of the Figma template. All "Figma ↗" links in Keystatic then open your file (see below). |
| **Project Name** | The name in the top-left corner of every page, and in the footer |
| **People Responsible for the Project** | Each student, with their personal email (must be a valid address) and portrait photo. Each person becomes one profile in the Team on Credits and is listed in the footer ("Designed by …"). |

### Figma links (and your own Figma copy)

Every page and every section in Keystatic starts with **Figma ↗** links
(Dev Mode). They open the matching template or component, so you can compare
your content with the design. Cards and panels inside a section link to their
own Figma component too.

By default the links open the course template. To open **your own copy**
instead:

1. In Figma, open the template and choose **Duplicate** (or "Open in Figma"
   from the Community page). Your copy keeps the same component IDs.
2. Copy your file's link from the browser (it looks like
   `https://www.figma.com/design/AbC123…/My-report`).
3. Paste it into **Project Details → Your Figma File URL**, click **Save**,
   then reload Keystatic.

Leave the field empty to go back to the template file.

### New pages

Need an extra page? Open **Pages → New Pages**. It is one list:

- **Add** a page with **Add**, then fill in:
  1. **Page Name**: shown as the page title and as the menu link. The
     address is created from it automatically: "Field Research" →
     `/field-research`. The names of the six report pages are reserved, and
     each name must be unique.
  2. **Where in the Menu**: **Header menu** (a top-level link before
     Credits, at `/field-research`) or **Inside System** (an item in the
     System dropdown after App and Device, at `/system/field-research`).
  3. **Based on Template** (choose once, when you create the page).
     Credits adds the fixed Teaching team and Institution credits.
- **Reorder** pages by dragging them: the menu follows the list order.
- **Delete** a page from its item menu in the list.
- Click **Save** after any change.

New pages always start with their Page title: the full-width Hero
background is only available on Landing.

### Sections

Each page is a list of **sections**: hero, feature, cards, gallery, CTA and so
on. In a page you can:

- **Add** a section with the **+ Add** button under "Page Sections".
- **Reorder** sections by dragging them.
- **Hide parts** of a section with its checkboxes (for example "Show Category
  Tags" or "Show Supporting Body Text").
- **Choose where the image sits** in Feature, Technology and Feedback sections
  ("Media Position: Right / Left"). On phones, everything stacks into one
  column in the order you see in the editor.

Reference numbers (1., 2., 3. …) and scenario numbers (01, 02 …) are added
automatically, so never type them yourself.

### Images and Media Frame Presets (WRT-06)

Every image sits in a **frame with a fixed shape**. Pick the frame with
**"Media Frame Preset"**; the frame never changes shape, whatever image you
upload.

- **Fill / Crop**: the image fills the frame and its edges may be trimmed.
  Use this for photos.
- **Fit Entirely**: the whole image is shown, with empty space around it if
  needed. Use this for anything where cutting would hide information: screens,
  diagrams, posters, logos and videos.

| Preset | Shape | Behaviour | Use it for |
|---|---|---|---|
| Circle | 1:1 circle | Fill / Crop | A standalone round photo |
| Feature Photo | 14:11 | Fill / Crop | Photos beside text |
| Scenario Photo | ≈16:9 | Fill / Crop | Context and scenario photos |
| Square Media | 1:1 | Fill / Crop | Card and panel photos |
| Team Portrait | 1:1 circle | Fill / Crop | Team member photos |
| Poster / Sheet | 420:593 (A-series) | Fit Entirely | Posters and boards |
| Wide Diagram | ≈16:9 | Fit Entirely | Architecture and system diagrams |
| Tall Diagram / Flow | 6:13 | Fit Entirely | Tall flows and user journeys |
| Phone Screen | 65:141 | Fit Entirely | App screenshots, without a phone frame |
| Video or Embed | 3:2 | Fit Entirely | Prototype or demo videos |
| Presentation | ≈16:9 | Fit Entirely | Slides |
| Institution Logo | 163:120 | Fit Entirely | University or lab logos |

Tips:

- **Always fill in "Image Description (Alt Text)"**: one sentence saying what the
  image shows. Screen-reader users rely on it.
- The **Hero background** on the Landing page has no fixed shape: it covers the
  whole hero, and a soft fade keeps the text readable. Use **Focal Point** to
  keep the subject of the photo away from the text.
- An empty frame shows a dashed placeholder ("Add media · 14:11"). Replace every
  placeholder before you hand in. Placeholders are not deliverables.
- Export images at about **2× the size they appear** (for example 1120 × 880 px
  for a Feature Photo). JPG suits photos; PNG suits screens and diagrams.

---

## 4. Theme and colours

- **Light / Dark.** The report follows each visitor's device setting: people
  whose phone or computer is in dark mode see the dark theme, and it switches
  live if they change it. Pages can't override it.
- **Colours come from Figma, not from Keystatic.** There is no colour picker:
  every colour is a Figma variable. To change the palette (for example the
  accent colour):
  1. Edit the variables in your Figma copy (Light and Dark modes).
  2. Export them as JSON and replace the files in the `tokens/` folder.
  3. Run `npm run tokens`. The site picks up the new colours everywhere, in
     both themes, without editing any CSS.
- **Fixed by the template.** The menu (Process · System → App / Device ·
  Project Outputs · Credits, plus your New Pages), the six pages, the Teaching
  team, the Institution credits and the footer are the same for every report
  (`src/config/site.ts`). The footer fills itself in: "Copyright © (this
  year) (Project Name). All rights reserved", "Politecnico di Milano",
  "Designed by (the people in Project Details)".

---

## 5. Deploying online (Vercel or Netlify + GitHub mode)

You don't change any code to go online. Keystatic picks its storage by
itself:

| Where | Command | Keystatic saves to |
|---|---|---|
| Your computer | `npm run dev` | Local files (`src/content/`, `public/images/`) |
| Online (Vercel / Netlify) | automatic | Your **GitHub repository**: each Save is a commit, and the site rebuilds |
| Your computer, one-time setup | `npm run setup:github` | Your GitHub repository (used to create the GitHub App) |

Online, `/keystatic` is protected by **GitHub sign-in**: only people with
write access to your repository (you and the collaborators you invite) can
log in and publish edits. Everyone else only sees the report.

All variables are listed, with comments, in [`.env.example`](.env.example).

### Step 1: Create your repository

On the template's GitHub page click **Use this template → Create a new
repository**, give it a name, then clone it to your computer and run
`npm install`. Commit your report content as usual.

### Step 2: Tell Keystatic your repository

Copy `.env.example` to a new file named `.env` and fill in the first two
lines. For `https://github.com/anna-rossi/my-report`:

```bash
PUBLIC_GITHUB_REPO_OWNER=anna-rossi
PUBLIC_GITHUB_REPO_NAME=my-report
```

### Step 3: Create the Keystatic GitHub App (once, on your computer)

Keystatic only creates the GitHub App from your computer, never from the
live site.

1. Run `npm run setup:github` and open <http://localhost:4321/keystatic>.
2. Click **Log in with GitHub**. The **Keystatic Setup** page opens: click
   **Create GitHub App**, confirm on GitHub, and install the app on your
   repository.
3. Keystatic writes four keys into your `.env`:
   `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`,
   `KEYSTATIC_SECRET` and `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.
4. Stop the server (`Ctrl + C`). Go back to `npm run dev` for everyday local
   work.

> **Never commit `.env`** or share these keys: they give access to your
> repository. `.env` is already in `.gitignore`.

### Step 4a: Deploy on Vercel (already set up)

1. On [vercel.com](https://vercel.com) → **Add New → Project**, import your
   repository. The defaults are correct (`npm run build`).
2. Before deploying, open **Environment Variables** and add **all six**
   variables from your `.env`.
3. Deploy. Your report is live, and the editor is at
   `https://<your-site>.vercel.app/keystatic`.
4. In your GitHub App settings (github.com → Settings → Developer settings →
   GitHub Apps → your app), add the live address to **Callback URL**:
   `https://<your-site>.vercel.app/api/keystatic/github/oauth/callback`.

If you add or change a variable later, **redeploy**: the `PUBLIC_…` values
are built into the site.

### Step 4b: Deploy on Netlify instead

1. Swap the adapter:
   ```bash
   npm uninstall @astrojs/vercel
   npx astro add netlify
   ```
   In `astro.config.mjs`, remove the `vercel` import and use
   `adapter: netlify({ includeFiles: contentFiles })`. Keep `includeFiles`:
   the pages read your content files on the server.
2. On [netlify.com](https://netlify.com) → **Add new site → Import an existing
   project**, choose your repository and keep the build command
   `npm run build`.
3. Add the six environment variables, deploy, and add the callback URL to
   your GitHub App as in Step 4a, with your Netlify address.

From now on, every **Save** in the online editor commits to GitHub and the
site rebuilds within a minute or two. Pull (`git pull`) before you edit on
your computer again, so you have the latest content.

---

## 6. Exporting to Framer

The pages are built so that the **HTML to Framer** Chrome extension can turn
them into editable Framer layers: real stacks and grids, with no hidden
animations.

1. Install **HTML to Framer** from the Chrome Web Store.
2. Open the page you want in Chrome: your live site (section 5) or
   <http://localhost:4321> while `npm run dev` is running.
3. Set the browser window to the layout you want: **desktop (about 1512 px
   wide)**, or **mobile (360 px)** using Chrome DevTools' device toolbar.
4. Run the extension on the page and copy the result, following the
   extension's own instructions.
5. In Framer, paste it onto the canvas (`⌘ V` / `Ctrl V`). Repeat for each page
   and each breakpoint you need.

Good to know:

- Import each page **once per layout** (desktop and mobile), then link them as
  breakpoints in Framer.
- Pick the **theme first**: Framer receives the colours as they appear in the
  browser, which follows your computer's Light / Dark setting. Switch your
  system setting before importing.
- The header is captured in its resting state (transparent with a blur).
  Interactive parts, such as the **System dropdown**, the header fill on
  hover and the **mobile menu drawer**, are captured closed. Rebuild their interactions in Framer if you
  need them.
- Replace every image placeholder in Keystatic **before** importing.

---

## For maintainers

| Task | Command / file |
|---|---|
| Type and template check | `npx astro check` |
| Production build | `npm run build` |
| Rebuild design tokens from the Figma exports in `/tokens` | `npm run tokens` → `src/styles/tokens.css` |
| Token → Tailwind mapping (semantic utilities only) | `src/styles/global.css` |
| CMS schema (sections and fields) | `keystatic.config.ts` |
| Section → component mapping | `src/components/SectionRenderer.astro` |
| Fixed pages, menu, Teaching team, Institution credits, footer | `src/config/site.ts` |
| Page routing · New Pages (URL, menu placement) | `src/pages/[...slug].astro` · `src/lib/pages.ts` |
| Keystatic "Figma ↗" links (`figmaDevLink()`, uses Project Details → Your Figma File URL) | `src/keystatic/figma-link.ts` |
| Figma Code Connect templates | `src/components/**/*.figma.ts` · check with `npx figma connect parse` · publish with `npx figma connect publish` (needs `FIGMA_ACCESS_TOKEN`, and the Figma components must be published to a team library). Their `// url=` lines point to the course template file, not to a student copy. |

Architecture, design-token rules (WRT-01 → WRT-08) and the Figma workflow are
documented in [`AGENTS.md`](AGENTS.md).
