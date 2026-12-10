import fs from "node:fs";
const s = fs.readFileSync("docs/assets/index-hVNWqcCa.js", "utf8");
for (const w of ["Energy/s", "能量/秒", "socket", "Embers", "Up up down down", "上上下下"]) {
  let i = -1, n = 0;
  while ((i = s.indexOf(w, i + 1)) !== -1) n++;
  console.log(w, n);
}
