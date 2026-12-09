import StyleDictionary from "style-dictionary";
import fs from "node:fs";

StyleDictionary.registerTransform({
  name: "color/figma-w3c",
  type: "value",
  filter: (token) =>
    token.$type === "color" && typeof token.$value === "object",
  transform: (token) => {
    const { hex, alpha } = token.$value;
    if (alpha !== undefined && alpha < 1) {
      // Converte in rgba se c'è trasparenza
      const r = Math.round(token.$value.components[0] * 255);
      const g = Math.round(token.$value.components[1] * 255);
      const b = Math.round(token.$value.components[2] * 255);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    return hex;
  },
});

StyleDictionary.registerTransform({
  name: "size/figma-px",
  type: "value",
  filter: (token) =>
    token.$type === "number" && typeof token.$value === "number",
  transform: (token) => {
    // Arrotonda eventuali float lunghi di Figma (es. -0.449999988 -> -0.45px)
    const cleanVal = Math.round(token.$value * 100) / 100;
    return `${cleanVal}px`;
  },
});

StyleDictionary.registerTransform({
  name: "font/figma-weight",
  type: "value",
  filter: (token) =>
    token.$type === "string" &&
    token.path.some(
      (p) => p.toLowerCase().includes("font-style") || p.includes("weight"),
    ),
  transform: (token) => {
    const map = {
      Thin: "100",
      ExtraLight: "200",
      Light: "300",
      Regular: "400",
      Medium: "500",
      SemiBold: "600",
      Bold: "700",
      ExtraBold: "800",
      Black: "900",
    };
    return map[token.$value] || token.$value;
  },
});

StyleDictionary.registerTransformGroup({
  name: "custom/css",
  transforms: [
    "attribute/cti",
    "name/kebab",
    "color/figma-w3c",
    "size/figma-px",
    "font/figma-weight",
  ],
});

// Helper per pulire i prefissi lunghi generati dai path annidati di Figma
// Es: --semantic-surface-color-surface-canvas-base -> --color-surface-canvas-base
function cleanCssVars(cssString) {
  return cssString
    .replace(/--primitives-[a-z0-9_-]+-(space-|type-|color-)/gi, "--$1")
    .replace(/--semantic-[a-z0-9_-]+-(space-|type-|color-)/gi, "--$1");
}

async function buildTokens() {
  // Build 1: Base + Light + Desktop -> :root
  const sdBase = new StyleDictionary({
    source: [
      "tokens/spacing.default.json",
      "tokens/typography.default.json",
      "tokens/colors.light.json",
      "tokens/responsive.desktop.json",
    ],
    platforms: {
      css: {
        transformGroup: "custom/css",
        buildPath: "src/styles/",
        files: [
          {
            destination: "_base.tmp.css",
            format: "css/variables",
            options: {
              selector: ":root",
              outputReferences: true, // Mantiene var(--space-scale-...) per i token semantici!
            },
          },
        ],
      },
    },
  });

  // Build 2: Dark Mode -> [data-theme="dark"]
  const sdDark = new StyleDictionary({
    source: ["tokens/colors.dark.json"],
    platforms: {
      css: {
        transformGroup: "custom/css",
        buildPath: "src/styles/",
        files: [
          {
            destination: "_dark.tmp.css",
            format: "css/variables",
            options: {
              selector: '[data-theme="dark"]',
              outputReferences: true,
            },
          },
        ],
      },
    },
  });

  // Build 3: Mobile Responsive -> @media (max-width: 768px)
  const sdMobile = new StyleDictionary({
    source: ["tokens/responsive.mobile.json"],
    platforms: {
      css: {
        transformGroup: "custom/css",
        buildPath: "src/styles/",
        files: [
          {
            destination: "_mobile.tmp.css",
            format: "css/variables",
            options: {
              selector: ":root",
            },
          },
        ],
      },
    },
  });

  await sdBase.buildAllPlatforms();
  await sdDark.buildAllPlatforms();
  await sdMobile.buildAllPlatforms();

  // Unisce i 3 output in src/styles/tokens.css e pulisce i nomi delle variabili
  const baseCss = cleanCssVars(
    fs.readFileSync("src/styles/_base.tmp.css", "utf8"),
  );
  const darkCss = cleanCssVars(
    fs.readFileSync("src/styles/_dark.tmp.css", "utf8"),
  );
  const mobileCss = cleanCssVars(
    fs.readFileSync("src/styles/_mobile.tmp.css", "utf8"),
  );

  const finalCss = `/**
  * Do not edit directly, this file was auto-generated via Style Dictionary.
  * Run "npm run tokens" after updating JSON files in /tokens.
  */

  ${baseCss}

  /* Dark Theme Overrides */
  ${darkCss}

  /* Mobile Responsive Overrides (<= 768px) */
  @media (max-width: 768px) {
  ${mobileCss
    .split("\n")
    .filter(
      (line) =>
        !line.startsWith("/**") &&
        !line.startsWith(" *") &&
        !line.startsWith(" */"),
    )
    .map((line) => (line ? `  ${line}` : ""))
    .join("\n")}
  }
`;

  fs.writeFileSync("src/styles/tokens.css", finalCss);

  // Rimuove i file temporanei
  fs.unlinkSync("src/styles/_base.tmp.css");
  fs.unlinkSync("src/styles/_dark.tmp.css");
  fs.unlinkSync("src/styles/_mobile.tmp.css");

  console.log("✅ Tokens generati con successo in src/styles/tokens.css");
}

buildTokens();
