# 构建说明

## 在线 HTML 版本

### 本地预览

需要安装 mdBook:

```bash
# Mac
brew install mdbook

# Cargo
cargo install mdbook

# 或下载预编译版本: https://github.com/rust-lang/mdBook/releases
```

构建并预览:

```bash
mdbook serve --open
```

### 仅构建

```bash
mdbook build
```

输出到 `book/` 目录。

## PDF 版本

### 依赖安装

#### macOS

```bash
brew install pandoc basictex
# 或完整 LaTeX:
brew install --cask mactex
```

#### Linux (Ubuntu/Debian)

```bash
sudo apt-get install pandoc texlive-xetex texlive-lang-chinese fonts-noto-cjk
```

#### Windows

1. 安装 Pandoc: https://pandoc.org/installing.html
2. 安装 MiKTeX 或 TeX Live: https://miktex.org/

### 生成 PDF

#### macOS / Linux

```bash
bash scripts/build-pdf.sh
```

#### Windows

```cmd
scripts\build-pdf.bat
```

输出到 `output/2026 实时翻译 AI 工具全攻略: 软件和智能硬件.pdf`。

## GitHub Actions 自动构建

每次 push 到 main 分支:

1. 自动构建 HTML 版本
2. 部署到 GitHub Pages
3. 生成 PDF 作为 artifact

配置文件: `.github/workflows/build-book.yml`

### 启用 GitHub Pages

1. 仓库 Settings → Pages
2. Source: `gh-pages` 分支
3. 自动生效

## 故障排查

### mdBook 错误

```bash
# 检查 SUMMARY.md 是否正确
mdbook build --verbose
```

### Pandoc 字体错误

如果中文字体找不到:

```bash
# 列出可用字体
fc-list :lang=zh

# 修改 build-pdf.sh 中的字体名
```

常用中文字体:
- macOS: PingFang SC, Heiti SC
- Linux: Noto Sans CJK SC, WenQuanYi Zen Hei
- Windows: SimSun, Microsoft YaHei

### Windows 路径问题

Windows 上路径中的中文可能导致问题,建议:

1. 把项目放在英文路径下
2. 或使用 PowerShell 而不是 cmd

## 清理构建文件

```bash
# 清理 mdBook 输出
rm -rf book/

# 清理 PDF 输出
rm -rf output/
```
