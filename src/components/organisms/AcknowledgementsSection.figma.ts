// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-247
// source=src/components/organisms/AcknowledgementsSection.astro
// component=AcknowledgementsSection
// Figma: Organisms / Credits and references / Acknowledgements (1:247)
// Keystatic block: acknowledgementsSection. Each “Acknowledgement” text layer becomes one name line.
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const names = instance
  .findLayers((node) => node.type === "TEXT" && node.name === "Acknowledgement")
  .map((node) => (node.type === "TEXT" ? node.textContent : ""))
  .filter((name) => name !== "");
const items = [{ roleOrGroup: "", names: names.join("\n") }];

export default {
  example: figma.code`<AcknowledgementsSection
  heading="${heading}"
  items={${JSON.stringify(items, null, 2).replace(/\n/g, "\n  ")}}
/>`,
  imports: ['import AcknowledgementsSection from "../components/organisms/AcknowledgementsSection.astro";'],
  id: "acknowledgements-section",
  metadata: { nestable: false },
};
