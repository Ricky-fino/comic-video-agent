// Full film. Raster print artwork is reused as actual layered puppets and props.
// The approved DEMO remains an unchanged inset sequence at 17.76–30.64 seconds.
Object.assign(SPRITES,{
 hr:['full-cast',88,25,326,475],hrTired:['full-cast',629,34,270,466],seller:['full-cast',1088,15,385,485],
 hop:['full-cast',125,528,315,483],loaded:['full-cast',654,525,220,484],counting:['full-cast',1148,523,264,490],
 laptop:['full-props',57,66,465,429],sieve:['full-props',529,152,502,268],till:['full-props',1055,45,435,459],
 gpu:['full-props',40,650,459,309],tank:['full-props',588,510,384,478],bin:['full-props',1106,572,329,405]
});
Object.assign(HEADS,{
 hr:{box:[76,0,247,198],pivot:[196,189]},hrTired:{box:[43,0,227,201],pivot:[155,193]},
 seller:{box:[81,0,233,179],pivot:[200,174]},loaded:{box:[24,0,188,175],pivot:[113,168]},
 counting:{box:[32,0,208,183],pivot:[148,178]}
});
function flipPuppet(g,name,x,y,h,t,mode='idle',expression=null){const w=h*SPRITES[name][3]/SPRITES[name][4];g.save();g.translate(x+w,y);g.scale(-1,1);puppet(g,name,0,0,h,t,mode,expression);g.restore()}
function sticker(g,s,x,y,size=70,color=INK,angle=0){g.save();g.translate(x,y);g.rotate(angle);g.font=`700 ${size}px ComicTitle`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=15;g.strokeText(s,5,7);g.strokeStyle='#fff6dc';g.lineWidth=13;g.strokeText(s,0,0);g.fillStyle=color;g.fillText(s,0,0);g.restore()}
function label(g,s,x,y,w=290,h=95,color=INK,angle=0){paper(g,x+7,y+8,w,h,angle);paper(g,x,y,w,h,angle,[s],color)}
function rays(g,x,y,t,strength=1){g.save();g.globalAlpha=.55*strength;for(let i=0;i<22;i++){const a=i*Math.PI*2/22+.04*Math.sin(i),r=520+35*Math.sin(i*4);stroke(g,[[x+Math.cos(a)*r,y+Math.sin(a)*r],[x+Math.cos(a)*(r+130+30*Math.sin(t*3+i)),y+Math.sin(a)*(r+130)]],i%3===0?4:2,INK)}g.restore()}
function cv(g,x,y,w=155,angle=0,checked=false){g.save();g.translate(x,y);g.rotate(angle);paper(g,0,0,w,w*1.3);raw(g,'deadpan',-w*.36,-w*.49,w*.30,w*.30);stroke(g,[[w*.04,-w*.45],[w*.35,-w*.45]],3,INK);stroke(g,[[w*.04,-w*.30],[w*.29,-w*.30]],2,INK);for(let j=0;j<4;j++)stroke(g,[[-w*.34,-w*.04+j*w*.14],[w*(j%2?.23:.35),-w*.04+j*w*.14]],2,'#766951');if(checked)stroke(g,[[w*.19,w*.47],[w*.27,w*.55],[w*.43,w*.33]],5,RED);g.restore()}
function coin(g,x,y,r=27,rot=0){g.save();g.translate(x,y);g.scale(Math.max(.22,Math.abs(Math.cos(rot))),1);g.beginPath();g.ellipse(0,0,r,r*.87,0,0,Math.PI*2);g.fillStyle='#ddb345';g.fill();g.lineWidth=3;g.strokeStyle=INK;g.stroke();g.beginPath();g.ellipse(0,0,r*.68,r*.57,0,0,Math.PI*2);g.lineWidth=1.8;g.stroke();g.restore()}
function drop(g,x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(0,-17);g.bezierCurveTo(-4,-5,-15,7,-13,14);g.bezierCurveTo(-9,30,12,29,14,14);g.bezierCurveTo(15,7,4,-7,0,-17);g.fillStyle=BLUE;g.fill();g.lineWidth=2;g.strokeStyle=INK;g.stroke();g.restore()}
function fullRoom(g,t,board=true){if(board){room(g,0,-1);return;}g.drawImage(ASSETS.office,0,450,941,360,0,-400,1080,400);g.drawImage(ASSETS.office,0,0,941,1290,0,0,1080,1282);g.drawImage(ASSETS.office,0,1290,941,382,0,1282,1080,638);g.fillStyle='rgba(255,243,222,.22)';g.fillRect(0,-400,1080,2320);}
function deskWork(g,t,kind='employee',zoomed=false){
 fullRoom(g,t);const hr=kind==='hr',boss=kind==='boss';
 shadow(g,540,1325,970,112);
 if(hr){chair(g,786,1040);puppet(g,'hr',615,702,600,t,'work');}
 else if(boss)puppet(g,'boss',90,624,705,t,'idle','reading');
 else{chair(g,126,1010);puppet(g,'seated',76,600,720,t,'work','proud');}
 raw(g,'desk',hr?125:330,1056,670);
 if(hr){raw(g,'laptop',260,894,335);for(let i=0;i<3;i++)cv(g,150+i*15,1046-i*11,138,-.04);}
 else{raw(g,'laptop',381,869,330);}
 if(boss){puppet(g,'push',690,833,395,t,'strain');rollerMotion(g,473,985,380,t,1);let q=(t*1.3)%1;paper(g,LERP(624,800,q),LERP(852,1180,q),LERP(195,118,q),LERP(190,62,q),-.06,['大意'],RED);}
 else if(hr){puppet(g,'push',80,632,460,t,'work');sprite(g,'sieve',93,977+5*Math.sin(t*18),324,.05*Math.sin(t*12));let u=(t*1.4)%1;cv(g,u<.65?520:LERP(520,250,SMOOTH((u-.65)/.35)),LERP(730,1075,u),110,.1*Math.sin(t));raw(g,'bin',89,1154,143);}
 else{puppet(g,'robot',695,760,485,t,'work');raw(g,'printer',637,989,320);for(let i=0;i<4;i++){let p=(t*.9+i*.25)%1;if(kind==='cv')cv(g,LERP(763,480,p),1030-240*Math.sin(p*Math.PI),140,.13*Math.sin(p*6));else paper(g,LERP(763,480,p),1030-240*Math.sin(p*Math.PI),155,120,.13*Math.sin(p*6),['PPT']);}}
 label(g,hr?'HR':boss?'总结大意':kind==='cv'?'写简历':'写 PPT',540,482,440,105,hr||boss?RED:BLUE,-.014);
}
function duel(g,t,q,upgrade=false,people=true){
 fullRoom(g,t);rays(g,540,900,t,.6);
 const power=upgrade?SMOOTH((q-6.24)/1.7):0;
 label(g,'批量投',269,507,365,104,BLUE,-.035);label(g,'批量筛',811,507,365,104,RED,.035);
 puppet(g,'push',75,616,456,t,'strain');flipPuppet(g,'push',646,616,456,t+.3,'strain');
 raw(g,'desk',18,1070,490);raw(g,'desk',575,1070,490);
 raw(g,'printer',65,941,331);
 sprite(g,'sieve',659,968+8*Math.sin(t*(13+power*7)),325,.075*Math.sin(t*(13+power*7)));
 let speed=1.0+power*1.3;for(let i=0;i<6;i++){let u=(q*speed+i/6)%1;cv(g,LERP(305,799,u),1015-192*Math.sin(u*Math.PI),120,-.10+u*.25);}
 for(let i=0;i<10;i++){let u=(q*1.4+i*.173)%1;paper(g,741+90*Math.sin(i*4+u*2),1110+u*230,23,31,i+u*3);}
 raw(g,'bin',714,1204,190);
 if(people){puppet(g,'loaded',70,1130,300,t,'idle');puppet(g,'hrTired',823,1120,300,t,'idle');}
 if(upgrade&&q>6.24){let k=OUT((q-6.24)/.65);for(const x of [140,780]){g.save();g.translate(x,350);g.scale(k,k);raw(g,'gpu',-90,-65,190);g.restore();stroke(g,[[x,420],[x,455]],4,BLUE);}}
 if(q<2.04){let k=OUT(q/.22);g.save();g.translate(540,736);g.scale(k,k);sticker(g,'VS',0,0,92,RED,-.08);g.restore();}
}
function hookQuestion(g,t){
 fullRoom(g,t);rays(g,540,700,t,.7);
 const q=t-9.6;
 for(let i=0;i<8;i++){let a=q*.9+i*Math.PI/4;cv(g,540+390*Math.cos(a),960+210*Math.sin(a),80,a*.3);}
 puppet(g,'shrug',131,958,467,t,'idle','deadpan');puppet(g,'robot',646,982,439,t,'idle');
 const sc=LERP(.86,1,OUT(q/.35));g.save();g.translate(540,610);g.scale(sc,sc);sticker(g,'AI 到底',0,-95,108,BLUE);sticker(g,'创造了什么价值？',0,52,92,INK);g.restore();
}
function threeSentences(g,t){
 fullRoom(g,t);const q=t-12.4;
 puppet(g,'catcher',81,744,610,t,'idle',t<15.8?'surprise':'deadpan');puppet(g,'boss',568,764,560,t,'idle','reading');raw(g,'desk',290,1070,560);
 const words=['延期','缺人','加钱'],starts=[1.32,2.2,2.73];
 words.forEach((word,i)=>{let k=OUT((q-starts[i])/.3);if(k>0){g.save();g.translate(283+i*255,570);g.scale(k,k);paper(g,0,0,222,170,-.05+i*.05,[word],i===2?RED:INK);g.restore();}});
 if(t>15.8){const k=OUT((t-15.8)/.3);g.save();g.globalAlpha=k;sticker(g,'就这三句话？',540,422,66,RED,-.015);g.restore();}
}
function waterCycle(g,t){
 fullRoom(g,t);const q=t-30.64;
 label(g,'注水',260,500,340,102,BLUE,-.025);label(g,'脱水',817,500,340,102,RED,.025);
 raw(g,'tank',84,689,360);
 for(let i=0;i<5;i++){let u=(q*1.4+i/5)%1;drop(g,260+25*Math.sin(i*7),570+u*127,.67);}
 stroke(g,[[427,1047],[540,1047],[540,917],[670,917]],17,INK);stroke(g,[[427,1047],[540,1047],[540,917],[670,917]],10,'#b8ac91');
 tower(g,772,952,20,t,CLAMP((q-1.1)/1.2),270);
 rollerMotion(g,605,1004,362,t,q>1.15?1:0);
 if(q>1.24){for(let i=0;i<7;i++){let u=((q-1.24)*1.4+i/7)%1;drop(g,690+i*26,1160+u*195,.55);}paper(g,854,1210,178,75,.035,['三句话'],RED);}
 puppet(g,'robot',58,1133,270,t,'work');puppet(g,'push',862,1161,241,t,'strain');
}
function delayed(g,t){
 fullRoom(g,t);let q=t-33.32;
 puppet(g,'catcher',90,756,626,t,'idle',q<1.16?'surprise':'deadpan');puppet(g,'boss',567,824,550,t,'idle','reading');
 paper(g,540,600,430,283,-.018);txt(g,'项目进度',540,531,45,INK,'center',true);
 for(let i=0;i<5;i++)stroke(g,[[370+i*84,583],[370+i*84,696]],2,'#b9a68a');
 if(q>=1.16){let k=OUT((q-1.16)/.18);g.save();g.translate(540,625);g.scale(LERP(1.45,1,k),LERP(1.45,1,k));g.rotate(-.08);g.strokeStyle=RED;g.lineWidth=8;g.strokeRect(-150,-49,300,98);txt(g,'延期',0,0,69,RED,'center',true);g.restore();}
 else{label(g,'提效了',275,1150,245,95,BLUE,-.04);label(g,'提效了',817,1150,245,95,BLUE,.04);}
}
function resumeWriting(g,t){
 fullRoom(g,t);let q=t-35.68;
 chair(g,106,1010);puppet(g,'seated',58,662,691,t,'work',q<2.76?'proud':'panic');raw(g,'desk',306,1065,690);raw(g,'laptop',348,899,338);puppet(g,'robot',715,815,460,t,'work');
 paper(g,362,526,358,246,-.045);txt(g,'招聘要求',362,455,53,INK,'center',true);for(let i=0;i<3;i++)stroke(g,[[243,514+i*39],[474-i*18,514+i*39]],4,'#9c8b70');
 const k=OUT((q-.6)/.5);g.save();g.translate(765,555);g.rotate(.045);g.scale(k,k);cv(g,0,0,225,0,true);g.restore();
 if(q>1.1){for(let i=0;i<3;i++){let u=((q-1.1)*.8+i/3)%1;cv(g,LERP(765,573,u),LERP(680,915,u),118,-.1+u*.2);}}
 if(q>2.76){for(let i=0;i<4;i++){let u=((q-2.76)*2+i/4)%1;stroke(g,[[505+u*55,971+i*10],[520+u*55,971+i*10]],3,BLUE);} }
}
function resumeHR(g,t){deskWork(g,t,'hr');const q=t-39.44;for(let i=0;i<4;i++){let u=(q+i*.23)%1;paper(g,251+29*Math.sin(i),1095+u*158,25,40,u*2);}}
function unchanged(g,t){
 fullRoom(g,t);let q=t-50.2;
 label(g,'一个岗位',540,496,455,115,RED,-.015);
 shadow(g,551,1296,432,68);stroke(g,[[412,947],[701,947],[719,1285],[391,1285]],4,INK,true,'#f3dfb1');
 g.save();g.beginPath();g.moveTo(672,948);g.lineTo(701,947);g.lineTo(719,1285);g.lineTo(670,1285);g.closePath();g.clip();dotArea(g,667,948,54,340,9,1.5,INK);g.restore();
 chair(g,472,645);paper(g,557,758,231,114,-.015,['招聘'],RED);
 stroke(g,[[102,1038],[976,1038]],4,INK);
 for(let i=0;i<3;i++){let x=90+i*334,arrival=OUT((q-1.32-i*.13)/.7);if(arrival>0){g.save();g.globalAlpha=arrival;puppet(g,'loaded',x,LERP(1330,1020,arrival)-Math.sin(arrival*Math.PI)*28,390,t+i*.7,'idle');g.restore();}if(q>2.88){let k=OUT((q-2.88-i*.12)/.45);g.save();g.translate(x+181,1406);g.scale(k,k);puppet(g,'robot',0,-264,264,t+i,'work');g.restore();}}
}
function busy(g,t){
 fullRoom(g,t);const q=t-55.16;
 sticker(g,'一个比一个忙',540,488,78,RED,-.025);
 for(let i=0;i<2;i++){let x=52+i*525;raw(g,'desk',x,1090,470);if(!i)puppet(g,'seated',x+20,767,538,t,'work','panic');else puppet(g,'hrTired',x+162,747,551,t,'idle');raw(g,'laptop',x+144,1008,227);puppet(g,'robot',x+282,846,356,t,'work');}
 for(let i=0;i<8;i++){let u=(q*.8+i/8)%1;cv(g,180+720*u,651+77*Math.sin(u*Math.PI*2),120,.10*Math.sin(t+i));}
}
function materialRelay(g,t){
 fullRoom(g,t);const q=t-57.65;
 if(q<2.79)puppet(g,'catcher',73,849,548,t,'idle','deadpan');puppet(g,'hrTired',765,862,532,t,'idle');raw(g,'desk',320,1110,440);
 label(g,q<2.79?'省下的时间':'又变成了',540,480,480,100,BLUE,-.02);
 if(q<2.79){
  for(let i=0;i<6;i++){let u=CLAMP((q-i*.18)/1.6);if(u<1)cv(g,LERP(430,650,SMOOTH(u)),LERP(1135,1080,u)-230*Math.sin(u*Math.PI),135,-.05+u*.2);}
  tower(g,650,1080,LERP(3,23,SMOOTH(q/2.5)),t,0,300);
 }else{
  let k=OUT((q-2.79)/.8);for(let row=0;row<4;row++)for(let col=0;col<2;col++)paper(g,LERP(710,605+col*157,k),LERP(1080-row*70,1300-row*135,k),158,133,.012*Math.sin(row*4+col));
  label(g,'门槛',687,769,240,93,RED,.02);
  const u=SMOOTH((q-3.65)/1.35);sprite(g,'hop',127+u*130,882-Math.sin(u*Math.PI)*210,330,-.055*Math.sin(u*Math.PI));
 }
}
function market(g,t){
 fullRoom(g,t);let q=t-63.36;
 if(q<1.24){sticker(g,'谁最开心？',540,502,101,RED,-.015);}
 else{label(g,'卖卡的',269,478,352,112,BLUE,-.025);label(g,'卖 Token 的',810,478,405,112,RED,.025);}
 puppet(g,'seller',91,635,591,t,'idle');puppet(g,'counting',665,631,594,t+.4,'idle');
 raw(g,'desk',31,1083,482);raw(g,'desk',567,1083,482);raw(g,'gpu',132,1067,304);raw(g,'till',690,992,265);
 for(let i=0;i<5;i++){let u=(q*.8+i/5)%1;coin(g,757+82*Math.sin(i*6),LERP(863,1150,u),24,u*5);}
}
function doubleCharge(g,t){
 fullRoom(g,t);const q=t-66.12,compress=q>=1.72;
 label(g,compress?'压缩一次':'扩写一次',344,485,430,103,compress?RED:BLUE,-.02);
 flipPuppet(g,'robot',55,710,410,t,'work');raw(g,'desk',55,1100,532);
 if(compress){rollerMotion(g,207,987,365,t,1);tower(g,448,938,16,t,CLAMP((q-1.72)/1.5),220);}
 else{raw(g,'printer',220,983,350);for(let i=0;i<4;i++){let u=(q+i/4)%1;paper(g,448,955-u*230,190,139,.03*Math.sin(i),['PPT']);}}
 puppet(g,'counting',727,657,579,t,'idle');raw(g,'desk',609,1103,450);raw(g,'till',717,984,284);
 label(g,compress?'再收一次':'收一次',829,496,278,102,RED,.03);
 const start=compress?1.72:0,u=CLAMP((q-start)/.95);coin(g,LERP(463,837,SMOOTH(u)),1027-Math.sin(u*Math.PI)*235,47,u*8);
 if(u>.96){sticker(g,compress?'× 2':'× 1',838,934,67,RED,.04);}
}
function receipt(g,x,y,w,h,t){
 // The strip grows out of the same physical slot; perforation and rows stay attached.
 g.save();g.beginPath();g.rect(x-w/2-15,180,w+30,y-180);g.clip();
 paper(g,x,y-h/2,w,h,.0);
 g.save();g.beginPath();g.rect(x-w/2+12,y-h+14,w-24,h-28);g.clip();
 txt(g,'Token 账单',x,y-h+90,55,RED,'center',true);
 for(let j=0;j<18;j++){let yy=y-h+168+j*65;stroke(g,[[x-w*.37,yy],[x+w*.34,yy]],2,'#a99a7e');txt(g,j%2?'压缩':'扩写',x-w*.32,yy-22,30,INK,'left');txt(g,'Token',x+w*.32,yy-22,29,INK,'right');}
 g.restore();g.restore();
}
function billEnding(g,t){
 fullRoom(g,t,false);const q=t-70.2;
 puppet(g,'shrug',62,911,512,t,'idle','deadpan');puppet(g,'boss',634,952,465,t,'idle','reading');
 raw(g,'desk',342,1166,410);raw(g,'till',443,1094,267);
 const start=1.8,level=SMOOTH((q-start)/2.16),boost=SMOOTH((q-5.32)/2.25);
 if(q<1.8){sticker(g,'有没有价值？',540,586,84,INK,-.02);if(q>=1.32)sticker(g,'不知道',540,767,95,RED,.035);}
 else{
  let h=LERP(110,420,level)+boost*250;
  receipt(g,572,1120,348,h,t);
  if(q>3.96){let k=OUT((q-3.96)/.28);g.save();g.globalAlpha=k;sticker(g,'效率？',221,642,72,INK,-.06);g.restore();}
  if(q>5.32){let k=OUT((q-5.32)/.28);g.save();g.globalAlpha=k;sticker(g,'账单先提升了',540,350,82,RED,-.025);g.restore();
   stroke(g,[[836,841],[836,654]],8,RED);stroke(g,[[803,695],[836,654],[867,696]],8,RED);
  }
 }
}
function fullFrame(g,k,t,S){
 if(t>=17.76&&t<30.64){demoFrame(g,0,t-17.76,{...S,noCaption:true});if(!NO_CAPTIONS){g.save();g.scale(S.W/1080,S.H/1920);caption(g,t);g.restore();}return;}
 g.save();g.scale(S.W/1080,S.H/1920);g.fillStyle=CREAM;g.fillRect(0,0,1080,1920);
 let z=1,cx=540,cy=850,draw;
 if(t<1.6){z=LERP(1.10,1.04,SMOOTH(t/1.6));draw=()=>deskWork(g,t,'employee');}
 else if(t<3.2){z=LERP(1.04,1.10,SMOOTH((t-1.6)/1.6));draw=()=>deskWork(g,t,'boss');}
 else if(t<4.76){z=1.05;cx=515;draw=()=>deskWork(g,t,'cv');}
 else if(t<6.32){z=1.05;cx=568;draw=()=>deskWork(g,t,'hr');}
 else if(t<9.6){z=LERP(1.08,1,SMOOTH((t-6.32)/3.28));draw=()=>duel(g,t,t-6.32,false,false);}
 else if(t<12.4){z=LERP(1,1.035,SMOOTH((t-9.6)/2.8));draw=()=>hookQuestion(g,t);}
 else if(t<17.76){z=LERP(1,1.05,SMOOTH((t-12.4)/5.36));draw=()=>threeSentences(g,t);}
 else if(t<33.32){z=LERP(1.04,1,SMOOTH((t-30.64)/2.68));draw=()=>waterCycle(g,t);}
 else if(t<35.68){z=LERP(1,1.07,SMOOTH((t-34.48)/.35));draw=()=>delayed(g,t);}
 else if(t<39.44){z=LERP(1,1.06,SMOOTH((t-35.68)/3.76));draw=()=>resumeWriting(g,t);}
 else if(t<41.52){z=1.035;cx=568;draw=()=>resumeHR(g,t);}
 else if(t<50.2){z=t<45.32?LERP(1.045,1,SMOOTH((t-41.52)/3.8)):1;draw=()=>duel(g,t,t-41.52,true,true);}
 else if(t<55.16){z=LERP(1.12,1,SMOOTH((t-50.2)/2.2));draw=()=>unchanged(g,t);}
 else if(t<57.65){z=1.025;draw=()=>busy(g,t);}
 else if(t<63.36){z=LERP(1.05,1,SMOOTH((t-57.65)/5.71));draw=()=>materialRelay(g,t);}
 else if(t<66.12){z=LERP(1.10,1,SMOOTH((t-63.36)/1.5));draw=()=>market(g,t);}
 else if(t<70.2){z=1.015;draw=()=>doubleCharge(g,t);}
 else{z=LERP(1,1.055,SMOOTH((t-75.52)/1.3));cy=LERP(850,795,SMOOTH((t-75.52)/1.3));draw=()=>billEnding(g,t);}
 g.save();g.translate(540,850);g.scale(z,z);g.translate(-cx,-cy);draw();g.restore();
 if(!NO_CAPTIONS)caption(g,t);g.restore();
}
const CUTS=[0,1.6,3.2,4.76,6.32,9.6,12.4,17.76,21.76,25.36,28.2,30.64,33.32,35.68,39.44,41.52,45.32,50.2,55.16,57.65,60.44,63.36,66.12,70.2,74.16,DURATION];
const ACTIONS=['Employee and AI print PPT','Manager compresses papers','Applicant generates a resume','HR and AI sift resumes','Two robots write and discard','The value question','Three short requests','Thirty-page tower and three simultaneous topics','Manager rejects, press compresses','Three-line output rises','Notes return to the employee','AI fills water and squeezes it out','Both efficient, project still late','Applicant rewrites the resume','HR delegates the sieve','AI duel, papers cross the frame','More papers, faster sieve, GPU upgrades','One chair, same candidates, everyone has AI','Workers accelerate','Time saved becomes incoming paperwork','Paperwork becomes a literal barrier','Chip and Token sellers collect','Expansion and compression each incur a charge','Long receipt arrives','The bill rises before efficiency does'];
const SCENES=CUTS.slice(0,-1).map((from,i)=>({from,to:CUTS[i+1],draw:fullFrame,action:ACTIONS[i],amb:'quiet office',chapter:from<12.4?'C1':from<35.68?'C2':from<63.36?'C3':'C4'}));
