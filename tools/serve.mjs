import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const ROOT = process.argv[2] || "docs";
const PORT = Number(process.argv[3] || 8931);
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".woff": "font/woff", ".woff2": "font/woff2", ".bin": "application/octet-stream", ".wasm": "application/wasm" };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/" || p === "") p = "/index.html";
  const full = path.join(ROOT, p.replace(/^\/+/, ""));
  fs.readFile(full, (err, data) => {
    if (err) { res.writeHead(404); res.end("404 " + p); return; }
    res.writeHead(200, { "content-type": MIME[path.extname(full)] || "application/octet-stream", "cache-control": "no-store" });
    res.end(data);
  });
}).listen(PORT, () => console.log("serving " + ROOT + " on " + PORT));
