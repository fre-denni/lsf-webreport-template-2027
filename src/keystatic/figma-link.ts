// src/keystatic/figma-link.ts
// Keystatic helper field: shows "Open in Figma" links to the component the
// form edits (Dev Mode, where Code Connect snippets are visible).
// It stores nothing: the content JSON never gets a `figma` key.
//
// Links point to the student's own copy of the Figma file when
// Project Details → "Your Figma File URL" (siteData.figmaFileUrl) is set,
// otherwise to the template file. Duplicating a Figma file keeps node IDs,
// so the same node IDs work in both.
import { createElement as h } from "react";
import type { BasicFormField } from "@keystatic/core";
import siteData from "../content/settings/site.json";

export const COMMUNITY_FIGMA_URL =
  "https://www.figma.com/community/file/1712984438719089818";

/** Accepts any figma.com /design/ or /file/ link; returns the file URL without query. */
export function normalizeFigmaFileUrl(url: string | null | undefined): string | null {
  const match = url
    ?.trim()
    .match(/^https:\/\/(?:www\.)?figma\.com\/(?:design|file)\/([A-Za-z0-9]{22,128})(\/[^?#]*)?/);
  return match ? `https://www.figma.com/design/${match[1]}${match[2] ?? ""}` : null;
}

const settings = siteData as { figmaFileUrl?: string | null };
export const FIGMA_BASE_URL = normalizeFigmaFileUrl(settings.figmaFileUrl) ?? COMMUNITY_FIGMA_URL;

export type FigmaRef = { label: string; node: string };

/** "1:137" (or "1-137") → Dev Mode URL for that node in the active Figma file. */
export const figmaDevLink = (nodeId: string) =>
  `${FIGMA_BASE_URL}?node-id=${nodeId.replace(":", "-")}&m=dev`;

/**
 * figmaLink("Hero", "1:137") or figmaLink([{ label, node }, …]).
 * Keystatic admin UI only (not the report pages), so it uses Keystatic's own
 * CSS variables with plain fallbacks instead of the report tokens.
 */
export function figmaLink(
  refs: string | ReadonlyArray<FigmaRef>,
  node?: string,
): BasicFormField<null> {
  const links: ReadonlyArray<FigmaRef> =
    typeof refs === "string" ? [{ label: refs, node: node ?? "" }] : refs;

  return {
    kind: "form",
    label: "Figma",
    Input() {
      return h(
        "div",
        {
          style: {
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "4px 16px",
            fontSize: "0.875rem",
            color: "var(--ksv-color-foreground-neutral-secondary, #5c5c66)",
          },
        },
        h("span", { style: { fontWeight: 600 } }, "Figma"),
        ...links.map((link) =>
          h(
            "a",
            {
              key: link.node,
              href: figmaDevLink(link.node),
              target: "_blank",
              rel: "noopener noreferrer",
              style: {
                color: "var(--ksv-color-foreground-accent, #4f46e5)",
                textDecoration: "underline",
                textUnderlineOffset: "2px",
              },
            },
            `${link.label} ↗`,
          ),
        ),
      );
    },
    defaultValue: () => null,
    parse: () => null,
    serialize: () => ({ value: undefined }),
    validate: (value) => value,
    reader: { parse: () => null },
  };
}
