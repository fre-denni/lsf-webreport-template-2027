// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-86
// source=src/components/molecules/FeatureCopy.astro
// component=FeatureCopy
// Figma: Molecules / Copy / Feature copy (1:86)
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const body = instance.getString("Body");

export default {
  example: figma.code`<FeatureCopy heading="${heading}" body="${body}" />`,
  imports: ['import FeatureCopy from "../components/molecules/FeatureCopy.astro";'],
  id: "feature-copy",
  metadata: { nestable: true },
};
