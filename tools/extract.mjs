import fs from 'node:fs';
import { parse } from 'file:///C:/Users/Administrator/AppData/Roaming/DSH/data/versions/0.2.2-rc.5/node_modules/acorn/dist/acorn.mjs';
const src = fs.readFileSync('docs/assets/index-hVNWqcCa.js', 'utf8');
const ast = parse(src, { ecmaVersion: 2022, sourceType: 'module' });
let enNode = null, esNode = null;
function visit(n) {
  if (!n || typeof n.type !== 'string') return;
  if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.init && n.init.type === 'ObjectExpression') {
    if (n.id.name === 'jm') enNode = n.init;
    if (n.id.name === 'Fm') esNode = n.init;
  }
  for (const k of Object.keys(n)) { if (k === 'loc') continue; const v = n[k]; if (Array.isArray(v)) { for (const c of v) if (c && typeof c.type === 'string') visit(c); } else if (v && typeof v.type === 'string') visit(v); }
}
visit(ast);
if (!enNode || !esNode) throw new Error('dict nodes not found');
function makeStats() { return { str: 0, fn: 0, num: 0, bool: 0, arr: 0, obj: 0, other: 0, bad: [] }; }
let stats = makeStats();
function conv(node) {
  switch (node.type) {
    case 'Literal':
      if (typeof node.value === 'string') { stats.str++; return node.value; }
      if (typeof node.value === 'number') { stats.num++; return { __num: node.value }; }
      if (typeof node.value === 'boolean') { stats.bool++; return { __bool: node.value }; }
      stats.other++; return { __code: src.slice(node.start, node.end) };
    case 'TemplateLiteral':
      stats.str++; return src.slice(node.start, node.end).slice(1, -1);
    case 'ArrowFunctionExpression':
    case 'FunctionExpression':
      stats.fn++; return { __fn: src.slice(node.start, node.end) };
    case 'ObjectExpression': {
      stats.obj++;
      const o = {};
      for (const p of node.properties) {
        if (p.type !== 'Property') { stats.bad.push('spread'); continue; }
        const key = p.key.name !== undefined ? p.key.name : p.key.value;
        o[key] = conv(p.value);
      }
      return o;
    }
    case 'ArrayExpression':
      stats.arr++; return node.elements.map(e => (e ? conv(e) : null));
    default:
      stats.other++; stats.bad.push(node.type);
      return { __code: src.slice(node.start, node.end) };
  }
}
stats = makeStats();
const EN = conv(enNode);
const enStats = JSON.parse(JSON.stringify(stats));
stats = makeStats();
const ES = conv(esNode);
const esStats = JSON.parse(JSON.stringify(stats));
fs.writeFileSync('patches/en.json', JSON.stringify(EN, null, 1));
fs.writeFileSync('patches/es.json', JSON.stringify(ES, null, 1));
console.log('top keys en', Object.keys(EN).length, 'es', Object.keys(ES).length);
console.log('en stats', JSON.stringify(enStats));
console.log('es stats', JSON.stringify(esStats));
console.log('bytes', fs.statSync('patches/en.json').size, fs.statSync('patches/es.json').size);
