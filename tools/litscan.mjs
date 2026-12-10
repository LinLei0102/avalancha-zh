import fs from "node:fs";
const s = fs.readFileSync("patches/zh-dict.js", "utf8");
const BT = String.fromCharCode(96);
const WL = new Set(["k","k/s","s","m","h","lv","e","p","x1","x10","c","l","a","esc","tab","space","discord","itch.io","feli202","avalancha","exponent","antimatter","dimensions","revolution","idle","safari","ios","iphone","ipad","pwa","ai","json","fps","ms","mp4","log","x","t","v","d","ii","iii","steam","cookie","chromium","chrome","edge","firefox","android","webgl2","sand","do","not","track","okabe","ito","bugs","png","jpg","github","com","html","css","js","api","cpu","gpu","ui","gb","mb","kb","espanol","english","en","zh","cn"]) ;
const big = new Set(["vigintillion","novemdecillion","octodecillion","septendecillion","sexdecillion","quindecillion","quattuordecillion","tredecillion","duodecillion","undecillion","decillion","nonillion","octillion","septillion","sextillion","quintillion","quadrillion","trillion","billion","million","thousand"]);
const parts = s.split(BT);
const bad = [];
for (let i = 1; i < parts.length; i += 2) {
  const t = parts[i];
  if (!t) continue;
  const words = t.match(/[A-Za-z][A-Za-z0-9_]*/g) || [];
  const hit = words.filter(w => w.length >= 3 && !WL.has(w.toLowerCase()) && !big.has(w.toLowerCase()));
  if (hit.length) bad.push(JSON.stringify(t).slice(0, 90) + "  <<" + hit.join(",") + ">>");
}
console.log("literals with english", bad.length);
for (const b of bad.slice(0, 40)) console.log(b);
