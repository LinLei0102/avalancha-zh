import fs from 'node:fs';
const src = fs.readFileSync('docs/assets/index-hVNWqcCa.js', 'utf8');
for (const p of ['pilas-', 'DecompressionStream', 'gunzip', 'inflate', '.bin']) {
  const hits = []; let i = -1;
  while ((i = src.indexOf(p, i + 1)) !== -1) hits.push(i);
  console.log('PAT', p, hits.length);
  for (const h of hits.slice(0, 3)) console.log('   ', JSON.stringify(src.slice(h - 220, h + 220)));
}
