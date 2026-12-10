import fs from "node:fs";
const src = fs.readFileSync("docs/assets/index-hVNWqcCa.orig.js", "utf8");
for (const w of ["diezALa", "potencia"]) {
  const hits = []; let i = -1;
  while ((i = src.indexOf(w, i + 1)) !== -1) hits.push(i);
  console.log("W", w, hits.length);
  for (const h of hits.filter(x => x < 150000 || x > 361000).slice(0, 4)) console.log("   ", JSON.stringify(src.slice(h - 260, h + 200)));
}
