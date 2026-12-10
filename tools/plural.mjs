import fs from "node:fs";
const s = fs.readFileSync("patches/zh-dict.js", "utf8");
const BT = String.fromCharCode(96);
const re = new RegExp("([A-Za-z_$][A-Za-z0-9_$]*)\\(([A-Za-z_$][A-Za-z0-9_$]*)," + BT + "([^" + BT + "]*)" + BT + "," + BT + "([^" + BT + "]*)" + BT + "\\)", "g");
const pairs = new Set();
let m;
while ((m = re.exec(s))) pairs.add(m[1] + " | " + m[3] + " / " + m[4]);
console.log([...pairs].join("\n"));
console.log("count", pairs.size);
