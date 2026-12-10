// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-23
// source=src/components/atoms/MediaSlot.astro
// component=MediaSlot
// Figma: Atoms / Media / Images / Hero circle (1:23) → preset="hero-circle" · Fill / Crop (object-cover)
// The Figma "Media" slot holds the image; in code it is the `image` path
// (Keystatic media field), so it is not read from the instance.
import figma from "figma";

export default {
  example: figma.code`<MediaSlot preset="hero-circle" image="/images/media/your-image.jpg" alt="Describe the image" />`,
  imports: ['import MediaSlot from "../components/atoms/MediaSlot.astro";'],
  id: "media-slot-hero-circle",
  metadata: { nestable: true },
};
