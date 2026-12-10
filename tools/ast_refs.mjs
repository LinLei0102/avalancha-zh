import fs from 'node:fs';
import { parse } from 'file:///C:/Users/Administrator/AppData/Roaming/DSH/data/versions/0.2.2-rc.5/node_modules/acorn/dist/acorn.mjs';
const src = fs.readFileSync('upstream/assets/index-hVNWqcCa.js', 'utf8');
const ast = parse(src, { ecmaVersion: 2022, sourceType: 'module' });
const par = new WeakMap();
function walk(n, p) { if (!n || typeof n.type !== 'string') return; par.set(n, p); for (const k of Object.keys(n)) { if (k === 'loc') continue; const v = n[k]; if (Array.isArray(v)) { for (const c of v) if (c && typeof c.type === 'string') walk(c, n); } else if (v && typeof v.type === 'string') walk(v, n); } }
walk(ast, null);
const targets = [192525, 294704];
let decls = [];
function visit(n) { if (!n || typeof n.type !== 'string') return; if (n.type === 'VariableDeclarator' && n.init && n.init.type === 'ObjectExpression' && targets.some(t => Math.abs(n.init.start - t) < 400)) decls.push({ name: n.id.name, start: n.init.start, end: n.init.end }); for (const k of Object.keys(n)) { if (k === 'loc') continue; const v = n[k]; if (Array.isArray(v)) { for (const c of v) visit(c); } else if (v && typeof v.type === 'string') visit(v); } }
visit(ast);
console.log('decls', JSON.stringify(decls));
const names = decls.map(d => d.name);
for (const nm of names) {
  const refs = []; let i = -1;
  while ((i = src.indexOf(nm, i + 1)) !== -1) { const before = src[i-1]; const after = src[i+nm.length]; if (!/[A-Za-z0-9_$]/.test(before || ' ') && !/[A-Za-z0-9_$]/.test(after || ' ')) refs.push(i); }
  console.log('NAME', nm, 'refs', refs.length);
  for (const r of refs.slice(0, 8)) console.log('   ', JSON.stringify(src.slice(r - 130, r + 130)));
}
