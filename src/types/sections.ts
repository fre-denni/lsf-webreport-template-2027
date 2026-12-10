// src/types/sections.ts
// Organism props derived from the Keystatic schema, so every organism stays
// 1:1 with keystatic.config.ts (a schema change that breaks a component fails
// `npx astro check`).
import type { Entry } from "@keystatic/core/reader";
import type keystaticConfig from "../../keystatic.config";

type Singletons = (typeof keystaticConfig)["singletons"];

/**
 * Removes the Keystatic `figma` helper field (src/keystatic/figma-link.ts:
 * Figma links in the editor, never stored) from content types, so organism
 * props only describe real content.
 */
type StripFigma<T> = T extends ReadonlyArray<infer U>
  ? ReadonlyArray<StripFigma<U>>
  : T extends object
    ? { [K in keyof T as K extends "figma" ? never : K]: StripFigma<T[K]> }
    : T;

/** A page built from section blocks (all report pages except Credits). */
type SectionsPage = Entry<Singletons["process"]>;

export type Section = StripFigma<SectionsPage["sections"][number]>;
export type SectionKind = Section["discriminant"];
export type SectionProps<K extends SectionKind> = Extract<
  Section,
  { discriminant: K }
>["value"];

/** Credits template content (Conclusions · Team · References). */
export type CreditsContent = StripFigma<Entry<Singletons["credits"]>>;

/** Keystatic `mediaSlotObject()` value. */
export type MediaSlotValue = SectionProps<"featureSection">["media"];
