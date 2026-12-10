// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-48
// source=src/components/atoms/MediaSlot.astro
// component=MediaSlot
// Figma: Atoms / Media / Devices / Phone (1:48) → preset="phone" · Fit (object-contain)
// The Figma "Media" slot holds the image; in code it is the `image` path
// (Keystatic media field), so it is not read from the instance.
import figma from "figma";

export default {
  example: figma.code`<MediaSlot preset="phone" image="/images/media/your-image.jpg" alt="Describe the image" />`,
  imports: ['import MediaSlot from "../components/atoms/MediaSlot.astro";'],
  id: "media-slot-phone",
  metadata: { nestable: true },
};
