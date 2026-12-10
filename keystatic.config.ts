// keystatic.config.ts
import { collection, config, fields, singleton } from "@keystatic/core";
import type { MediaPreset } from "./src/types/report";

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

export default config({
  storage: {
    kind: "local", // Switch to 'github' before deploying to Netlify/Vercel
  },
  ui: {
    brand: { name: "Web Report Template" },
  },

  // =========================================================
  // 1. GLOBAL SITE SETTINGS (Header, Footer, Theme Tokens)
  // =========================================================
  singletons: {
    siteSettings: singleton({
      label: "Site Settings (Header, Footer & Theme)",
      path: "src/content/settings/site",
      format: { data: "json" },
      schema: {
        wordmark: fields.text({
          label: "Project Name",
          description:
            "Displayed as text in the top-left of the Desktop and Mobile headers.",
          defaultValue: "WRT26",
        }),
        themeMode: fields.select({
          label: "Default Color Theme",
          description:
            "Applies Light or Dark semantic color tokens across the entire report.",
          options: [
            { label: "Light Mode (Default)", value: "light" },
            { label: "Dark Mode", value: "dark" },
          ],
          defaultValue: "light",
        }),
        accentColorOverride: fields.text({
          label: "Custom Accent Color",
          description:
            "Leave blank to use the default Figma Indigo token (#4F46E5). Example: #E11D48",
          defaultValue: "",
        }),
        navigation: fields.array(
          fields.object({
            label: fields.text({
              label:
                "Menu Label (e.g., Process, System, Project Outputs, Credits)",
            }),
            href: fields.text({
              label: "Page Path (e.g., /process, /credits — for a dropdown parent use the folder, e.g. /system)",
            }),
            subItems: fields.array(
              fields.object({
                label: fields.text({
                  label: "Sub-page Label (e.g., App, Device)",
                }),
                href: fields.text({
                  label: "Sub-page Path (e.g., /system/app, /system/device)",
                }),
              }),
              {
                label: "Nested Sub-pages",
                itemLabel: (props) => props.fields.label.value || "Sub-item",
              },
            ),
          }),
          {
            label: "Navigation Links",
            itemLabel: (props) => props.fields.label.value || "Nav Link",
          },
        ),
        footer: fields.object(
          {
            line1: fields.text({
              label: "Footer Credits 1",
              defaultValue: "Project Name — Final Design Studio",
            }),
            line2: fields.text({
              label: "Footer Credits 2",
              defaultValue: "School of Design · Politecnico di Milano",
            }),
            line3: fields.text({
              label: "Footer Credits 3",
              defaultValue: "Academic Year 2026 / 2027",
            }),
            line4: fields.text({
              label: "Footer Credits 4",
              defaultValue: "All rights reserved · Student Project Report",
            }),
          },
          {
            label: "Site Footer (4-Line Vertical Stack)",
          },
        ),
      },
    }),
  },

  // =========================================================
  // 2. REPORT PAGES COLLECTION
  // =========================================================
  collections: {
    pages: collection({
      label: "Report Pages",
      slugField: "pageTitle",
      path: "src/content/pages/**",
      format: { data: "json" },
      schema: {
        pageTitle: fields.slug({
          name: {
            label: "Page Name & URL Slug",
            description:
              'Use exact slugs to match navigation (a slash makes a sub-folder): "landing" (Home /), "process" (/process), "system/app" (/system/app), "system/device" (/system/device), "project-outputs" (/project-outputs), "credits" (/credits).',
          },
        }),
        templateReference: fields.select({
          label: "Figma Page Template Type",
          description:
            "Helps keep section composition aligned with the Figma Template guide.",
          options: [
            { label: "Landing (Home)", value: "landing" },
            { label: "Overview / Process", value: "overview" },
            { label: "Application (System · App)", value: "application" },
            { label: "Device (System · Device)", value: "device" },
            { label: "Project Outputs", value: "outputs" },
            { label: "Credits", value: "credits" },
          ],
          defaultValue: "landing",
        }),
        themeOverride: fields.select({
          label: "Page Theme Override",
          options: [
            { label: "Inherit Global Site Theme", value: "inherit" },
            { label: "Force Light Mode", value: "light" },
            { label: "Force Dark Mode", value: "dark" },
          ],
          defaultValue: "inherit",
        }),

        // =========================================================
        // ORGANISMS SLOT (Page Sections)
        // =========================================================
        sections: fields.blocks(
          {
            // 1. HERO SECTION (Landing · Figma Hero 1:137 / 21:2251)
            hero: {
              label: "Hero Section (Landing · Full-bleed Background)",
              schema: fields.object({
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

            // 2. PAGE OPENING (Sub-pages Header)
            pageOpening: {
              label: "Page Opening (Sub-page Title)",
              schema: fields.object({
                heading: fields.text({ label: "Page Heading" }),
              }),
            },

            // 3. FEATURE SECTION (Split Text + Media)
            featureSection: {
              label: "Feature Section (Text + Media Split)",
              schema: fields.object({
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

            // 4. WIDE CTA SECTION (Prominent Next Step)
            wideCta: {
              label: "Wide CTA (Prominent Call to Action)",
              schema: fields.object({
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

            // 5. COMPACT CTA SECTION (Sub-page Next Step)
            compactCta: {
              label: "Compact CTA (Inline Call to Action)",
              schema: fields.object({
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

            // 6. SCENARIOS SECTION (Scenario Rows)
            scenariosSection: {
              label: "Scenarios Section (Context & User Scenarios)",
              schema: fields.object({
                heading: fields.text({ label: "Section Heading" }),
                rows: fields.array(
                  fields.object({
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

            // 7. SUMMARY CARDS SECTION (Card Rows)
            summaryCardsSection: {
              label: "Summary Cards Grid (Insights / Pillars)",
              schema: fields.object({
                heading: fields.text({ label: "Section Heading" }),
                cards: fields.array(
                  fields.object({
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

            // 8. DETAIL CARDS SECTION (Device Ergonomics & Visual Details)
            detailCardsSection: {
              label: "Detail Cards Grid (Ergonomics & Hardware Details)",
              schema: fields.object({
                heading: fields.text({ label: "Section Heading" }),
                cards: fields.array(
                  fields.object({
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

            // 9. TEXT CARDS SECTION (Text-only Structured Cards)
            textCardsSection: {
              label: "Text Cards Grid (Key Principles / Findings)",
              schema: fields.object({
                heading: fields.text({ label: "Section Heading" }),
                cards: fields.array(
                  fields.object({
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

            // 10. POSTERS SECTION (Project Outputs Posters)
            postersSection: {
              label: "Posters Grid (Project Outputs · 420:593)",
              schema: fields.object({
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

            // 11. APP SCREENS SECTION (Application Template)
            appScreensSection: {
              label: "App Screens Showcase (Phone 65:141)",
              schema: fields.object({
                heading: fields.text({ label: "Section Heading" }),
                introHeading: fields.text({ label: "Introduction Subheading" }),
                introBody: fields.text({
                  label: "Introduction Description",
                  multiline: true,
                }),
                screens: fields.array(
                  fields.object({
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

            // 12. SINGLE MEDIA / DIAGRAM SECTION (Architecture, Presentation, Video)
            mediaSection: {
              label: "Media Showcase (Diagram / Presentation / Video)",
              schema: fields.object({
                heading: fields.text({ label: "Section Heading" }),
                media: mediaSlotObject("wide-diagram"),
              }),
            },

            // 13. TECHNOLOGY PANELS (Panel-level Media Position)
            technologySection: {
              label: "Technology Information Panels",
              schema: fields.object({
                heading: fields.text({ label: "Section Heading" }),
                panels: fields.array(
                  fields.object({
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

            // 14. FEEDBACK PANELS (Panel-level Media Position)
            feedbackSection: {
              label: "User Feedback & Iteration Panels",
              schema: fields.object({
                heading: fields.text({ label: "Section Heading" }),
                panels: fields.array(
                  fields.object({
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

            // 15. TESTING / CASE STUDIES SECTION
            testingSection: {
              label: "User Testing & Case Studies",
              schema: fields.object({
                introHeading: fields.text({
                  label: "Testing Introduction Heading",
                }),
                introBody: fields.text({
                  label: "Testing Methodology & Overview",
                  multiline: true,
                }),
                caseStudies: fields.array(
                  fields.object({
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

            // 16. CONCLUSIONS SECTION (Credits Page)
            conclusionsSection: {
              label: "Conclusions Section (Credits Page)",
              schema: fields.object({
                heading: fields.text({
                  label: "Heading",
                  defaultValue: "Conclusions",
                }),
                body: fields.text({
                  label: "Final Reflections & Next Steps",
                  multiline: true,
                }),
              }),
            },

            // 17. TEAM SECTION (Credits Page)
            teamSection: {
              label: "Team Members Grid (Credits Page)",
              schema: fields.object({
                heading: fields.text({
                  label: "Heading",
                  defaultValue: "Team",
                }),
                members: fields.array(
                  fields.object({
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
              }),
            },

            // 18. ACKNOWLEDGEMENTS SECTION (Credits Page)
            acknowledgementsSection: {
              label: "Teaching Team & Acknowledgements (Credits Page)",
              schema: fields.object({
                heading: fields.text({
                  label: "Heading",
                  defaultValue: "Teaching Team & Acknowledgements",
                }),
                items: fields.array(
                  fields.object({
                    roleOrGroup: fields.text({
                      label: "Role / Group (e.g., Professors, Tutors)",
                    }),
                    names: fields.text({
                      label: "Names / Details",
                      multiline: true,
                    }),
                  }),
                  {
                    label: "Acknowledgement List",
                    itemLabel: (props) =>
                      props.fields.roleOrGroup.value || "Acknowledgement",
                  },
                ),
              }),
            },

            // 19. REFERENCES SECTION (Grouped Numbered Citations)
            referencesSection: {
              label: "References (Grouped Numbered Citations)",
              schema: fields.object({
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
              }),
            },

            // 20. INSTITUTION CREDITS SECTION (Logo 163:120 + Credit Text)
            institutionSection: {
              label: "Institution Credits (Logo + Text)",
              schema: fields.object({
                logo: fields.image({
                  label: "Institution / Lab Logo (163:120 Fit)",
                  directory: "public/images/brand",
                  publicPath: "/images/brand/",
                }),
                creditText: fields.text({
                  label: "Institution Credit Text",
                  description: "List lab, degree program, and university.",
                  defaultValue:
                    "Department of Design · Digital & Interaction Design · Politecnico di Milano",
                  multiline: true,
                }),
              }),
            },
          },
          {
            label: "Page Sections (Drag to reorder)",
          },
        ),
      },
    }),
  },
});
