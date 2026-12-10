@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在启动本地服务器 http://127.0.0.1:8931/ ...
echo （这个窗口不要关，关掉游戏就断了）
start "" cmd /c "timeout /t 2 >nul & start http://127.0.0.1:8931/"
where python >nul 2>nul && (python "%~dp0tools\serve.py" "%~dp0docs" 8931) || (node "%~dp0tools\serve.mjs" "%~dp0docs" 8931)
