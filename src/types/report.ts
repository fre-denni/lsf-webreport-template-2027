// src/types/report.ts
export type MediaPreset =
  | "hero-circle"
  | "feature"
  | "scenario"
  | "square"
  | "portrait"
  | "poster"
  | "wide-diagram"
  | "tall-screen"
  | "phone"
  | "embed"
  | "presentation"
  | "institution-logo";

export interface MediaSlotData {
  image?: string | null;
  alt?: string;
  preset: MediaPreset;
  caption?: string;
}

export interface NavItem {
  label: string;
  href: string;
  subItems?: ReadonlyArray<{
    readonly label: string;
    readonly href: string;
  }>;
}

export interface FooterLines {
  line1: string;
  line2: string;
  line3: string;
  /** Not used by the site footer (3 lines); kept for the Figma 4-line component. */
  line4?: string;
}

export interface ProjectPerson {
  name: string;
  email: string;
  portrait?: string | null;
}

/** Keystatic "Global variables" singleton (src/content/settings/site.json). */
export interface SiteSettings {
  wordmark: string;
  people: ReadonlyArray<ProjectPerson>;
  /** Student's duplicated Figma file (Keystatic Figma links); empty = template file. */
  figmaFileUrl?: string;
}
