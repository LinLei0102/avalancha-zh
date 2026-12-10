import fs from 'node:fs';
const items = JSON.parse(fs.readFileSync('patches/flat.json', 'utf8'));
fs.mkdirSync('zh', { recursive: true });
const TARGET = 5000;
const chunks = [];
let cur = {}; let chars = 0;
for (const it of items) {
  cur[it.id] = it.text; chars += it.text.length;
  if (chars >= TARGET) { chunks.push(cur); cur = {}; chars = 0; }
}
if (Object.keys(cur).length) chunks.push(cur);
chunks.forEach((c, i) => { const n = String(i + 1).padStart(2, '0'); fs.writeFileSync('zh/in-' + n + '.json', JSON.stringify(c, null, 1)); });
console.log('chunks', chunks.length);
chunks.forEach((c, i) => console.log(String(i + 1).padStart(2, '0'), Object.keys(c).length, 'keys', JSON.stringify(Object.values(c)).length, 'chars'));
