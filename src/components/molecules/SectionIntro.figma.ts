// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-83
// source=src/components/molecules/SectionIntro.astro
// component=SectionIntro
// Figma: Molecules / Copy / Section introduction (1:83)
// Show body = false → body omitted.
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const body = instance.getString("Body");
const showBody = instance.getBoolean("Show body");

export default {
  example: figma.code`<SectionIntro heading="${heading}"${showBody ? ` body="${body}"` : ""} />`,
  imports: ['import SectionIntro from "../components/molecules/SectionIntro.astro";'],
  id: "section-intro",
  metadata: { nestable: true },
};
