// src/types/sections.ts
// Organism props derived from the Keystatic `sections` blocks, so every
// organism stays 1:1 with keystatic.config.ts (a schema change that breaks a
// component fails `npx astro check`).
import type { Entry } from "@keystatic/core/reader";
import type keystaticConfig from "../../keystatic.config";

type Page = Entry<(typeof keystaticConfig)["collections"]["pages"]>;

export type Section = Page["sections"][number];
export type SectionKind = Section["discriminant"];
export type SectionProps<K extends SectionKind> = Extract<
  Section,
  { discriminant: K }
>["value"];

/** Keystatic `mediaSlotObject()` value. */
export type MediaSlotValue = SectionProps<"featureSection">["media"];
