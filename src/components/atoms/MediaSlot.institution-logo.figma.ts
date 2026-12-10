// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-78
// source=src/components/atoms/MediaSlot.astro
// component=MediaSlot
// Figma: Atoms / Media / Branding / Logo (1:78) → preset="institution-logo" · Fit (object-contain)
// The Figma "Media" slot holds the image; in code it is the `image` path
// (Keystatic media field), so it is not read from the instance.
import figma from "figma";

export default {
  example: figma.code`<MediaSlot preset="institution-logo" image="/images/media/your-image.jpg" alt="Describe the image" />`,
  imports: ['import MediaSlot from "../components/atoms/MediaSlot.astro";'],
  id: "media-slot-institution-logo",
  metadata: { nestable: true },
};
