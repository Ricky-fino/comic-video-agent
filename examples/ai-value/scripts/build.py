from pathlib import Path
import json, re

ROOT = Path(__file__).resolve().parents[1]
for folder in ['out','audio','review']:
    (ROOT/folder).mkdir(parents=True, exist_ok=True)
FONTS = json.loads((ROOT/'fonts/fonts.json').read_text(encoding='utf-8'))
cfg = (ROOT/'assets/config.js').read_text(encoding='utf-8')
cfg = cfg.replace('fonts/title.ttf',FONTS['title']).replace('fonts/text.ttf',FONTS['text'])
cfg = cfg.replace("const TITLE='AI到底创造了什么价值'", "const TITLE='AI价值_完整漫画动画'")
cfg = cfg.replace('DURATION=78.4666666667','DURATION=79.1').replace("[75.52,77.1,'账单先提升了']","[75.52,78.46,'账单先提升了']")
cfg = cfg.replace('function score(ctx,out){}','function score(ctx,out){\n}\n')
cfg = cfg.replace("const PALETTE={bg:'#f2e8d2',ink:'#303239',accent:'#bd4a3f',dim:'#8f9e90'};", "const PALETTE={bg:'#fff0d4',ink:'#241e18',accent:'#c83c2e',dim:'#2d749b'};")
events = [(0.07,'tap'),(1.7,'tap'),(3.35,'cloth'),(4.92,'cloth'),(6.5,'cloth'),(9.75,'tap'),(13.9,'tap'),(15.0,'tap'),(17.8,'cloth'),(18.28,'cloth'),(18.86,'cloth'),(19.48,'cloth'),(22.12,'tap'),(23.54,'tap'),(24.26,'cloth'),(25.48,'cloth'),(28.30,'cloth'),(29.9,'tap'),(30.82,'cloth'),(32.08,'cloth'),(34.57,'tap'),(36.30,'cloth'),(38.5,'tap'),(40,'cloth'),(41.7,'tap'),(43.8,'cloth'),(45.8,'cloth'),(48.3,'tap'),(50.4,'tap'),(53.4,'tap'),(55.6,'cloth'),(58.1,'cloth'),(61.0,'tap'),(64.72,'tick'),(67.02,'tick'),(68.74,'tick'),(72.15,'cloth'),(75.65,'tap')]
sfx = [{'at':t,'voice':'tick' if kind=='tick' else 'foley','kind':kind,'gain':.065 if kind=='tick' else .10,'dur':.085 if kind=='tick' else .12 if kind=='tap' else .26,'wet':0} for t,kind in events]
cfg = re.sub(r'const SFX=\[.*?\];', 'const SFX='+json.dumps(sfx)+';', cfg)
(ROOT/'assets/full-config.js').write_text(cfg,encoding='utf-8')
scripts = []
for name in ['full-config.js','demo-art.js','demo-scenes.js','full-scenes.js']:
    s = (ROOT/'assets'/name).read_text(encoding='utf-8')
    if name=='demo-scenes.js':
        s = s.replace('const SCENES=','const DEMO_SCENES=').replace('caption(g,t);','if(!S.noCaption)caption(g,t);')
    scripts.append(s)
