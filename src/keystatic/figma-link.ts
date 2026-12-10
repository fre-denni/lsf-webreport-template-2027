// src/keystatic/figma-link.ts
// Keystatic helper field: shows "Open in Figma" links to the component the
// form edits (Dev Mode, where Code Connect snippets are visible).
// It stores nothing: the content JSON never gets a `figma` key.
import { createElement as h } from "react";
import type { BasicFormField } from "@keystatic/core";

const FIGMA_FILE =
  "https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template";

export type FigmaRef = { label: string; node: string };

/** "1:137" → Dev Mode URL for that node. */
export const figmaUrl = (node: string) =>
  `${FIGMA_FILE}?node-id=${node.replace(":", "-")}&m=dev`;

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
              href: figmaUrl(link.node),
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
