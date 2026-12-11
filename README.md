# Web Report Template

A ready-made website for your design project report. You fill it in through a visual editor (**Keystatic**)—no coding required. Every page matches the course Figma template and works automatically on desktop and mobile in both Light and Dark mode.

### Your workflow in 4 steps
1. **Duplicate the Figma file** from the Community to design your visuals and export assets.
2. **Create your GitHub repository** from this template and run it locally (`npm install` → `npm run dev`).
3. **Fill in your report** at `http://localhost:4321/keystatic` (text, images, and extra pages).
4. **Publish online** on Vercel or Netlify (or export directly into **Framer**).

---

## 1. How it works


```

Figma UI Kit & Templates   ──▶   Your Website (Astro)   ◀──   Keystatic Editor
(design & assets)               (live web report)            (your text & media)

```

- **Figma** is your visual reference. Every section in the website corresponds to a component in the Figma **UI Kit** (`01 · Atoms` → `02 · Molecules` → `03 · Organisms`), and each Keystatic block includes direct **Figma ↗** links so you can inspect the exact layout in Dev Mode.
- **Keystatic** is the visual CMS you use to build your report. You add sections, upload images, and reorder blocks—no HTML or CSS editing needed.
- **Astro + Tailwind** render your content into a fast, responsive site that adapts automatically to Light and Dark mode.

---

## 2. Quick start (on your computer)

