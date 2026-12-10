// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-175
// source=src/components/organisms/MediaSection.astro
// component=MediaSection
// Figma: Organisms / Media / Architecture diagram (1:175)
// Keystatic block: mediaSection with preset "wide-diagram" (the preset sets width, ratio and Fit).
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");

export default {
  example: figma.code`<MediaSection
  heading="${heading}"
  media={{ image: "/images/media/your-image.jpg", alt: "", preset: "wide-diagram", caption: "" }}
/>`,
  imports: ['import MediaSection from "../components/organisms/MediaSection.astro";'],
  id: "media-section-wide-diagram",
  metadata: { nestable: false },
};