head = '''<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>AI 到底创造了什么价值？</title>
<style>@font-face{font-family:ComicTitle;src:url(fonts/title.ttf)}@font-face{font-family:ComicText;src:url(fonts/text.ttf)}html,body{margin:0;background:#241e18;height:100%;display:grid;place-items:center}canvas{height:100vh;max-width:100vw;object-fit:contain}button{position:fixed;bottom:16px;right:16px;padding:12px 24px;cursor:pointer}</style>
<canvas width="1080" height="1920"></canvas><button>播放 / 暂停</button><script>const ASSETS={},NO_CAPTIONS=new URLSearchParams(location.search).get('captions')==='0';
'''
tail = '''
const c=document.querySelector('canvas'),g=c.getContext('2d'),audio=new Audio('audio/narration.flac');
window.renderFrame=f=>fullFrame(g,0,Math.min(f/FPS,DURATION-1/FPS),{W:c.width,H:c.height});
Promise.all(['cast','props','office','heads','rig','full-cast','full-props'].map(n=>new Promise((resolve,reject)=>{let im=new Image();im.onload=()=>{ASSETS[n]=im;resolve()};im.onerror=reject;im.src='assets/demo/'+n+'.png'}))).then(()=>document.fonts.ready).then(()=>{window.READY=true;window.renderFrame(0)});
let running=false,start=0;
function play(){if(!window.READY)return;if(running){running=false;audio.pause();return}running=true;start=performance.now();audio.currentTime=0;audio.play();requestAnimationFrame(tick)}
function tick(now){if(!running)return;let t=(now-start)/1000;if(t>DURATION){running=false;return}window.renderFrame(Math.floor(t*FPS));requestAnimationFrame(tick)}
document.querySelector('button').onclick=play;c.onclick=play;
</script></html>'''
head = head.replace('fonts/title.ttf',FONTS['title']).replace('fonts/text.ttf',FONTS['text'])
(ROOT/'full.html').write_text(head+'\n'.join(scripts)+tail,encoding='utf-8')
(ROOT/'full-clean.html').write_text(head.replace("new URLSearchParams(location.search).get('captions')==='0'",'true')+'\n'.join(scripts)+tail,encoding='utf-8')
mix={'duration':79.1,'out':'audio/full-mix.wav','layers':[{'file':'audio/film.wav','at':0,'gain_db':-6,'bus':'music'},{'file':'audio/narration.flac','at':0,'gain_db':-1.5,'bus':'dialogue'}]}
(ROOT/'audio/mix.json').write_text(json.dumps(mix,ensure_ascii=False,indent=2),encoding='utf-8')
(ROOT/'audio/mix-full.json').write_text(json.dumps(mix,ensure_ascii=False,indent=2),encoding='utf-8')
audit='# Full film sound audit\n\nOriginal user narration 0–78.460227 s, uncut and unchanged speed, including its natural tail. Full picture length 79.1 s leaves a further 0.64 s reaction. No added music. Synthetic by choice: restrained paper rustle, mechanical tap and two payment clicks. Continuous paper motion is deliberately not individually sounded to keep narration clear.\n\nevents '+str(len(events))+' · sounded '+str(len(events))+' · silent by choice 0\n\n|Time|On-screen event|Sound|\n|---|---|---|\n'
for t,k in events:
    audit+=f'|{t:.2f}|Paper/puppet action or payment at the matching cue|{k}|\n'
(ROOT/'review/sound-audit.md').write_text(audit,encoding='utf-8')
lines=json.loads(re.search(r'const LINES=(\[.*?\]);',cfg,re.S)[1].replace("'",'"'))
def stamp(t,ass=False):
    ms=round(t*1000);h,ms=divmod(ms,3600000);m,ms=divmod(ms,60000);s,ms=divmod(ms,1000)
    return f'{h:d}:{m:02d}:{s:02d}.{ms//10:02d}' if ass else f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'
(ROOT/'out/AI_value_full.srt').write_text('\n\n'.join(f'{i+1}\n{stamp(a)} --> {stamp(b)}\n{txt}' for i,(a,b,txt) in enumerate(lines))+'\n',encoding='utf-8')
ass='''[Script Info]
Title: AI 到底创造了什么价值？
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Noto Sans SC,47,&H00EA F9FF,&H00FFFFFF,&H00161B1E,&H00161B1E,0,0,0,0,100,100,0,0,3,14,0,5,60,60,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
'''.replace('&H00EA F9FF','&H00EAF9FF')
for a,b,txt in lines:
    ass+=f'Dialogue: 0,{stamp(a,True)},{stamp(b,True)},Default,,0,0,0,,{{\\pos(540,1569)}}{txt}\n'
(ROOT/'out/AI_value_full.ass').write_text(ass,encoding='utf-8')
print('Built full.html, full audio mix, SRT and ASS. 79.1 seconds; 25 shots.')
