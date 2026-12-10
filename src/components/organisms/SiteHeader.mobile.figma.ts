// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=23-2161
// source=src/components/organisms/SiteHeader.astro
// component=SiteHeader
// Figma: Organisms / Site chrome / Mobile site header (23:2161) · < 768 px.
// Same component as the desktop header: below 768 px it renders the Menu
// button (aria-expanded / aria-controls) that opens MobileDrawer.astro.
import figma from "figma";
const instance = figma.selectedInstance;

const wordmark = instance.findText("Wordmark", { traverseInstances: true });
const wordmarkText = wordmark && wordmark.type === "TEXT" ? wordmark.textContent : "";

export default {
  example: figma.code`<SiteHeader wordmark="${wordmarkText}" navigation={NAVIGATION} />`,
  imports: ['import { NAVIGATION } from "../config/site";', 'import SiteHeader from "../components/organisms/SiteHeader.astro";'],
  id: "site-header-mobile",
  metadata: { nestable: false },
};
