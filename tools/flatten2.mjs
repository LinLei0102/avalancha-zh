import fs from "node:fs";
const BT = String.fromCharCode(96), DQ = String.fromCharCode(34), SQ = String.fromCharCode(39), SENT = String.fromCharCode(1);
if (!fs.existsSync("patches/old-flat.json")) {
  fs.copyFileSync("patches/flat.json", "patches/old-flat.json");
  fs.copyFileSync("patches/fns.json", "patches/old-fns.json");
  fs.copyFileSync("patches/tree.json", "patches/old-tree.json");
}
const EN = JSON.parse(fs.readFileSync("patches/en.json", "utf8"));
let ns = 0, np = 0;
const items = [];
const fns = {};
function scanBalanced(src, i) {
  let depth = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === DQ || c === SQ || c === BT) {
      const q = c; i += 1;
      while (i < src.length) { if (src[i] === BS) { i += 2; continue; } if (src[i] === q) { i += 1; break; } i += 1; }
      continue;
    }
    if (c === "{") depth += 1;
    if (c === "}") { depth -= 1; if (depth === 0) return i + 1; }
    i += 1;
  }
  return i;
}
const BS = String.fromCharCode(92);
function scan(src) {
  let skel = "";
  const parts = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === BT) {
      i += 1;
      skel += BT;
      let raw = "";
      while (i < src.length) {
        const ch = src[i];
        if (ch === BS) { raw += ch + (src[i + 1] || ""); i += 2; continue; }
        if (ch === BT) { i += 1; break; }
        if (ch === "$" && src[i + 1] === "{") {
          const end = scanBalanced(src, i + 1);
          if (raw.length) { const id = "p" + (np++); parts.push({ id, text: raw }); skel += SENT + raw + SENT; raw = ""; }
          skel += src.slice(i, end);
          i = end; continue;
        }
        raw += ch; i += 1;
      }
      if (raw.length) { const id = "p" + (np++); parts.push({ id, text: raw }); skel += SENT + raw + SENT; }
      skel += BT;
      continue;
    }
    if (c === DQ || c === SQ) {
      const q = c; i += 1;
      while (i < src.length) { if (src[i] === BS) { i += 2; continue; } if (src[i] === q) { i += 1; break; } i += 1; }
      continue;
    }
    skel += c; i += 1;
  }
  return { skel, parts };
}
function walk(node, path) {
  if (typeof node === "string") { const id = "s" + (ns++); items.push({ id, path, text: node }); return id; }
  if (Array.isArray(node)) return node.map((v, i) => walk(v, path + "[" + i + "]"));
  if (node && typeof node === "object") {
    if (node.__fn) {
      const r = scan(node.__fn);
      for (const p of r.parts) items.push({ id: p.id, path: path + " ::fn", text: p.text });
      const fid = "f" + path;
      fns[fid] = { skel: r.skel, parts: r.parts.map(p => [p.id, p.text]) };
      return { __fnRef: fid };
    }
    if (node.__num !== undefined || node.__code !== undefined || node.__bool !== undefined || node.__null) return node;
    const o = {};
    for (const k of Object.keys(node)) o[k] = walk(node[k], path ? path + "." + k : k);
    return o;
  }
  return node;
}
const tree = walk(EN, "");
fs.writeFileSync("patches/flat.json", JSON.stringify(items, null, 1));
fs.writeFileSync("patches/fns.json", JSON.stringify(fns, null, 1));
fs.writeFileSync("patches/tree.json", JSON.stringify(tree, null, 1));
let chars = 0; for (const it of items) chars += it.text.length;
console.log("new items", items.length, "chars", chars, "fns", Object.keys(fns).length);
