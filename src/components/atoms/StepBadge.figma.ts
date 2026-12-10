// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-19
// source=src/components/atoms/StepBadge.astro
// component=StepBadge
// Figma: Atoms / Badges / Step badge (1:19)
import figma from "figma";
const instance = figma.selectedInstance;
const number = instance.getString("Number");

export default {
  example: figma.code`<StepBadge label="${number}" />`,
  imports: ['import StepBadge from "../components/atoms/StepBadge.astro";'],
  id: "step-badge",
  metadata: { nestable: true },
};
