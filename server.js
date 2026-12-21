const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";
const ROOT = __dirname;

const PUBLIC_FILES = new Set([
  "index.html",
  "style.css",
  "portrait.js",
  "animated-ascii.js",
  "my-portrait.js",
]);

app.get("/", (_req, res) => {
  res.sendFile(path.join(ROOT, "index.html"));
});

app.get("/my-portrait.js", (_req, res) => {
  const filePath = path.join(ROOT, "my-portrait.js");
  if (fs.existsSync(filePath)) {
    res.sendFile(filePath);
  } else {
    res.type("application/javascript").send("");
  }
});

app.get("/:file", (req, res, next) => {
  const file = req.params.file;
  if (!PUBLIC_FILES.has(file)) return next();
  const filePath = path.join(ROOT, file);
  if (fs.existsSync(filePath)) {
    res.sendFile(filePath);
  } else {
    next();
  }
});

app.use((_req, res) => {
  res.status(404).send("Not found");
});

app.listen(PORT, HOST, () => {
  console.log(`Animated ASCII Portrait listening on http://${HOST}:${PORT}`);
});
