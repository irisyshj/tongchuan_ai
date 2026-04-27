#!/bin/bash
# 构建 PDF 版本(Pandoc)
# 用法: bash scripts/build-pdf.sh

set -e

cd "$(dirname "$0")/.."

echo "=== 构建 PDF 版本 ==="

# 检查 Pandoc 是否已安装
if ! command -v pandoc &> /dev/null; then
    echo "错误: Pandoc 未安装"
    echo "请先安装:"
    echo "  Mac: brew install pandoc basictex"
    echo "  Linux: sudo apt-get install pandoc texlive-xetex"
    echo "  Windows: 下载 https://pandoc.org/installing.html"
    exit 1
fi

# 输出目录
mkdir -p output

# 收集所有 Markdown 文件(按 SUMMARY 顺序)
echo "正在收集章节..."
FILES=(
    "src/preface.md"
    "src/chapter-01/README.md"
    "src/chapter-01/section-01.md"
    "src/chapter-01/section-02.md"
    "src/chapter-01/section-03.md"
    "src/chapter-01/section-04.md"
    "src/chapter-01/section-05.md"
    "src/chapter-02/README.md"
    "src/chapter-02/section-01.md"
    "src/chapter-02/section-02.md"
    "src/chapter-02/section-03.md"
    "src/chapter-02/section-04.md"
    "src/chapter-02/section-05.md"
    "src/chapter-03/README.md"
    "src/chapter-03/section-01.md"
    "src/chapter-03/section-02.md"
    "src/chapter-03/section-03.md"
    "src/chapter-03/section-04.md"
    "src/chapter-04/README.md"
    "src/chapter-04/section-01.md"
    "src/chapter-04/section-02.md"
    "src/chapter-04/section-03.md"
    "src/chapter-04/section-04.md"
    "src/chapter-05/README.md"
    "src/chapter-05/section-01.md"
    "src/chapter-05/section-02.md"
    "src/chapter-05/section-03.md"
    "src/chapter-05/section-04.md"
    "src/chapter-05/section-05.md"
    "src/chapter-05/section-06.md"
    "src/chapter-05/section-07.md"
    "src/chapter-06/README.md"
    "src/chapter-06/section-01.md"
    "src/chapter-06/section-02.md"
    "src/chapter-06/section-03.md"
    "src/chapter-06/section-04.md"
    "src/chapter-07/README.md"
    "src/chapter-07/section-01.md"
    "src/chapter-07/section-02.md"
    "src/chapter-08/README.md"
    "src/chapter-08/section-01.md"
    "src/chapter-08/section-02.md"
    "src/chapter-08/section-03.md"
    "src/chapter-08/section-04.md"
    "src/chapter-08/section-05.md"
    "src/chapter-09/README.md"
    "src/chapter-09/section-01.md"
    "src/chapter-09/section-02.md"
    "src/chapter-09/section-03.md"
    "src/chapter-09/section-04.md"
    "src/chapter-09/section-05.md"
    "src/chapter-09/section-06.md"
    "src/chapter-10/README.md"
    "src/chapter-10/section-01.md"
    "src/chapter-10/section-02.md"
    "src/chapter-10/section-03.md"
    "src/chapter-10/section-04.md"
    "src/chapter-10/section-05.md"
    "src/appendix/links.md"
    "src/appendix/virtual-audio.md"
    "src/appendix/glossary-template.md"
    "src/appendix/recommended-setups.md"
    "src/appendix/contact.md"
    "src/appendix/original-research.md"
    "src/changelog.md"
)

echo "正在生成 PDF(中文支持)..."

# Pandoc 命令(支持中文)
pandoc "${FILES[@]}" \
    -o output/同声传译软件实用指南.pdf \
    --pdf-engine=xelatex \
    --toc \
    --toc-depth=2 \
    -V CJKmainfont="Noto Sans CJK SC" \
    -V mainfont="Noto Sans CJK SC" \
    -V monofont="Noto Sans Mono CJK SC" \
    -V geometry:a4paper \
    -V geometry:margin=2cm \
    -V documentclass=ctexbook \
    -V title="同声传译软件实用指南" \
    -V subtitle="从零开始的保姆级教程" \
    -V author="同传行业深度用户(QQ: 83402718)" \
    -V date="2026-04-28" \
    || echo "PDF 生成失败,可能是字体问题。尝试备用方案..."

# 备用方案: 使用更通用的字体
if [ ! -f "output/同声传译软件实用指南.pdf" ]; then
    echo "尝试备用字体..."
    pandoc "${FILES[@]}" \
        -o output/同声传译软件实用指南.pdf \
        --pdf-engine=xelatex \
        --toc \
        --toc-depth=2 \
        -V CJKmainfont="SimSun" \
        -V mainfont="SimSun" \
        -V geometry:a4paper \
        -V geometry:margin=2cm \
        -V title="同声传译软件实用指南" \
        -V author="同传行业深度用户(QQ: 83402718)"
fi

if [ -f "output/同声传译软件实用指南.pdf" ]; then
    echo ""
    echo "=== PDF 生成成功 ==="
    echo "文件位置: output/同声传译软件实用指南.pdf"
else
    echo "PDF 生成失败,请检查 Pandoc 和 LaTeX 安装"
    exit 1
fi
