// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-89
// source=src/components/molecules/MediaCard.astro
// component=MediaCard
// Figma: Molecules / Cards / Numbered media card (1:89)
// variant="numbered". Captioned detail: MediaCard.detail.figma.ts.
// Step badge Number → badge · Scenario media slot → media.
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const body = instance.getString("Body");
const badgeLayer = instance.findText("Number", { traverseInstances: true, path: ["Atoms / Badges / Step badge"] });
const badge = badgeLayer.type === "TEXT" ? badgeLayer.textContent : "";

export default {
  example: figma.code`<MediaCard
  variant="numbered"
  badge="${badge}"
  title="${heading}"
  body="${body}"
  media={{ image: "/images/media/your-image.jpg", alt: "Describe the image", preset: "scenario" }}
/>`,
  imports: ['import MediaCard from "../components/molecules/MediaCard.astro";'],
  id: "media-card-numbered",
  metadata: { nestable: true },
};
