import fs from "node:fs";
for (const f of ["docs/assets/index-hVNWqcCa.js", "docs/assets/index-hVNWqcCa.orig.js"]) {
  const s = fs.readFileSync(f, "utf8");
  const lines = s.split("\n");
  console.log("FILE", f, "lines", lines.length);
  const longs = lines.map((l, i) => [i + 1, l.length]).filter(([i, n]) => n > 90000).slice(0, 5);
  console.log("  lines>90k:", JSON.stringify(longs));
  console.log("  line602 len", lines[601] ? lines[601].length : -1, "| line lengths around:", JSON.stringify(lines.slice(596, 606).map(l => l.length)));
}
