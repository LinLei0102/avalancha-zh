import fs from "node:fs";
import { parse } from "file:///C:/Users/Administrator/AppData/Roaming/DSH/data/versions/0.2.2-rc.5/node_modules/acorn/dist/acorn.mjs";
const src = fs.readFileSync("docs/assets/index-hVNWqcCa.orig.js", "utf8");
const ast = parse(src, { ecmaVersion: 2022, sourceType: "module" });
const inDict = (a) => (a > 150000 && a < 361000);
const out = [];
function visit(n) {
  if (!n || typeof n.type !== "string") return;
  if (n.type === "Literal" && typeof n.value === "string" && !inDict(n.start)) {
    const t = n.value;
    if (t.length > 2 && /\s/.test(t) && /[A-Za-z]{3,}/.test(t) && !/[{};]/.test(t)) out.push([n.start, "lit", t]);
  }
  if (n.type === "TemplateLiteral" && !inDict(n.start)) {
    for (const q of n.quasis) {
      const t = q.value.cooked || "";
      if (t.length > 2 && /\s/.test(t) && /[A-Za-z]{3,}/.test(t) && !/[{};]/.test(t)) out.push([q.start, "tpl", t]);
    }
  }
  for (const k of Object.keys(n)) { if (k === "loc") continue; const v = n[k]; if (Array.isArray(v)) { for (const c of v) if (c && typeof c.type === "string") visit(c); } else if (v && typeof v.type === "string") visit(v); }
}
visit(ast);
console.log("candidates", out.length);
for (const [pos, kind, t] of out.slice(0, 120)) console.log(pos, kind, JSON.stringify(t.slice(0, 90)));
