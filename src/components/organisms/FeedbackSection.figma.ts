// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-224
// source=src/components/organisms/FeedbackSection.astro
// component=FeedbackSection
// Figma: Organisms / Content sections / Feedback panels (1:224)
// Keystatic block: feedbackSection. Each panel keeps its Media position.
// Rows are read from the nested Panels / Feedback instances (by their Code Connect id); media slots → Keystatic media fields.
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const panelNodes = instance.findConnectedInstances((node) => node.codeConnectId() === "info-panel-feedback");
const panels = panelNodes.map((node) => ({
  mediaPosition: node.type === "INSTANCE" ? node.getEnum("Media position", { Right: "right", Left: "left" }) : "right",
  title: (node.type === "INSTANCE" ? node.getString("Heading") : ""),
  body: (node.type === "INSTANCE" ? node.getString("Body") : ""),
  media: { image: "/images/media/your-image.jpg", alt: "", preset: "square", caption: "" },
}));

export default {
  example: figma.code`<FeedbackSection
  heading="${heading}"
  panels={${JSON.stringify(panels, null, 2).replace(/\n/g, "\n  ")}}
/>`,
  imports: ['import FeedbackSection from "../components/organisms/FeedbackSection.astro";'],
  id: "feedback-section",
  metadata: { nestable: false },
};
