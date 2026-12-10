import fs from "node:fs";
const s = fs.readFileSync("patches/zh-dict.js", "utf8");
const key = "numeros:";
let i = -1, n = 0;
function splitTop(text) {
  const out = []; let depth = 0, q = null, cur = "";
  for (let j = 0; j < text.length; j++) {
    const c = text[j];
    if (q) { cur += c; if (c === "\\") { cur += text[++j] || ""; continue; } if (c === q) q = null; continue; }
    if (c === "`" || c === "\"" ) { q = c; cur += c; continue; }
    if ("([{".includes(c)) depth++;
    if (")]}".includes(c)) depth--;
    if (c === "," && depth === 0) { out.push(cur.trim()); cur = ""; continue; }
    cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
while ((i = s.indexOf(key, i + 1)) !== -1) {
  n++;
  let j = i + key.length;
  while (s[j] === " ") j++;
  // expect ( ... ) or [ ... ]
  const open = s[j];
  let depth = 0, q = null, k = j;
  for (; k < s.length; k++) {
    const c = s[k];
    if (q) { if (c === "\\") { k++; continue; } if (c === q) q = null; continue; }
    if (c === "`" || c === "\"") { q = c; continue; }
    if (c === open) depth++;
    else if (c === (open === "(" ? ")" : "]")) { depth--; if (depth === 0) { k++; break; } }
  }
  let body = s.slice(j, k);
  let inner = body;
  const mArr = body.match(/=>\s*\[([\s\S]*)\]\s*$/);
  if (mArr) inner = "[" + mArr[1] + "]";
  const els = splitTop(inner.replace(/^\[/, "").replace(/\]$/, ""));
  const seen = new Set();
  for (const e of els) {
    const norm = e.replace(/\s+/g, " ");
    if (seen.has(norm)) console.log("DUP", n, "|", norm.slice(0, 90));
    seen.add(norm);
  }
}
console.log("total", n);
