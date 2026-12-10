const fs = require('fs');
const a = JSON.parse(fs.readFileSync('zh/in-07.json','utf8'));
const b = JSON.parse(fs.readFileSync('zh/out-07.json','utf8'));
const ka = Object.keys(a), kb = Object.keys(b);
const setDiff = (x,y)=>x.filter(k=>!y.includes(k));
const sameOrder = ka.join('|') === kb.join('|');
const ph = s => (s.match(/\$\{[^}]*\}/g) || []);
const esc = s => (s.match(/\\u[0-9a-fA-F]{4}|\\[nrtbvf0]/g) || []);
let phBad=[], escBad=[], quoteBad=[], emptyBad=[], wsBad=[];
for (const k of ka) {
  const x = ph(a[k]).slice().sort().join('|');
  const y = ph(b[k]||'').slice().sort().join('|');
  if (x !== y) phBad.push(k);
  const ex = esc(a[k]).slice().sort().join('|'), ey = esc(b[k]||'').slice().sort().join('|');
  if (ex !== ey) escBad.push({k, ex, ey});
  if (new RegExp('[\u0060\u0022]').test(b[k]||'')) quoteBad.push(k);
  if (!b[k] || !b[k].trim()) emptyBad.push(k);
  if (/^\s/.test(a[k]) !== /^\s/.test(b[k]) || /\s$/.test(a[k]) !== /\s$/.test(b[k])) wsBad.push(k);
}
console.log(JSON.stringify({
  keys: { in: ka.length, out: kb.length, missing: setDiff(ka,kb), extra: setDiff(kb,ka), sameOrder },
  placeholders: { total: ka.reduce((n,k)=>n+ph(a[k]).length,0), bad: phBad },
  escapes: { total: ka.reduce((n,k)=>n+esc(a[k]).length,0), bad: escBad },
  bannedChars: quoteBad, emptyValues: emptyBad, boundarySpaceMismatch: wsBad
}, null, 1));
const show = ['p1287','p1318','p1319','p1339','p1341','p1360','p1362','p1347','p1310','p1302'];
console.log(show.map(k=>k+': '+JSON.stringify(a[k])+' -> '+JSON.stringify(b[k])).join('\n'));