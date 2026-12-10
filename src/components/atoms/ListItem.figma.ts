// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-21
// source=src/components/atoms/ListItem.astro
// component=ListItem
// Figma: Atoms / Lists / List item (1:21)
// Renders an <li>: place inside a <ul> / <ol>.
import figma from "figma";
const instance = figma.selectedInstance;
const text = instance.getString("Text");

export default {
  example: figma.code`<ListItem text="${text}" />`,
  imports: ['import ListItem from "../components/atoms/ListItem.astro";'],
  id: "list-item",
  metadata: { nestable: true },
};
