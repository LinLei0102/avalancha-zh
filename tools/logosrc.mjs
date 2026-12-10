import fs from "node:fs";
const s = fs.readFileSync("docs/assets/index-hVNWqcCa.orig.js", "utf8");
let i = -1, n = 0;
while ((i = s.indexOf("logo.svg", i + 1)) !== -1) { n++; console.log("HIT", i, JSON.stringify(s.slice(Math.max(0, i - 260), i + 120))); }
console.log("count", n);
