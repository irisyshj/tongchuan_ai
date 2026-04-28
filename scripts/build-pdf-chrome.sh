#!/usr/bin/env bash
# 构建 PDF 版本(Chrome/Edge headless,无需 LaTeX)
# 用法: bash scripts/build-pdf-chrome.sh
#
# 原理: 先用 mdbook 生成 print.html(整本书可打印单页),
# 再用 Chrome/Edge headless --print-to-pdf 直接出 PDF。
# 优势: 零 LaTeX 依赖,中文字体由浏览器接管,跨平台一致。

set -euo pipefail

cd "$(dirname "$0")/.."
ROOT="$(pwd)"

echo "=== 构建 PDF (Chrome headless) ==="

# 1. 检查 mdbook
if ! command -v mdbook >/dev/null 2>&1; then
    echo "错误: mdbook 未安装"
    echo "请先安装: cargo install mdbook"
    exit 1
fi

# 2. 定位浏览器
find_browser() {
    local candidates=(
        # macOS
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
        "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"
        # Linux
        "/usr/bin/google-chrome"
        "/usr/bin/chromium"
        "/usr/bin/chromium-browser"
        "/usr/bin/microsoft-edge"
        # Windows (Git Bash / WSL paths)
        "/c/Program Files/Google/Chrome/Application/chrome.exe"
        "/c/Program Files (x86)/Google/Chrome/Application/chrome.exe"
        "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
        "/c/Program Files/Microsoft/Edge/Application/msedge.exe"
    )
    for c in "${candidates[@]}"; do
        if [ -x "$c" ]; then
            echo "$c"
            return 0
        fi
    done
    # PATH 兜底
    for c in google-chrome chromium chromium-browser microsoft-edge chrome msedge; do
        if command -v "$c" >/dev/null 2>&1; then
            command -v "$c"
            return 0
        fi
    done
    return 1
}

BROWSER="$(find_browser)" || {
    echo "错误: 未找到 Chrome/Chromium/Edge"
    exit 1
}
echo "使用浏览器: $BROWSER"

# 3. 构建 HTML
echo "步骤 1/2: mdbook build"
mdbook build

if [ ! -f "book/html/print.html" ]; then
    echo "错误: 未生成 book/html/print.html"
    echo "请检查 book.toml 中 [output.html.print] enable = true"
    exit 1
fi

# 4. 输出
mkdir -p output
OUTPUT="$ROOT/output/2026-实时翻译AI工具全攻略.pdf"

# 跨平台 file:// URL
case "$(uname -s)" in
    MINGW*|MSYS*|CYGWIN*)
        # Git Bash on Windows: 用 Windows 风格绝对路径
        WIN_ROOT="$(cygpath -w "$ROOT" 2>/dev/null || echo "$ROOT")"
        INPUT="file:///${WIN_ROOT//\\//}/book/html/print.html"
        ;;
    *)
        INPUT="file://$ROOT/book/html/print.html"
        ;;
esac

echo "步骤 2/2: Chrome headless --print-to-pdf"
"$BROWSER" \
    --headless \
    --disable-gpu \
    --no-pdf-header-footer \
    --print-to-pdf-no-header \
    --print-background \
    --virtual-time-budget=8000 \
    --print-to-pdf="$OUTPUT" \
    "$INPUT"

if [ -f "$OUTPUT" ]; then
    SIZE="$(du -h "$OUTPUT" | cut -f1)"
    echo ""
    echo "=== PDF 生成成功 ==="
    echo "文件位置: $OUTPUT"
    echo "文件大小: $SIZE"
else
    echo "PDF 生成失败"
    exit 1
fi
