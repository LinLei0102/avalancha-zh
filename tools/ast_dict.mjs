import fs from 'node:fs';
import { parse } from 'file:///C:/Users/Administrator/AppData/Roaming/DSH/data/versions/0.2.2-rc.5/node_modules/acorn/dist/acorn.mjs';
const src = fs.readFileSync('upstream/assets/index-hVNWqcCa.js', 'utf8');
const ast = parse(src, { ecmaVersion: 2022, sourceType: 'module', locations: true });
const dicts = [];
function walk(node, cb) {
  if (!node || typeof node.type !== 'string') return;
  cb(node);
  for (const k of Object.keys(node)) {
    if (k === 'loc') continue;
    const v = node[k];
    if (Array.isArray(v)) { for (const c of v) if (c && typeof c.type === 'string') walk(c, cb); }
    else if (v && typeof v.type === 'string') walk(v, cb);
  }
}
walk(ast, (n) => {
  if (n.type !== 'ObjectExpression') return;
  const keys = n.properties.map(p => p.key && (p.key.name ?? p.key.value)).filter(Boolean);
  if (keys.includes('idiomaDesc')) dicts.push(n);
});
console.log('dicts found', dicts.length, dicts.map(d => d.start + '-' + d.end));
const out = {};
for (const d of dicts) {
  const lang = d.properties.find(p => p.key && p.key.name === 'idiomas') ? null : null;
  const obj = {};
  for (const p of d.properties) {
    const key = p.key.name ?? p.key.value;
    if (p.value.type === 'Literal') obj[key] = { k: 's', v: p.value.value };
    else obj[key] = { k: 'code', v: src.slice(p.value.start, p.value.end) };
  }
  out[d.start] = obj;
}
fs.writeFileSync('patches/dicts.json', JSON.stringify(out, null, 1));
const starts = Object.keys(out);
for (const s of starts) {
  const o = out[s];
  const ks = Object.keys(o);
  console.log('DICT', s, 'keys', ks.length, 'sample', ks.slice(0,5).join(','));
  console.log('  idioma=', o.idioma && o.idioma.v, '| idiomas=', o.idiomas && o.idiomas.v);
}
