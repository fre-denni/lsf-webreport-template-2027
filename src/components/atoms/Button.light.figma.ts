// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-15
// source=src/components/atoms/Button.astro
// component=Button
// Figma: Atoms / Actions / Button / Light (1:15)
// Contrasting action on dark or accent surfaces (CTA panels).
import figma from "figma";
const instance = figma.selectedInstance;
const label = instance.getString("Label");

export default {
  example: figma.code`<Button label="${label}" href="/process" variant="light" />`,
  imports: ['import Button from "../components/atoms/Button.astro";'],
  id: "button-light",
  metadata: { nestable: true },
};
