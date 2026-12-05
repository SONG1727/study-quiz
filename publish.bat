@echo off
chcp 65001 >nul
cd /d "%~dp0"

set "GIT_CONFIG_GLOBAL=NUL"
set "GCM_INTERACTIVE=always"

git remote get-url origin >nul 2>&1
if errorlevel 1 goto NO_REMOTE

echo 正在检查并提交本地题库改动...
git add -A
git diff --cached --quiet
if errorlevel 1 goto DO_COMMIT
echo 本地已是最新提交，准备推送到 GitHub...
goto DO_PUSH

:DO_COMMIT
git commit -m "Update study-quiz"
if errorlevel 1 goto PUSH_FAIL

:DO_PUSH
echo 正在推送到 GitHub（若弹出登录授权窗口请点击 Sign in with your browser）...
git push -u origin main
if errorlevel 1 goto PUSH_FAIL

echo.
echo [完成] 已成功推送到 GitHub！GitHub Pages 将在 1 分钟内自动更新，iPad 刷新即可同步新题库。
pause
exit /b 0

:NO_REMOTE
echo [提示] 当前尚未绑定 GitHub 远程仓库 (origin)。
echo 请先在 GitHub 创建仓库并执行 git remote add origin 仓库地址
pause
exit /b 1

:PUSH_FAIL
echo.
echo [失败] 推送未成功，请截图或把上方提示信息发给助手排查。
pause
exit /b 1
