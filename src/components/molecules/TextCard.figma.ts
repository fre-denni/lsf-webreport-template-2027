// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-95
// source=src/components/molecules/TextCard.astro
// component=TextCard
// Figma: Molecules / Cards / Text card (1:95)
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const body = instance.getString("Body");

export default {
  example: figma.code`<TextCard title="${heading}" body="${body}" />`,
  imports: ['import TextCard from "../components/molecules/TextCard.astro";'],
  id: "text-card",
  metadata: { nestable: true },
};
