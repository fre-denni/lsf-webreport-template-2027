// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=23-2167
// source=src/components/organisms/MobileDrawer.astro
// component=MobileDrawer
// Figma: Organisms / Site chrome / Mobile side menu (23:2167)
// Rendered by SiteHeader below 768 px (WRT-08). The Nav link rows come from Site Settings → navigation;
// the Figma labels are listed in a comment so they can be checked against the CMS.
import figma from "figma";
const instance = figma.selectedInstance;
const labels = instance
  .findLayers((node) => node.type === "TEXT" && node.name === "Label", { traverseInstances: true })
  .map((node) => (node.type === "TEXT" ? node.textContent : ""))
  .filter((label) => label !== "");

export default {
  example: figma.code`<!-- Figma rows: ${labels.join(" · ")} -->
<MobileDrawer id="mobile-drawer" navigation={settings.navigation} currentPath={Astro.url.pathname} />`,
  imports: ['import MobileDrawer from "../components/organisms/MobileDrawer.astro";'],
  id: "mobile-drawer",
  metadata: { nestable: false },
};
