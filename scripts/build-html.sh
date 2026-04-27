#!/bin/bash
# 构建 HTML 版本(mdBook)
# 用法: bash scripts/build-html.sh

set -e

cd "$(dirname "$0")/.."

echo "=== 构建 HTML 版本 ==="

# 检查 mdBook 是否已安装
if ! command -v mdbook &> /dev/null; then
    echo "错误: mdBook 未安装"
    echo "请先安装: cargo install mdbook"
    echo "或: brew install mdbook"
    exit 1
fi

# 构建
echo "正在构建..."
mdbook build

echo ""
echo "=== 构建完成 ==="
echo "HTML 文件位于: book/"
echo ""
echo "本地预览:"
echo "  mdbook serve --open"
