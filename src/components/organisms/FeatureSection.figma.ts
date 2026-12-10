// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-315
// source=src/components/organisms/FeatureSection.astro
// component=FeatureSection
// Figma: Organisms / Content sections / Feature section (1:315). Keystatic block: featureSection.
// Heading / Body live on the nested Feature copy molecule; the media slot is media.image.
import figma from "figma";
const instance = figma.selectedInstance;

const mediaPosition = instance.getEnum("Media position", {
  Right: "right",
  Left: "left",
});
const showTags = instance.getBoolean("Show tags");
const copy = instance.findInstance("Molecules / Copy / Feature copy");
const heading = copy && copy.type === "INSTANCE" ? copy.getString("Heading") : "";
const body = copy && copy.type === "INSTANCE" ? copy.getString("Body") : "";

export default {
  example: figma.code`<FeatureSection
  mediaPosition="${mediaPosition}"
  showTags={${showTags ? "true" : "false"}}
  tags={["Tag", "Tag"]}
  heading="${heading}"
  body="${body}"
  media={{ image: "/images/media/your-image.jpg", alt: "Describe the image", preset: "feature", caption: "" }}
/>`,
  imports: ['import FeatureSection from "../components/organisms/FeatureSection.astro";'],
  id: "feature-section",
  metadata: { nestable: false },
};
