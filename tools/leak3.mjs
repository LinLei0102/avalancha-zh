import fs from "node:fs";
const s = fs.readFileSync("patches/zh-dict.js", "utf8");
for (const w of ["`calor.pila`", "Up up down down", "e1000"]) {
  const i = s.indexOf(w);
  console.log("### " + w, i);
  if (i >= 0) console.log(JSON.stringify(s.slice(Math.max(0, i - 260), i + 160)));
}
