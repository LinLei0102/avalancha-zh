import fs from "node:fs";
const BT = String.fromCharCode(96);
const DQ = String.fromCharCode(34);
const f = "docs/assets/index-hVNWqcCa.js";
let s = fs.readFileSync(f, "utf8");
const bare = BT + BT;
const needle = "c>f.size&&Ke(" + bare + "," + bare + "," + bare + ")";
const n = s.split(needle).length - 1;
console.log("needle hits", n);
if (n === 1) {
  const repl = "c>f.size&&(console.warn(" + DQ + "[DUPKEY]" + DQ + ",JSON.stringify(x),JSON.stringify(e).slice(0,300)),Ke(" + bare + "," + bare + "," + bare + "))";
  s = s.split(needle).join(repl);
  fs.writeFileSync(f, s);
  console.log("patched ok");
}