You need **Node.js 22** or newer ([nodejs.org](https://nodejs.org)). Open a terminal inside the project folder and run:

```bash
npm install      # once, after cloning the project
npm run dev      # starts the local website and editor

```

Open these two addresses in your browser:

| What | Address |
| --- | --- |
| **Your report (preview)** | [http://localhost:4321](http://localhost:4321) |
| **The editor (Keystatic)** | [http://localhost:4321/keystatic](http://localhost:4321/keystatic) |

Everything you save in Keystatic is written directly into `src/content/` and `public/images/`. Reload the preview tab to see your updates immediately. To stop the server, press `Ctrl + C` in the terminal.

---

## 3. Editing content and media

Open **[http://localhost:4321/keystatic](http://localhost:4321/keystatic)** (or your own localhost). The sidebar has two main areas:

* **Global variables → Project Details**: project title, team members, and your Figma file URL.
* **Pages**: the six core report pages, followed by **New Pages** if you need extra ones.

### The six core pages

| Page | URL | Purpose |
| --- | --- | --- |
| **Landing** | `/` | Full-bleed Hero, key features, summary cards, and call to action |
| **Process** | `/process` | User scenarios, system architecture diagram, technology, demo video |
| **System · App** | `/system/app` | Brand introduction, app screens, and user testing |
| **System · Device** | `/system/device` | Hardware ergonomics, visual details, and user feedback |
| **Project Outputs** | `/project-outputs` | Posters, presentation slides, and prototype video |
| **Credits** | `/credits` | Conclusions, team profiles, references, plus fixed course credits |

Opening `/system` automatically redirects visitors to `/system/app`.

* **Automatic page headers:** Every page except *Landing* automatically opens with its page title (`Process`, `App`, etc.).
* **Credits order:** Fixed as *Conclusions → Team → Teaching team → References → Institution credits*. You edit *Conclusions* and *References*; **Team** is generated automatically from the people you add in **Project Details**; *Teaching team* and *Institution credits* (Politecnico di Milano) are built into the template.

### Project Details (set this up first)

Open **Keystatic → Global variables → Project Details**:

| Setting | What it does |
| --- | --- |
| **Project Name** | Appears in the top-left header and in the footer of every page. |
| **People Responsible for the Project** | Add each student's name, valid email address, and portrait photo. Populates the **Team** grid on *Credits* and the *"Designed by…"* line in the footer. |
| **Your Figma File URL** *(optional)* | Paste the URL of your duplicated Figma file so every **Figma ↗** link in Keystatic opens your own copy instead of the master template. |

### Linking your duplicated Figma file

Every page and section in Keystatic includes **Figma ↗** links that open the corresponding frame in Dev Mode:

1. Open the course Figma template and click **Duplicate** (or **Open in Figma** from the Community page).
2. Copy your duplicated file's URL from the browser (e.g., `https://www.figma.com/design/AbC123…/My-report`).
3. Paste it into **Project Details → Your Figma File URL**, click **Save**, and reload Keystatic.

Leave the field empty to keep pointing to the original Community file.

### Adding new pages

Need an extra section in your navigation? Open **Pages → New Pages → Add**:

1. **Page Name**: sets both the page title and the URL slug (e.g., `Field Research` → `/field-research`). Do not reuse the names of the six core pages.
2. **Where in the Menu**: place it in the **Header menu** (before *Credits*) or **Inside System** (in the *System* dropdown after *App* and *Device*, at `/system/<slug>`).
3. **Based on Template**: choose a layout structure once upon creation.

Drag items in the list to reorder menu links, and click **Save**. *(Note: the full-bleed Hero section is exclusive to the Landing page.)*

### Working with sections

Inside any page, you can:

* Add blocks via **+ Add** under *Page Sections* and **drag** them to reorder.
* Toggle optional elements via checkboxes (such as *Show Category Tags* or *Show Supporting Body Text*).
* Switch **Media Position** (`Right` / `Left`) in *Feature*, *Technology*, and *Feedback* sections. On mobile screens (`360 px`), all blocks stack cleanly into a single column.
* **Do not type list numbers manually**: scenario numbers (`01`, `02`…) and reference numbers (`1.`, `2.`…) are generated automatically.

### Images and Media Frame Presets (WRT-06)

Every media slot uses a fixed aspect ratio chosen via **Media Frame Preset**:

* **Fill / Crop**: fills the frame edge-to-edge (may crop edges). Best for **photos**.
* **Fit Entirely**: shows the complete asset without cropping. Best for **UI screens, diagrams, posters, logos, and videos**.

| Preset | Aspect Ratio | Behaviour | Best used for |
| --- | --- | --- | --- |
| **Circle** | 1:1 circle | Fill / Crop | Standalone circular photo |
| **Feature Photo** | 14:11 | Fill / Crop | Photos paired beside text |
| **Scenario Photo** | ≈16:9 | Fill / Crop | Context and usage scenarios |
| **Square Media** | 1:1 | Fill / Crop | Card and panel photography |
| **Team Portrait** | 1:1 circle | Fill / Crop | Student portraits in *Project Details* |
| **Poster / Sheet** | 420:593 (A-series) | Fit Entirely | Exhibition posters and boards |
| **Wide Diagram** | ≈16:9 | Fit Entirely | System architecture and flow diagrams |
| **Tall Diagram / Flow** | 6:13 | Fit Entirely | Vertical user journeys and flows |
| **Phone Screen** | 65:141 | Fit Entirely | Mobile app screenshots (no device bezel) |
| **Video or Embed** | 3:2 | Fit Entirely | Prototype or demo videos |
| **Presentation** | ≈16:9 | Fit Entirely | Slide decks |
| **Institution Logo** | 163:120 | Fit Entirely | University or partner logos |

**Media best practices:**

* **Always write Alt Text** (*Image Description*): one clear sentence describing the visual for accessibility.
* **Landing Hero background:** uses full-bleed cover framing with a readability fade. Adjust **Focal Point** so the key subject stays clear of the headline.
* **Export at 2× resolution** (e.g., `1120 × 880 px` for a *Feature Photo*). Use `.jpg` for photos and `.png` for UI screens and diagrams.
* **Remove all placeholders** (`Add media · 14:11`) before final submission.

---

## 4. Theme, colours, and navigation

* **Automatic Light & Dark Mode:** The website automatically matches each visitor's system preference and updates live if they switch modes.
* **Updating colours via Figma Variables:** There is no colour picker in Keystatic because all colours come from semantic design tokens (`bg-surface-*`, `text-text-*`). To customize the palette (such as the accent colour):
1. Edit the variables in your Figma copy (both *Light* and *Dark* modes).
2. Export the variable JSON files into the `tokens/` folder.
3. Run `npm run tokens` to regenerate `src/styles/tokens.css`.


* **Template-controlled chrome:** The main navigation structure, fixed credits, and footer copyright line are managed centrally in `src/config/site.ts`.

---

## 5. Deploying online (Vercel or Netlify + GitHub mode)

You do not need to edit `keystatic.config.ts` to go live. Keystatic switches storage modes automatically:

| Environment | Command | Where Keystatic saves |
| --- | --- | --- |
| **Local development** | `npm run dev` | Local files (`src/content/`, `public/images/`) |
| **One-time GitHub App setup** | `npm run setup:github` | Your GitHub repo (creates the OAuth app locally) |
| **Live site (Vercel / Netlify)** | Automatic in production | Your **GitHub repository** (each Save creates a commit and triggers a rebuild) |

> **Security:** Once deployed online, `/keystatic` is protected by **GitHub OAuth**. Visitors can read the report publicly, while **only repository collaborators with write access** can sign in to `/keystatic` and publish changes.

All environment variables are documented in [`.env.example`](https://www.google.com/search?q=.env.example).

### Step 1: Create your repository from the template

On the template's GitHub page, click **Use this template → Create a new repository**, clone it to your computer, and run `npm install`.

### Step 2: Create your local `.env` file

In your project root, duplicate `.env.example` into a new file named `.env` (in terminal: `cp .env.example .env`) and fill in your GitHub username/organization and repository name (for example, for `https://github.com/anna-rossi/my-report`):

```env
PUBLIC_GITHUB_REPO_OWNER=anna-rossi
PUBLIC_GITHUB_REPO_NAME=my-report

```

### Step 3: Create the Keystatic GitHub App (one-time local step)

Keystatic only allows creating the GitHub App from your local machine, never from a deployed URL:

1. Run `npm run setup:github` and open [http://localhost:4321/keystatic](http://localhost:4321/keystatic).
2. Click **Log in with GitHub**. On the **Keystatic Setup** screen, click **Create GitHub App**, confirm on GitHub, and install it on your repository.
3. Keystatic automatically writes the remaining four credentials into your `.env`:
* `KEYSTATIC_GITHUB_CLIENT_ID`
* `KEYSTATIC_GITHUB_CLIENT_SECRET`
* `KEYSTATIC_SECRET`
* `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`


4. Stop the setup server (`Ctrl + C`). Use standard `npm run dev` for normal local editing.

> **Never commit `.env**` to GitHub—it contains private repository credentials and is already ignored by `.gitignore`.

### Step 4a: Deploy on Vercel (recommended — pre-configured)

1. Go to [vercel.com](https://vercel.com) → **Add New → Project** and import your GitHub repository.
2. Open **Environment Variables** before clicking Deploy and paste **all six variables** from your `.env` file.
3. Click **Deploy**. Your live editor will be at `https://<your-site>.vercel.app/keystatic`.
4. Open your GitHub App settings on GitHub (*Settings → Developer settings → GitHub Apps → your app*) and add this **Callback URL**:
```text
https://<your-site>.vercel.app/api/keystatic/github/oauth/callback

```



*(If you edit any environment variable later, trigger a **Redeploy** so `PUBLIC_…` variables are rebuilt into the bundle.)*

### Step 4b: Deploy on Netlify (alternative)

1. Swap the Astro adapter in your project:
```bash
npm uninstall @astrojs/vercel
npx astro add netlify

```


In `astro.config.mjs`, update the adapter line to `adapter: netlify({ includeFiles: contentFiles })` so server routes retain access to `src/content/`.
2. On [netlify.com](https://netlify.com) → **Add new site → Import an existing project**, select your repository (build command: `npm run build`), add all **six environment variables**, and deploy.
3. Add `https://<your-site>.netlify.app/api/keystatic/github/oauth/callback` as the **Callback URL** in your GitHub App settings.

> **Sync tip:** Whenever you save edits in the online Keystatic editor, run `git pull` on your computer before editing locally so your files stay in sync.

---

## 6. Exporting to Framer

The layout uses explicit Flexbox/Grid stacks and flat DOM structure so you can import rendered pages directly into **Framer**:

1. Install the **HTML to Framer** Chrome extension.
2. Open your live site (or `http://localhost:4321`) in Chrome.
3. Resize the viewport to **Desktop (`1512 px`)** or **Mobile (`360 px`)** via Chrome DevTools.
4. Run the extension, copy the captured page, and paste (`⌘ V` / `Ctrl V`) onto your Framer canvas.

**Tips for clean Framer imports:**

* Capture each page once at **1512 px** and once at **360 px**, then connect them as responsive breakpoints in Framer.
* Set your computer's **Light or Dark mode** before capturing, as the extension imports the active computed colours.
* Interactive overlays (such as the *System* dropdown and mobile drawer) are captured in their closed state—recreate their open states in Framer if needed.

---

## Troubleshooting

* **Blank page at `/keystatic` in dev mode:** Stop the server (`Ctrl + C`), run `rm -rf node_modules/.vite && npm run dev`, and hard-refresh the browser.
* **"App setup only allowed in development" when deploying:** Make sure you ran `npm run setup:github` locally first (Step 3) and copied all 6 variables into Vercel/Netlify before deploying.
* **Changes made online don't show up locally:** Run `git pull` in your terminal to download the commits created by the online Keystatic editor.

---

## For maintainers

| Task | Command / file |
| --- | --- |
| Type and template check | `npx astro check` |
| Production build | `npm run build` |
| Rebuild CSS variables from Figma token exports (`/tokens`) | `npm run tokens` → `src/styles/tokens.css` |
| Semantic Tailwind v4 token mappings (`WRT-01` → `WRT-04`) | `src/styles/global.css` |
| Keystatic CMS schema | `keystatic.config.ts` |
| Section-to-component router | `src/components/SectionRenderer.astro` |
| Fixed pages, menu, credits, and footer | `src/config/site.ts` |
| Dynamic routing & New Pages helper | `src/pages/[...slug].astro` · `src/lib/pages.ts` |
| Dynamic Figma Dev Mode links (`figmaDevLink()`) | `src/keystatic/figma-link.ts` |
| Figma Code Connect mappings | `src/components/**/*.figma.ts` (`npx figma connect parse` / `publish`) |

Full architectural specifications and rules (`WRT-01` → `WRT-08`) are documented in [`AGENTS.md`](AGENTS.md).

---

The license of this project is given as it is, and as I was able to finish in time with the help of LLMs it's only fair that you are able to do whatever you wish to do, apart from evil. As always viva la revolución
