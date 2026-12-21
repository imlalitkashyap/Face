const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DIST = path.join(ROOT, "dist");

const STATIC_FILES = [
  "index.html",
  "style.css",
  "portrait.js",
  "animated-ascii.js",
];

// Include my-portrait.js if present (embedded photo + settings)
if (fs.existsSync(path.join(ROOT, "my-portrait.js"))) {
  STATIC_FILES.push("my-portrait.js");
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const file of STATIC_FILES) {
  const src = path.join(ROOT, file);
  if (!fs.existsSync(src)) continue;
  fs.copyFileSync(src, path.join(DIST, file));
}

// Cloudflare Pages security & cache headers
fs.writeFileSync(
  path.join(DIST, "_headers"),
  [
    "/*",
    "  X-Content-Type-Options: nosniff",
    "  Referrer-Policy: no-referrer",
    "",
  ].join("\n")
);

console.log(`Built static Cloudflare Pages bundle in dist/ (${STATIC_FILES.length} files).`);
