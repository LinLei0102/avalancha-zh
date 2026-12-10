import fs from "node:fs";
const s = fs.readFileSync("patches/zh-dict.js", "utf8");
const key = "numeros:";
let i = -1, n = 0;
while ((i = s.indexOf(key, i + 1)) !== -1) {
  n++;
  const start = i;
  let j = i + key.length, depth = 0;
  const out = [];
  let q = null;
  while (j < s.length) {
    const c = s[j];
    if (q) { if (c === "\\") { j += 2; continue; } if (c === q) q = null; }
    else if (c === "`" || c === "\"" || c === "\x27") q = c;
    else if (c === "[" || c === "(" || c === "{") depth++;
    else if (c === "]" || c === ")" || c === "}") { if (depth === 0) break; depth--; }
    else if (c === "," && depth === 0) break;
    j++;
  }
  const text = s.slice(start, j);
  if (text.length > 400) { console.log("---", n, text.slice(0, 600)); }
}
console.log("total numeros", n);
