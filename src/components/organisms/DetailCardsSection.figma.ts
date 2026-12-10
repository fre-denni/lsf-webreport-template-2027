// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-217
// source=src/components/organisms/DetailCardsSection.astro
// component=DetailCardsSection
// Figma: Organisms / Card collections / Detail card row (1:217)
// Keystatic block: detailCardsSection.
// Rows are read from the nested Captioned detail instances (by their Code Connect id); media slots → Keystatic media fields.
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const cardNodes = instance.findConnectedInstances((node) => node.codeConnectId() === "media-card-detail");
const cards = cardNodes.map((node) => ({
  title: (node.type === "INSTANCE" ? node.getString("Heading") : ""),
  body: (node.type === "INSTANCE" ? node.getString("Body") : ""),
  media: { image: "/images/media/your-image.jpg", alt: "", preset: "square", caption: "" },
}));

export default {
  example: figma.code`<DetailCardsSection
  heading="${heading}"
  cards={${JSON.stringify(cards, null, 2).replace(/\n/g, "\n  ")}}
/>`,
  imports: ['import DetailCardsSection from "../components/organisms/DetailCardsSection.astro";'],
  id: "detail-cards-section",
  metadata: { nestable: false },
};
