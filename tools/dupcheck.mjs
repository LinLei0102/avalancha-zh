import fs from "node:fs";
import { parse } from "file:///C:/Users/Administrator/AppData/Roaming/DSH/data/versions/0.2.2-rc.5/node_modules/acorn/dist/acorn.mjs";
const src = fs.readFileSync("patches/zh-dict.js", "utf8");
const ast = parse(src, { ecmaVersion: 2022, sourceType: "module" });
const decl = ast.body[0].declarations[0];
const zh = JSON.parse(JSON.stringify({}));
function val(n) {
  if (n.type === "Literal") return n.value;
  if (n.type === "ArrayExpression") return n.elements.map(e => (e ? val(e) : null));
  if (n.type === "ObjectExpression") { const o = {}; for (const p of n.properties) o[p.key.name ?? p.key.value] = val(p.value); return o; }
  return "<fn>";
}
const obj = val(decl.init);
const issues = [];
function walk(node, path) {
  if (Array.isArray(node)) {
    const flat = node.map(x => JSON.stringify(x));
    const seen = new Set();
    for (const f of flat) { if (seen.has(f) && f.length > 3) { issues.push(["dup-element", path, f.slice(0, 80)]); } seen.add(f); }
    if (node.length && Array.isArray(node[0])) {
      const names = node.map(x => (Array.isArray(x) ? JSON.stringify(x[0]) : null)).filter(Boolean);
      const s2 = new Set();
      for (const n of names) { if (s2.has(n)) issues.push(["dup-name", path, n.slice(0, 80)]); s2.add(n); }
    }
    node.forEach((v, i) => walk(v, path + "[" + i + "]"));
    return;
  }
  if (node && typeof node === "object") for (const k of Object.keys(node)) walk(node[k], path ? path + "." + k : k);
}
walk(obj, "");
console.log("issues", issues.length);
for (const i of issues.slice(0, 40)) console.log(i.join(" | "));
