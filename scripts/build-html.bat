@echo off
REM 构建 HTML 版本(Windows 批处理)
REM 用法: scripts\build-html.bat

cd /d "%~dp0\.."

echo === 构建 HTML 版本 ===

REM 检查 mdBook 是否已安装
where mdbook >nul 2>&1
if errorlevel 1 (
    echo 错误: mdBook 未安装
    echo 请先安装: cargo install mdbook
    pause
    exit /b 1
)

REM 构建
echo 正在构建...
mdbook build

echo.
echo === 构建完成 ===
echo HTML 文件位于: book/
echo.
echo 本地预览:
echo   mdbook serve --open
pause
