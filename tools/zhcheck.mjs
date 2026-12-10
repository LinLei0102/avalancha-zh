import fs from "node:fs";
const s = fs.readFileSync("patches/zh-dict.js", "utf8");
for (const w of ["rings", "compressions", "Ring", "grain", "Avalanche", "Compression"]) {
  const hits = []; let i = -1;
  while ((i = s.indexOf(w, i + 1)) !== -1) hits.push(i);
  console.log("W", w, hits.length);
  for (const h of hits.slice(0, 4)) console.log("   ", JSON.stringify(s.slice(Math.max(0, h - 120), h + 60)));
}
