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
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
