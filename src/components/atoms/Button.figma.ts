// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-13
// source=src/components/atoms/Button.astro
// component=Button
// Figma: Atoms / Actions / Button / Dark (1:13)
// Primary action on light surfaces. Light variant: Button.light.figma.ts.
import figma from "figma";
const instance = figma.selectedInstance;
const label = instance.getString("Label");

export default {
  example: figma.code`<Button label="${label}" href="/process" variant="dark" />`,
  imports: ['import Button from "../components/atoms/Button.astro";'],
  id: "button-dark",
  metadata: { nestable: true },
};
