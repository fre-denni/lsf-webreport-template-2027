// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-255
// source=src/components/organisms/ReferencesSection.astro
// component=ReferencesSection
// Figma: Organisms / Credits and references / References (1:255)
// Keystatic block: referencesSection. “Group heading” layers start a group; the
// following “Citation” layers belong to it. Numbers (1., 2. …) are generated in code.
import figma from "figma";
const instance = figma.selectedInstance;
const heading = instance.getString("Heading");
const groups: { groupTitle: string; citations: string[] }[] = [];
for (const node of instance.findLayers((n) => n.type === "TEXT" && (n.name === "Group heading" || n.name === "Citation"))) {
  if (node.type !== "TEXT") continue;
  if (node.name === "Group heading") groups.push({ groupTitle: node.textContent, citations: [] });
  else if (groups.length > 0) groups[groups.length - 1].citations.push(node.textContent);
  else groups.push({ groupTitle: "", citations: [node.textContent] });
}

export default {
  example: figma.code`<ReferencesSection
  heading="${heading}"
  groups={${JSON.stringify(groups, null, 2).replace(/\n/g, "\n  ")}}
/>`,
  imports: ['import ReferencesSection from "../components/organisms/ReferencesSection.astro";'],
  id: "references-section",
  metadata: { nestable: false },
};
