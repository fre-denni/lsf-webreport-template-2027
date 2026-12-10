// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-108
// source=src/components/molecules/AppScreenFrame.astro
// component=AppScreenFrame
// Figma: Molecules / Media / App screen (1:108)
// Phone media slot (65:141 · Fit) → image.
import figma from "figma";
const instance = figma.selectedInstance;
const caption = instance.getString("Caption");

export default {
  example: figma.code`<AppScreenFrame caption="${caption}" image="/images/screens/your-screen.png" />`,
  imports: ['import AppScreenFrame from "../components/molecules/AppScreenFrame.astro";'],
  id: "app-screen-frame",
  metadata: { nestable: true },
};
