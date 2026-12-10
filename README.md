# 沙崩（Avalancha）简体中文汉化

网页增量游戏 **Avalancha** 的完整本地化版本：全量离线可跑，界面全中文，设置面板内可随时切回 English / Español 对照。

![主界面](预览图/01-主界面.png)

**在线试玩**：https://linlei0102.github.io/avalancha-zh/
**残局存档导入页**：https://linlei0102.github.io/avalancha-zh/import-endgame.html

- 上游 itch 页面：https://exponent-games.itch.io/avalancha
- 上游构建仓库：https://github.com/feli202/avalancha（main 分支即构建产物，commit `6f14acf` = Build `b508d4c`）
- 上游版本：`2.0.0 · 2026-12-03 22:22 · b508d4c`
- 汉化依据：itch CDN `html-classic.itch.zone/html/21067964/` 与仓库 main 分支逐文件 md5 比对（14 个文件全等）

## 怎么玩

**在线**：直接开上面的试玩链接；想跳过前期就看后期内容，进 `import-endgame.html` 点一下导入残局存档。

**本地**：双击 `启动游戏.bat` → 起 `http://127.0.0.1:8931/` 并自动开浏览器（需要本机有 Python 或 Node）。

游戏是 SvelteKit 打包的单页应用，必须走 http 协议（直接双击 `docs/index.html` 会被 CORS 拦掉，表现为白屏或破图），所以内置了带正确 MIME 表的小服务器。

## 目录

| 路径 | 说明 |
|---|---|
| `docs/` | **可玩的完整游戏**（GitHub Pages 从这里发布，也可直接丢任意静态服务器） |
| `docs/index.html` | 入口：`lang="zh-CN"`、标题「沙崩」、移除 itch 外链脚本 |
| `docs/assets/index-hVNWqcCa.js` | 汉化后的主程序（新增 `ZH` 词典 + 语言分支 + 两处 bug 修复） |
| `docs/assets/index-hVNWqcCa.orig.js` | 汉化前底稿（重建用） |
| `docs/import-endgame.html` | 残局存档导入页（存档内联，离线可用） |
| `save/endgame-zh.json` | 残局存档本体（原生存档格式） |
| `patches/` | 词典提取与生成物：`en.json` / `es.json` / `flat.json` / `zh-dict.js` / `expr-fix.json` |
| `zh/` | 分片翻译的输入输出（`in-*` / `out-*` / `mid-*`） |
| `tools/` | 提取、回填、构建、审计、验收脚本（`serve.py` / `serve.mjs` 为本地服务器） |
| `预览图/` | 各面板截图 |
| `GLOSSARY.md` | 术语表（游戏名定译、保留清单、统一译法） |
| `汉化验收报告.md` | 覆盖率、漏翻审计、回归结论、修复记录 |

## 汉化实现（路线 I：内置 i18n 键值翻译）

原版主程序里已有两套完整词典 `jm`（en-US）与 `Fm`（es-AR），由

```
var Lm=Im(), Rm = Lm==='es'||Lm==='en' ? Lm : (navigator.language?.startsWith('es')?'es':'en'),
    Y = Rm==='en' ? jm : Fm;
```

选出当前语言对象 `Y`，全游戏文案都走 `Y.xxx`。汉化没有动任何 key、调用点或逻辑，只做了四件事：

1. 从 `jm` 的结构生成第三套词典 `ZH`（2685 条待译单元：翻译 2439 条，146 条术语/品牌/单位原样保留），插到 `function Im()` 之前；
2. 语言判定加入 `zh` 分支，无存档时的兜底语言由 `en` 改为 `zh`（西语环境仍给 `es`）；
3. 三套词典的 `opciones.idiomas` 登记 `zh:'中文'`，设置面板语言行自动多出「中文」；
4. 复数助手 `Am(n,单数,复数)` 与模板占位符里的英文片段按中文重写（`ring/rings` → 环、`compression/compressions` → 次压缩）。

存档键（`avalancha.guardado` / `avalancha.ajustes`）与数值逻辑未动，**中英存档互通**。

## 术语

游戏名定译 **《沙崩》**（Avalancha = 沙堆 + 崩落）。完整术语表见 [GLOSSARY.md](GLOSSARY.md)：
沙堆 / 沙粒 / 单元格 / 崩塌 / 崩落 / 连环崩 / 能量 / 流量 / 密度 / 压缩 / 变异 / 琥珀·珊瑚·翡翠·紫罗兰 / 层 / 结晶 / 熔炼 / 引擎 / 晶体 / 碎片 / 霜 / 地层 / 缺陷 / 遗物 / 晶格 / 余烬。

大数单位（vigintillion 等）、品牌与平台名（Avalancha、feli202、Discord、itch.io、Safari）、快捷键字母保持原文。

## 顺手修掉的两个问题

| 症状 | 原因 | 处理 |
|---|---|---|
| 开场像素标志破图（无 404、控制台干净） | Windows `python -m http.server` 把 `.svg` 发成 `image/svg`（缺 `+xml`），浏览器拒渲染 | `./logo.svg` 4 处引用内联为 base64 data URI，favicon 同步内联；启动脚本换成自带 MIME 表的 `tools/serve.py` |
| 帮助 → 03 颜色 页 `each_key_duplicate` 每帧刷屏 | **上游原版 bug**：4 个颜色共用「倍率」「下一级的花费」两种行标题，Svelte keyed each 拿标题当 key | 该列表 key 改为行下标；28 个帮助机制页实测 0 报错（官方英文构建可复现原 bug） |

## 重建 / 跟版

上游更新后，把新构建产物放进 `docs/`（保留 `docs/assets/index-hVNWqcCa.orig.js` 作为干净底稿），然后：

```bash
node tools/extract.mjs        # 抽出 en/es 词典
node tools/flatten2.mjs       # 展开为待译条目 patches/flat.json
node tools/idmap.mjs          # 旧译文按 path+text 映射到新 id
node tools/build_zh.mjs       # 生成 ZH 词典、注入主程序、修 index.html / manifest / logo
node tools/scan_zh2.mjs       # 静态审计：词典里是否还有英文残留
```

新增 key 会出现在 `build_zh.mjs` 的 `MISSING` 列表里，补进 `zh/` 分片即可；缺译回退英文，不会出现 `undefined`。

## 部署

GitHub Pages，源分支 `main` 的 `/docs` 目录（`docs/.nojekyll` 已加，避免 Jekyll 处理资源）。改完文件直接推 `main`，Pages 会自动重建。

## 已知限制

- 大数单位词（million … vigintillion）保留英文：中文缺少 10⁶~10⁶³ 的短单位，硬译会破坏「文字记数法」的读法。
- 数字沿用原版记数法：科学计数法写作 `1.23 × 10^308`。
- itch 版 `index.html` 末尾的 `htmlgame.js` 外链已移除，本地与 Pages 都不再上报 itch 统计。
- `docs/privacidad.html`（隐私声明）保留原文。

## 许可与署名

游戏版权归 **Exponent Games / feli202** 所有；本项目只提供简体中文语言层、本地运行包装与两处 bug 修复，不含任何绕过授权的改动。上游仓库未声明 LICENSE，使用请遵循 itch 页面与原作者说明。
