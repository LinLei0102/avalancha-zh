import fs from "node:fs";
const s = fs.readFileSync("patches/zh-dict.js", "utf8");
const targets = ["One relic is", "One relic kept", "One waits", "half (^0.5)", "Defects II", "Autobuyers and auto-Compression", "the Flow", "no longer resets the Mutations", "each Infinity gives", "relics per Infinity", "raises the Energy ceiling", "Vacancy", "Fatigue"];
for (const t of targets) {
  let i = -1; let n = 0;
  while ((i = s.indexOf(t, i + 1)) !== -1 && n < 2) { n++; console.log("### " + t); console.log(JSON.stringify(s.slice(Math.max(0, i - 150), i + 170))); }
}
