import fs from "node:fs";
const flat = JSON.parse(fs.readFileSync("patches/flat.json", "utf8"));
const zh = JSON.parse(fs.readFileSync("patches/zh-merged.json", "utf8"));
for (const f of fs.readdirSync("zh").filter(x => x.indexOf("mid-out-") === 0)) { const o = JSON.parse(fs.readFileSync("zh/" + f, "utf8")); for (const k in o) zh[k] = o[k]; }
for (const it of flat) if (it.path.indexOf("capas.") === 0) console.log(it.path, "|", JSON.stringify(it.text), "=>", JSON.stringify(zh[it.id]));
