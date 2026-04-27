@echo off
REM 构建 PDF 版本(Windows 批处理)
REM 用法: scripts\build-pdf.bat

cd /d "%~dp0\.."

echo === 构建 PDF 版本 ===

REM 检查 Pandoc 是否已安装
where pandoc >nul 2>&1
if errorlevel 1 (
    echo 错误: Pandoc 未安装
    echo 请先安装: https://pandoc.org/installing.html
    pause
    exit /b 1
)

REM 创建输出目录
if not exist output mkdir output

echo 正在生成 PDF...

REM 使用 Pandoc 生成 PDF
pandoc ^
    src\preface.md ^
    src\chapter-01\README.md ^
    src\chapter-01\section-01.md ^
    src\chapter-01\section-02.md ^
    src\chapter-01\section-03.md ^
    src\chapter-01\section-04.md ^
    src\chapter-01\section-05.md ^
    src\chapter-02\README.md ^
    src\chapter-02\section-01.md ^
    src\chapter-02\section-02.md ^
    src\chapter-02\section-03.md ^
    src\chapter-02\section-04.md ^
    src\chapter-02\section-05.md ^
    src\chapter-03\README.md ^
    src\chapter-03\section-01.md ^
    src\chapter-03\section-02.md ^
    src\chapter-03\section-03.md ^
    src\chapter-03\section-04.md ^
    src\chapter-04\README.md ^
    src\chapter-04\section-01.md ^
    src\chapter-04\section-02.md ^
    src\chapter-04\section-03.md ^
    src\chapter-04\section-04.md ^
    src\chapter-05\README.md ^
    src\chapter-05\section-01.md ^
    src\chapter-05\section-02.md ^
    src\chapter-05\section-03.md ^
    src\chapter-05\section-04.md ^
    src\chapter-05\section-05.md ^
    src\chapter-05\section-06.md ^
    src\chapter-05\section-07.md ^
    src\chapter-06\README.md ^
    src\chapter-06\section-01.md ^
    src\chapter-06\section-02.md ^
    src\chapter-06\section-03.md ^
    src\chapter-06\section-04.md ^
    src\chapter-07\README.md ^
    src\chapter-07\section-01.md ^
    src\chapter-07\section-02.md ^
    src\chapter-08\README.md ^
    src\chapter-08\section-01.md ^
    src\chapter-08\section-02.md ^
    src\chapter-08\section-03.md ^
    src\chapter-08\section-04.md ^
    src\chapter-08\section-05.md ^
    src\chapter-09\README.md ^
    src\chapter-09\section-01.md ^
    src\chapter-09\section-02.md ^
    src\chapter-09\section-03.md ^
    src\chapter-09\section-04.md ^
    src\chapter-09\section-05.md ^
    src\chapter-09\section-06.md ^
    src\chapter-10\README.md ^
    src\chapter-10\section-01.md ^
    src\chapter-10\section-02.md ^
    src\chapter-10\section-03.md ^
    src\chapter-10\section-04.md ^
    src\chapter-10\section-05.md ^
    src\chapter-11\README.md ^
    src\chapter-11\section-01.md ^
    src\chapter-11\section-02.md ^
    src\chapter-11\section-03.md ^
    src\chapter-11\section-04.md ^
    src\chapter-12\README.md ^
    src\chapter-12\section-01.md ^
    src\chapter-12\section-02.md ^
    src\chapter-12\section-03.md ^
    src\chapter-12\section-04.md ^
    src\chapter-12\section-05.md ^
    src\chapter-13\README.md ^
    src\chapter-13\section-01.md ^
    src\chapter-13\section-02.md ^
    src\chapter-13\section-03.md ^
    src\chapter-13\section-04.md ^
    src\chapter-13\section-05.md ^
    src\chapter-14\README.md ^
    src\chapter-14\section-01.md ^
    src\chapter-14\section-02.md ^
    src\chapter-14\section-03.md ^
    src\chapter-14\section-04.md ^
    src\chapter-14\section-05.md ^
    src\chapter-14\section-06.md ^
    src\chapter-15\README.md ^
    src\chapter-15\section-01.md ^
    src\chapter-15\section-02.md ^
    src\chapter-15\section-03.md ^
    src\chapter-15\section-04.md ^
    src\chapter-15\section-05.md ^
    src\chapter-16\README.md ^
    src\chapter-16\section-01.md ^
    src\chapter-16\section-02.md ^
    src\chapter-16\section-03.md ^
    src\chapter-16\section-04.md ^
    src\chapter-16\section-05.md ^
    src\chapter-16\section-06.md ^
    src\appendix\links.md ^
    src\appendix\virtual-audio.md ^
    src\appendix\glossary-template.md ^
    src\appendix\recommended-setups.md ^
    src\appendix\contact.md ^
    src\appendix\original-research.md ^
    src\appendix\original-research-hardware.md ^
    src\changelog.md ^
    -o "output\2026 实时翻译 AI 工具全攻略: 软件和智能硬件.pdf" ^
    --pdf-engine=xelatex ^
    --toc ^
    --toc-depth=2 ^
    -V CJKmainfont="SimSun" ^
    -V mainfont="SimSun" ^
    -V geometry:a4paper ^
    -V geometry:margin=2cm ^
    -V title="2026 实时翻译 AI 工具全攻略: 软件和智能硬件" ^
    -V author="同传行业深度用户(微信:15600871059)"

if exist "output\2026 实时翻译 AI 工具全攻略: 软件和智能硬件.pdf" (
    echo.
    echo === PDF 生成成功 ===
    echo 文件位置: output\2026 实时翻译 AI 工具全攻略: 软件和智能硬件.pdf
) else (
    echo PDF 生成失败,请检查 Pandoc 和 LaTeX 安装
)

pause
