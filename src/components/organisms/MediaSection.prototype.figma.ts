// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-184
// source=src/components/organisms/MediaSection.astro
// component=MediaSection
// Figma: Organisms / Media / Prototype media (1:184)
// Keystatic block: mediaSection with preset "embed" (the preset sets width, ratio and Fit).
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");

export default {
  example: figma.code`<MediaSection
  heading="${heading}"
  media={{ image: "/images/media/your-image.jpg", alt: "", preset: "embed", caption: "" }}
/>`,
  imports: ['import MediaSection from "../components/organisms/MediaSection.astro";'],
  id: "media-section-prototype",
  metadata: { nestable: false },
};
