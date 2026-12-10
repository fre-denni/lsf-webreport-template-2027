// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-230
// source=src/components/organisms/PostersSection.astro
// component=PostersSection
// Figma: Organisms / Media / Poster gallery (1:230)
// Keystatic block: postersSection. One row per Poster media atom (420:593 · Fit); Figma has no poster titles.
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const posterNodes = instance.findConnectedInstances((node) => node.codeConnectId() === "media-slot-poster");
const posters = posterNodes.map((_, index) => ({
  title: `Poster ${index + 1}`,
  caption: "",
  image: "/images/posters/your-poster.png",
}));

export default {
  example: figma.code`<PostersSection
  heading="${heading}"
  posters={${JSON.stringify(posters, null, 2).replace(/\n/g, "\n  ")}}
/>`,
  imports: ['import PostersSection from "../components/organisms/PostersSection.astro";'],
  id: "posters-section",
  metadata: { nestable: false },
};
