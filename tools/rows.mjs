import fs from "node:fs";
const BT = String.fromCharCode(96);
const en = fs.readFileSync("docs/assets/index-hVNWqcCa.orig.js", "utf8");
const zh = fs.readFileSync("patches/zh-dict.js", "utf8");
for (const [label, s] of [["EN", en], ["ZH", zh]]) {
  const i = s.indexOf("Next level cost");
  const j = s.indexOf("下一级的花费");
  console.log("### " + label, "en-idx", i, "zh-idx", j);
  if (label === "EN" && i >= 0) console.log(JSON.stringify(s.slice(i - 700, i + 300)));
  if (label === "ZH" && j >= 0) console.log(JSON.stringify(s.slice(j - 700, j + 300)));
}
