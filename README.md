# Web Report Template

A ready-made website for your design project report. You fill it in through a
visual editor (**Keystatic**), with no code required. Every page follows the
course's Figma template, and the site works on phones and desktops in light and
dark mode.

---

## 1. Quick start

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

## 2. Writing your report in Keystatic

Open **<http://localhost:4321/keystatic>**. The dashboard has two groups:

- **Global variables → Project Details**: the project name and the people
  responsible for the project (see section 3).
- **Pages → Report Pages**: one entry per page of your report.

### The six pages

| Page | Address | Keystatic slug | What goes there |
|---|---|---|---|
| Landing | `/` | `landing` | Hero, key features, summary cards, a call to action |
| Process | `/process` | `process` | Scenarios, architecture diagram, technology, demo video |
| System · App | `/system/app` | `system/app` | Brand introduction, app screens, user testing |
| System · Device | `/system/device` | `system/device` | Ergonomics, visual details, user feedback |
| Project Outputs | `/project-outputs` | `project-outputs` | Posters, presentation, prototype video |
| Credits | `/credits` | `credits` | Conclusions, team, acknowledgements, references, institution |

**The slug decides the web address.** A slash creates a sub-page, so
`system/app` is shown at `/system/app`, under **System** in the menu. Opening
`/system` on its own takes visitors to the first sub-page (App).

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

## 3. Project details, colours and theme

Open **Keystatic → Global variables → Project Details**.

| Setting | What it does |
|---|---|
| **Project Name** | The name in the top-left corner of every page |
| **People Responsible for the Project** | Each person responsible for the project, with their personal email. The email must be a valid address. |

Some things are **fixed by the template** and are not edited in Keystatic:

- **Menu and footer.** The menu (Process · System → App / Device · Project
  Outputs · Credits) and the four footer lines are the same for every report.
  They live in `src/config/site.ts`.
- **Colours.** All colours come from the design tokens exported from Figma.
  To change them, export the variables from Figma as JSON, replace the files
  in the `tokens/` folder, and run `npm run tokens`.
- **Light / Dark.** The report follows each visitor's device setting: people
  whose phone or computer is in dark mode see the dark theme. To force one
  theme on a single page, use that page's **Page Theme Override**
  ("Force Light Mode" or "Force Dark Mode").

---

## 4. Putting the report online (Vercel or Netlify)

While you work on your computer, Keystatic saves into local files
(`storage: { kind: "local" }`). Online, there is no local disk to save to, so
Keystatic must save into your **GitHub repository** instead.

### Step 1: Put the project on GitHub

Create a new repository on [github.com](https://github.com) and push this
project to it.

### Step 2: Switch Keystatic to GitHub storage

In `keystatic.config.ts`, replace

```ts
storage: {
  kind: "local",
},
```

with (using your own GitHub user and repository name):

```ts
storage: {
  kind: "github",
  repo: "your-github-user/your-repo-name",
},
```

Run `npm run dev` again and open <http://localhost:4321/keystatic>.
Keystatic will guide you through creating a **GitHub App** and write its keys
to a `.env` file:

- `KEYSTATIC_GITHUB_CLIENT_ID`
- `KEYSTATIC_GITHUB_CLIENT_SECRET`
- `KEYSTATIC_SECRET`
- `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`

> **Never commit `.env`** or share these keys: they give access to your
> repository.

Commit and push the `keystatic.config.ts` change.

### Step 3a: Deploy on Vercel (already set up)

The project already uses the Vercel adapter (`@astrojs/vercel`).

1. Go to [vercel.com](https://vercel.com) → **Add New → Project** and import
   your GitHub repository. The defaults are correct (`npm run build`).
2. In **Settings → Environment Variables**, add the four `KEYSTATIC_…` values
   from your `.env`.
3. Deploy. Your report is live, and the editor is at
   `https://your-site.vercel.app/keystatic`.
4. In your GitHub App settings (github.com → Settings → Developer settings →
   GitHub Apps), add your live address to the **Callback URL** list:
   `https://your-site.vercel.app/api/keystatic/github/oauth/callback`.

### Step 3b: Deploy on Netlify instead

1. Swap the adapter:
   ```bash
   npm uninstall @astrojs/vercel
   npx astro add netlify
   ```
   Then make sure `astro.config.mjs` uses `adapter: netlify()` (the command
   usually does this for you) and that the `vercel` import is gone.
2. On [netlify.com](https://netlify.com) → **Add new site → Import an existing
   project**, choose your repository and keep the build command `npm run build`.
3. Add the four `KEYSTATIC_…` environment variables, deploy, and add the
   callback URL to your GitHub App as in Step 3a (with your Netlify address).

From now on, every time you **Save** in the online editor, Keystatic commits the
change to GitHub and the site rebuilds automatically within a minute or two.

---

## 5. Importing the site into Framer

The pages are built so that the **HTML to Framer** Chrome extension can turn
them into editable Framer layers: real stacks and grids, with no hidden
animations.

1. Install **HTML to Framer** from the Chrome Web Store.
2. Open the page you want in Chrome: your live site (section 4) or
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
  system setting, or force a theme with the page's Page Theme Override.
- Interactive parts, such as the **System dropdown** and the **mobile menu
  drawer**, are captured closed. Rebuild their interactions in Framer if you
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
| Figma Code Connect templates | `src/components/**/*.figma.ts` · check with `npx figma connect parse` · publish with `npx figma connect publish` (needs `FIGMA_ACCESS_TOKEN`, and the Figma components must be published to a team library) |

Architecture, design-token rules (WRT-01 → WRT-08) and the Figma workflow are
documented in [`AGENTS.md`](AGENTS.md).
