// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-98
// source=src/components/molecules/AbstractCard.astro
// component=AbstractCard
// Figma: Molecules / Cards / Abstract card (1:98)
// Step badge Number → badge.
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const body = instance.getString("Body");
const badgeLayer = instance.findText("Number", { traverseInstances: true, path: ["Atoms / Badges / Step badge"] });
const badge = badgeLayer.type === "TEXT" ? badgeLayer.textContent : "";

export default {
  example: figma.code`<AbstractCard badge="${badge}" title="${heading}" body="${body}" />`,
  imports: ['import AbstractCard from "../components/molecules/AbstractCard.astro";'],
  id: "abstract-card",
  metadata: { nestable: true },
};
