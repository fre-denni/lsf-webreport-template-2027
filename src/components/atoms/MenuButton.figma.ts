// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=23-2150
// source=src/components/atoms/MenuButton.astro
// component=MenuButton
// Figma: Atoms / Navigation / Menu button (23:2150)
// Action = Open (23:2144) / Close (23:2147). Wired by MobileDrawer.astro (WRT-08).
import figma from "figma";
const instance = figma.selectedInstance;
const action = instance.getEnum("Action", {
  Open: "open",
  Close: "close",
});

export default {
  example: figma.code`<MenuButton action="${action}"${action === "open" ? ' controls="mobile-drawer"' : ""} />`,
  imports: ['import MenuButton from "../components/atoms/MenuButton.astro";'],
  id: "menu-button",
  metadata: { nestable: true },
};
