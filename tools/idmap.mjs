import fs from "node:fs";
const nw = JSON.parse(fs.readFileSync("patches/flat.json", "utf8"));
const old = JSON.parse(fs.readFileSync("patches/old-flat.json", "utf8"));
const outIds = [];
for (const f of fs.readdirSync("zh").filter(x => x.indexOf("out-") === 0 && x.slice(-5) === ".json").sort()) outIds.push(f);
const tr = {};
for (const f of outIds) { const o = JSON.parse(fs.readFileSync("zh/" + f, "utf8")); for (const k of Object.keys(o)) tr[k] = o[k]; }
const oldTr = {};
let translated = 0;
for (const it of old) { if (tr[it.id] !== undefined) { oldTr[it.id] = tr[it.id]; translated++; } }
const byKey = {}, byText = {};
for (const it of old) {
  if (oldTr[it.id] === undefined) continue;
  byKey[it.path + "|" + it.text] = oldTr[it.id];
  if (byText[it.text] === undefined) byText[it.text] = oldTr[it.id];
}
const zh = {};
let exact = 0, fallback = 0;
const missing = [];
for (const it of nw) {
  const k = it.path + "|" + it.text;
  if (byKey[k] !== undefined) { zh[it.id] = byKey[k]; exact++; }
  else if (byText[it.text] !== undefined) { zh[it.id] = byText[it.text]; fallback++; }
  else missing.push(it);
}
fs.writeFileSync("patches/zh-merged.json", JSON.stringify(zh, null, 1));
console.log("out files", outIds.length, "translated olds", translated, "exact", exact, "fallback", fallback, "missing", missing.length);
let chars = 0; for (const it of missing) chars += it.text.length;
console.log("missing chars", chars);
for (const it of missing.slice(0, 40)) console.log("  ", it.id, it.path, JSON.stringify(it.text));
