// Puts the rendered homepage into dist/index.html so crawlers and link previews
// get the content without running JavaScript. Runs last in "npm run build".
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const ssrDir = join(process.cwd(), "dist-ssr");
const file = join(process.cwd(), "dist", "index.html");
const placeholder = '<div id="root"></div>';

const { render } = await import(
  pathToFileURL(join(ssrDir, "entry-server.js")).href
);

const html = readFileSync(file, "utf8");
if (html.split(placeholder).length !== 2) {
  throw new Error(`Expected exactly one ${placeholder} in dist/index.html`);
}
writeFileSync(
  file,
  html.replace(placeholder, () => `<div id="root">${render()}</div>`),
);
rmSync(ssrDir, { recursive: true, force: true });
console.log("prerendered / -> dist/index.html");
