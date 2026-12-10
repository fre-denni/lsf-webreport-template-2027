// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-154
// source=src/components/organisms/WideCtaSection.astro
// component=WideCtaSection
// Figma: Organisms / Actions / Call to action / Wide (1:154). Keystatic block: wideCta.
import figma from "figma";
const instance = figma.selectedInstance;

const heading = instance.getString("Heading");
const body = instance.getString("Body");
const showBody = instance.getBoolean("Show body");
const label = instance.findText("Label", { traverseInstances: true, path: ["Atoms / Actions / Button / Light"] });
const buttonLabel = label && label.type === "TEXT" ? label.textContent : "";

export default {
  example: figma.code`<WideCtaSection
  heading="${heading}"
  showBody={${showBody ? "true" : "false"}}
  body="${body}"
  buttonLabel="${buttonLabel}"
  buttonHref="/process"
/>`,
  imports: ['import WideCtaSection from "../components/organisms/WideCtaSection.astro";'],
  id: "wide-cta-section",
  metadata: { nestable: false },
};
