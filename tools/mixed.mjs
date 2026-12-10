import fs from "node:fs";
const BT = String.fromCharCode(96);
for (const file of ["patches/zh-dict.js", "docs/assets/index-hVNWqcCa.orig.js"]) {
  const s = fs.readFileSync(file, "utf8");
  for (const w of ["autobuyers", "their", "try to buy"]) {
    const hits = []; let i = -1;
    while ((i = s.indexOf(w, i + 1)) !== -1) hits.push(i);
    if (hits.length) { console.log("FILE", file, "WORD", w, hits.length); for (const h of hits.slice(0, 3)) console.log("   ", JSON.stringify(s.slice(h - 200, h + 160))); }
  }
}
