@echo off
chcp 65001 >nul
cd /d "%~dp0"

git remote get-url origin >nul 2>&1
if errorlevel 1 (
  echo [提示] 当前尚未绑定 GitHub 远程仓库 ^(origin^)。
  echo 请先在 GitHub 创建一个仓库，然后执行：
  echo   git remote add origin https://github.com/你的用户名/仓库名.git
  echo   git push -u origin main
  pause
  exit /b 1
)

echo 正在提交并推送最新题库与代码到 GitHub...
git add -A
git diff --cached --quiet
if errorlevel 1 (
  for /f "tokens=1-3 delims=/ " %%a in ("%date%") do set D=%%a-%%b-%%c
  git commit -m "Update study-quiz (%D% %time:~0,5%)"
) else (
  echo 没有检测到本地变更，直接检查推送...
)

set GIT_CONFIG_GLOBAL=NUL
git push -u origin main
if errorlevel 1 (
  echo [失败] 推送未成功，请检查网络或 GitHub 登录凭据。
  pause
  exit /b 1
)

echo [完成] 已成功推送到 GitHub！GitHub Pages 将在 1 分钟内自动更新，iPad 刷新即可同步新题库。
pause
