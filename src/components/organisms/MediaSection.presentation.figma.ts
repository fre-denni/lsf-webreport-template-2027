// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-181
// source=src/components/organisms/MediaSection.astro
// component=MediaSection
// Figma: Organisms / Media / Presentation media (1:181)
// Keystatic block: mediaSection with preset "presentation" (the preset sets width, ratio and Fit).
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");

export default {
  example: figma.code`<MediaSection
  heading="${heading}"
  media={{ image: "/images/media/your-image.jpg", alt: "", preset: "presentation", caption: "" }}
/>`,
  imports: ['import MediaSection from "../components/organisms/MediaSection.astro";'],
  id: "media-section-presentation",
  metadata: { nestable: false },
};
