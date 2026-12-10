// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-236
// source=src/components/organisms/ConclusionsSection.astro
// component=ConclusionsSection
// Figma: Organisms / Content sections / Conclusions (1:236)
// Keystatic block: conclusionsSection.
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const body = instance.getString("Body");

export default {
  example: figma.code`<ConclusionsSection heading="${heading}" body="${body}" />`,
  imports: ['import ConclusionsSection from "../components/organisms/ConclusionsSection.astro";'],
  id: "conclusions-section",
  metadata: { nestable: false },
};
