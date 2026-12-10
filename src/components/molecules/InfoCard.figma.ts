// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-115
// source=src/components/molecules/InfoCard.astro
// component=InfoCard
// Figma: Molecules / Panels / Info panel (1:115)
// Text-only panel. The media panels (Feedback / Testing) are InfoPanel.
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const body = instance.getString("Body");

export default {
  example: figma.code`<InfoCard title="${heading}" body="${body}" />`,
  imports: ['import InfoCard from "../components/molecules/InfoCard.astro";'],
  id: "info-card",
  metadata: { nestable: true },
};
