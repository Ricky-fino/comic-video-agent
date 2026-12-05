"""Check the portable case renderer; no downloads or global changes."""
import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def main():
    failures = []
    print('Python:', sys.version.split()[0])
    for name in ('node', 'ffmpeg', 'ffprobe'):
        found = shutil.which(name)
        if not found:
            failures.append('Missing executable: ' + name)
            continue
        flag = '--version' if name == 'node' else '-version'
        proc = subprocess.run([found, flag], capture_output=True, text=True)
        print((proc.stdout or proc.stderr).splitlines()[0])
        if proc.returncode:
            failures.append(name + ' did not run successfully')
        if name == 'node' and int(proc.stdout.strip().lstrip('v').split('.')[0]) < 22:
            failures.append('Node.js must be >= 22')
    case = ROOT / 'examples/ai-value'
    for name in ('cast', 'props', 'office', 'heads', 'rig', 'full-cast', 'full-props'):
        if not (case / 'assets/demo' / (name + '.png')).is_file():
            failures.append('Missing atlas: ' + name)
    for name in ('audio/narration.flac', 'fonts/NotoSansSC-Bold.otf', 'fonts/NotoSansSC-Regular.otf'):
        if not (case / name).is_file():
            failures.append('Missing example file: ' + name)
    if shutil.which('node'):
        proc = subprocess.run(['node', str(ROOT / 'scripts/check-canvas.mjs')], capture_output=True, text=True)
        if proc.returncode:
            failures.append('Canvas or fonts failed; run python3 scripts/setup.py.\n' + proc.stderr[-1600:])
        else:
            print(proc.stdout.strip())
    if shutil.which('ffmpeg'):
        encoders = subprocess.check_output(['ffmpeg', '-hide_banner', '-encoders'], text=True, stderr=subprocess.STDOUT)
        if 'libx264' not in encoders or ' aac ' not in encoders:
            failures.append('FFmpeg must include libx264 and AAC encoders')
    if failures:
        print('\n'.join('FAIL: ' + x for x in failures))
        return 1
    print('PASS: ready to build and render the included case without API keys.')
    return 0

if __name__ == '__main__':
    sys.exit(main())
