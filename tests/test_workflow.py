"""Small integration checks for portable project creation and input handling."""
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

class WorkflowTest(unittest.TestCase):
    def test_new_project_and_overwrite_refusal(self):
        with tempfile.TemporaryDirectory(prefix='comic workflow ') as tmp:
            dest = Path(tmp) / 'new project'
            cmd = [sys.executable, str(ROOT / 'scripts/new_project.py'), str(dest)]
            subprocess.run(cmd, check=True, capture_output=True)
            self.assertTrue((dest / 'assets/demo/cast.png').is_file())
            self.assertTrue((dest / 'fonts/fonts.json').is_file())
            marker = dest / 'keep.txt'
            marker.write_text('keep', encoding='utf-8')
            self.assertNotEqual(subprocess.run(cmd, capture_output=True).returncode, 0)
            self.assertEqual(marker.read_text(), 'keep')

    def test_nested_copy_is_rejected(self):
        p = subprocess.run([sys.executable, str(ROOT / 'scripts/new_project.py'), str(ROOT / 'examples/ai-value/nested')], capture_output=True)
        self.assertNotEqual(p.returncode, 0)
        self.assertFalse((ROOT / 'examples/ai-value/nested').exists())

    def test_invalid_video_range_is_rejected(self):
        p = subprocess.run([sys.executable, str(ROOT / 'scripts/render.py'), 'final', '--start', '90', '--duration', '1'], capture_output=True)
        self.assertNotEqual(p.returncode, 0)
        self.assertIn(b'Range must lie inside', p.stderr)

if __name__ == '__main__':
    unittest.main()
