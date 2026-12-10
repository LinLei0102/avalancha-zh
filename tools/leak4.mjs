import fs from "node:fs";
const s = fs.readFileSync("patches/zh-dict.js", "utf8");
const i = s.indexOf("calor.pila");
console.log(i, JSON.stringify(s.slice(Math.max(0, i - 260), i + 200)));
