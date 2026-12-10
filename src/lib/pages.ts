// src/lib/pages.ts
// New Pages (Keystatic singleton "newPages": one list, drag to reorder).
//   Header menu    → /<page-name-slug>, top-level link before Credits
//   Inside System  → /system/<page-name-slug>, in the System dropdown
// The list order is the menu order.
import process from "node:process";
import { createReader, type Entry } from "@keystatic/core/reader";
import keystaticConfig from "../../keystatic.config";
import { NAVIGATION } from "../config/site";
import type { NavItem } from "../types/report";
import { slugify } from "./utils";

const reader = createReader(process.cwd(), keystaticConfig);

type NewPageEntry = Entry<(typeof keystaticConfig)["singletons"]["newPages"]>["pages"][number];

export type ExtraPage = {
  /** Page name as typed in Keystatic. */
  name: string;
  /** URL path without slashes, e.g. "field-research" or "system/field-research". */
  path: string;
  placement: "top" | "system";
  template: NewPageEntry["template"];
};

const SYSTEM_HREF = "/system";

export async function listExtraPages(): Promise<ExtraPage[]> {
  // Content that no longer matches the schema is skipped (fix it in Keystatic).
  const entry = await reader.singletons.newPages.read().catch((error) => {
    console.warn(`[New Pages] skipped: ${error instanceof Error ? error.message : error}`);
    return null;
  });
  const seen = new Set<string>();
  const pages: ExtraPage[] = [];
  for (const page of entry?.pages ?? []) {
    const slug = slugify(page.name);
    if (!slug) continue;
    const path = page.menuPlacement === "system" ? `system/${slug}` : slug;
    if (seen.has(path)) continue; // duplicate name: the first one wins
    seen.add(path);
    pages.push({ name: page.name.trim(), path, placement: page.menuPlacement, template: page.template });
  }
  return pages;
}

/** Fixed menu + New Pages (top-level before Credits, or inside System), in list order. */
export function buildNavigation(extraPages: ReadonlyArray<ExtraPage>): NavItem[] {
  const top = extraPages.filter((page) => page.placement === "top");
  const system = extraPages.filter((page) => page.placement === "system");
  const toItem = (page: ExtraPage) => ({ label: page.name, href: `/${page.path}` });

  const items: NavItem[] = NAVIGATION.map((item) =>
    item.href === SYSTEM_HREF
      ? { ...item, subItems: [...(item.subItems ?? []), ...system.map(toItem)] }
      : { ...item },
  );
  const creditsIndex = items.findIndex((item) => item.href === "/credits");
  items.splice(creditsIndex === -1 ? items.length : creditsIndex, 0, ...top.map((page) => ({ ...toItem(page), subItems: [] })));
  return items;
}
