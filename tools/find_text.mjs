import fs from "node:fs";
const flat = JSON.parse(fs.readFileSync("patches/flat.json", "utf8"));
const zh = JSON.parse(fs.readFileSync("patches/zh-merged.json", "utf8"));
for (const f of fs.readdirSync("zh").filter(x => x.indexOf("mid-out-") === 0)) { const o = JSON.parse(fs.readFileSync("zh/" + f, "utf8")); for (const k in o) zh[k] = o[k]; }
for (const it of flat) { if (/rings|compression/i.test(it.text)) console.log(it.id, it.path, JSON.stringify(it.text), "=>", JSON.stringify(zh[it.id])); }
const src = fs.readFileSync("docs/assets/index-hVNWqcCa.orig.js", "utf8");
let i = -1;
while ((i = src.indexOf("rings", i + 1)) !== -1) console.log("SRC", JSON.stringify(src.slice(i - 160, i + 80)));
let j = -1; let c = 0;
while ((j = src.indexOf("compressions", j + 1)) !== -1 && c < 6) { if (j > 150000 && j < 360000) continue; console.log("SRC2", JSON.stringify(src.slice(j - 140, j + 60))); c++; }
