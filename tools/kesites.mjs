import fs from "node:fs";
const s = fs.readFileSync("docs/assets/index-hVNWqcCa.orig.js", "utf8");
let i = -1, n = 0;
while ((i = s.indexOf("Ke(", i + 1)) !== -1 && n < 10) {
  if (s.slice(i, i + 4) === "Ke()") continue;
  n++;
  console.log("SITE", i, JSON.stringify(s.slice(i - 260, i + 100)));
}
console.log("total sites", n);
