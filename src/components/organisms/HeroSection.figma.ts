// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-137
// source=src/components/organisms/HeroSection.astro
// component=HeroSection
// Figma: Organisms / Page openings / Hero (1:137 · mobile 21:2251). Keystatic block: hero.
// "Hero background" slot → background.image (full-bleed, Fill / Crop + scrim).
import figma from "figma";
const instance = figma.selectedInstance;

const headline = instance.getString("Headline");
const body = instance.getString("Body");
const showButton = instance.getBoolean("Show button");
const label = instance.findText("Label", { traverseInstances: true, path: ["Atoms / Actions / Button / Dark"] });
const buttonLabel = label && label.type === "TEXT" ? label.textContent : "";

export default {
  example: figma.code`<HeroSection
  headline="${headline}"
  body="${body}"
  showButton={${showButton ? "true" : "false"}}
  buttonLabel="${buttonLabel}"
  buttonHref="/process"
  background={{ image: "/images/hero/your-image.jpg", alt: "Describe the image", focalPoint: "auto" }}
/>`,
  imports: ['import HeroSection from "../components/organisms/HeroSection.astro";'],
  id: "hero-section",
  metadata: { nestable: false },
};
