// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-309
// source=src/components/organisms/InstitutionSection.astro
// component=InstitutionSection
// Figma: Organisms / Credits and references / Institution credits (1:309)
// Keystatic block: institutionSection. Logo media slot (163:120 · Fit) → logo.
import figma from "figma";
const instance = figma.selectedInstance;
const creditText = instance.getString("Credit");

export default {
  example: figma.code`<InstitutionSection logo="/images/brand/your-logo.svg" creditText={${JSON.stringify(creditText)}} />`,
  imports: ['import InstitutionSection from "../components/organisms/InstitutionSection.astro";'],
  id: "institution-section",
  metadata: { nestable: false },
};
