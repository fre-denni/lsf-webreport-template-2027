// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-187
// source=src/components/organisms/TechnologySection.astro
// component=TechnologySection
// Figma: Organisms / Content sections / Technology split (1:187)
// Keystatic block: technologySection. Each Info panel → a text-only panel (no image → InfoCard).
// Figma's tall diagram and Feature copy have no field in the Keystatic schema (see handoff).
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const panelNodes = instance.findConnectedInstances((node) => node.codeConnectId() === "info-card");
const panels = panelNodes.map((node) => ({
  mediaPosition: "right",
  title: (node.type === "INSTANCE" ? node.getString("Heading") : ""),
  body: (node.type === "INSTANCE" ? node.getString("Body") : ""),
  media: { image: null, alt: "", preset: "square", caption: "" },
}));

export default {
  example: figma.code`<TechnologySection
  heading="${heading}"
  panels={${JSON.stringify(panels, null, 2).replace(/\n/g, "\n  ")}}
/>`,
  imports: ['import TechnologySection from "../components/organisms/TechnologySection.astro";'],
  id: "technology-section",
  metadata: { nestable: false },
};
