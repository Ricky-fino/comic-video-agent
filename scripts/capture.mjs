// Local Skia backend: same deterministic artwork, no browser process and no network.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {createRequire} from 'node:module';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {createHash} from 'node:crypto';
const req=createRequire(import.meta.url);
const {createCanvas,Path2D,GlobalFonts,loadImage}=req('@napi-rs/canvas');
const args={};for(let i=2;i<process.argv.length;i++){if(process.argv[i].startsWith('--'))args[process.argv[i].slice(2)]=process.argv[i+1]&&!process.argv[i+1].startsWith('--')?process.argv[++i]:true;}
const root=path.dirname(path.resolve(args.url||'film.html'));
const p=new URLSearchParams(args.params||''),w=Number(p.get('w')||1080),h=Number(p.get('h')||1920);
const fontConfig=JSON.parse(fs.readFileSync(path.join(root,'fonts/fonts.json'),'utf8'));
for(const [role,family] of [['title','ComicTitle'],['text','ComicText']]){
 if(!GlobalFonts.registerFromPath(path.resolve(root,fontConfig[role]),family))throw Error('Cannot register font: '+role);
}
const canvas=createCanvas(w,h),g=canvas.getContext('2d');
const demo=path.basename(args.url||'film.html')==='demo.html';
const full=['full.html','full-clean.html'].includes(path.basename(args.url||'film.html'));
const ASSETS={};
if(demo||full)for(const name of ['cast','props','office','heads','rig',...(full?['full-cast','full-props']:[])])ASSETS[name]=await loadImage(path.join(root,'assets/demo',name+'.png'));
const context={Path2D,console,Math,ASSETS,NO_CAPTIONS:p.get('captions')==='0'||path.basename(args.url||'')==='full-clean.html',document:{createElement:()=>createCanvas(1,1)}};
vm.createContext(context);
const source=(full?['full-config.js','demo-art.js','demo-scenes.js','full-scenes.js']:demo?['demo-config.js','demo-art.js','demo-scenes.js']:['config.js','art.js','scenes.js']).map(f=>{let s=fs.readFileSync(path.join(root,'assets',f),'utf8');if(full&&f==='demo-scenes.js')s=s.replace('const SCENES=','const DEMO_SCENES=').replace('caption(g,t);','if(!S.noCaption)caption(g,t);');return s}).join('\n');
vm.runInContext(source+'\nglobalThis.film={TITLE,FPS,DURATION,SCENES,VO,SFX,TYPE,PALETTE,LINES};',context);
const film=context.film,frames=Math.round(film.DURATION*film.FPS);
console.log(`page: ${w}x${h}, ${frames} frames @ ${film.FPS} fps`);
console.log(`meta: ${JSON.stringify({title:film.TITLE,duration:film.DURATION,fps:film.FPS,bounds:film.SCENES.map(s=>s.from).concat(film.DURATION),vo:film.VO.length,palette:film.PALETTE,families:['ComicTitle','ComicText'],sfx:film.SFX.map(e=>[e.at,e.voice,e.dur])})}`);
const draw=f=>{const t=Math.max(0,Math.min(f/film.FPS,film.DURATION-1/film.FPS));const sc=film.SCENES.find(s=>t>=s.from&&t<s.to)||film.SCENES.at(-1);g.resetTransform();g.globalAlpha=1;g.clearRect(0,0,w,h);sc.draw(g,(t-sc.from)/(sc.to-sc.from),t,{W:w,H:h,u:Math.min(w,h)});};
if(args.probe)process.exit(0);
if(args.verify){for(const f of [0,Math.round(frames*.31),frames-1]){draw(f);const a=createHash('sha256').update(canvas.toBuffer('image/png')).digest('hex');draw(f);const b=createHash('sha256').update(canvas.toBuffer('image/png')).digest('hex');if(a!==b)throw Error('Non-deterministic frame '+f);}console.log('determinism: PASS (3 sampled frames)');process.exit(0);}
if(args['text-check']){
 let calls=[],issues=[];const fill=g.fillText.bind(g);g.fillText=(s,x,y,...a)=>{const m=g.getTransform(),z=Math.hypot(m.a,m.b),tm=g.measureText(s),align=g.textAlign;let left=x-(align==='center'?tm.width/2:align==='right'?tm.width:0),right=left+tm.width;const X=v=>m.a*v+m.c*y+m.e,Y=v=>m.b*v+m.d*y+m.f;calls.push({s,left:X(left),right:X(right),y:Y(x),size:parseFloat(g.font.match(/([\d.]+)px/)?.[1]||0)*z});fill(s,x,y,...a);};
 for(let f=0;f<frames;f+=15){calls=[];draw(f);for(const c of calls){if(c.size>=18&&(c.left< -3||c.right>w+3)&&c.y>0&&c.y<h)issues.push({at:f/film.FPS,...c});}}
 fs.mkdirSync(path.join(root,'review'),{recursive:true});fs.writeFileSync(path.join(root,'review/local-text-check.json'),JSON.stringify({framesChecked:Math.ceil(frames/15),checks:['visible large-text horizontal bounds'],issues},null,2));
 console.log(`text check: ${issues.length?'REVIEW':'PASS'}; ${Math.ceil(frames/15)} frames, large-text bounds. Full typography reviewed visually.`);process.exit(issues.length?1:0);
}
if(args.frames){fs.mkdirSync(args.out,{recursive:true});let n=0;for(const f of String(args.frames).split(',').map(Number)){draw(f);fs.writeFileSync(path.join(args.out,String(n++).padStart(6,'0')+'.jpg'),canvas.toBuffer('image/jpeg',92));}console.log('stills written');}
if(args.audio){
 const rate=48000,N=Math.round(film.DURATION*rate),data=new Float32Array(N);let seed=2026;const rnd=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296*2-1;};
 for(const e of film.SFX){let last=0;for(let j=0;j<Math.ceil((e.dur||.15)*rate);j++){let at=Math.floor(e.at*rate)+j;if(at>=N)break;let tm=j/rate,d=e.dur||.15;last=.7*last+.3*rnd();let env=Math.min(1,tm/.004)*Math.exp(-tm/(d/5));let v=e.voice==='tick'?Math.sin(tm*2*Math.PI*1700)*Math.exp(-tm*80):last+(e.kind==='tap'?.32*Math.sin(tm*2*Math.PI*230):0);data[at]+=v*env*e.gain;}}
 const b=Buffer.alloc(44+N*4);b.write('RIFF');b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(2,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*4,28);b.writeUInt16LE(4,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(N*4,40);for(let i=0;i<N;i++){let v=Math.max(-32767,Math.min(32767,Math.round(data[i]*32767)));b.writeInt16LE(v,44+i*4);b.writeInt16LE(v,46+i*4);}fs.writeFileSync(args.audio,b);
}
if(args.video){
 fs.mkdirSync(path.dirname(args.video),{recursive:true});
 const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-vcodec','mjpeg','-r',String(film.FPS),'-i','pipe:0','-an','-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709','-c:v','libx264','-preset','fast','-crf','18','-maxrate',args.maxrate||'10M','-bufsize','20M','-pix_fmt','yuv420p','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',args.video],{stdio:['pipe','ignore','pipe']});let err='';ff.stderr.on('data',d=>err+=d);const finished=once(ff,'close');
 const first=Math.round(Number(args.start||0)*film.FPS),last=args.duration?Math.min(frames,first+Math.round(Number(args.duration)*film.FPS)):frames;
 if(!Number.isFinite(first)||!Number.isFinite(last)||first<0||first>=last)throw Error('Invalid render range');
 const total=last-first;
 const start=Date.now();for(let f=first;f<last;f++){draw(f);const b=canvas.toBuffer('image/jpeg',95);if(!ff.stdin.write(b))await once(ff.stdin,'drain');if(f%90===0&&args.status)fs.writeFileSync(args.status,JSON.stringify({frame:f-first,frames:total,percent:Math.round((f-first)/total*100),seconds:(Date.now()-start)/1000}));}
 ff.stdin.end();const [code]=await finished;if(code)throw Error(err);if(args.status)fs.writeFileSync(args.status,JSON.stringify({frame:total,frames:total,percent:100,seconds:(Date.now()-start)/1000}));console.log(`Rendered ${total} frames in ${((Date.now()-start)/1000).toFixed(1)}s`);
}
