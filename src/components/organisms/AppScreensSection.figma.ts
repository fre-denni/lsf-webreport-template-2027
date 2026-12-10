// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-196
// source=src/components/organisms/AppScreensSection.astro
// component=AppScreensSection
// Figma: Organisms / Content sections / Application showcase (1:196)
// Keystatic block: appScreensSection. Section introduction → introHeading / introBody.
// Rows are read from the nested App screen instances (by their Code Connect id); media slots → Keystatic media fields.
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const introNode = instance.findConnectedInstance("section-intro");
const intro = introNode && introNode.type === "INSTANCE" ? introNode : null;
const introHeading = intro ? intro.getString("Heading") : "";
const introBody = intro && intro.getBoolean("Show body") ? intro.getString("Body") : "";
const screenNodes = instance.findConnectedInstances((node) => node.codeConnectId() === "app-screen-frame");
const screens = screenNodes.map((node) => ({
  caption: (node.type === "INSTANCE" ? node.getString("Caption") : ""),
  image: "/images/screens/your-screen.png",
}));

export default {
  example: figma.code`<AppScreensSection
  heading="${heading}"
  introHeading="${introHeading}"
  introBody="${introBody}"
  screens={${JSON.stringify(screens, null, 2).replace(/\n/g, "\n  ")}}
/>`,
  imports: ['import AppScreensSection from "../components/organisms/AppScreensSection.astro";'],
  id: "app-screens-section",
  metadata: { nestable: false },
};
