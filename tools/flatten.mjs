import fs from 'node:fs';
const EN = JSON.parse(fs.readFileSync('patches/en.json', 'utf8'));
let n = 0;
const items = [];
const fns = {};
const BT = String.fromCharCode(96), DQ = String.fromCharCode(34), SQ = String.fromCharCode(39);
function scanBalanced(src, i) {
  // src[i] === '{' inside ${ ; return index just past matching '}'
  let depth = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === DQ || c === SQ || c === BT) {
      const q = c; i += 1;
      while (i < src.length) { if (src[i] === '\\') { i += 2; continue; } if (src[i] === q) { i += 1; break; } i += 1; }
      continue;
    }
    if (c === '{') depth += 1;
    if (c === '}') { depth -= 1; if (depth === 0) return i + 1; }
    i += 1;
  }
  return i;
}
function scan(src) {
  let skel = '';
  const parts = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === BT) {
      i += 1;
      let raw = '';
      while (i < src.length) {
        const ch = src[i];
        if (ch === '\\') { raw += ch + (src[i + 1] || ''); i += 2; continue; }
        if (ch === BT) { i += 1; break; }
        if (ch === '$' && src[i + 1] === '{') {
          const end = scanBalanced(src, i + 1);
          skel += '\u0001' + raw + '\u0001' + src.slice(i, end);
          raw = ''; i = end; continue;
        }
        raw += ch; i += 1;
      }
      if (raw.length) { const id = 'p' + (n++); parts.push({ id, text: raw }); skel += '\u0001' + raw + '\u0001'; }
      continue;
    }
    if (c === DQ || c === SQ) {
      const q = c; i += 1;
      while (i < src.length) { if (src[i] === '\\') { i += 2; continue; } if (src[i] === q) { i += 1; break; } i += 1; }
      continue;
    }
    skel += c; i += 1;
  }
  return { skel, parts };
}
function walk(node, path) {
  if (typeof node === 'string') { const id = 's' + (n++); items.push({ id, path, text: node }); return id; }
  if (Array.isArray(node)) return node.map((v, i) => walk(v, path + '[' + i + ']'));
  if (node && typeof node === 'object') {
    if (node.__fn) {
      const r = scan(node.__fn);
      for (const p of r.parts) items.push({ id: p.id, path: path + ' ::fn', text: p.text });
      const fid = 'f' + path;
      fns[fid] = { raw: node.__fn, skel: r.skel, parts: r.parts.map(p => [p.id, p.text]) };
      return { __fnRef: fid };
    }
    if (node.__num !== undefined || node.__code !== undefined || node.__bool !== undefined || node.__null) return node;
    const o = {};
    for (const k of Object.keys(node)) o[k] = walk(node[k], path ? path + '.' + k : k);
    return o;
  }
  return node;
}
const tree = walk(EN, '');
fs.writeFileSync('patches/flat.json', JSON.stringify(items, null, 1));
fs.writeFileSync('patches/fns.json', JSON.stringify(fns, null, 1));
fs.writeFileSync('patches/tree.json', JSON.stringify(tree, null, 1));
let chars = 0; for (const it of items) chars += it.text.length;
console.log('items', items.length, 'chars', chars, 'fns', Object.keys(fns).length);
const weird = items.filter(it => /^[\x00-\x7f]*$/.test(it.text) && /[A-Za-z]/.test(it.text));
console.log('ascii-with-letters', weird.length);
for (const w of weird.slice(0, 40)) console.log('  ', w.path, JSON.stringify(w.text));
