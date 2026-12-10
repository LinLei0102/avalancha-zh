import fs from "node:fs";
const flat = JSON.parse(fs.readFileSync("patches/flat.json", "utf8"));
const zh = JSON.parse(fs.readFileSync("patches/zh-merged.json", "utf8"));
for (const f of fs.readdirSync("zh").filter(x => x.indexOf("mid-out-") === 0)) { const o = JSON.parse(fs.readFileSync("zh/" + f, "utf8")); for (const k in o) zh[k] = o[k]; }
let total = flat.length, translated = 0, same = 0, missing = 0, chars = 0;
let phBad = 0;
for (const it of flat) {
  const v = zh[it.id];
  chars += it.text.length;
  if (v === undefined) { missing++; continue; }
  if (v === it.text) same++; else translated++;
  const a = (it.text.match(/\$\{[^}]*\}/g) || []).sort().join("|");
  const b = (v.match(/\$\{[^}]*\}/g) || []).sort().join("|");
  if (a !== b) { phBad++; console.log("PH", it.id, it.path, JSON.stringify(it.text).slice(0,60), "=>", JSON.stringify(v).slice(0,60)); }
}
console.log(JSON.stringify({ total, translated, same, missing, chars, phBad }));
