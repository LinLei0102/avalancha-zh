import fs from 'node:fs';
const items = JSON.parse(fs.readFileSync('patches/flat.json', 'utf8'));
const byTop = {};
for (const it of items) { const top = it.path.split(/[.[]/)[0] || '(root)'; (byTop[top] = byTop[top] || []).push(it); }
function show(top, n) { const arr = byTop[top] || []; console.log('##### ' + top + ' (' + arr.length + ')'); for (const it of arr.slice(0, n)) console.log('  ' + it.path + ' = ' + JSON.stringify(it.text)); }
show('(root)', 20);
for (const t of ['elegirStats', 'energia', 'pila', 'pista', 'tienda', 'modos', 'colores', 'formato', 'requisito', 'pestanas', 'explicacion']) show(t, 12);
for (const t of ['ayuda', 'logros', 'opciones', 'cristal', 'fuego', 'automat', 'capas', 'estadisticas', 'guia', 'comunidad', 'revelado', 'instalar', 'pase', 'beta']) show(t, 10);
