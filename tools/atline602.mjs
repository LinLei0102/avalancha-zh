import fs from "node:fs";
const s = fs.readFileSync("docs/assets/index-hVNWqcCa.js", "utf8");
const lines = s.split("\n");
let off = 0;
for (let i = 0; i < 601; i++) off += lines[i].length + 1;
const pos = off + 93797;
console.log("pos", pos, "len", s.length);
console.log(JSON.stringify(s.slice(pos - 900, pos + 300)));
