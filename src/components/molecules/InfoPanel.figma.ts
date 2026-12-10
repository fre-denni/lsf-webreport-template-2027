// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-336
// source=src/components/molecules/InfoPanel.astro
// component=InfoPanel
// Figma: Molecules / Panels / Feedback (1:336)
// surface="tinted". Testing panel: InfoPanel.testing.figma.ts.
// "Additional content" slot → items (the text of each List item).
// The Square media slot → media (Keystatic media field).
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const body = instance.getString("Body");
const mediaPosition = instance.getEnum("Media position", {
  Right: "right",
  Left: "left",
});
const items = instance
  .findLayers((node) => node.type === "TEXT" && node.name === "List text", { traverseInstances: true })
  .map((node) => (node.type === "TEXT" ? node.textContent : ""))
  .filter((text) => text !== "");
const itemsCode = items.length > 0 ? `\n  items={${JSON.stringify(items)}}` : "";

export default {
  example: figma.code`<InfoPanel
  title="${heading}"
  body="${body}"
  mediaPosition="${mediaPosition}"
  surface="tinted"${itemsCode}
  media={{ image: "/images/media/your-image.jpg", alt: "Describe the image", preset: "square" }}
/>`,
  imports: ['import InfoPanel from "../components/molecules/InfoPanel.astro";'],
  id: "info-panel-feedback",
  metadata: { nestable: false },
};
