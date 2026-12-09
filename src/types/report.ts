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
  | "presentation"
  | "video-embed"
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
  subItems?: Array<{
    label: string;
    href: string;
  }>;
}

export interface SiteSettings {
  wordmark: string;
  themeMode: "light" | "dark";
  accentColorOverride?: string;
  navigation: NavItem[];
  footer: {
    line1: string;
    line2: string;
    line3: string;
    line4: string;
  };
}
