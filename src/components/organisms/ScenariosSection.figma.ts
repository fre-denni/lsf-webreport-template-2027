// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-164
// source=src/components/organisms/ScenariosSection.astro
// component=ScenariosSection
// Figma: Organisms / Card collections / Scenario card grid (1:164)
// Keystatic block: scenariosSection. Step numbers (01, 02 …) are generated from row order.
// Rows are read from the nested Numbered media card instances (by their Code Connect id); media slots → Keystatic media fields.
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const rowNodes = instance.findConnectedInstances((node) => node.codeConnectId() === "media-card-numbered");
const rows = rowNodes.map((node) => ({
  title: (node.type === "INSTANCE" ? node.getString("Heading") : ""),
  body: (node.type === "INSTANCE" ? node.getString("Body") : ""),
  media: { image: "/images/media/your-image.jpg", alt: "", preset: "scenario", caption: "" },
}));

export default {
  example: figma.code`<ScenariosSection
  heading="${heading}"
  rows={${JSON.stringify(rows, null, 2).replace(/\n/g, "\n  ")}}
/>`,
  imports: ['import ScenariosSection from "../components/organisms/ScenariosSection.astro";'],
  id: "scenarios-section",
  metadata: { nestable: false },
};
