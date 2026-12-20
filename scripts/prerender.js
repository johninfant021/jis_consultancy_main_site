// Build step: renders the app to HTML and writes it into dist/index.html.
// Runs after `vite build` and `vite build --ssr src/entry-server.jsx --outDir dist-ssr`.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const ssrDir = `${root}dist-ssr`;
const indexPath = `${root}dist/index.html`;
const marker = '<div id="root"></div>';

const { render } = await import(pathToFileURL(`${ssrDir}/entry-server.js`).href);
const html = await readFile(indexPath, "utf8");
if (!html.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`);

await writeFile(indexPath, html.replace(marker, `<div id="root">${render()}</div>`));
await rm(ssrDir, { recursive: true, force: true });
console.log("prerender: wrote dist/index.html");
