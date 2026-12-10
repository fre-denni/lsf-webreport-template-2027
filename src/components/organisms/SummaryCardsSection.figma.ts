// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-145
// source=src/components/organisms/SummaryCardsSection.astro
// component=SummaryCardsSection
// Figma: Organisms / Card collections / Abstract card grid (1:145)
// Keystatic block: summaryCardsSection. A card without an image renders as the Abstract card.
// Rows are read from the nested Abstract card instances (by their Code Connect id); media slots → Keystatic media fields.
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const cardNodes = instance.findConnectedInstances((node) => node.codeConnectId() === "abstract-card");
const cards = cardNodes.map((node) => {
  const badgeLayer = node.type === "INSTANCE" ? node.findText("Number", { traverseInstances: true }) : null;
  return {
    badge: badgeLayer && badgeLayer.type === "TEXT" ? badgeLayer.textContent : "",
    title: (node.type === "INSTANCE" ? node.getString("Heading") : ""),
    body: (node.type === "INSTANCE" ? node.getString("Body") : ""),
    media: { image: null, alt: "", preset: "square", caption: "" },
  };
});

export default {
  example: figma.code`<SummaryCardsSection
  heading="${heading}"
  cards={${JSON.stringify(cards, null, 2).replace(/\n/g, "\n  ")}}
/>`,
  imports: ['import SummaryCardsSection from "../components/organisms/SummaryCardsSection.astro";'],
  id: "summary-cards-section",
  metadata: { nestable: false },
};
