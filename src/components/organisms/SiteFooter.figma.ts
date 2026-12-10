// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-130
// source=src/components/organisms/SiteFooter.astro
// component=SiteFooter
// Figma: Organisms / Site chrome / Site footer (1:130).
// In pages the lines are fixed: src/config/site.ts (FOOTER).
import figma from "figma";
const instance = figma.selectedInstance;

const line1 = instance.getString("Line 1");
const line2 = instance.getString("Line 2");
const line3 = instance.getString("Line 3");
const line4 = instance.getString("Line 4");

export default {
  example: figma.code`<SiteFooter
  footer={{
    line1: "${line1}",
    line2: "${line2}",
    line3: "${line3}",
    line4: "${line4}",
  }}
/>`,
  imports: ['import SiteFooter from "../components/organisms/SiteFooter.astro";'],
  id: "site-footer",
  metadata: { nestable: false },
};
