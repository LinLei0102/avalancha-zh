import fs from "node:fs";
const WL = new Set(["k","k/s","s","m","h","lv","e","p","x1","x10","m","c","l","a","h","esc","tab","space","discord","itch.io","feli202","avalancha","exponent","antimatter","dimensions","revolution","idle","safari","ios","iphone","ipad","pwa","ai","json","fps","ms","mp4","log","log10","x","t","v","d","ii","steam","cookie","chromium","chrome","edge","firefox","android","webgl2","sand","do","not","track","okabe","ito","bugs","mult","round","full","s_k","t_eq","m_b","logx","polish_x","level","lv4","grain","grains","enter","png","jpg","github","com","feli202.github.io","html","css","js","api","cpu","gpu","ui","ux","id","na","gb","mb","kb"]);
const files = fs.readdirSync("shots").filter(f => f.indexOf("sweep-") === 0 && f.endsWith(".txt"));
let total = 0;
for (const f of files) {
  const lines = fs.readFileSync("shots/" + f, "utf8").split(/\n+/).map(s => s.trim()).filter(Boolean);
  const bad = [];
  for (const line of lines) {
    const words = line.match(/[A-Za-z][A-Za-z0-9_.\-]*/g) || [];
    const hit = words.filter(w => w.length >= 3 && !WL.has(w.toLowerCase()) && !/^[0-9.e+]+$/i.test(w));
    if (hit.length) bad.push(line.slice(0, 120) + "   <<" + hit.join(",") + ">>");
  }
  if (bad.length) { total += bad.length; console.log("### " + f + " (" + bad.length + ")"); for (const b of bad.slice(0, 15)) console.log("   " + b); }
}
console.log("TOTAL SUSPECT LINES", total, "files", files.length);
