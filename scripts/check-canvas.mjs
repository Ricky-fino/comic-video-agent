import {createCanvas, GlobalFonts} from '@napi-rs/canvas';
import {fileURLToPath} from 'node:url';
const root = fileURLToPath(new URL('../examples/ai-value/fonts/', import.meta.url));
for (const name of ['NotoSansSC-Bold.otf', 'NotoSansSC-Regular.otf']) {
  if (!GlobalFonts.registerFromPath(root + name, name)) throw new Error(`Cannot load ${name}`);
}
const canvas = createCanvas(64, 64);
canvas.getContext('2d').fillRect(0, 0, 32, 32);
if (canvas.toBuffer('image/png').length < 50) throw new Error('Canvas PNG failed');
console.log('PASS: @napi-rs/canvas, native binary, two bundled Chinese fonts');
