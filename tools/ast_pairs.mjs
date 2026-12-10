import fs from 'node:fs';
import { parse } from 'file:///C:/Users/Administrator/AppData/Roaming/DSH/data/versions/0.2.2-rc.5/node_modules/acorn/dist/acorn.mjs';
const src = fs.readFileSync('upstream/assets/index-hVNWqcCa.js', 'utf8');
const ast = parse(src, { ecmaVersion: 2022, sourceType: 'module', locations: true });
const parents = new WeakMap();
function walk(node, parent) {
  if (!node || typeof node.type !== 'string') return;
  parents.set(node, parent);
  for (const k of Object.keys(node)) {
    if (k === 'loc') continue;
    const v = node[k];
    if (Array.isArray(v)) { for (const c of v) if (c && typeof c.type === 'string') walk(c, node); }
    else if (v && typeof v.type === 'string') walk(v, node);
  }
}
walk(ast, null);
const pairs = [];
function visit(n) {
  if (!n || typeof n.type !== 'string') return;
  if (n.type === 'ObjectExpression') {
    const keys = n.properties.map(p => p.key && (p.key.name ?? p.key.value));
    if (keys.length === 2 && keys.includes('es') && keys.includes('en')) {
      const esProp = n.properties.find(p => (p.key.name ?? p.key.value) === 'es');
      const enProp = n.properties.find(p => (p.key.name ?? p.key.value) === 'en');
      if (esProp.value.type === 'ObjectExpression') {
        const ek = esProp.value.properties.map(p => p.key.name ?? p.key.value);
        const nk = enProp.value.type === 'ObjectExpression' ? enProp.value.properties.map(p => p.key.name ?? p.key.value) : [];
        pairs.push({ start: n.start, end: n.end, esKeys: ek.length, enKeys: nk.length, first: ek.slice(0,4).join(','), p: parents.get(n)?.type });
      }
    }
  }
  for (const k of Object.keys(n)) {
    if (k === 'loc') continue;
    const v = n[k];
    if (Array.isArray(v)) { for (const c of v) visit(c); }
    else if (v && typeof v.type === 'string') visit(v);
  }
}
visit(ast);
console.log('pairs', pairs.length);
for (const p of pairs) console.log(JSON.stringify(p));
