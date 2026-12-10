// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-159
// source=src/components/organisms/CompactCtaSection.astro
// component=CompactCtaSection
// Figma: Organisms / Actions / Call to action / Compact (1:159). Keystatic block: compactCta.
import figma from "figma";
const instance = figma.selectedInstance;

const heading = instance.getString("Heading");
const body = instance.getString("Body");
const showBody = instance.getBoolean("Show body");
const label = instance.findText("Label", { traverseInstances: true, path: ["Atoms / Actions / Button / Light"] });
const buttonLabel = label && label.type === "TEXT" ? label.textContent : "";

export default {
  example: figma.code`<CompactCtaSection
  heading="${heading}"
  showBody={${showBody ? "true" : "false"}}
  body="${body}"
  buttonLabel="${buttonLabel}"
  buttonHref="/process"
/>`,
  imports: ['import CompactCtaSection from "../components/organisms/CompactCtaSection.astro";'],
  id: "compact-cta-section",
  metadata: { nestable: false },
};
