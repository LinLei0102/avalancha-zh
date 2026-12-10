import fs from "node:fs";
const s = fs.readFileSync("patches/zh-dict.js", "utf8");
const BT = String.fromCharCode(96);
for (const w of ["Energy", "energy"]) {
  let i = -1;
  while ((i = s.indexOf(w, i + 1)) !== -1) console.log(w, JSON.stringify(s.slice(Math.max(0, i - 170), i + 120)));
}
