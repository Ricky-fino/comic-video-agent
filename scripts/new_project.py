"""Copy a working case scaffold without overwriting an existing project."""
import argparse
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('destination', type=Path)
args = parser.parse_args()
dest = args.destination.expanduser().resolve()
source = (ROOT / 'examples/ai-value').resolve()
if source == dest or source in dest.parents:
    parser.error('Destination must be outside the source case directory.')
if dest.exists():
    parser.error('Destination already exists; choose a new directory.')
shutil.copytree(source, dest, ignore=shutil.ignore_patterns('out', 'review', '__pycache__', 'full.html', 'full-clean.html', 'film.wav', 'mix.json', 'mix-full.json'))
(dest / 'STATE.md').write_text('# 新片状态\n\n当前是案例副本。\n\n- 当前阶段：脚本待确认\n- 新脚本：尚未替换 script.md\n- 新录音：尚未替换 audio/narration.flac\n- 镜头和字幕：仍是案例时间轴，必须按新内容修改\n- 下一步：读取仓库 docs/new-video.md\n', encoding='utf-8')
print('Created:', dest)
print('This is a scaffold with the original case content. See docs/new-video.md before making a new film.')
