import fs from "node:fs";
const nw = JSON.parse(fs.readFileSync("patches/flat.json", "utf8"));
const zh = JSON.parse(fs.readFileSync("patches/zh-merged.json", "utf8"));
const missing = nw.filter(it => zh[it.id] === undefined);
const withLetters = missing.filter(it => /[A-Za-z]/.test(it.text));
const symbols = missing.filter(it => !/[A-Za-z]/.test(it.text));
console.log("missing", missing.length, "letters", withLetters.length, "symbols", symbols.length);
let chars = 0; for (const it of withLetters) chars += it.text.length;
console.log("letters chars", chars);
const SRC = 5000;
const chunks = []; let cur = {}; let c = 0;
for (const it of withLetters) { cur[it.id] = it.text; c += it.text.length; if (c >= SRC) { chunks.push(cur); cur = {}; c = 0; } }
if (Object.keys(cur).length) chunks.push(cur);
chunks.forEach((x, i) => fs.writeFileSync("zh/mid-in-" + String(i + 1).padStart(2, "0") + ".json", JSON.stringify(x, null, 1)));
console.log("mid chunks", chunks.length, chunks.map(x => Object.keys(x).length).join(","));
