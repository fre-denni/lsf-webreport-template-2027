// keystatic.config.ts
import { config, fields, singleton } from "@keystatic/core";
import type { MediaPreset } from "./src/types/report";
import { figmaLink } from "./src/keystatic/figma-link";

// =========================================================
// REUSABLE MEDIA SLOT PRESETS (WRT-06 · Figma UI Kit media atoms)
// Values must match MediaPreset in src/types/report.ts.
// =========================================================
const MEDIA_PRESET_OPTIONS = [
  { label: "Circle — 1:1 (620×620 · Fill/Crop · standalone, not the Hero)", value: "hero-circle" },
  { label: "Feature Photo — 14:11 (560×440 · Fill/Crop)", value: "feature" },
  { label: "Scenario Photo — 369:208 (Fill/Crop)", value: "scenario" },
  { label: "Square Media — 1:1 (384×384 · Fill/Crop)", value: "square" },
  { label: "Team Portrait — 1:1 circle (160×160 · Fill/Crop)", value: "portrait" },
  { label: "Poster / Sheet — 420:593 (Fit Entirely)", value: "poster" },
  { label: "Wide Diagram / Architecture — 1000:563 (Fit Entirely)", value: "wide-diagram" },
  { label: "Tall Diagram / Flow — 6:13 (480×1040 · Fit Entirely)", value: "tall-screen" },
  { label: "Phone Screen — 65:141 (260×564 · Fit Entirely)", value: "phone" },
  { label: "Video or Embed — 3:2 (1080×720 · Fit Entirely)", value: "embed" },
  { label: "Presentation — 352:199 (704×398 · Fit Entirely)", value: "presentation" },
  { label: "Institution Logo — 163:120 (Fit Entirely)", value: "institution-logo" },
] as const satisfies ReadonlyArray<{ label: string; value: MediaPreset }>;

const mediaSlotObject = (defaultPreset: MediaPreset = "feature") =>
  fields.object({
    image: fields.image({
      label: "Image File",
      directory: "public/images/media",
      publicPath: "/images/media/",
    }),
    alt: fields.text({
      label: "Image Description (Alt Text)",
      description:
        "Briefly describe what is shown in the image for accessibility.",
    }),
    preset: fields.select({
      label: "Media Frame Preset",
      description:
        "Automatically sets the exact aspect ratio and Fit vs. Crop behavior.",
      options: MEDIA_PRESET_OPTIONS,
      defaultValue: defaultPreset,
    }),
    caption: fields.text({
      label: "Caption (Optional)",
    }),
  });

// =========================================================
// CREDITS SECTIONS (shared by the Credits page and section blocks)
// =========================================================
const conclusionsSchema = fields.object({
  figma: figmaLink("Conclusions", "1:236"),
  heading: fields.text({
    label: "Heading",
    defaultValue: "Conclusions",
  }),
  body: fields.text({
    label: "Final Reflections & Next Steps",
    multiline: true,
  }),
});

const teamSchema = fields.object({
  figma: figmaLink([
    { label: "Team profiles", node: "1:240" },
    { label: "Profile", node: "1:111" },
  ]),
  heading: fields.text({
    label: "Heading",
    defaultValue: "Team",
  }),
  members: fields.array(
    fields.object({
      figma: figmaLink("Profile", "1:111"),
      name: fields.text({ label: "Full Name" }),
      supportingText: fields.text({
        label: "Supporting Text (e.g., Email or Role)",
        defaultValue: "name.surname@mail.polimi.it",
      }),
      portrait: fields.image({
        label: "Portrait Photo (1:1 · 160×160 Fill/Crop)",
        directory: "public/images/team",
        publicPath: "/images/team/",
      }),
    }),
    {
      label: "Team Profile Rows",
      itemLabel: (props) =>
        props.fields.name.value || "Team Member",
    },
  ),
});

