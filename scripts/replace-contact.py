"""
批量替换 QQ 联系方式 → 微信社群描述
"""
import os
import re
from pathlib import Path

ROOT = Path(r"C:\06_同传软件")

# 不处理的目录
SKIP_DIRS = {".git", "book", "output", "__pycache__"}

# 待替换的模式与对应替换
# 顺序: 长模式优先,避免短模式先匹配
REPLACEMENTS = [
    # 长模式: 完整的"联系作者 QQ: 83402718,..."句式
    # 句尾的 blockquote 联系框
    (
        r"💬\s*\*\*([^*]+?)\*\*\s*[:：]\s*联系作者\s*QQ\s*[:：]\s*83402718\s*[,，]\s*([^\n]+)",
        r"💬 **\g<1>**:加微信 15600871059,加入【专业译员工具社群】,享每月软硬件评测、AI 同传企业培训、AI 工具选型咨询、共享术语表与配置文件、会员互测口音识别效果等福利。\g<2>"
    ),
    # 简单 blockquote: "💬 联系作者 QQ: 83402718"(单独一行)
    (
        r"💬\s*联系作者\s*QQ\s*[:：]\s*83402718\s*([。.])?\s*$",
        r"💬 加微信 15600871059,加入【专业译员工具社群】,享每月软硬件评测、AI 同传企业培训、AI 工具选型咨询、共享术语表与配置文件、会员互测口音识别效果等福利。"
    ),
    # "💬 联系 QQ: 83402718" 或 "💬 联系作者 QQ: 83402718,..."
    (
        r"💬\s*联系作者\s+QQ\s*[:：]\s*83402718",
        r"💬 加微信 15600871059,加入【专业译员工具社群】"
    ),
    (
        r"💬\s*联系\s+QQ\s*[:：]\s*83402718",
        r"💬 加微信 15600871059,加入【专业译员工具社群】"
    ),
    # 各种括号包裹的 QQ 引用 "联系作者(QQ: 83402718)"
    (
        r"联系作者\s*[\(\(]\s*QQ\s*[:：]\s*83402718\s*[\)\)]",
        r"加微信 15600871059(【专业译员工具社群】)"
    ),
    (
        r"\(\s*QQ\s*[:：]\s*83402718\s*\)",
        r"(微信:15600871059)"
    ),
    # "联系作者 QQ: 83402718"
    (
        r"联系作者\s+QQ\s*[:：]\s*83402718",
        r"加微信 15600871059(【专业译员工具社群】)"
    ),
    # "联系 QQ: 83402718"
    (
        r"联系\s+QQ\s*[:：]\s*83402718",
        r"加微信 15600871059"
    ),
    # 表格、内联中的 "QQ: 83402718"
    (
        r"\*\*QQ\*\*\s*[:：]\s*83402718",
        r"**微信**: 15600871059(【专业译员工具社群】)"
    ),
    (
        r"QQ\s*[:：]\s*83402718",
        r"微信: 15600871059"
    ),
    (
        r"QQ\s+83402718",
        r"微信 15600871059"
    ),
]


def should_process(path: Path) -> bool:
    """判断文件是否应当处理"""
    parts = set(path.parts)
    if parts & SKIP_DIRS:
        return False
    suffix = path.suffix.lower()
    return suffix in {".md", ".sh", ".bat", ".toml"}


def process_file(path: Path) -> int:
    """处理单个文件,返回替换次数"""
    try:
        text = path.read_text(encoding="utf-8")
    except (UnicodeDecodeError, FileNotFoundError):
        return 0

    if "83402718" not in text:
        return 0

    original = text
    total = 0
    for pattern, replacement in REPLACEMENTS:
        new_text, n = re.subn(pattern, replacement, text, flags=re.MULTILINE)
        if n > 0:
            text = new_text
            total += n

    # 检查是否还有遗漏
    remaining = text.count("83402718")
    if remaining > 0:
        # 兜底替换
        text = text.replace("83402718", "15600871059")
        text = text.replace("QQ", "微信", 1) if "QQ" in text else text

    if text != original:
        path.write_text(text, encoding="utf-8")
        return total

    return 0


def main() -> None:
    total_files = 0
    total_replacements = 0

    for path in ROOT.rglob("*"):
        if not path.is_file():
            continue
        if not should_process(path):
            continue
        n = process_file(path)
        if n > 0:
            total_files += 1
            total_replacements += n
            print(f"[{n} replaced] {path.relative_to(ROOT)}")

    print(f"\n=== 完成 ===")
    print(f"修改文件: {total_files}")
    print(f"替换总数: {total_replacements}")

    # 验证: 检查是否还有 83402718
    remaining_files = []
    for path in ROOT.rglob("*"):
        if not path.is_file() or not should_process(path):
            continue
        try:
            if "83402718" in path.read_text(encoding="utf-8"):
                remaining_files.append(path.relative_to(ROOT))
        except (UnicodeDecodeError, FileNotFoundError):
            pass

    if remaining_files:
        print(f"\n[警告] 仍有 {len(remaining_files)} 个文件包含 83402718:")
        for f in remaining_files:
            print(f"  - {f}")
    else:
        print("[OK] 所有 83402718 已成功替换")


if __name__ == "__main__":
    main()
