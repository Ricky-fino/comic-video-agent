function workstation(g,t){
 shadow(g,565,1540,890,96);chair(g,126,1170);
 puppet(g,'seated',78,855,665,t,'work',t<1.45?'proud':'panic');
 raw(g,'desk',318,1210,592);
 let n=LERP(3,30,OUT(t/2.15));
 tower(g,564,1022,n,t);
 topicCards(g,t);
 raw(g,'printer',359,1002,445);
 stroke(g,[[710.5,1154],[786,1154]],14,INK);stroke(g,[[710.5,1154],[786,1154]],8,'#cbb996');
 sprite(g,'wheel',636,1083,149,t*5.6);
 robotCrank(g,t);
 // The three input notes move into the printer before the paper expands.
 for(let i=0;i<3;i++){let k=CLAMP((t-.35-i*.16)/.78);if(k<1){let w=LERP(176,76,OUT(k));paper(g,LERP(315+i*202,474,OUT(k)),LERP(690,1165,SMOOTH(k))-Math.sin(k*Math.PI)*50,w,w*.79,LERP(-.06+i*.06,.15,k),['缺人','加钱','延期'].slice(i,i+1),i===1?RED:INK)}}
 if(t>1.0){let s=OUT((t-1)/.4);g.save();g.translate(872,520);g.scale(s,s);g.rotate(.035);txt(g,Math.round(n)+' 页',0,0,72,RED,'center',true);g.restore()}
}
function rollerMotion(g,x,y,w,t,active){
 raw(g,'press',x,y,w);if(active<=0)return;
 let s=w/493;
 g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='rgba(82,34,22,.65)';g.lineWidth=2.4;
 for(const yy of [45,157]){g.save();g.beginPath();g.roundRect(94,yy,295,89,22);g.clip();for(let j=0;j<9;j++){let py=yy+((t*95+j*16)%110)-10;stroke(g,[[95,py],[388,py+2]],2,'rgba(79,31,21,.32)')}g.restore()}g.restore();
}
function managerStation(g,t){
 const q=t-4,shake=Math.sin(t*37)*CLAMP((t-5.5)/.2)*CLAMP((7.6-t)/.3)*2.3;
 shadow(g,1653,1575,900,110);
 let rejection=CLAMP((t-4.2)/.2)*CLAMP((5.5-t)/.2);
 puppet(g,'boss',1080,830,680,t,rejection>.1?'reject':'idle',t<4.26||t>8.3?'reading':'angry');
 raw(g,'desk',1330,1290,690);
 let z=t<5.88?-.06*Math.sin(CLAMP((t-5.55)/.33)*Math.PI):t<6.25?LERP(0,.25,SMOOTH((t-5.88)/.37)):t<6.85?LERP(.25,.98,INOUT((t-6.25)/.6)):LERP(.98,1,SMOOTH((t-6.85)/.35)),incoming=OUT((t-3.8)/.7);
 if(t<7.8){g.save();g.translate(1645,1045);g.rotate(LERP(-.18,0,incoming));g.translate(-1645,-1045);tower(g,1645,1025+z*95,30,t,z,340);g.restore()}
 // The compression press visibly narrows the huge pile into three sheets.
 let robotName=t>5.55?'push':'robot';
 if(t>5.25){g.save();g.globalAlpha=SMOOTH((t-5.25)/.35);puppet(g,robotName,t>5.55?1772:1810,t>5.55?1070:1005,t>5.55?450:500,t,t>5.55&&t<7.6?'strain':'idle');g.restore()}
 rollerMotion(g,1337+shake,1084,548,t,t>5.7&&t<7.8?1:0);
 // An articulated yellow handle connects the robot's action to the rollers.
 let a=LERP(-.9,.26,SMOOTH((t-5.6)/1.25));g.save();g.translate(1836,1232);g.rotate(a);stroke(g,[[0,0],[89,-154]],19,INK);stroke(g,[[0,0],[89,-154]],12,'#d6ad48');g.beginPath();g.arc(89,-154,17,0,Math.PI*2);g.fillStyle='#deb84e';g.fill();g.lineWidth=4;g.strokeStyle=INK;g.stroke();g.restore();
 if(t>4.18&&t<5.56){let s=OUT((t-4.18)/.2);g.save();g.translate(1294,657);g.scale(s,s);g.rotate(-.04);txt(g,'太长了！',0,0,75,RED,'center',true);g.restore();burst(g,1258,825,105,t)}
 if(t>=7.4){let k=SMOOTH((t-7.4)/.5),grow=OUT((t-7.83)/.35);let x=LERP(1735,1604,k),y=LERP(1270,630,k),w=LERP(240,654,grow),h=LERP(170,356,grow);paper(g,x,y,w,h,LERP(-.07,.018,k));if(grow>.7){txt(g,'缺人，加钱',1604,y-45,72,RED,'center',true);if(t>9.17)txt(g,'要不项目会延期',1604,y+64,49,INK,'center',true)}}
}
function returnStation(g,t){
 const q=t-10.44,arrive=OUT((q-1.0)/.9);
 shadow(g,560,1545,880,100);
 raw(g,'desk',405,1230,580);
 raw(g,'printer',655,1090,279);
 puppet(g,'catcher',98,876,700,t,'idle',t<12.5?'surprise':'deadpan');
 puppet(g,'robot',730,1030,440,t,'idle');
 travelTrail(g,t);
 // The surviving three sentences travel in one visible loop and return to the hands.
 const words=['缺人','加钱','延期'];
 for(let i=2;i>=0;i--){
  let p=CLAMP((q-i*.07)/1.95),ease=SMOOTH(p);let x,y,angle;
  if(p<.68){let a=LERP(-.2,-Math.PI*2+.5,INOUT(p/.68));[x,y]=flightPoint(a);angle=a*.28;}
  else{let k=OUT((p-.68)/.32);let a=-Math.PI*2+.5,start=flightPoint(a);x=LERP(start[0],495+i*159,k);y=LERP(start[1],1220-i*82,k);angle=LERP(a*.28,(-.10+i*.075),k);}
  let w=LERP(210,186,ease);paper(g,x,y,w,w*.78,angle,[words[i]],i===1?RED:INK);
  if(p<.7){g.save();g.translate(x,y);g.rotate(angle);stroke(g,[[-135,5],[-170,10]],3,'#8b7c66');stroke(g,[[-125,29],[-151,34]],2,'#8b7c66');g.restore()}
 }
}
function demoFrame(g,k,t,S){
 g.save();g.scale(S.W/1080,S.H/1920);g.fillStyle=CREAM;g.fillRect(0,0,1080,1920);
 let cx=540,cy=850,zoom=1;
 if(t<10.44){
  if(t<2.24){zoom=LERP(1.12,1,SMOOTH(t/2.24));cx=LERP(575,540,SMOOTH(t/2.24));cy=LERP(900,850,SMOOTH(t/2.24))}
  else if(t<3.82){zoom=LERP(1,1.06,SMOOTH((t-2.24)/1.58));cx=LERP(540,568,SMOOTH((t-2.24)/1.58));cy=LERP(850,795,SMOOTH((t-2.24)/1.58))}
  else if(t<4.45){let p=INOUT((t-3.82)/.63);cx=LERP(568,1505,p);cy=LERP(795,820,p);zoom=LERP(1.06,1.12,p)}
  else if(t<5.56){let p=OUT((t-4.55)/.26);cx=LERP(1505,1485,p);cy=LERP(820,825,p);zoom=LERP(1.12,1.20,p)}
  else if(t<7.6){let p=SMOOTH((t-5.56)/.6);cx=LERP(1485,1620,p);cy=LERP(825,900,p);zoom=LERP(1.20,1.06,p)}
  else{let p=SMOOTH((t-7.6)/1.25);cx=LERP(1620,1615,p);cy=LERP(900,680,p);zoom=LERP(1.06,1.14,p)}
  g.save();g.translate(540,850);g.scale(zoom,zoom);g.translate(-cx,-cy);
  room(g,0,t);room(g,1080,t);
  g.save();g.translate(0,-200);
  if(t<4.45)workstation(g,t);
  if(t>3.72)managerStation(g,t);
  g.restore();
  g.restore();
 }else{
  // The camera follows the three notes upward, pulls back for their journey, then lands on the employee.
  const q=t-10.44;
  if(q<.65){let p=SMOOTH(q/.65);cx=LERP(610,540,p);cy=LERP(770,720,p);zoom=LERP(1.18,1.04,p)}
  else if(q<1.8){let p=SMOOTH((q-.65)/1.15);cx=LERP(540,535,p);cy=LERP(720,850,p);zoom=LERP(1.04,1.06,p)}
  else{let p=SMOOTH((q-1.8)/.9);cx=535;cy=LERP(850,855,p);zoom=LERP(1.06,1.08,p)}
  g.save();g.translate(540,850);g.scale(zoom,zoom);g.translate(-cx,-cy);room(g,0,t);g.save();g.translate(0,-200);returnStation(g,t);g.restore();g.restore();
 }
 caption(g,t);
 g.restore();
}
const SCENES=[
 {from:0,to:4,draw:demoFrame,action:'Robot turns the crank; three notes feed the printer; thirty pages pile upward.',amb:'quiet office'},
 {from:4,to:7.6,draw:demoFrame,action:'Manager rejects the stack; robot pushes the press handle; the stack collapses into the rollers.',amb:'quiet office'},
 {from:7.6,to:10.44,draw:demoFrame,action:'Three sentences emerge from the press; the output grows into a readable close-up.',amb:'quiet office'},
 {from:10.44,to:13.5,draw:demoFrame,action:'The three notes orbit above the head and land in the employee hands; his surprised expression turns deadpan.',amb:'quiet office'}
];
