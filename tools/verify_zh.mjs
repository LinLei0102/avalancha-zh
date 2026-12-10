import fs from "node:fs";
const s = fs.readFileSync("docs/assets/index-hVNWqcCa.js", "utf8");
const a = s.indexOf("var ZH=");
const b = s.indexOf("function Im(){", a);
const zh = s.slice(a, b);
console.log("ZH bytes", zh.length, "range", a, b);
for (const w of ["Energy", "socket", "Ember", "Up up down", "ring", "compression", "grain"]) { let i = -1, n = 0; while ((i = zh.indexOf(w, i + 1)) !== -1) n++; console.log("ZH", w, n); }
const m = /[A-Za-z]{4,}/g;
const words = new Map();
let x; while ((x = m.exec(zh))) { const w = x[0]; words.set(w, (words.get(w) || 0) + 1); }
console.log("distinct 4+ letter tokens", words.size);
console.log([...words.keys()].slice(0, 60).join(" "));
