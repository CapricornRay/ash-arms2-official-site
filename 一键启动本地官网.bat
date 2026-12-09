@echo off
chcp 65001 >nul
title 灰烬战线2 官网启动器
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo [错误] 未检测到 Node.js。
  echo 请先安装 Node.js 22 或更高版本：https://nodejs.org/
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo [错误] 未检测到 npm，请重新安装 Node.js。
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo [1/2] 首次运行，正在安装网站依赖，请稍候……
  call npm.cmd install --no-audit --no-fund
  if errorlevel 1 (
    echo [错误] 依赖安装失败，请检查网络后重试。
    pause
    exit /b 1
  )
)

echo [2/2] 正在启动灰烬战线2官方网站……
echo 本地地址：http://127.0.0.1:41733/
echo 关闭随后出现的服务器窗口即可停止网站。

start "Ash Arms II Local Server" cmd /k "cd /d ""%~dp0"" && npm.cmd run local"
timeout /t 4 /nobreak >nul
start "" "http://127.0.0.1:41733/"
exit /b 0
