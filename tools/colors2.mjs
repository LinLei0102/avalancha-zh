import fs from "node:fs";
const BT = String.fromCharCode(96);
const zh = fs.readFileSync("patches/zh-dict.js", "utf8");
const en = fs.readFileSync("docs/assets/index-hVNWqcCa.orig.js", "utf8");
function show(s, label, needle) {
  const i = s.indexOf(needle);
  console.log("### " + label, i);
  if (i >= 0) console.log(JSON.stringify(s.slice(i, i + 900)));
}
show(en, "EN colors", "colores:{titulo:" + BT + "Colors" + BT);
show(zh, "ZH colors", "colores:{titulo:" + BT + "颜色" + BT);
