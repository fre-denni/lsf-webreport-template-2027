// src/config/site.ts
// Fixed site structure and credits: the same for every report, so they live
// in code, not in Keystatic. Content inside the pages is edited in Keystatic.
import type { FooterLines, NavItem } from "../types/report";

/** Figma page templates (Template Map). */
export type PageTemplate =
  | "landing"
  | "overview"
  | "application"
  | "device"
  | "outputs"
  | "credits";

/**
 * The six report pages, in menu order. `key` is the Keystatic singleton,
 * `slug` the URL ("" = home), `title` the Page title shown at the top.
 */
export const REPORT_PAGES = [
  { key: "landing", slug: "", title: "Landing", template: "landing" },
  { key: "process", slug: "process", title: "Process", template: "overview" },
  { key: "systemApp", slug: "system/app", title: "App", template: "application" },
  { key: "systemDevice", slug: "system/device", title: "Device", template: "device" },
  { key: "projectOutputs", slug: "project-outputs", title: "Project Outputs", template: "outputs" },
  { key: "credits", slug: "credits", title: "Credits", template: "credits" },
] as const satisfies ReadonlyArray<{
  key: string;
  slug: string;
  title: string;
  template: PageTemplate;
}>;

export type ReportPageKey = (typeof REPORT_PAGES)[number]["key"];

export const NAVIGATION: ReadonlyArray<NavItem> = [
  { label: "Process", href: "/process", subItems: [] },
  {
    label: "System",
    href: "/system",
    subItems: [
      { label: "App", href: "/system/app" },
      { label: "Device", href: "/system/device" },
    ],
  },
  { label: "Project Outputs", href: "/project-outputs", subItems: [] },
  { label: "Credits", href: "/credits", subItems: [] },
];

/** Credits · Teaching team (Figma template instance 1:421). */
export const TEACHING_TEAM = {
  heading: "Teaching team",
  items: [
    {
      roleOrGroup: "",
      names: "Mauro Ceconello\nPaolo Perego\nPolina Bobrova\nFederico Denni\nHaoxue Chen",
    },
  ],
} as const;

/**
 * Credits · Institution credits (Figma template instance 1:423 · logo 1:355).
 * The logo artwork is src/assets/brand/polimi-logo.svg, inlined so it takes
 * the icon-primary token colour (black in Light, #EBEBEB in Dark).
 */
export const INSTITUTION = {
  logo: {
    alt: "Politecnico di Milano 1863",
  },
  creditText: "Final Synthesis Lab\nInteraction Design Bachelor\nPolitecnico di Milano",
} as const;

/**
 * Site footer (fixed). Placeholders are filled in when the page is built:
 *   {currentYear} → the current year
 *   {projectName} → Project Name
 *   {students}    → the people's names, e.g. "Anna Rossi, Luca Bianchi, and Marta Verdi"
 */
export const FOOTER_DEFAULTS: FooterLines = {
  line1: "Copyright © {currentYear} {projectName}. All rights reserved",
  line2: "Politecnico di Milano",
  line3: "Designed by {students}",
};
