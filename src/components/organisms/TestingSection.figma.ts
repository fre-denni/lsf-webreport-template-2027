// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-204
// source=src/components/organisms/TestingSection.astro
// component=TestingSection
// Figma: Organisms / Content sections / Testing case studies (1:204)
// Keystatic block: testingSection. Section introduction → introHeading / introBody.
// Case study media alternates right / left automatically.
// Rows are read from the nested Panels / Testing instances (by their Code Connect id); media slots → Keystatic media fields.
import figma from "figma";
const instance = figma.selectedInstance;
const introNode = instance.findConnectedInstance("section-intro");
const intro = introNode && introNode.type === "INSTANCE" ? introNode : null;
const introHeading = intro ? intro.getString("Heading") : "";
const introBody = intro && intro.getBoolean("Show body") ? intro.getString("Body") : "";
const studyNodes = instance.findConnectedInstances((node) => node.codeConnectId() === "info-panel-testing");
const caseStudies = studyNodes.map((node) => ({
  title: (node.type === "INSTANCE" ? node.getString("Heading") : ""),
  body: (node.type === "INSTANCE" ? node.getString("Body") : ""),
  media: { image: "/images/media/your-image.jpg", alt: "", preset: "square", caption: "" },
}));

export default {
  example: figma.code`<TestingSection
  introHeading="${introHeading}"
  introBody="${introBody}"
  caseStudies={${JSON.stringify(caseStudies, null, 2).replace(/\n/g, "\n  ")}}
/>`,
  imports: ['import TestingSection from "../components/organisms/TestingSection.astro";'],
  id: "testing-section",
  metadata: { nestable: false },
};
