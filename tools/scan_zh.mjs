import fs from "node:fs";
const tree = JSON.parse(fs.readFileSync("patches/zh-tree.json", "utf8"));
const WL = ["K", "K/s", "s", "m", "h", "lv", "e", "p", "x1", "x10", "M", "C", "L", "E", "A", "P", "H", "Esc", "Tab", "Space", "Discord", "itch.io", "feli202", "Avalancha", "Exponent", "Antimatter", "Dimensions", "Revolution", "Idle", "Safari", "iOS", "iPhone", "iPad", "PWA", "AI", "JSON", "fps", "ms", "MP4", "log", "Up", "down", "g", "n", "x", "T", "P", "V", "D", "II", "Geode", "Steam"];
const wl = new Set(WL.map(w => w.toLowerCase()));
const rows = [];
function walk(node, path) {
  if (typeof node === "string") {
    const words = node.match(/[A-Za-z][A-Za-z0-9_\-]*/g) || [];
    const bad = words.filter(w => !wl.has(w.toLowerCase()) && !/^[a-z]$/.test(w) && !/^[A-Z]$/.test(w));
    if (bad.length) rows.push([path, node, bad.join(",")]);
    return;
  }
  if (Array.isArray(node)) return node.forEach((v, i) => walk(v, path + "[" + i + "]"));
  if (node && typeof node === "object") { for (const k of Object.keys(node)) walk(node[k], path ? path + "." + k : k); }
}
walk(tree, "");
console.log("suspect entries", rows.length);
for (const r of rows) console.log(r[0] + " | " + JSON.stringify(r[1]).slice(0, 130) + " | " + r[2]);
