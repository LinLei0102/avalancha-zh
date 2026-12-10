import fs from "node:fs";
const zh = JSON.parse(fs.readFileSync("patches/zh-tree.json", "utf8"));
const en = JSON.parse(fs.readFileSync("patches/tree.json", "utf8"));
for (const k of ["colores", "alturaColor", "altura"]) {
  console.log("EN", k, JSON.stringify(en[k]));
  console.log("ZH", k, JSON.stringify(zh[k]));
}
