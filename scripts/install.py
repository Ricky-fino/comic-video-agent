"""Install the complete project skill and the original Cinecode snapshot."""
import argparse
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--target', type=Path, required=True, help='Your agent client skill directory')
    args = p.parse_args()
    target = args.target.expanduser().resolve()
    if target == ROOT or ROOT in target.parents:
        p.error('Target must be outside this repository')
    for name in ('comic-video-agent', 'cinecode'):
        if (target / name).exists():
            p.error(str(target / name) + ' already exists; it will not be overwritten.')
    target.mkdir(parents=True, exist_ok=True)
    ignore = shutil.ignore_patterns('.git', 'node_modules', '__pycache__', '.DS_Store', 'out', 'review', 'outputs', 'projects', '*.log', '*.progress.json', '*.validation.json')
    shutil.copytree(ROOT, target / 'comic-video-agent', ignore=ignore)
    shutil.copytree(ROOT / 'vendor/cinecode', target / 'cinecode', ignore=ignore)
    print('Installed two skill folders:', target / 'comic-video-agent', 'and', target / 'cinecode')
    print('Next: run scripts/setup.py from the installed comic-video-agent directory.')

if __name__ == '__main__':
    main()
