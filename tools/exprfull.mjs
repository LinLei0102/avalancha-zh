import fs from "node:fs";
const s = fs.readFileSync("patches/zh-dict.js", "utf8");
const BT = String.fromCharCode(96);
const re = /\$\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g;
const out = new Set();
let m;
while ((m = re.exec(s))) {
  const e = m[1];
  if (!/[A-Za-z]{3,}\s|\s[A-Za-z]{3,}/.test(e)) continue;
  if (/^[A-Za-z_.]+(\(.*\))?$/.test(e)) continue;
  out.add(e);
}
let i = 0;
for (const e of out) { i++; console.log("---", i); console.log(e); }
