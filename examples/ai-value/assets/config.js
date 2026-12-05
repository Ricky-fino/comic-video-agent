const TITLE='AI到底创造了什么价值', PURPOSE='cinematic';
const FPS=30,DURATION=78.4666666667,BPM=100,BEAT0=0;
const beat=n=>BEAT0+n*60/BPM,bar=n=>beat(n*4);
const PALETTE={bg:'#f2e8d2',ink:'#303239',accent:'#bd4a3f',dim:'#8f9e90'};
const LOOKS={'paper-comic':{grade:'none',bloom:0,texture:null,vignette:0,grain:0,grainHold:Infinity,hold:30,line:.003,steps:2,palette:PALETTE}};
const LOOK_ID='paper-comic',LOOK=LOOKS[LOOK_ID],FINISH={shutter:null,weave:0,tone:null};
const OWN_MUSIC=null,INSTRUMENTS=[],FORMULAS={};
const TYPE={lang:'zh-CN',roles:{display:{family:'ComicTitle',files:{700:'fonts/title.ttf'}},text:{family:'ComicText',files:{600:'fonts/text.ttf'}},mono:{family:'ComicText',files:{600:'fonts/text.ttf'}}},check:{strings:{display:['AI 到底创造了什么价值？'],text:['项目延期了，缺人，得加钱。']},sizes:{text:.046}}};
const CAST={employee:{skin:'#ecc6a0',hair:'#303239',hairStyle:'short',top:'#507fa2',bottom:'#555b66',shoes:'#303239'},boss:{skin:'#ecc6a0',hair:'#303239',hairStyle:'short',top:'#c5ac82',bottom:'#555b66',shoes:'#303239'},hr:{skin:'#ecc6a0',hair:'#303239',hairStyle:'bob',top:'#a6b49a',bottom:'#555b66',shoes:'#303239'}};
const CUES={expand:17.76,compress:23.32,return:30.05,water:30.64,duel:41.52,upgrade:48.4,bill:72.1,payoff:75.52,end:DURATION};
const VO=[{id:'narration',at:0,dur:78.460227}];
const CAPTIONS=null,CAPTION_STYLE={},ROOM={secs:.35,decay:4,tone:2800};
const SFX=[{at:0,voice:'foley',kind:'tap',gain:.07,dur:.1,wet:.05},{at:6.32,voice:'foley',kind:'cloth',gain:.06,dur:.3,wet:0},{at:17.9,voice:'foley',kind:'cloth',gain:.11,dur:.4,wet:.05},{at:23.8,voice:'foley',kind:'tap',gain:.12,dur:.14,wet:.05},{at:30.05,voice:'foley',kind:'tap',gain:.12,dur:.12,wet:.05},{at:41.9,voice:'foley',kind:'tap',gain:.08,dur:.1,wet:.05},{at:48.55,voice:'foley',kind:'tap',gain:.1,dur:.12,wet:.05},{at:64.65,voice:'tick',gain:.07,dur:.08,wet:0},{at:67.1,voice:'tick',gain:.065,dur:.08,wet:0},{at:69.1,voice:'tick',gain:.065,dur:.08,wet:0},{at:73.1,voice:'foley',kind:'cloth',gain:.1,dur:.4,wet:0},{at:75.65,voice:'foley',kind:'tap',gain:.14,dur:.15,wet:.05}];
const ARRANGEMENT=[{section:'narration',from:0,to:DURATION,parts:[]}];
function score(ctx,out){}
const LINES=[
 [0,1.6,'员工用 AI 写 PPT'],[1.6,3.2,'领导用 AI 总结大意'],[3.2,4.76,'找工作用 AI 写简历'],[4.76,6.32,'HR 用 AI 筛简历'],[6.32,7.92,'一个 AI 负责拼命写'],[7.92,9.6,'一个 AI 负责拼命删'],[9.6,12.4,'所以，AI 到底创造了什么价值？'],
 [12.4,13.72,'本来你想跟领导说'],[13.72,14.6,'项目延期了'],[14.6,15.8,'缺人，得加钱'],[15.8,17.76,'但三句话，显得工作量不够'],[17.76,20,'然后你让 AI 扩成三十页 PPT'],[20,21.76,'背景、战略和项目意义'],[21.76,23.32,'领导一看，太长了'],[23.32,25.36,'扔给 AI：一句话总结大意'],[25.36,27,'AI 说：缺人，加钱'],[27,28.2,'要不项目会延期'],[28.2,30.64,'三句话出门旅游了一圈，又回来了'],[30.64,31.88,'你的 AI 负责注水'],[31.88,33.32,'他的 AI 负责脱水'],[33.32,34.48,'两个人都提效了'],[34.48,35.68,'项目还在延期'],
 [35.68,36.88,'找工作也一样'],[36.88,38.44,'你让 AI 研究招聘要求'],[38.44,39.44,'拼命改简历'],[39.44,41.52,'HR 却总结让 AI 筛简历'],[41.52,43.56,'人还没见面，AI 先对线'],[43.56,45.32,'你批量投，他批量筛'],[45.32,46.48,'你嫌投得不够多'],[46.48,47.76,'他嫌筛得不够快'],[47.76,50.2,'于是双方决定：再升级一下 AI'],[50.2,51.52,'岗位还是那个岗位'],[51.52,53.08,'对手还是那群对手'],[53.08,55.16,'只是现在，每个人都要用上 AI'],[55.16,56.8,'一圈下来，全员用 AI'],[56.8,57.65,'一个比一个忙'],[57.65,58.84,'你省下的时间'],[58.84,60.44,'变成了别人要处理的材料'],[60.44,61.52,'别人省下的时间'],[61.52,63.36,'又变成了你要跨过去的门槛'],
 [63.36,64.6,'那到底谁最开心？'],[64.6,66.12,'卖卡的，卖 Token 的'],[66.12,67.84,'你写一次，消耗一遍 Token'],[67.84,70.2,'领导压缩一次，再消耗一遍 Token'],[70.2,71.52,'AI 有没有创造价值'],[71.52,72,'不知道'],[72,74.16,'但 Token 的账单，已经发过来了'],[74.16,75.52,'效率提没提升不知道'],[75.52,77.1,'账单先提升了']
];
