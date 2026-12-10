import fs from "node:fs";
import { parse } from "file:///C:/Users/Administrator/AppData/Roaming/DSH/data/versions/0.2.2-rc.5/node_modules/acorn/dist/acorn.mjs";
const BS = String.fromCharCode(92), BT = String.fromCharCode(96), SENT = String.fromCharCode(1);
const NL = String.fromCharCode(10), CR = String.fromCharCode(13);
const TREE = JSON.parse(fs.readFileSync("patches/tree.json", "utf8"));
const FNS = JSON.parse(fs.readFileSync("patches/fns.json", "utf8"));
const FLAT = JSON.parse(fs.readFileSync("patches/flat.json", "utf8"));
const zh = {};
const merged = JSON.parse(fs.readFileSync("patches/zh-merged.json", "utf8"));
for (const k of Object.keys(merged)) zh[k] = merged[k];
for (const f of fs.readdirSync("zh").filter(f => f.indexOf("mid-out-") === 0 && f.slice(-5) === ".json").sort()) {
  const obj = JSON.parse(fs.readFileSync("zh/" + f, "utf8"));
  for (const k of Object.keys(obj)) zh[k] = obj[k];
}
let missing = 0, same = 0, missingIds = [];
for (const it of FLAT) {
  if (zh[it.id] === undefined) { missing++; missingIds.push(it.id + " " + it.path + " " + JSON.stringify(it.text).slice(0, 100)); zh[it.id] = it.text; }
  else if (zh[it.id] === it.text) same++;
}
for (const it of FLAT) {
  if (it.path === "locale") zh[it.id] = "zh-CN";
  if (it.path === "decimal") zh[it.id] = ".";
  if (it.path === "diezALa") zh[it.id] = "10^";
  if (it.path === "titulo") zh[it.id] = "沙崩";
  if (it.path === "opciones.idiomas.es") zh[it.id] = "Español";
  if (it.path === "opciones.idiomas.en") zh[it.id] = "English";
  if (it.text === "^level") zh[it.id] = "^等级";
}
for (const it of FLAT) { if (it.path === "potencia ::fn" && it.text.indexOf("times ten") >= 0) zh[it.id] = " × 10^"; }
function escTpl(s) { return s.split(BT).join(BS + BT).split("${").join(BS + "${"); }
function escLit(s) { return s.split(BS).join(BS + BS).split(BT).join(BS + BT).split("${").join(BS + "${").split(NL).join(BS + "n").split(CR).join(BS + "r"); }
function ser(v) {
  if (typeof v === "string") return BT + escLit(v) + BT;
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  if (Array.isArray(v)) return "[" + v.map(ser).join(",") + "]";
  if (v && typeof v === "object") {
    if (v.__fnRef) {
      const f = FNS[v.__fnRef];
      const segs = f.skel.split(SENT);
      let out = "";
      let k = 0;
      for (let i = 0; i < segs.length; i++) {
        if (i % 2 === 0) { out += segs[i]; }
        else if (segs[i].length === 0) { }
        else { const p = f.parts[k++]; out += escTpl(zh[p[0]] !== undefined ? zh[p[0]] : p[1]); }
      }
      if (k !== f.parts.length) console.log("PART MISMATCH", v.__fnRef, k, f.parts.length);
      return "(" + out + ")";
    }
    if (v.__num !== undefined) return String(v.__num);
    if (v.__code !== undefined) return v.__code;
    if (v.__bool !== undefined) return String(v.__bool);
    if (v.__null) return "null";
    const parts = [];
    for (const k of Object.keys(v)) {
      const key = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
      parts.push(key + ":" + ser(v[k]));
    }
    return "{" + parts.join(",") + "}";
  }
  return "null";
}
function walkTree(node) {
  if (typeof node === "string") return zh[node] !== undefined ? zh[node] : node;
  if (Array.isArray(node)) return node.map(walkTree);
  if (node && typeof node === "object") {
    if (node.__fnRef) return node;
    if (node.__num !== undefined || node.__code !== undefined || node.__bool !== undefined || node.__null) return node;
    const o = {};
    for (const k of Object.keys(node)) o[k] = walkTree(node[k]);
    return o;
  }
  return node;
}
const tree = walkTree(TREE);
if (tree.opciones && tree.opciones.idiomas) tree.opciones.idiomas.zh = "中文";
const PLURAL = [
  ["ring", "环"], ["rings", "环"],
  ["grain", "沙粒"], ["grains", "沙粒"],
  ["day", "天"], ["days", "天"],
  ["compression", "次压缩"], ["compressions", "次压缩"],
  ["level", "级"], ["levels", "级"],
  ["milestone", "里程碑"], ["milestones", "里程碑"],
  ["topple", "次崩塌"], ["topples", "次崩塌"],
];
let zhSrc = ser(tree);
for (const pair of PLURAL) {
  const from = BT + pair[0] + BT, to = BT + pair[1] + BT;
  const n = zhSrc.split(from).length - 1;
  if (n > 0) { zhSrc = zhSrc.split(from).join(to); console.log("plural", pair[0], "->", pair[1], n); }
}
const RAW_FIX = [
  ["1 Ember", "1 余烬"],
  ["+1 Ember", "+1 余烬"],
  ["+${e} Embers", "+${e} 余烬"],
  ["${e} Embers", "${e} 余烬"],
];
for (const pair of RAW_FIX) { const n = zhSrc.split(pair[0]).length - 1; if (n) { zhSrc = zhSrc.split(pair[0]).join(pair[1]); console.log("rawfix", pair[0], n); } }
const EXPR = JSON.parse(fs.readFileSync("patches/expr-fix.json", "utf8"));
for (const pair of EXPR) {
  const n = zhSrc.split(pair[0]).length - 1;
  if (n !== pair[2]) console.log("EXPRFIX mismatch", JSON.stringify(pair[0]).slice(0, 46), "got", n, "want", pair[2]);
  else if (n) zhSrc = zhSrc.split(pair[0]).join(pair[1]);
}
console.log("zh dict bytes", zhSrc.length, "missing", missing, "identical", same);
if (missingIds.length) { console.log("MISSING", missingIds.length); for (const m of missingIds.slice(0, 30)) console.log("   ", m); }
fs.writeFileSync("patches/zh-dict.js", "var ZH=" + zhSrc + ";");
fs.writeFileSync("patches/zh-tree.json", JSON.stringify(tree, null, 1));
let src = fs.readFileSync("docs/assets/index-hVNWqcCa.orig.js", "utf8");
function rep(a, b, expect) {
  const n = src.split(a).length - 1;
  if (n !== expect) throw new Error("anchor mismatch: " + JSON.stringify(a.slice(0, 70)) + " got " + n);
  src = src.split(a).join(b);
}
const EN_BT = BT + "en" + BT, ES_BT = BT + "es" + BT, ZH_BT = BT + "zh" + BT, ES_OT = BT + "es" + BT;
rep("function Im(){", "var ZH_SLOT;function Im(){", 1);
rep("var Lm=Im(),Rm=Lm===" + ES_BT + "||Lm===" + EN_BT + "?Lm:", "var Lm=Im(),Rm=Lm===" + ES_BT + "||Lm===" + EN_BT + "||Lm===" + ZH_BT + "?Lm:", 1);
rep("Y=Rm===" + EN_BT + "?jm:Fm", "Y=Rm===" + EN_BT + "?jm:Rm===" + ZH_BT + "?ZH:Fm", 1);
rep("idiomas:{es:" + BT + "Español" + BT + ",en:" + BT + "English" + BT + "}", "idiomas:{es:" + BT + "Español" + BT + ",en:" + BT + "English" + BT + ",zh:" + BT + "中文" + BT + "}", 2);
rep("startsWith(" + ES_BT + ")?" + ES_BT + ":" + EN_BT, "startsWith(" + ES_BT + ")?" + ES_BT + ":" + ZH_BT, 1);
// fix upstream bug: help detail rows keyed by label -> duplicates when several colors share a label
{
  const a = ",21,()=>P(y),e=>e.r,";
  const n = src.split(a).length - 1;
  console.log("upstream each-key patch hits", n);
  if (n === 1) src = src.split(a).join(",21,()=>P(y),(e,t)=>t,");
}
const svgB64 = fs.readFileSync("docs/logo.svg").toString("base64");
const logoSrc = "data:image/svg+xml;base64," + svgB64;
const logoHits = src.split(BT + "./logo.svg" + BT).length - 1;
if (logoHits !== 4) throw new Error("logo refs expected 4, got " + logoHits);
src = src.split(BT + "./logo.svg" + BT).join(BT + logoSrc + BT);
src = src.replace("var ZH_SLOT;", fs.readFileSync("patches/zh-dict.js", "utf8"));
fs.writeFileSync("docs/assets/index-hVNWqcCa.js", src);
parse(src, { ecmaVersion: 2022, sourceType: "module" });
console.log("patched ok, bytes", src.length);
// --- patch index.html + manifest ---
if (!fs.existsSync("docs/index.html.orig")) fs.copyFileSync("docs/index.html", "docs/index.html.orig");
let html = fs.readFileSync("docs/index.html.orig", "utf8");
html = html.split('<html lang="es">').join('<html lang="zh-CN">');
html = html.split("<title>Avalancha</title>").join("<title>沙崩 · Avalancha</title>");
html = html.split("Avalancha: juego incremental sobre una pila de arena abeliana. Del primer grano al Infinito. / An incremental game about an abelian sandpile.").join("沙崩：一款基于阿贝尔沙堆的增量游戏。从第一粒沙到无限。");
html = html.split("<meta property=\"og:title\" content=\"Avalancha\" />").join("<meta property=\"og:title\" content=\"沙崩 · Avalancha\" />");
html = html.split("<meta name=\"apple-mobile-web-app-title\" content=\"Avalancha\" />").join("<meta name=\"apple-mobile-web-app-title\" content=\"沙崩\" />");
html = html.split("<script defer src=\"https://static.itch.io/htmlgame.js\" type=\"text/javascript\"></script>").join("");
html = html.split('href="./logo.svg"').join('href="' + logoSrc + '"');
fs.writeFileSync("docs/index.html", html);
if (!fs.existsSync("docs/manifest.webmanifest.orig")) fs.copyFileSync("docs/manifest.webmanifest", "docs/manifest.webmanifest.orig");
const mf = JSON.parse(fs.readFileSync("docs/manifest.webmanifest.orig", "utf8"));
mf.name = "沙崩 · Avalancha";
mf.short_name = "沙崩";
mf.description = "基于阿贝尔沙堆的增量游戏：从第一粒沙到无限。";
mf.lang = "zh-CN";
fs.writeFileSync("docs/manifest.webmanifest", JSON.stringify(mf, null, 2));
console.log("html + manifest patched");
