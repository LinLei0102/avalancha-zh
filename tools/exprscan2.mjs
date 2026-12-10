import fs from "node:fs";
const s = fs.readFileSync("patches/zh-dict.js", "utf8");
const re = /\$\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g;
const known = new Set(["length","slice","join","at","map","Math","floor","ceil","round","String","Number","toLocaleString","locale","minimumFractionDigits","maximumFractionDigits","toNumber","lt","gte","gt","eq","sub","add","mul","div","pow","log10","toFixed","filter","reduce","some","every","find","includes","indexOf","split","replace","test","match","exec","concat","sort","reverse","keys","values","entries","from","Entries","of","get","set","has","forEach","push","pop","shift","unshift","splice","abs","min","max","sqrt","log","exp","sin","cos","tan","PI","E","isNaN","isFinite","parseInt","parseFloat","Boolean","Object","Array","JSON","stringify","parse","apply","call","bind","toString","valueOf","with","comprimir","estado","nivel","x","t","e","n","r","i","a","o","s","c","p","f","g","m","v","d","u","h","k","j","y","z","w","q","b","l","w_","p_","E_"]);
const hits = new Map();
let m;
while ((m = re.exec(s))) {
  const e = m[1];
  const words = e.match(/[A-Za-z][A-Za-z0-9_]{2,}/g) || [];
  const bad = words.filter(w => !known.has(w) && !/^[A-Za-z]$/.test(w));
  if (bad.length) hits.set(e.slice(0, 100), (hits.get(e.slice(0, 100)) || 0) + 1);
}
console.log("expr with unknown words", hits.size);
for (const [k, n] of hits) console.log(n, JSON.stringify(k));
