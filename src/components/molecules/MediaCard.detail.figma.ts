// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-103
// source=src/components/molecules/MediaCard.astro
// component=MediaCard
// Figma: Molecules / Cards / Captioned detail (1:103)
// variant="detail". Square media slot → media.
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const body = instance.getString("Body");

export default {
  example: figma.code`<MediaCard
  variant="detail"
  title="${heading}"
  body="${body}"
  media={{ image: "/images/media/your-image.jpg", alt: "Describe the image", preset: "square" }}
/>`,
  imports: ['import MediaCard from "../components/molecules/MediaCard.astro";'],
  id: "media-card-detail",
  metadata: { nestable: true },
};
