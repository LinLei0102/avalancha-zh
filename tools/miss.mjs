import fs from "node:fs";
const nw = JSON.parse(fs.readFileSync("patches/flat.json", "utf8"));
const zh = JSON.parse(fs.readFileSync("patches/zh-merged.json", "utf8"));
for (const f of fs.readdirSync("zh").filter(x => x.indexOf("mid-out-") === 0).sort()) {
  const o = JSON.parse(fs.readFileSync("zh/" + f, "utf8"));
  for (const k of Object.keys(o)) zh[k] = o[k];
}
const miss = nw.filter(it => zh[it.id] === undefined);
const letters = miss.filter(it => /[A-Za-z]/.test(it.text));
const sym = miss.filter(it => !/[A-Za-z]/.test(it.text));
console.log("missing", miss.length, "letters", letters.length, "symbols", sym.length);
for (const it of letters) console.log("L", it.id, it.path, JSON.stringify(it.text));
console.log("SYMS", JSON.stringify(sym.map(s => s.text).slice(0, 80)));
