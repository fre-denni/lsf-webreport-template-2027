// src/lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge must know the project's custom @theme font sizes
 * (src/styles/global.css → --text-*). Otherwise `text-navigation` and
 * `text-text-supporting` look like the same "text-*" group and the size is
 * silently dropped. Keep this list in sync with the --text-* tokens.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "display",
        "page-title",
        "cta",
        "featured",
        "section",
        "subsection",
        "navigation",
        "nav-link",
        "label",
        "body-intro",
        "body-lead",
        "body",
        "body-compact",
        "card-title",
        "badge",
        "brand",
        "caption",
        "media-label",
        "footer",
        "footer-secondary",
        "feature-title",
        "panel-title",
        "card-title-compact",
        "info-title",
        "cta-compact",
        "group-title",
        "body-secondary",
        "body-relaxed",
        "caption-emphasis",
        "tag",
        "reference",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** "Field Research" → "field-research" (URL slug for New Pages). */
export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
