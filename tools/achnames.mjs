import fs from "node:fs";
const zh = JSON.parse(fs.readFileSync("patches/zh-tree.json", "utf8"));
const en = JSON.parse(fs.readFileSync("patches/tree.json", "utf8"));
function names(tree, path) {
  const o = path.split(".").reduce((a, k) => a && a[k], tree);
  return Object.entries(o || {}).map(([k, v]) => [k, Array.isArray(v) ? (typeof v[0] === "string" ? v[0] : "<" + typeof v[0] + ">") : "<" + typeof v + ">"]);
}
for (const p of ["logros.lista", "logros.secretosLista"]) {
  const z = names(zh, p), e = names(en, p);
  console.log("==", p, z.length);
  const seen = new Map();
  for (const [k, v] of z) {
    if (seen.has(v)) console.log("  DUP", k, "==", seen.get(v), JSON.stringify(v));
    else seen.set(v, k);
  }
  console.log("  sample", JSON.stringify(z.slice(0, 6)));
}