const referencesSchema = fields.object({
  figma: figmaLink("References", "1:255"),
  heading: fields.text({
    label: "Heading",
    defaultValue: "References",
  }),
  groups: fields.array(
    fields.object({
      groupTitle: fields.text({
        label:
          "Group Category (e.g., Scientific Literature, Technical Standards)",
      }),
      citations: fields.array(
        fields.text({
          label:
            "Citation Text (Numbered automatically in order)",
          multiline: true,
        }),
        {
          label: "Citations",
          itemLabel: (props) =>
            props.value?.slice(0, 50) || "Citation",
        },
      ),
    }),
    {
      label: "Reference Groups",
      itemLabel: (props) =>
        props.fields.groupTitle.value || "Reference Group",
    },
  ),
});

// =========================================================
// PAGE SECTIONS (organisms · drag to reorder)
// Every block maps to an organism in src/components/SectionRenderer.astro.
// The Page title is not a block: it is added automatically at the top of
// every page except Landing, using the page name.
// Teaching team and Institution credits are fixed (src/config/site.ts) and
// appear automatically on Credits pages.
// =========================================================
const SECTION_BLOCKS = {
  // 1. HERO SECTION (Landing · Figma Hero 1:137 / 21:2251)
  hero: {
    label: "Hero Section (Landing · Full-bleed Background)",
    schema: fields.object({
      figma: figmaLink("Hero", "1:137"),
      headline: fields.text({
        label: "Headline (Display Title)",
        description: "Line breaks are kept (e.g. two short lines).",
        multiline: true,
      }),
      body: fields.text({
        label: "Body (Introductory Summary)",
        multiline: true,
      }),
      showButton: fields.checkbox({
        label: "Show Action Button",
        defaultValue: true,
      }),
      buttonLabel: fields.text({
        label: "Button Label",
        defaultValue: "Explore Process",
      }),
      buttonHref: fields.text({
        label: "Button Link",
        defaultValue: "/process",
      }),
      background: fields.object(
        {
          image: fields.image({
            label: "Background Image (full-bleed · Fill/Crop)",
            description:
              "Covers the whole Hero behind the text; no fixed ratio. A readability scrim is applied automatically.",
            directory: "public/images/hero",
            publicPath: "/images/hero/",
          }),
          alt: fields.text({
            label: "Image Description (Alt Text)",
            description:
              "Leave empty only if the image is purely decorative.",
          }),
          focalPoint: fields.select({
            label: "Focal Point",
            description:
              "Keep the subject clear of the text. Auto = top on mobile (text below), right on desktop (text left).",
            options: [
              { label: "Auto (recommended)", value: "auto" },
              { label: "Center", value: "center" },
              { label: "Top", value: "top" },
              { label: "Bottom", value: "bottom" },
              { label: "Left", value: "left" },
              { label: "Right", value: "right" },
            ],
            defaultValue: "auto",
          }),
        },
        { label: "Hero Background" },
      ),
    }),
  },

  // 2. FEATURE SECTION (Split Text + Media)
  featureSection: {
    label: "Feature Section (Text + Media Split)",
    schema: fields.object({
      figma: figmaLink("Feature section", "1:315"),
      mediaPosition: fields.select({
        label: "Desktop Media Position",
        options: [
          { label: "Right (Default)", value: "right" },
          { label: "Left", value: "left" },
        ],
        defaultValue: "right",
      }),
      showTags: fields.checkbox({
        label: "Show Category Tags",
        defaultValue: false,
      }),
      tags: fields.array(fields.text({ label: "Tag" }), {
        label: "Tags",
        itemLabel: (props) => props.value || "Tag",
      }),
      heading: fields.text({ label: "Section Heading" }),
      body: fields.text({ label: "Body Text", multiline: true }),
      media: mediaSlotObject("feature"),
    }),
  },

  // 3. WIDE CTA SECTION (Prominent Next Step)
  wideCta: {
    label: "Wide CTA (Prominent Call to Action)",
    schema: fields.object({
      figma: figmaLink("Call to action · Wide", "1:154"),
      heading: fields.text({ label: "CTA Heading" }),
      showBody: fields.checkbox({
        label: "Show Supporting Body Text",
        defaultValue: true,
      }),
      body: fields.text({ label: "Body Text", multiline: true }),
      buttonLabel: fields.text({ label: "Button Label" }),
      buttonHref: fields.text({
        label: "Button Link (Internal path or URL)",
      }),
    }),
  },

  // 4. COMPACT CTA SECTION (Sub-page Next Step)
  compactCta: {
    label: "Compact CTA (Inline Call to Action)",
    schema: fields.object({
      figma: figmaLink("Call to action · Compact", "1:159"),
      heading: fields.text({ label: "CTA Heading" }),
      showBody: fields.checkbox({
        label: "Show Supporting Body Text",
        defaultValue: false,
      }),
      body: fields.text({
        label: "Body Text (Optional)",
        multiline: true,
      }),
      buttonLabel: fields.text({ label: "Button Label" }),
      buttonHref: fields.text({
        label: "Button Link (Internal path or URL)",
      }),
    }),
  },

  // 5. SCENARIOS SECTION (Scenario Rows)
  scenariosSection: {
    label: "Scenarios Section (Context & User Scenarios)",
    schema: fields.object({
      figma: figmaLink("Scenario card grid", "1:164"),
      heading: fields.text({ label: "Section Heading" }),
      rows: fields.array(
        fields.object({
          figma: figmaLink("Numbered media card", "1:89"),
          title: fields.text({ label: "Scenario Title" }),
          body: fields.text({
            label: "Scenario Description",
            multiline: true,
          }),
          media: mediaSlotObject("scenario"),
        }),
        {
          label: "Scenario Rows",
          itemLabel: (props) =>
            props.fields.title.value || "Scenario",
        },
      ),
    }),
  },

  // 6. SUMMARY CARDS SECTION (Card Rows)
  summaryCardsSection: {
    label: "Summary Cards Grid (Insights / Pillars)",
    schema: fields.object({
      figma: figmaLink("Abstract card grid", "1:145"),
      heading: fields.text({ label: "Section Heading" }),
      cards: fields.array(
        fields.object({
          figma: figmaLink([
            { label: "Abstract card (no image)", node: "1:98" },
            { label: "Numbered media card (with image)", node: "1:89" },
          ]),
          badge: fields.text({ label: "Badge / Number (Optional)" }),
          title: fields.text({ label: "Card Title" }),
          body: fields.text({ label: "Card Body", multiline: true }),
          media: mediaSlotObject("square"),
        }),
        {
          label: "Card Rows",
          itemLabel: (props) => props.fields.title.value || "Card",
        },
      ),
    }),
  },

  // 7. DETAIL CARDS SECTION (Device Ergonomics & Visual Details)
  detailCardsSection: {
    label: "Detail Cards Grid (Ergonomics & Hardware Details)",
    schema: fields.object({
      figma: figmaLink("Detail card row", "1:217"),
      heading: fields.text({ label: "Section Heading" }),
      cards: fields.array(
        fields.object({
          figma: figmaLink("Captioned detail", "1:103"),
          title: fields.text({ label: "Detail Title" }),
          body: fields.text({
            label: "Detail Description",
            multiline: true,
          }),
          media: mediaSlotObject("square"),
        }),
        {
          label: "Detail Card Rows",
          itemLabel: (props) =>
            props.fields.title.value || "Detail Card",
        },
      ),
    }),
  },

  // 8. TEXT CARDS SECTION (Text-only Structured Cards)
  textCardsSection: {
    label: "Text Cards Grid (Key Principles / Findings)",
    schema: fields.object({
      figma: figmaLink("Ergonomics card row", "1:210"),
      heading: fields.text({ label: "Section Heading" }),
      cards: fields.array(
        fields.object({
          figma: figmaLink("Text card", "1:95"),
          title: fields.text({ label: "Card Title" }),
          body: fields.text({ label: "Card Body", multiline: true }),
        }),
        {
          label: "Text Card Rows",
          itemLabel: (props) =>
            props.fields.title.value || "Text Card",
        },
      ),
    }),
  },

  // 9. POSTERS SECTION (Project Outputs Posters)
  postersSection: {
    label: "Posters Grid (Project Outputs · 420:593)",
    schema: fields.object({
      figma: figmaLink("Poster gallery", "1:230"),
      heading: fields.text({ label: "Section Heading" }),
      posters: fields.array(
        fields.object({
          title: fields.text({ label: "Poster Title" }),
          caption: fields.text({
            label: "Poster Caption (Optional)",
          }),
          image: fields.image({
            label: "Poster Image (420:593 Fit)",
            directory: "public/images/posters",
            publicPath: "/images/posters/",
          }),
        }),
        {
          label: "Poster Rows",
          itemLabel: (props) => props.fields.title.value || "Poster",
        },
      ),
    }),
  },

  // 10. APP SCREENS SECTION (Application Template)
  appScreensSection: {
    label: "App Screens Showcase (Phone 65:141)",
    schema: fields.object({
      figma: figmaLink("Application showcase", "1:196"),
      heading: fields.text({ label: "Section Heading" }),
      introHeading: fields.text({ label: "Introduction Subheading" }),
      introBody: fields.text({
        label: "Introduction Description",
        multiline: true,
      }),
      screens: fields.array(
        fields.object({
          figma: figmaLink("App screen", "1:108"),
          caption: fields.text({
            label: "Screen Caption / Step Description",
          }),
          image: fields.image({
            label: "Phone Screen Image (65:141 Fit)",
            directory: "public/images/screens",
            publicPath: "/images/screens/",
          }),
        }),
        {
          label: "App Screen Rows",
          itemLabel: (props) =>
            props.fields.caption.value || "App Screen",
        },
      ),
    }),
  },

  // 11. SINGLE MEDIA / DIAGRAM SECTION (Architecture, Presentation, Video)
  mediaSection: {
    label: "Media Showcase (Diagram / Presentation / Video)",
    schema: fields.object({
      figma: figmaLink([
        { label: "Architecture diagram", node: "1:175" },
        { label: "Demo media", node: "1:178" },
        { label: "Presentation media", node: "1:181" },
        { label: "Prototype media", node: "1:184" },
      ]),
      heading: fields.text({ label: "Section Heading" }),
      media: mediaSlotObject("wide-diagram"),
    }),
  },

  // 12. TECHNOLOGY PANELS (Panel-level Media Position)
  technologySection: {
    label: "Technology Information Panels",
    schema: fields.object({
      figma: figmaLink("Technology split", "1:187"),
      heading: fields.text({ label: "Section Heading" }),
      panels: fields.array(
        fields.object({
          figma: figmaLink([
            { label: "Info card (no image)", node: "1:115" },
            { label: "Info panel (with image)", node: "1:336" },
          ]),
          mediaPosition: fields.select({
            label: "Panel Media Position",
            options: [
              { label: "Right (Default)", value: "right" },
              { label: "Left", value: "left" },
            ],
            defaultValue: "right",
          }),
          title: fields.text({
            label: "Technology / Component Title",
          }),
          body: fields.text({
            label: "Technical Explanation",
            multiline: true,
          }),
          media: mediaSlotObject("square"),
        }),
        {
          label: "Information Panels",
          itemLabel: (props) =>
            props.fields.title.value || "Info Panel",
        },
      ),
    }),
  },

  // 13. FEEDBACK PANELS (Panel-level Media Position)
  feedbackSection: {
    label: "User Feedback & Iteration Panels",
    schema: fields.object({
      figma: figmaLink("Feedback panels", "1:224"),
      heading: fields.text({ label: "Section Heading" }),
      panels: fields.array(
        fields.object({
          figma: figmaLink("Info panel", "1:336"),
          mediaPosition: fields.select({
            label: "Panel Media Position",
            options: [
              { label: "Right (Default)", value: "right" },
              { label: "Left", value: "left" },
            ],
            defaultValue: "right",
          }),
          title: fields.text({ label: "Feedback Topic / Iteration" }),
          body: fields.text({
            label: "Feedback & Design Response",
            multiline: true,
          }),
          media: mediaSlotObject("square"),
        }),
        {
          label: "Feedback Panels",
          itemLabel: (props) =>
            props.fields.title.value || "Feedback Panel",
        },
      ),
    }),
  },

  // 14. TESTING / CASE STUDIES SECTION
  testingSection: {
    label: "User Testing & Case Studies",
    schema: fields.object({
      figma: figmaLink("Testing case studies", "1:204"),
      introHeading: fields.text({
        label: "Testing Introduction Heading",
      }),
      introBody: fields.text({
        label: "Testing Methodology & Overview",
        multiline: true,
      }),
      caseStudies: fields.array(
        fields.object({
          figma: figmaLink("Testing panel", "1:357"),
          title: fields.text({
            label: "Case Study / Test Scenario Title",
          }),
          body: fields.text({
            label: "Findings & Metrics",
            multiline: true,
          }),
          media: mediaSlotObject("square"),
        }),
        {
          label: "Case Studies",
          itemLabel: (props) =>
            props.fields.title.value || "Case Study",
        },
      ),
    }),
  },

  // 15. CONCLUSIONS SECTION (Credits)
  conclusionsSection: {
    label: "Conclusions Section (Credits)",
    schema: conclusionsSchema,
  },

  // 16. TEAM SECTION (Credits)
  teamSection: {
    label: "Team Members Grid (Credits)",
    schema: teamSchema,
  },

  // 17. REFERENCES SECTION (Grouped Numbered Citations)
  referencesSection: {
    label: "References (Grouped Numbered Citations)",
    schema: referencesSchema,
  },
};

