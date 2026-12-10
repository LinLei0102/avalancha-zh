import fs from "node:fs";
import { parse } from "file:///C:/Users/Administrator/AppData/Roaming/DSH/data/versions/0.2.2-rc.5/node_modules/acorn/dist/acorn.mjs";
function val(n) {
  if (!n) return null;
  if (n.type === "Literal") return n.value;
  if (n.type === "ArrayExpression") return n.elements.map(e => (e ? val(e) : null));
  if (n.type === "ObjectExpression") { const o = {}; for (const p of n.properties) { if (p.type !== "Property" || !p.key) continue; o[p.key.name ?? p.key.value] = val(p.value); } return o; }
  if (n.type === "TemplateLiteral") return "<tpl>";
  return "<fn>";
}
function loadZh() {
  const ast = parse(fs.readFileSync("patches/zh-dict.js", "utf8"), { ecmaVersion: 2022, sourceType: "module" });
  return val(ast.body[0].declarations[0].init);
}
function loadEn() {
  const ast = parse(fs.readFileSync("docs/assets/index-hVNWqcCa.orig.js", "utf8"), { ecmaVersion: 2022, sourceType: "module" });
  let found = null;
  (function walk(n) {
    if (!n || typeof n.type !== "string" || found) return;
    if (n.type === "VariableDeclarator" && n.id.name === "jm") { found = val(n.init); return; }
    for (const k of Object.keys(n)) { if (k === "loc") continue; const v = n[k]; if (Array.isArray(v)) { for (const c of v) if (c && typeof c.type === "string") walk(c); } else if (v && typeof v.type === "string") walk(v); }
  })(ast);
  return found;
}
const zh = loadZh(), en = loadEn();
function dupNames(list) {
  const seen = new Map(); const out = [];
  for (const it of list) { const k = JSON.stringify(Array.isArray(it) ? it[0] : it); if (seen.has(k)) out.push(k); else seen.set(k, 1); }
  return out;
}
function get(o, p) { return p.split(".").reduce((a, k) => (a ? a[k] : undefined), o); }
const groups = ["logros.lista", "logros.secretosLista", "cristal.red.nodos", "cristal.defectos.lista", "automat.grupos", "opciones.teclas", "cosmeticos"];
for (const g of groups) {
  const z = get(zh, g), e = get(en, g);
  const norm = (v) => !v ? [] : Array.isArray(v) ? v : Object.values(v);
  console.log("==", g, "| zh:", norm(z).length, "dups", JSON.stringify(dupNames(norm(z))).slice(0, 160));
  console.log("   en:", norm(e).length, "dups", JSON.stringify(dupNames(norm(e))).slice(0, 160));
}
