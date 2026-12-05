// Raster art stays attached to each puppet or prop. All lettering is composited separately.
const CLAMP=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const LERP=(a,b,t)=>a+(b-a)*t;
const SMOOTH=v=>{v=CLAMP(v);return v*v*(3-2*v)};
const OUT=v=>1-Math.pow(1-CLAMP(v),3);
const INOUT=v=>{v=CLAMP(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2};
const INK='#241e18',CREAM='#fff0d4',RED='#c83c2e',BLUE='#2d749b';
const SPRITES={
 seated:['cast',151,29,256,456],boss:['cast',583,38,390,449],robot:['cast',1112,35,294,441],
 shrug:['cast',101,526,337,470],push:['cast',574,555,359,424],catcher:['cast',1139,532,300,464],
 printer:['props',26,117,449,338],press:['props',534,117,493,332],desk:['props',1021,130,482,334],
 stack:['props',52,573,422,386],wheel:['props',570,559,385,367],note:['props',1163,552,205,191],
 proud:['heads',107,39,354,353],panic:['heads',585,40,355,353],reading:['heads',1069,63,342,340],angry:['heads',109,544,364,351],surprise:['heads',590,540,335,354],deadpan:['heads',1075,538,335,356],
 robotBody:['rig',184,17,386,677],upperArm:['rig',886,297,396,141],foreArm:['rig',1562,271,467,197]
};
function raw(g,name,x,y,w,h){let [im,sx,sy,sw,sh]=SPRITES[name];g.drawImage(ASSETS[im],sx,sy,sw,sh,x,y,w,h===undefined?w*sh/sw:h)}
function sprite(g,name,x,y,w,rot=0,px=.5,py=.5){const s=SPRITES[name],h=w*s[4]/s[3];g.save();g.translate(x+w*px,y+h*py);g.rotate(rot);raw(g,name,-w*px,-h*py,w,h);g.restore();return h}
function stroke(g,points,w=4,col=INK,close=false,fill=null){g.beginPath();points.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));if(close)g.closePath();g.lineJoin='round';g.lineCap='round';if(fill){g.fillStyle=fill;g.fill()}g.strokeStyle=col;g.lineWidth=w;g.stroke()}
function txt(g,s,x,y,size=52,color=INK,align='center',title=false){g.fillStyle=color;g.font=`${title?700:600} ${size}px ${title?'ComicTitle':'ComicText'}`;g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y)}
function dotArea(g,x,y,w,h,spacing=11,r=1.7,color=INK){g.fillStyle=color;for(let iy=0;iy<h;iy+=spacing)for(let ix=0;ix<w;ix+=spacing){g.beginPath();g.arc(x+ix+(Math.round(iy/spacing)%2)*spacing/2,y+iy,r,0,Math.PI*2);g.fill()}}
function shadow(g,x,y,w,h){g.save();g.beginPath();g.ellipse(x,y,w/2,h/2,0,0,Math.PI*2);g.clip();dotArea(g,x-w/2,y-h/2,w,h,8,1.2,'#6f6250');g.restore()}
function paper(g,x,y,w,h,angle=0,words=[],accent=INK){g.save();g.translate(x,y);g.rotate(angle);g.drawImage(ASSETS.props,1183,574,129,116,-w/2,-h/2,w,h);stroke(g,[[-w/2,-h/2],[w/2-3,-h/2+2],[w/2,h/2-3],[-w/2+3,h/2]],3,INK,true);g.save();g.beginPath();g.rect(-w/2+5,h/2-15,w-10,12);g.clip();dotArea(g,-w/2,h/2-15,w,14,9,1.2);g.restore();words.forEach((s,i)=>txt(g,s,0,(i-(words.length-1)/2)*h*.31,Math.min(54,w/(s.length*.96+1.5)),accent,'center',true));g.restore()}
// A cut-paper head pivots around its neck; torso and print texture remain stable.
const HEADS={seated:{box:[0,0,196,171],pivot:[126,164]},boss:{box:[47,0,195,180],pivot:[162,164]},robot:{box:[79,0,215,216],pivot:[169,203]},push:{box:[47,0,243,233],pivot:[168,220]},catcher:{box:[28,0,176,161],pivot:[127,154]},shrug:{box:[71,0,175,155],pivot:[155,148]}};
function puppet(g,name,x,y,h,t,mode='idle',expression=null){
 const sp=SPRITES[name],sw=sp[3],sh=sp[4],w=h*sw/sh,H=HEADS[name];
 let phase=t*7.5,bob=mode==='work'?Math.sin(phase)*3:mode==='strain'?Math.sin(t*27)*2:Math.sin(t*3.2)*1.8;
 g.save();g.translate(x+w/2,y+h);g.rotate((mode==='reject'?Math.sin(t*23)*.026:mode==='strain'?-.018:Math.sin(t*3)*.003));g.translate(-w/2,-h+bob);g.scale(w/sw,h/sh);
 if(H){let [hx,hy,hw,hh]=H.box;
  g.save();let clip=new Path2D();clip.rect(-10,-10,sw+20,sh+20);clip.rect(hx,hy,hw,hh);g.clip(clip,'evenodd');
  if(name==='boss'){let armclip=new Path2D();armclip.rect(-10,-10,sw+20,sh+20);armclip.rect(248,112,142,147);g.clip(armclip,'evenodd')}
  raw(g,name,0,0,sw,sh);g.restore();
  if(name==='boss'){g.save();g.translate(252,198);g.rotate(mode==='reject'?-.18*Math.sin(CLAMP((t-4.24)/.5)*Math.PI):0);g.translate(-252,-198);g.beginPath();g.rect(248,112,142,147);g.clip();raw(g,name,0,0,sw,sh);g.restore()}
  g.save();g.translate(...H.pivot);g.rotate(mode==='reject'?Math.sin(t*15)*.035:mode==='work'?Math.sin(t*8+.6)*.025:Math.sin(t*3.4)*.017);g.translate(-H.pivot[0],-H.pivot[1]);
  if(expression)raw(g,expression,hx,hy-7,hw,hh+10);
  else{g.beginPath();g.rect(hx,hy,hw,hh);g.clip();raw(g,name,0,0,sw,sh)}g.restore();
 }else raw(g,name,0,0,sw,sh);
 g.restore();
}
function burst(g,x,y,r,t){g.save();g.translate(x,y);g.strokeStyle=INK;g.lineWidth=4;for(let i=0;i<7;i++){let a=-2.7+i*.35;g.beginPath();g.moveTo(Math.cos(a)*r,Math.sin(a)*r);g.lineTo(Math.cos(a)*(r+22+6*Math.sin(i*4)),Math.sin(a)*(r+22+6*Math.sin(i*4)));g.stroke()}g.restore()}
function chair(g,x,y){stroke(g,[[x,y],[x+14,y-4],[x+24,y+300],[x+5,y+302]],4,INK,true,'#b9975f');stroke(g,[[x+7,y+192],[x+145,y+177],[x+166,y+197],[x+15,y+217]],4,INK,true,'#debd72');stroke(g,[[x+145,y+195],[x+159,y+304],[x+146,y+306],[x+133,y+204]],4,INK,true,'#b9975f');stroke(g,[[x+16,y+215],[x+18,y+311]],7);stroke(g,[[x+14,y+98],[x+124,y+80]],10,'#b9975f')}
function sheetPose(x,y,i,t,compress=0){let c=CLAMP(compress),gap=70*Math.pow(1-c,1.2)+1.4*c;let flex=Math.pow(i/8,1.8)*(1-c);let sway=Math.sin(t*4.4-i*.42)*30*flex;return {x:x+sway,y:y-i*gap*(1-Math.min(compress,0)),angle:Math.sin(t*4.4-i*.42)*.055*flex,h:142*(1-c*.86)}}
function tower(g,x,y,n,t,compress=0,width=420){let panels=Math.max(1,n*.3),whole=Math.ceil(panels);
 for(let i=0;i<whole;i++){let f=CLAMP(panels-i);if(f<=0)continue;let p=sheetPose(x,y,i,t,compress);g.save();g.translate(p.x,p.y);g.scale(width/420,f);paper(g,0,0,420,p.h,p.angle);if(compress<.7){g.rotate(p.angle);stroke(g,[[-156,-25],[120,-25]],3,'#9d8b73');stroke(g,[[-156,0],[154,0]],2,'#baa78c');stroke(g,[[-156,24],[65,24]],2,'#baa78c')}g.restore();}
}
function topicCards(g,t){
 const words=['背景','战略','项目意义'],slots=[8,6,4],sources=[406,531,663];
 words.forEach((word,i)=>{const start=2.14+i*.14;if(t<start)return;let k=OUT((t-start)/.36),p=sheetPose(564,1022,slots[i],t);let x=LERP(sources[i],p.x,k),y=LERP(494,p.y+35,k),w=LERP(100,336,k),h=LERP(149,64,k);paper(g,x,y,w,h,LERP(-.06+i*.03,p.angle,k),[word],RED)});
}
function joint(g,name,A,B,sa,sb){let sourceAngle=Math.atan2(sb[1]-sa[1],sb[0]-sa[0]),angle=Math.atan2(B[1]-A[1],B[0]-A[0])-sourceAngle,scale=Math.hypot(B[0]-A[0],B[1]-A[1])/Math.hypot(sb[0]-sa[0],sb[1]-sa[1]),sp=SPRITES[name];g.save();g.translate(...A);g.rotate(angle);g.scale(scale,scale);raw(g,name,-sa[0],-sa[1],sp[3],sp[4]);g.restore()}
function articulatedArm(g,S,T,bend=1){let l1=130,l2=145,dx=T[0]-S[0],dy=T[1]-S[1],d=Math.min(l1+l2-.001,Math.max(1,Math.hypot(dx,dy)));let a=Math.atan2(dy,dx)+bend*Math.acos(CLAMP((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));let E=[S[0]+l1*Math.cos(a),S[1]+l1*Math.sin(a)];joint(g,'upperArm',S,E,[61,68],[345,55]);joint(g,'foreArm',E,T,[62,94],[364,117])}
function robotCrank(g,t){
 const x=785,y=995,h=470,w=h*386/677,a=t*5.6,cx=710.5,cy=1154.0;
 const pin=[cx+65.2*Math.cos(a)-56.7*Math.sin(a),cy+65.2*Math.sin(a)+56.7*Math.cos(a)];
 const bob=Math.sin(a)*2,back=[x+w*.69,y+h*.54+bob],front=[x+w*.30,y+h*.55+bob];
 articulatedArm(g,back,[cx-7,cy+17],1);raw(g,'robotBody',x,y+bob,w,h);articulatedArm(g,front,pin,-1);
}
function caption(g,t){const c=LINES.find(c=>t>=c[0]&&t<c[1]);if(!c)return;let size=c[2].length>19?43:47;g.font=`600 ${size}px ComicText`;let w=Math.min(956,g.measureText(c[2]).width+58);g.fillStyle='rgba(30,27,22,0.95)';g.beginPath();g.roundRect((1080-w)/2,1520,w,98,22);g.fill();txt(g,c[2],540,1569,size,'#fff9ea')}
function noticeboard(g,offset,t){
 // An office pinboard fills the upper wall with documents, not extra narration.
 g.save();g.translate(offset+538,306);g.rotate(-.012);
 stroke(g,[[-203,-114],[205,-110],[201,118],[-207,113]],5,INK,true,'#d6bb82');
 g.save();g.beginPath();g.rect(-196,-105,391,210);g.clip();dotArea(g,-196,-105,391,210,12,1.1,'#ad9164');g.restore();
 const cards=[[-132,-7,102,150,-.07],[-7,-15,115,153,.035],[125,9,98,141,-.025]];
 cards.forEach(([x,y,w,h,a],i)=>{g.save();if(offset===0&&t>2.14&&t<4.45)g.globalAlpha=1-OUT((t-2.14-i*.14)/.22);g.translate(x,y);g.rotate(a);paper(g,0,0,w,h);g.beginPath();g.arc(0,-h/2+12,6,0,Math.PI*2);g.fillStyle=i===1?RED:BLUE;g.fill();
  if(i===0){for(let j=0;j<4;j++)stroke(g,[[-32,-35+j*22],[30-(j%2)*13,-35+j*22]],3,'#7a6e5c')}
  else if(i===1){for(let j=0;j<3;j++){g.fillStyle=j===2?RED:BLUE;g.fillRect(-37+j*26,34-j*17,15,23+j*17)}stroke(g,[[-42,59],[42,59]],2)}
  else {stroke(g,[[-31,36],[-15,13],[5,24],[33,-28]],4,BLUE);g.beginPath();g.arc(33,-28,5,0,Math.PI*2);g.fillStyle=RED;g.fill()}
  g.restore();});
 g.restore();
}
function room(g,offset=0,t=0){
 // Raise the wall/floor junction with the actors, while retaining full-size window and clock shapes.
 g.drawImage(ASSETS.office,0,450,941,360,offset,-400,1080,400);
 g.drawImage(ASSETS.office,0,0,941,1290,offset,0,1080,1282);
 g.drawImage(ASSETS.office,0,1290,941,382,offset,1282,1080,638);
 g.fillStyle='rgba(255,243,222,.22)';g.fillRect(offset,-400,1080,2320);
 noticeboard(g,offset,t);
}
function flightPoint(a){return [560+330*Math.cos(a),580+140*Math.sin(a)]}
function travelTrail(g,t){
 let k=OUT((t-10.44)/1.65);if(k<=0)return;
 g.save();g.strokeStyle='rgba(104,76,44,.58)';g.lineWidth=3;g.setLineDash([12,12]);
 g.beginPath();const n=Math.floor(90*k);for(let j=0;j<=n;j++){let a=LERP(-.2,-Math.PI*2+.5,j/90);let [x,y]=flightPoint(a);j?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.setLineDash([]);
 if(k>.8){g.globalAlpha=SMOOTH((k-.8)/.2);stroke(g,[[348,463],[331,479],[356,476]],4,RED);stroke(g,[[772,700],[788,685],[762,687]],4,RED)}
 g.restore();
}
