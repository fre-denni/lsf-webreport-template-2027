// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-17
// source=src/components/atoms/Tag.astro
// component=Tag
// Figma: Atoms / Badges / Tag (1:17)
import figma from "figma";
const instance = figma.selectedInstance;
const label = instance.getString("Label");

export default {
  example: figma.code`<Tag label="${label}" />`,
  imports: ['import Tag from "../components/atoms/Tag.astro";'],
  id: "tag",
  metadata: { nestable: true },
};
