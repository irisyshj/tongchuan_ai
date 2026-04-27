"""
批量替换书名引用
"""
import re
from pathlib import Path

ROOT = Path(r"C:\06_同传软件")
SKIP_DIRS = {".git", "book", "output", "__pycache__"}

NEW_TITLE = "2026 实时传译 AI 工具全攻略: 软件和智能硬件"

# 顺序: 长模式优先
REPLACEMENTS = [
    # 完整长标题
    (r"《\s*同声传译软件实用指南[^》]*》", f"《{NEW_TITLE}》"),
    (r"# 同声传译软件实用指南[^\n]*", f"# {NEW_TITLE}"),

    # 带副标题
    (r"同声传译软件实用指南\s*-\s*从零开始的保姆级教程\s*\(\s*软硬一体版\s*\)", NEW_TITLE),
    (r"同声传译软件实用指南\s*-\s*从零开始的保姆级教程", NEW_TITLE),

    # 一些副标题独立出现的情况
    (r"# 同声传译软件实用指南", f"# {NEW_TITLE}"),

    # title= 在 PDF/构建脚本里
    (r'title="同声传译软件实用指南"', f'title="{NEW_TITLE}"'),
    (r'title = "同声传译软件实用指南[^"]*"', f'title = "{NEW_TITLE}"'),
    (r'同声传译软件实用指南\.pdf', f'{NEW_TITLE}.pdf'),

    # 主关键词
    (r"同声传译软件实用指南", NEW_TITLE),
]


def should_process(path: Path) -> bool:
    parts = set(path.parts)
    if parts & SKIP_DIRS:
        return False
    return path.suffix.lower() in {".md", ".sh", ".bat", ".toml"}


def process_file(path: Path) -> int:
    try:
        text = path.read_text(encoding="utf-8")
    except (UnicodeDecodeError, FileNotFoundError):
        return 0

    if "同声传译软件实用指南" not in text:
        return 0

    original = text
    total = 0
    for pattern, replacement in REPLACEMENTS:
        new_text, n = re.subn(pattern, replacement, text)
        if n > 0:
            text = new_text
            total += n

    if text != original:
        path.write_text(text, encoding="utf-8")
        return total

    return 0


def main() -> None:
    total_files = 0
    total_replacements = 0

    for path in ROOT.rglob("*"):
        if not path.is_file() or not should_process(path):
            continue
        n = process_file(path)
        if n > 0:
            total_files += 1
            total_replacements += n
            print(f"[{n}] {path.relative_to(ROOT)}")

    print(f"\n=== 完成 ===")
    print(f"修改文件: {total_files}")
    print(f"替换总数: {total_replacements}")

    # 验证
    remaining = []
    for path in ROOT.rglob("*"):
        if not path.is_file() or not should_process(path):
            continue
        try:
            if "同声传译软件实用指南" in path.read_text(encoding="utf-8"):
                remaining.append(path.relative_to(ROOT))
        except (UnicodeDecodeError, FileNotFoundError):
            pass

    if remaining:
        print(f"\n[警告] 仍有 {len(remaining)} 个文件包含旧书名:")
        for f in remaining:
            print(f"  - {f}")
    else:
        print("[OK] 所有旧书名已替换")


if __name__ == "__main__":
    main()
