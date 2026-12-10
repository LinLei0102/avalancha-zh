import fs from "node:fs";
const en = JSON.parse(fs.readFileSync("patches/tree.json", "utf8"));
const zh = JSON.parse(fs.readFileSync("patches/zh-tree.json", "utf8"));
console.log("EN:", JSON.stringify(en.ayuda.m.colores, null, 1).slice(0, 1500));
console.log("ZH:", JSON.stringify(zh.ayuda.m.colores, null, 1).slice(0, 2000));
