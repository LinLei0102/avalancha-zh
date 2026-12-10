import fs from "node:fs";
const src = fs.readFileSync("docs/assets/index-hVNWqcCa.orig.js", "utf8");
for (const p of ["documentElement.lang", "documentElement", "lang=", "manifest", "theme-color"]) {
  let i = -1; const hits = [];
  while ((i = src.indexOf(p, i + 1)) !== -1) hits.push(i);
  console.log("PAT", p, hits.length);
  for (const h of hits.slice(0, 3)) console.log("   ", JSON.stringify(src.slice(h - 140, h + 140)));
}
const mf = JSON.parse(fs.readFileSync("docs/manifest.webmanifest", "utf8"));
console.log("MANIFEST", JSON.stringify(mf));
