import fs from "node:fs";
const zh = JSON.parse(fs.readFileSync("patches/zh-tree.json", "utf8"));
const en = JSON.parse(fs.readFileSync("patches/tree.json", "utf8"));
function scan(tree) {
  const out = [];
  function walk(node, path) {
    if (Array.isArray(node)) {
      const labels = node.map(x => (Array.isArray(x) ? (typeof x[0] === "string" ? x[0] : null) : (typeof x === "string" ? x : null)));
      const seen = new Map();
      labels.forEach((l, i) => {
        if (l === null) return;
        if (seen.has(l)) out.push([path + "[" + i + "]", l, seen.get(l)]);
        else seen.set(l, i);
      });
      node.forEach((v, i) => walk(v, path + "[" + i + "]"));
      return;
    }
    if (node && typeof node === "object") { for (const k of Object.keys(node)) walk(node[k], path ? path + "." + k : k); }
  }
  walk(tree, "");
  return out;
}
const z = scan(zh), e = scan(en);
console.log("zh dup labels", z.length, "en dup labels", e.length);
for (const d of z.slice(0, 30)) console.log("ZH", d.join(" | "));
console.log("--- en for comparison ---");
for (const d of e.slice(0, 20)) console.log("EN", d.join(" | "));
