// After `vite build`: give every route its own index.html so GitHub Pages
// serves each page with a proper 200 status (instead of the 404 fallback).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const html = readFileSync(join(dist, "index.html"), "utf8");
const data = readFileSync("src/data.js", "utf8");

const section = (name) => {
  const start = data.indexOf(`export const ${name}`);
  const end = data.indexOf("export const", start + 1);
  return data.slice(start, end === -1 ? undefined : end);
};
const slugs = (name) => [...section(name).matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);

const routes = [
  "episodes", "guests", "shorts", "blog", "about", "be-a-guest", "partner", "faq", "contact", "privacy",
  ...slugs("EPISODES").map((s) => `episodes/${s}`),
  ...slugs("POSTS").map((s) => `blog/${s}`),
];

for (const r of routes) {
  mkdirSync(join(dist, r), { recursive: true });
  writeFileSync(join(dist, r, "index.html"), html);
}
copyFileSync(join(dist, "index.html"), join(dist, "404.html"));
console.log(`postbuild: created ${routes.length} route pages + 404.html`);
