// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-28
// source=src/components/atoms/MediaSlot.astro
// component=MediaSlot
// Figma: Atoms / Media / Images / Feature (1:28) → preset="feature" · Fill / Crop (object-cover)
// The Figma "Media" slot holds the image; in code it is the `image` path
// (Keystatic media field), so it is not read from the instance.
import figma from "figma";

export default {
  example: figma.code`<MediaSlot preset="feature" image="/images/media/your-image.jpg" alt="Describe the image" />`,
  imports: ['import MediaSlot from "../components/atoms/MediaSlot.astro";'],
  id: "media-slot-feature",
  metadata: { nestable: true },
};
