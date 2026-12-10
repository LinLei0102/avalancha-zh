import fs from "node:fs";
import { parse } from "file:///C:/Users/Administrator/AppData/Roaming/DSH/data/versions/0.2.2-rc.5/node_modules/acorn/dist/acorn.mjs";
function load(file) {
  const src = fs.readFileSync(file, "utf8");
  const ast = parse(src, { ecmaVersion: 2022, sourceType: "module" });
  function val(n) {
    if (n.type === "Literal") return n.value;
    if (n.type === "ArrayExpression") return n.elements.map(e => (e ? val(e) : null));
    if (n.type === "ObjectExpression") { const o = {}; for (const p of n.properties) o[p.key.name ?? p.key.value] = val(p.value); return o; }
    if (n.type === "TemplateLiteral") return "<tpl>";
    return "<fn>";
  }
  if (file.indexOf("zh-dict") >= 0) return val(ast.body[0].declarations[0].init);
  let found = null;
  (function walk(n) {
    if (!n || typeof n.type !== "string" || found) return;
    if (n.type === "VariableDeclarator" && n.id.name === "jm") { found = val(n.init); return; }
    for (const k of Object.keys(n)) { if (k === "loc") continue; const v = n[k]; if (Array.isArray(v)) { for (const c of v) if (c && typeof c.type === "string") walk(c); } else if (v && typeof v.type === "string") walk(v); }
  })(ast);
  return found;
}
const zh = load("patches/zh-dict.js");
const en = load("docs/assets/index-hVNWqcCa.orig.js");
function dups(list) {
  const seen = new Map(); const out = [];
  for (const it of list) {
    const k = Array.isArray(it) ? JSON.stringify(it[0]) : JSON.stringify(it);
    if (seen.has(k)) out.push(k); else seen.set(k, 1);
  }
  return out;
}
const paths = ["logros.lista", "logros.secretosLista", "cosmeticos.paleta", "cosmeticos.efecto", "cosmeticos.marco", "cosmeticos.fondo", "cristal.red.nodos", "opciones.teclas"];
for (const p of paths) {
  const get = (o) => p.split(".").reduce((a, k) => (a ? a[k] : undefined), o);
  const z = get(zh), e = get(en);
  if (!z || typeof z !== "object") { console.log(p, "SKIP"); continue; }
  const listZ = Array.isArray(z) ? z : Object.values(z);
  const listE = Array.isArray(e) ? e : Object.values(e);
  console.log(p, "zh-dups", JSON.stringify(dups(listZ)).slice(0, 200), "| en-dups", JSON.stringify(dups(listE)).slice(0, 120));
}
