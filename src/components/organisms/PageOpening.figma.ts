// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-135
// source=src/components/organisms/PageOpening.astro
// component=PageOpening
// Figma: Organisms / Page openings / Page title (1:135)
// Not a Keystatic block: added automatically at the top of every page except Landing, from the page name.
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");

export default {
  example: figma.code`<PageOpening heading="${heading}" />`,
  imports: ['import PageOpening from "../components/organisms/PageOpening.astro";'],
  id: "page-opening",
  metadata: { nestable: false },
};
