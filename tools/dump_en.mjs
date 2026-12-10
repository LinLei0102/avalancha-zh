import fs from "node:fs";
import { parse } from "file:///C:/Users/Administrator/AppData/Roaming/DSH/data/versions/0.2.2-rc.5/node_modules/acorn/dist/acorn.mjs";
const src = fs.readFileSync("patches/zh-dict.js", "utf8");
const ast = parse(src, { ecmaVersion: 2022, sourceType: "module" });
const WL = new Set(["k","k/s","s","m","h","lv","e","p","x1","x10","c","l","a","esc","tab","space","discord","itch.io","feli202","avalancha","exponent","antimatter","dimensions","revolution","idle","safari","ios","iphone","ipad","pwa","ai","json","fps","ms","mp4","log","x","t","v","d","ii","iii","steam","cookie","chromium","chrome","edge","firefox","android","webgl2","sand","okabe","ito","png","jpg","github","com","html","css","js","api","cpu","gpu","ui","gb","mb","kb","espanol","english","en","zh","cn","mb","min","max"]);
const big = new Set(["vigintillion","novemdecillion","octodecillion","septendecillion","sexdecillion","quindecillion","quattuordecillion","tredecillion","duodecillion","undecillion","decillion","nonillion","octillion","septillion","sextillion","quintillion","quadrillion","trillion","billion","million","thousand"]);
const out = [];
function visit(n, parentKey) {
  if (!n || typeof n.type !== "string") return;
  if (n.type === "Literal" && typeof n.value === "string") {
    const t = n.value;
    const words = t.match(/[A-Za-z][A-Za-z0-9_]*/g) || [];
    const hit = words.filter(w => w.length >= 3 && !WL.has(w.toLowerCase()) && !big.has(w.toLowerCase()));
    if (hit.length) out.push([n.start, t, hit.join(",")]);
  }
  if (n.type === "TemplateLiteral") {
    for (const q of n.quasis) {
      const t = q.value.cooked || "";
      const words = t.match(/[A-Za-z][A-Za-z0-9_]*/g) || [];
      const hit = words.filter(w => w.length >= 3 && !WL.has(w.toLowerCase()) && !big.has(w.toLowerCase()));
      if (hit.length) out.push([q.start, t, hit.join(",")]);
    }
  }
  for (const k of Object.keys(n)) { if (k === "loc") continue; const v = n[k]; if (Array.isArray(v)) { for (const c of v) if (c && typeof c.type === "string") visit(c, k); } else if (v && typeof v.type === "string") visit(v, k); }
}
visit(ast, "");
console.log("english literals", out.length);
const uniq = new Map();
for (const [pos, t, hit] of out) uniq.set(t, (uniq.get(t) || 0) + 1);
let i = 0;
for (const [t, n] of uniq) { i++; console.log(i + " [" + n + "] " + JSON.stringify(t).slice(0, 120)); }
