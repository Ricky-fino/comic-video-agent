"""Build, render and validate the supplied comic case or a copied project."""
import argparse
import json
import math
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def run(cmd, **kwargs):
    return subprocess.run([str(x) for x in cmd], check=True, **kwargs)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('mode', choices=['build', 'stills', 'draft', 'final'])
    parser.add_argument('--project', type=Path, default=ROOT / 'examples/ai-value')
    parser.add_argument('--output', type=Path, help='MP4 file, or directory for stills')
    parser.add_argument('--clean', action='store_true', help='Hide narration captions; keep prop text')
    parser.add_argument('--start', type=float, default=0, help='Start in original timeline seconds')
    parser.add_argument('--duration', type=float, help='Render this many seconds from start')
    parser.add_argument('--times', default='0,20.7,24.5,29.5,44.4,58,65.3,76.7')
    args = parser.parse_args()
    project = args.project.expanduser().resolve()
    if not (project / 'scripts/build.py').is_file():
        parser.error('Project must contain scripts/build.py; use scripts/new_project.py first.')
    run([sys.executable, project / 'scripts/build.py'])
    if args.mode == 'build':
        return
    width, height = (540, 960) if args.mode == 'draft' else (1080, 1920)
    film = project / ('full-clean.html' if args.clean else 'full.html')
    base = ['node', ROOT / 'scripts/capture.mjs', '--url', film, '--params', f'w={width}&h={height}']
    probe = subprocess.check_output([str(x) for x in base + ['--probe']], text=True)
    meta = json.loads(next(x[6:] for x in probe.splitlines() if x.startswith('meta: ')))
    fps, total = meta['fps'], meta['duration']
    duration = args.duration if args.duration is not None else total - args.start
    if not all(math.isfinite(x) for x in (args.start, duration)) or args.start < 0 or duration <= 0 or args.start + duration > total + 1e-6:
        parser.error(f'Range must lie inside 0–{total:.3f} seconds.')
    start_frame, end_frame = round(args.start * fps), round((args.start + duration) * fps)
    if end_frame <= start_frame:
        parser.error('Range is shorter than one frame.')
    start, duration = start_frame / fps, (end_frame - start_frame) / fps
    default = project / 'out' / (args.mode + ('-clean' if args.clean else '') + ('' if args.mode == 'stills' else '.mp4'))
    output = (args.output or default).expanduser().resolve()
    if args.mode == 'stills':
        try:
            times = [float(x) for x in args.times.split(',')]
        except ValueError:
            parser.error('--times must be comma-separated seconds')
        if any(not math.isfinite(t) or not 0 <= t < total for t in times):
            parser.error('Each still must lie within the timeline')
        output.mkdir(parents=True, exist_ok=True)
        run(base + ['--frames', ','.join(str(round(t * fps)) for t in times), '--out', output])
        (output / 'frames.json').write_text(json.dumps(times, indent=2), encoding='utf-8')
        print('Stills:', output)
        return
    output.parent.mkdir(parents=True, exist_ok=True)
    # Never overwrite the source narration or any other project input.
    if output.suffix.lower() != '.mp4':
        parser.error('--output must end in .mp4')
    with tempfile.TemporaryDirectory(prefix='comic-render-', dir=output.parent) as tmp:
        temp = Path(tmp)
        picture, effects = temp / 'picture.mp4', temp / 'effects.wav'
        status = output.with_suffix('.progress.json')
        run(base + ['--verify'])
        run(base + ['--video', picture, '--audio', effects, '--start', str(start), '--duration', str(duration), '--status', status])
        narration = project / 'audio/narration.flac'
        filters = (
            f'[1:a]volume=-6dB,apad,atrim=start={start}:duration={duration},asetpts=PTS-STARTPTS[sfx];'
            f'[2:a]volume=-1.5dB,apad,atrim=start={start}:duration={duration},asetpts=PTS-STARTPTS[vo];'
            '[sfx][vo]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95:level=false[a]'
        )
        run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', picture, '-i', effects, '-i', narration,
             '-filter_complex', filters, '-map', '0:v:0', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
             '-t', str(duration), '-movflags', '+faststart', output])
    info = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(output)], text=True))
    video = next(s for s in info['streams'] if s['codec_type'] == 'video')
    audio = next(s for s in info['streams'] if s['codec_type'] == 'audio')
    if video['width'] != width or video['height'] != height or abs(float(info['format']['duration']) - duration) > 0.12:
        raise RuntimeError('Output dimensions or duration differ from the requested result')
    run(['ffmpeg', '-v', 'error', '-i', output, '-f', 'null', '-'])
    validation = {'file': output.name, 'width': width, 'height': height, 'fps': video['avg_frame_rate'],
                  'duration': float(info['format']['duration']), 'video_codec': video['codec_name'],
                  'audio_codec': audio['codec_name'], 'decoded': True, 'captioned': not args.clean,
                  'source_start': start, 'source_end': start + duration}
    output.with_suffix('.validation.json').write_text(json.dumps(validation, indent=2), encoding='utf-8')
    print('PASS:', json.dumps(validation, ensure_ascii=False))
    print('Video:', output)

if __name__ == '__main__':
    main()
