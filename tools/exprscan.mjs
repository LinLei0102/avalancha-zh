import fs from "node:fs";
const s = fs.readFileSync("patches/zh-dict.js", "utf8");
const re = /\$\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g;
const found = new Map();
let m;
while ((m = re.exec(s))) {
  const e = m[1];
  const words = e.match(/[A-Za-z]{2,}/g) || [];
  if (!words.length) continue;
  const key = e.slice(0, 90);
  found.set(key, (found.get(key) || 0) + 1);
}
console.log("exprs with letters", found.size);
for (const [k, n] of found) console.log(n, JSON.stringify(k));
