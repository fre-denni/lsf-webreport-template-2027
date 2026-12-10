// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-210
// source=src/components/organisms/TextCardsSection.astro
// component=TextCardsSection
// Figma: Organisms / Card collections / Ergonomics card row (1:210)
// Keystatic block: textCardsSection.
// Rows are read from the nested Text card instances (by their Code Connect id).
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const cardNodes = instance.findConnectedInstances((node) => node.codeConnectId() === "text-card");
const cards = cardNodes.map((node) => ({
  title: (node.type === "INSTANCE" ? node.getString("Heading") : ""),
  body: (node.type === "INSTANCE" ? node.getString("Body") : ""),
}));

export default {
  example: figma.code`<TextCardsSection
  heading="${heading}"
  cards={${JSON.stringify(cards, null, 2).replace(/\n/g, "\n  ")}}
/>`,
  imports: ['import TextCardsSection from "../components/organisms/TextCardsSection.astro";'],
  id: "text-cards-section",
  metadata: { nestable: false },
};
