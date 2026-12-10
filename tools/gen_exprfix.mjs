import fs from "node:fs";
const FIX = [
  ['${e===1?`One relic is`:`${e} relics are`} 等待空位：融合以移动 ${e===1?`it`:`them`} 放入背包。', '${e===1?`一件遗物`:`${e} 件遗物`}正在等待空位，融合后会移入背包。', 1],
  ['${e===1?`One relic kept`:`${e} relics kept`}：它们会自动融合，最优者自动镶嵌。', '已镶嵌 ${e===1?`一件遗物`:`${e} 件遗物`}：它们会自动融合，最优者自动镶嵌。', 1],
  ['${e===1?`One waits`:`${e} wait`} 腾出空间。', '${e===1?`一件遗物`:`${e} 件遗物`}在等待腾出空间。', 1],
  ['${t===.5?`half (^0.5)`', '${t===.5?`一半（^0.5）`', 1],
  ['`Defects II`:`Defects`', '`缺陷 II`:`缺陷`', 2],
  ['[`Autobuyers and auto-Compression from the start`,`Auto-Cascade`,`Auto-Mutations`,`Auto-Infinity`]', '[`开局自动购买器与自动压缩`,`自动连环崩`,`自动变异`,`自动无限`]', 1],
  ['[`the Flow`,`the Flow or the colors`,`the Flow, the colors or the Cascade`]', '[`流量`,`流量或颜色`,`流量、颜色或连环崩`]', 1],
  ['${t>=4?`, and Infinity no longer resets the Mutations`:', '${t>=4?`，而且无限不再重置变异`:', 1],
  ['${e.cristales_log10?`; each Infinity gives ${Em(10**e.cristales_log10)} times more`:', '${e.cristales_log10?`；每次无限多给 ${Em(10**e.cristales_log10)} 倍`:', 1],
  ['`. Opens the Strata; past 1e308 Sand upgrades get pricier`', '`. 开启地层；超过 1e308 后沙的升级更贵`', 1],
  ['${e.reliquias_por_infinito>=3?` and each Infinity gives you one relic of each type`:', '${e.reliquias_por_infinito>=3?`，且每次无限各给一件各类遗物`:', 1],
  ['e.reliquias_por_infinito>1?` and you pick ${e.reliquias_por_infinito} relics per Infinity`', 'e.reliquias_por_infinito>1?`，且每次无限可选 ${e.reliquias_por_infinito} 件遗物`', 1],
  ['[`Vacancy`,`Dislocation`,`Twin`,`Impurity`]', '[`空位`,`位错`,`孪晶`,`杂质`]', 1],
  ['[`Fatigue`,`Boundary`,`Inclusion`,`Glass`]', '[`疲劳`,`边界`,`内含物`,`玻璃`]', 1],
  ['`)} and ${e.at(-1)}', '`)} 和 ${e.at(-1)}', 1],
  ['${Am(e.length,`autobuyer`,`autobuyers`)}: ${Am(e.length,`buys`,`buy`)} 于 ${Am(e.length,`its`,`their`)} 每秒自动获得一次。', '个自动购买器每秒各自购买一次。', 1],
  ['{t?` · Energy/s ×${t}`:``}', '{t?` · 能量/秒 ×${t}`:``}', 1],
  [',engarces:(e=>`${e} ${e===1?`socket`:`sockets`}`)', ',engarces:(e=>`${e} 个插槽`)', 1],
  ['brasasFund:(e=>`下次熔炼给予 ${e} ${e===`1`?`Ember`:`Embers`}。`)', 'brasasFund:(e=>`下次熔炼给予 ${e} 余烬。`)', 1],
  ['konami:[`Up up down down`,', 'konami:[`上上下下`,', 1],
];
fs.writeFileSync("patches/expr-fix.json", JSON.stringify(FIX, null, 1));
console.log("fixes", FIX.length);
