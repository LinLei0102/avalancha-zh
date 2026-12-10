import fs from "node:fs";
const flat = JSON.parse(fs.readFileSync("patches/flat.json", "utf8"));
const zh = JSON.parse(fs.readFileSync("patches/zh-merged.json", "utf8"));
for (const f of fs.readdirSync("zh").filter(x => x.indexOf("mid-out-") === 0).sort()) { const o = JSON.parse(fs.readFileSync("zh/" + f, "utf8")); for (const k of Object.keys(o)) zh[k] = o[k]; }
const WL = new Set(["k","s","m","h","lv","e","p","x1","x10","m","c","l","a","h","esc","tab","space","discord","itch.io","feli202","avalancha","exponent","antimatter","dimensions","revolution","idle","safari","ios","iphone","ipad","pwa","ai","json","fps","ms","mp4","log","up","down","g","n","x","t","v","d","ii","steam","cookie","chromium","chrome","edge","firefox"]);
const big = new Set(["vigintillion","novemdecillion","octodecillion","septendecillion","sexdecillion","quindecillion","quattuordecillion","tredecillion","duodecillion","undecillion","decillion","nonillion","octillion","septillion","sextillion","quintillion","quadrillion","trillion","billion","million","thousand"]);
const rows = [];
for (const it of flat) {
  const v = zh[it.id];
  if (typeof v !== "string") continue;
  if (it.path === "locale") continue;
  const words = v.match(/[A-Za-z][A-Za-z0-9_]*/g) || [];
  const bad = words.filter(w => !WL.has(w.toLowerCase()) && !big.has(w.toLowerCase()) && !/^[a-z]{1,2}$/.test(w) && !/^[A-Z]$/.test(w));
  if (bad.length) rows.push(it.path + " | " + JSON.stringify(v).slice(0, 120) + " | " + bad.join(","));
}
console.log("suspect", rows.length);
for (const r of rows) console.log(r);
