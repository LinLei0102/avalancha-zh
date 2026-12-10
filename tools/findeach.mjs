import fs from "node:fs";
const s = fs.readFileSync("docs/assets/index-hVNWqcCa.orig.js", "utf8");
const i = s.indexOf("each_key_duplicate");
console.log("def at", i, JSON.stringify(s.slice(i - 300, i + 100)));
let j = -1, n = 0;
while ((j = s.indexOf("Ke()", j + 1)) !== -1 && n < 6) { n++; console.log("CALL", j, JSON.stringify(s.slice(j - 320, j + 120))); }
