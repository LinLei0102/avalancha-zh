import fs from "node:fs";
const WL = new Set(["k","k/s","s","m","h","lv","e","p","x1","x10","c","l","a","esc","tab","space","discord","itch.io","feli202","avalancha","exponent","antimatter","dimensions","revolution","idle","safari","ios","iphone","ipad","pwa","ai","json","fps","ms","mp4","log","log10","x","t","v","d","ii","iii","steam","cookie","chromium","chrome","edge","firefox","android","webgl2","sand","do","not","track","okabe","ito","bugs","mult","round","full","s_k","t_eq","m_b","logx","polish_x","level","enter","png","jpg","github","com","html","css","js","api","cpu","gpu","ui","gb","mb","kb","espanol","english"]);
const files = fs.readdirSync("shots").filter(f => f.indexOf("sw-") === 0 && f.endsWith(".txt"));
let total = 0;
for (const f of files) {
  const lines = fs.readFileSync("shots/" + f, "utf8").split(/\n+/).map(s => s.trim()).filter(Boolean);
  const bad = [];
  for (const line of lines) {
    const words = line.match(/[A-Za-z][A-Za-z0-9_.\-]*/g) || [];
    const hit = words.filter(w => w.length >= 3 && !WL.has(w.toLowerCase()));
    if (hit.length) bad.push(line.slice(0, 110) + "  <<" + hit.join(",") + ">>");
  }
  if (bad.length) { total += bad.length; console.log("### " + f + " (" + bad.length + ") " + JSON.stringify(bad.slice(0, 6))); }
}
console.log("TOTAL", total, "files", files.length);
