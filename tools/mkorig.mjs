import fs from "node:fs";
fs.mkdirSync("game-orig/assets", { recursive: true });
fs.cpSync("docs", "game-orig", { recursive: true });
fs.copyFileSync("docs/assets/index-hVNWqcCa.orig.js", "game-orig/assets/index-hVNWqcCa.js");
const html = fs.readFileSync("docs/index.html.orig", "utf8");
fs.writeFileSync("game-orig/index.html", html);
console.log("orig build ready");