const sectionBlocks = fields.blocks(SECTION_BLOCKS, {
  label: "Page Sections (Drag to reorder)",
});

/** New Pages: same sections, but no Hero (full-bleed background) — that is Landing only. */
const { hero, ...EXTRA_PAGE_BLOCKS } = SECTION_BLOCKS;
const extraPageBlocks = fields.blocks(EXTRA_PAGE_BLOCKS, {
  label: "Page Sections (Drag to reorder)",
});

/** Credits template: fixed order (Figma Credits template 1:417). */
const creditsFields = {
  figma: figmaLink([
    { label: "Credits template", node: "1:417" },
    { label: "Teaching team (fixed)", node: "1:421" },
    { label: "Institution credits (fixed)", node: "1:423" },
  ]),
  conclusions: fields.object(conclusionsSchema.fields, { label: "Conclusions" }),
  team: fields.object(
    { figma: teamSchema.fields.figma, heading: teamSchema.fields.heading },
    {
      label: "Team",
      description:
        "One profile per person in Global variables → Project Details (portrait, name, email). The Teaching team (fixed) follows automatically.",
    },
  ),
  references: fields.object(referencesSchema.fields, {
    label: "References",
    description:
      "Shown after the Teaching team. The Institution credits (fixed) close the page.",
  }),
};

