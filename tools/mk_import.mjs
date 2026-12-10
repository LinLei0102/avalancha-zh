import fs from "node:fs";
const save = fs.readFileSync("save/endgame-zh.json", "utf8");
const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>沙崩 · 残局存档导入</title>
<style>
body{margin:0;padding:2rem 1rem;background:#07080f;color:#e8e9f3;font:16px/1.6 system-ui,sans-serif}
main{max-width:46rem;margin:0 auto}
h1{font-size:1.5rem;margin:0 0 .5rem}
p{color:#c9cbe0}
button{background:#ffb547;color:#1a1206;border:0;border-radius:.6rem;padding:.8rem 1.2rem;font-size:1rem;font-weight:700;cursor:pointer}
pre{white-space:pre-wrap;word-break:break-all;background:#0e101e;border:1px solid #ffffff1a;border-radius:.6rem;padding:.8rem;font-size:.75rem;color:#9aa}
.ok{color:#2dd4a7}
</style>
</head>
<body><main>
<h1>沙崩 · 残局存档导入</h1>
<p>这份存档已解锁后期内容（200 次压缩、120 次无限、晶体与余烬充足、晶格全开），用于查看各面板的中文翻译。</p>
<p><strong>导入方法：</strong>先在游戏目录里启动本地服务器（双击「启动游戏.bat」），再打开本页，点下面的按钮。存档会写入浏览器存储的 <code>avalancha.guardado</code> 槽位，不会动你的其它存档；建议先在游戏「设置 → 存档」里导出一份自己的存档备份。</p>
<p><strong>恢复方法：</strong>游戏内「设置 → 存档 → 导入」粘贴你自己的备份，或「设置 → 存档 → 从头开始」。</p>
<button id="go">写入存档并开始游戏</button> <span id="msg"></span>
<pre id="dump">${save.replace(/</g, "&lt;")}</pre>
<script>
const SAVE = ${JSON.stringify(save)};
document.getElementById("go").onclick = () => {
  try {
    localStorage.setItem("avalancha.guardado", SAVE);
    const a = JSON.parse(localStorage.getItem("avalancha.ajustes") || "{}");
    a.idioma = "zh";
    localStorage.setItem("avalancha.ajustes", JSON.stringify(a));
    document.getElementById("msg").className = "ok";
    document.getElementById("msg").textContent = "已写入，正在打开游戏…";
    setTimeout(() => location.href = "./index.html", 900);
  } catch (e) {
    document.getElementById("msg").textContent = "写入失败：" + e.message;
  }
};
</script>
</main></body></html>
`;
fs.writeFileSync("docs/import-endgame.html", html);
fs.copyFileSync("docs/import-endgame.html", "save/import.html");
console.log("import page bytes", html.length);
