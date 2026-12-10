// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-111
// source=src/components/molecules/ProfileCard.astro
// component=ProfileCard
// Figma: Molecules / People / Profile (1:111)
// Heading → name · Body → supportingText · Portrait media slot → portrait.
import figma from "figma";
const instance = figma.selectedInstance;
const name = instance.getString("Heading");
const supportingText = instance.getString("Body");

export default {
  example: figma.code`<ProfileCard name="${name}" supportingText="${supportingText}" portrait="/images/team/your-portrait.jpg" />`,
  imports: ['import ProfileCard from "../components/molecules/ProfileCard.astro";'],
  id: "profile-card",
  metadata: { nestable: true },
};
