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

export interface SiteSettings {
  wordmark: string;
  themeMode: "light" | "dark";
  accentColorOverride?: string;
  navigation: ReadonlyArray<NavItem>;
  footer: {
    line1: string;
    line2: string;
    line3: string;
    line4: string;
  };
}
