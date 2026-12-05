import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const names=['full-config.js','demo-art.js','demo-scenes.js','full-scenes.js'];
const ctx=vm.createContext({});
const src=names.map(n=>{let s=fs.readFileSync(path.join(root,'assets',n),'utf8');return n==='demo-scenes.js'?s.replace('const SCENES=','const DEMO_SCENES='):s;}).join('\n');
vm.runInContext(src+'\nglobalThis.index={SPRITES,HEADS};',ctx,{timeout:1000});
const groups={people:['seated','boss','shrug','catcher','hr','hrTired','seller','hop','loaded','counting'],robots:['robot','push','robotBody','upperArm','foreArm'],expressions:['proud','panic','reading','angry','surprise','deadpan']};
const sprites=Object.entries(ctx.index.SPRITES).map(([id,[atlas,x,y,w,h]])=>({id,category:Object.entries(groups).find(([,ids])=>ids.includes(id))?.[0]||'props',file:`assets/demo/${atlas}.png`,crop_px:[x,y,w,h],...(ctx.index.HEADS[id]?{head_mask_px:ctx.index.HEADS[id].box,neck_pivot_px:ctx.index.HEADS[id].pivot}:{})}));
for(const a of sprites){if(!fs.existsSync(path.join(root,a.file))||a.crop_px.some(v=>!Number.isFinite(v)||v<0)||a.crop_px[2]<=0||a.crop_px[3]<=0)throw Error(`Invalid asset: ${a.id}`);}
const catalog={schema_version:1,coordinates:'Pixels relative to the source atlas; head masks and pivots relative to the cropped sprite. Masks are existing puppet articulation bounds, not validated face collision boxes.',backgrounds:[{id:'office',file:'assets/demo/office.png'}],sprites};
fs.writeFileSync(path.join(root,'assets/catalog.json'),JSON.stringify(catalog,null,2)+'\n');
console.log(JSON.stringify({sprites:sprites.length,atlases:new Set(sprites.map(s=>s.file)).size,backgrounds:1,output:'assets/catalog.json'}));
