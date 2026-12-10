// url=https://www.figma.com/design/3s63eWot7dAS0x5yJDQZ4A/Web-report-template?node-id=1-9
// source=src/components/atoms/Wordmark.astro
// component=Wordmark
// Figma: Atoms / Brand / Wordmark (1:9)
// In pages the label comes from Site Settings → Project Name.
import figma from "figma";
const instance = figma.selectedInstance;
const wordmark = instance.getString("Wordmark");

export default {
  example: figma.code`<Wordmark label="${wordmark}" />`,
  imports: ['import Wordmark from "../components/atoms/Wordmark.astro";'],
  id: "wordmark",
  metadata: { nestable: true },
};
