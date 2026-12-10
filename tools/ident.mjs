import fs from "node:fs";
const nw = JSON.parse(fs.readFileSync("patches/flat.json", "utf8"));
const zh = JSON.parse(fs.readFileSync("patches/zh-merged.json", "utf8"));
for (const f of fs.readdirSync("zh").filter(x => x.indexOf("mid-out-") === 0).sort()) {
  const o = JSON.parse(fs.readFileSync("zh/" + f, "utf8"));
  for (const k of Object.keys(o)) zh[k] = o[k];
}
const ident = nw.filter(it => zh[it.id] === it.text && /[A-Za-z]/.test(it.text));
const untr = nw.filter(it => zh[it.id] === undefined && /[A-Za-z]/.test(it.text));
console.log("identical-with-letters", ident.length, "undefined-with-letters", untr.length);
for (const it of ident) console.log("I", it.id, it.path, JSON.stringify(it.text));
console.log("--- undefined ---");
for (const it of untr.slice(0, 80)) console.log("U", it.id, it.path, JSON.stringify(it.text));
