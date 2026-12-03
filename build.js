// Builds a single self-contained file: dist/index.html
// (inlines style.css and every local <script src="*.js">). Run: node build.js
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const read = (f) => fs.readFileSync(path.join(dir, f), "utf8");

// Images referenced as "images/..." inside scripts are embedded, so the file works on its own
const MIME = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".svg": "image/svg+xml" };
const embedImages = (js) =>
  js.replace(/"(images\/[\w./-]+)"/g, (m, p) => {
    const file = path.join(dir, p);
    const type = MIME[path.extname(p).toLowerCase()];
    if (!type || !fs.existsSync(file)) return m;
    return `"data:${type};base64,${fs.readFileSync(file).toString("base64")}"`;
  });

let html = read("index.html")
  .replace(/<link rel="stylesheet" href="([\w.-]+\.css)" \/>/g, (_, f) => `<style>${read(f)}</style>`)
  .replace(/<script src="([\w.-]+\.js)"><\/script>/g, (_, f) => `<script>${embedImages(read(f))}</script>`);

const out = path.join(dir, "dist");
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "index.html"), html);
for (const sub of ["music", "images"]) {
  const src = path.join(dir, sub);
  const dest = path.join(out, sub); // generated copy, refreshed on every build
  if (fs.existsSync(dest)) fs.rmSync(dest, { recursive: true });
  if (fs.existsSync(src)) fs.cpSync(src, dest, { recursive: true });
}
console.log("Built dist/index.html");
