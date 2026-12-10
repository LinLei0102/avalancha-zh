import fs from "node:fs";
const s = fs.readFileSync("patches/zh-dict.js", "utf8");
const BT = String.fromCharCode(96);
for (const w of ["`socket`", "`sockets`", "`Ember`", "`Embers`", " · Energy/s"]) {
  const i = s.indexOf(w);
  console.log("### " + w, i);
  if (i >= 0) console.log(JSON.stringify(s.slice(Math.max(0, i - 230), i + 140)));
}
