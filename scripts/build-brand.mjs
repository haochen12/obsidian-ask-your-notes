import { readFile, writeFile } from "node:fs/promises";

// All exports share the same path geometry; the plugin uses the monochrome
// master directly so host theme colors remain live CSS values.
const markUrl = new URL("../assets/logo-mark.svg", import.meta.url);
const master = await readFile(markUrl, "utf8");
const paths = master.replace(/<svg\b[^>]*>|<\/svg>/g, "").trim();

for (const [name, start, end, foreground] of [
  ["logo.svg", "#8563F6", "#5034C5", "#FFFFFF"],
  ["logo-dark.svg", "#32294E", "#18152A", "#D0BDFF"],
]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="NoteMind">
  <defs>
    <linearGradient id="tile" x2="0.8" y2="1">
      <stop stop-color="${start}"/>
      <stop offset="1" stop-color="${end}"/>
    </linearGradient>
  </defs>
  <rect x="16" y="16" width="480" height="480" rx="112" fill="url(#tile)"/>
  <g transform="translate(91 96) scale(3.3)" color="${foreground}">
    ${paths.replaceAll("\n", "\n  ")}
  </g>
</svg>
`;
  await writeFile(new URL(`../assets/${name}`, import.meta.url), svg);
}
console.log("Updated logo.svg and logo-dark.svg from logo-mark.svg");
