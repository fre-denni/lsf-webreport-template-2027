// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-122
// source=src/components/organisms/SiteHeader.astro
// component=SiteHeader
// Figma: Organisms / Site chrome / Site header (1:122) · desktop ≥ 768 px.
// The "Navigation links" slot is the fixed menu in src/config/site.ts (NAVIGATION).
import figma from "figma";
const instance = figma.selectedInstance;

const wordmark = instance.findText("Wordmark", { traverseInstances: true });
const wordmarkText = wordmark && wordmark.type === "TEXT" ? wordmark.textContent : "";

export default {
  example: figma.code`<SiteHeader wordmark="${wordmarkText}" navigation={NAVIGATION} />`,
  imports: ['import { NAVIGATION } from "../config/site";', 'import SiteHeader from "../components/organisms/SiteHeader.astro";'],
  id: "site-header",
  metadata: { nestable: false },
};
