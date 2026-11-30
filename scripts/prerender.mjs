import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { getHeadTags, pagePaths, render, siteUrl } from "../dist-ssr/entry-server.js";

const output = new URL("../dist/", import.meta.url);
const template = await readFile(new URL("index.html", output), "utf8");

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function renderHead(path) {
  return getHeadTags(path).map(({ tag, attrs, text }) => {
    const attributes = Object.entries(attrs ?? {}).map(([key, value]) => ` ${key}="${escapeHtml(value)}"`).join("");
    const open = `<${tag} data-seo=""${attributes}>`;
    if (text === undefined) return open;
    return `${open}${tag === "script" ? text : escapeHtml(text)}</${tag}>`;
  }).join("\n");
}

if (!template.includes("<!--page-seo-->") || !template.includes('<div id="root"></div>')) {
  throw new Error("Missing placeholders in the built HTML template");
}

for (const path of [...pagePaths, "/404"]) {
  const file = path === "/" ? "index.html" : `${path.slice(1)}.html`;
  await mkdir(new URL(dirname(file) + "/", output), { recursive: true });
  const html = template
    .replace("<!--page-seo-->", () => renderHead(path))
    .replace('<div id="root"></div>', () => `<div id="root" data-prerendered-path="${path}">${render(path)}</div>`);
  await writeFile(new URL(file, output), html);
}

const urls = pagePaths.map((path) => `  <url><loc>${escapeHtml(siteUrl + path)}</loc></url>`).join("\n");
await writeFile(new URL("sitemap.xml", output), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log(`Pre-rendered ${pagePaths.length} indexable routes and a 404 page in dist/.`);
