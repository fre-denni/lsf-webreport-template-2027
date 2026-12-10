// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-11
// source=src/components/atoms/NavLink.astro
// component=NavLink
// Figma: Atoms / Navigation / Nav link (1:11)
// variant="bar" in the desktop header, variant="row" (48 px) in the Mobile side menu.
import figma from "figma";
const instance = figma.selectedInstance;
const label = instance.getString("Label");

export default {
  example: figma.code`<NavLink label="${label}" href="/process" variant="bar" />`,
  imports: ['import NavLink from "../components/atoms/NavLink.astro";'],
  id: "nav-link",
  metadata: { nestable: true },
};
