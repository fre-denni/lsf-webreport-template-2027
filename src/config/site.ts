// src/config/site.ts
// Fixed site chrome: the report's page structure and footer credits are the
// same for every project, so they live in code, not in Keystatic.
// Routes must match the page slugs in src/content/pages/ (system/app → /system/app).
import type { FooterLines, NavItem } from "../types/report";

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

export const FOOTER: FooterLines = {
  line1: "Project Name — Final Design Studio",
  line2: "School of Design · Politecnico di Milano",
  line3: "Academic Year 2026 / 2027",
  line4: "All rights reserved · Student Project Report",
};
