// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-309
// source=src/components/organisms/InstitutionSection.astro
// component=InstitutionSection
// Figma: Organisms / Credits and references / Institution credits (1:309)
// Fixed on Credits pages (INSTITUTION in src/config/site.ts); logo defaults to the PoliMi logo (1:355).
import figma from "figma";
const instance = figma.selectedInstance;
const creditText = instance.getString("Credit");

export default {
  example: figma.code`<InstitutionSection creditText={${JSON.stringify(creditText)}} />`,
  imports: ['import InstitutionSection from "../components/organisms/InstitutionSection.astro";'],
  id: "institution-section",
  metadata: { nestable: false },
};
