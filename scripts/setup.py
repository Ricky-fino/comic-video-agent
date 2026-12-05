"""Install project dependencies without changing system packages."""
import argparse
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--offline', action='store_true', help='Use the existing npm cache only')
    args = parser.parse_args()
    missing = [x for x in ('node', 'npm', 'ffmpeg', 'ffprobe') if not shutil.which(x)]
    if missing:
        sys.exit('Missing: ' + ', '.join(missing) + '. See docs/installation.md.')
    node = subprocess.check_output(['node', '--version'], text=True).strip()
    if int(node.lstrip('v').split('.')[0]) < 22:
        sys.exit('Node.js 22 or newer is required. See docs/installation.md.')
    npm = shutil.which('npm')
    command = [npm, 'install', '--ignore-scripts', '--no-audit', '--no-fund']
    if args.offline:
        command.append('--offline')
    subprocess.run(command, cwd=ROOT, check=True)
    subprocess.run([sys.executable, str(ROOT / 'scripts/doctor.py')], check=True)

if __name__ == '__main__':
    main()