/** Figma page templates (Template page 1:3). */
const TEMPLATE_NODES = {
  landing: { label: "Landing template", node: "1:378" },
  overview: { label: "Overview template", node: "1:387" },
  application: { label: "Application template", node: "1:395" },
  device: { label: "Device template", node: "1:403" },
  outputs: { label: "Project outputs template", node: "1:410" },
  credits: { label: "Credits template", node: "1:417" },
} as const;

const pageSingleton = (
  label: string,
  path: string,
  template: Exclude<keyof typeof TEMPLATE_NODES, "credits">,
) =>
  singleton({
    label,
    path: `src/content/pages/${path}`,
    format: { data: "json" },
    schema: {
      figma: figmaLink([TEMPLATE_NODES[template]]),
      sections: sectionBlocks,
    },
  });

export default config({
  // Automatic storage — no code change needed to deploy:
  // · `npm run dev` → local files (src/content, public/images).
  // · Deployed build (PROD) and `npm run setup:github` → the GitHub repository
  //   named by PUBLIC_GITHUB_REPO_OWNER / PUBLIC_GITHUB_REPO_NAME (see .env.example).
  storage:
    import.meta.env.PROD || import.meta.env.MODE === "github"
      ? {
          kind: "github",
          repo: {
            owner: import.meta.env.PUBLIC_GITHUB_REPO_OWNER || "",
            name: import.meta.env.PUBLIC_GITHUB_REPO_NAME || "",
          },
        }
      : { kind: "local" },
  ui: {
    brand: { name: "Web Report Template" },
    // Sidebar / dashboard groups
    navigation: {
      "Global variables": ["siteSettings"],
      Pages: [
        "landing",
        "process",
        "systemApp",
        "systemDevice",
        "projectOutputs",
        "credits",
        "---",
        "newPages",
      ],
    },
  },

  // =========================================================
  // 1. GLOBAL VARIABLES (project name & people)
  // Menu, footer and colours are fixed: menu/footer in src/config/site.ts,
  // colours from the Figma token exports in /tokens (npm run tokens).
  // Light/Dark follows the visitor's device preference.
  // =========================================================
  singletons: {
    siteSettings: singleton({
      label: "Project Details",
      path: "src/content/settings/site",
      format: { data: "json" },
      schema: {
        figma: figmaLink([
          { label: "Site header", node: "1:122" },
          { label: "Mobile header", node: "23:2161" },
          { label: "Mobile side menu", node: "23:2167" },
          { label: "Site footer", node: "1:130" },
        ]),
        figmaFileUrl: fields.text({
          label: "Your Figma File URL (optional)",
          description:
            "Paste the link of your duplicated copy of the Figma template (figma.com/design/…). All “Figma ↗” links in Keystatic then open your file instead of the template. Leave empty to use the template file. Reload Keystatic after saving.",
          validation: {
            pattern: {
              regex: /^$|^https:\/\/(www\.)?figma\.com\/(design|file)\/[A-Za-z0-9]{22,128}(\/.*)?$/,
              message: "Paste a Figma file link, e.g. https://www.figma.com/design/AbC123…/My-report",
            },
          },
        }),
        wordmark: fields.text({
          label: "Project Name",
          description:
            "Displayed as text in the top-left of the Desktop and Mobile headers.",
          defaultValue: "WRT26",
        }),
        people: fields.array(
          fields.object({
            name: fields.text({
              label: "Full Name",
              validation: { isRequired: true },
            }),
            email: fields.text({
              label: "Personal Email",
              description: "e.g. name.surname@mail.polimi.it",
              validation: {
                isRequired: true,
                pattern: {
                  regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address, e.g. name.surname@mail.polimi.it",
                },
              },
            }),
            portrait: fields.image({
              label: "Portrait Photo (1:1 · 160×160 Fill/Crop)",
              description: "Shown in the Team on the Credits page.",
              directory: "public/images/team",
              publicPath: "/images/team/",
            }),
          }),
          {
            label: "People Responsible for the Project",
            description:
              "Each person responsible for the project, with their personal email. Each person gets one profile (portrait, name, email) in the Team on the Credits page.",
            itemLabel: (props) => props.fields.name.value || "Person",
          },
        ),
      },
    }),

    // =======================================================
    // REPORT PAGES (fixed: name, URL, template · Light/Dark follows the device)
    // Order = menu order. Keys must match REPORT_PAGES in src/config/site.ts.
    // =======================================================
    landing: pageSingleton("Landing", "landing", "landing"),
    process: pageSingleton("Process", "process", "overview"),
    systemApp: pageSingleton("System · App", "system/app", "application"),
    systemDevice: pageSingleton("System · Device", "system/device", "device"),
    projectOutputs: pageSingleton("Project Outputs", "project-outputs", "outputs"),
    credits: singleton({
      label: "Credits",
      path: "src/content/pages/credits",
      format: { data: "json" },
      schema: creditsFields,
    }),

    // =======================================================
    // NEW PAGES (optional extra pages · header menu or inside System)
    // One list: drag to reorder (= menu order), delete with the item's ×.
    // The URL is derived from the page name ("Field Research" → /field-research).
    // =======================================================
    newPages: singleton({
      label: "New Pages",
      path: "src/content/new-pages",
      format: { data: "json" },
      schema: {
        pages: fields.array(
          fields.object({
            name: fields.text({
              label: "Page Name",
              description:
                "Shown as the Page title and as the menu link. The page address is created from it automatically, e.g. “Field Research” → /field-research (or /system/field-research inside System).",
              validation: {
                isRequired: true,
                pattern: {
                  regex: /^(?!\s*(landing|process|system|app|device|project outputs|credits)\s*$)[^/\\]*[A-Za-z0-9][^/\\]*$/i,
                  message:
                    "Use letters or numbers, no slashes, and not the name of a report page (Landing, Process, System, App, Device, Project Outputs, Credits).",
                },
              },
            }),
            menuPlacement: fields.select({
              label: "Where in the Menu",
              description:
                "Header menu: a link in the top menu (before Credits), at /page-name. Inside System: an item in the System dropdown (after App and Device), at /system/page-name.",
              options: [
                { label: "Header menu (top-level link)", value: "top" },
                { label: "Inside System (dropdown)", value: "system" },
              ],
              defaultValue: "top",
            }),
            template: fields.conditional(
              fields.select({
                label: "Based on Template",
                description:
                  "Choose when creating the page. Every New Page starts with its Page title (no Hero); Credits adds the fixed Teaching team and Institution credits.",
                options: [
                  { label: "Landing", value: "landing" },
                  { label: "Overview / Process", value: "overview" },
                  { label: "Application (System · App)", value: "application" },
                  { label: "Device (System · Device)", value: "device" },
                  { label: "Project Outputs", value: "outputs" },
                  { label: "Credits", value: "credits" },
                ],
                defaultValue: "overview",
              }),
              {
                landing: fields.object({
                  figma: figmaLink([TEMPLATE_NODES.landing]),
                  sections: extraPageBlocks,
                }),
                overview: fields.object({
                  figma: figmaLink([TEMPLATE_NODES.overview]),
                  sections: extraPageBlocks,
                }),
                application: fields.object({
                  figma: figmaLink([TEMPLATE_NODES.application]),
                  sections: extraPageBlocks,
                }),
                device: fields.object({
                  figma: figmaLink([TEMPLATE_NODES.device]),
                  sections: extraPageBlocks,
                }),
                outputs: fields.object({
                  figma: figmaLink([TEMPLATE_NODES.outputs]),
                  sections: extraPageBlocks,
                }),
                credits: fields.object(creditsFields),
              },
            ),
          }),
          {
            label: "New Pages",
            description:
              "Drag to reorder: the menu follows this order (header pages before Credits, System pages after App and Device). Use the item menu to delete a page. Each name must be unique.",
            itemLabel: (props) =>
              `${props.fields.name.value || "New page"} · ${
                props.fields.menuPlacement.value === "system" ? "Inside System" : "Header menu"
              }`,
          },
        ),
      },
    }),
  },
});
