// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-240
// source=src/components/organisms/TeamSection.astro
// component=TeamSection
// Figma: Organisms / People / Team profiles (1:240)
// Keystatic block: teamSection.
// Rows are read from the nested Profile instances (by their Code Connect id); media slots → Keystatic media fields.
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const memberNodes = instance.findConnectedInstances((node) => node.codeConnectId() === "profile-card");
const members = memberNodes.map((node) => ({
  name: (node.type === "INSTANCE" ? node.getString("Heading") : ""),
  supportingText: (node.type === "INSTANCE" ? node.getString("Body") : ""),
  portrait: "/images/team/your-portrait.jpg",
}));

export default {
  example: figma.code`<TeamSection
  heading="${heading}"
  members={${JSON.stringify(members, null, 2).replace(/\n/g, "\n  ")}}
/>`,
  imports: ['import TeamSection from "../components/organisms/TeamSection.astro";'],
  id: "team-section",
  metadata: { nestable: false },
};
