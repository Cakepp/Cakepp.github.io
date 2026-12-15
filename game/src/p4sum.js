// New 6th line: Summoner (T1 Lv10) + T2 Sprite Keeper / Pactbinder. Uses line 'mage' for gear/outfit/pal tables; class-type 'summon' in JOB.cls.
Object.assign(SK,{
 sm_sprite:{n:'เรียกภูตไฟฟ้า',sp:14,cd:4,k:'summon',m:.5,dur:30,r:1.4,magic:1,el:'wind',minion:'sprite',mods:[{n:'ภูตทน',d:'อยู่นาน +10 วิ',dur:10},{n:'ภูตแรง',d:'ดาเมจ +25%',m:1.25}]},
 sm_bind:{n:'ผูกสาย',sp:12,cd:14,k:'buff',buff:{},dur:8,sumbind:1,mods:[{n:'สายยาว',d:'+4 วิ',dur:4},{n:'สายแน่น',d:'ตัวอัญเชิญแรง +10% เพิ่ม',sb:.1}]},
 sm_recall:{n:'เรียกกลับ',sp:16,cd:12,k:'buff',buff:{},dur:1,recall:.4,mods:[{n:'ฮีลแรง',d:'ฮีล +20%',recall:.2},{n:'คูลไว',d:'คูลดาวน์ -4 วิ',cd:-4}]},
 sk_swarm:{n:'ฝูงภูต',sp:28,cd:10,k:'summon',m:.45,cnt:3,dur:25,r:1.4,magic:1,el:'wind',minion:'sprite',mods:[{n:'ฝูงใหญ่',d:'+1 ตัว',cnt:1},{n:'ฝูงทน',d:'อยู่นาน +10 วิ',dur:10}]},
 sk_burst:{n:'ภูตพลีชีพ',sp:20,cd:8,k:'summon',m:2.2,r:2,magic:1,el:'wind',sumburst:1,mods:[{n:'ระเบิดกว้าง',d:'รัศมี +1',r:1},{n:'ระเบิดแรง',d:'ดาเมจ +25%',m:1.25}]},
 sk_song:{n:'เพลงภูต',sp:18,cd:16,k:'buff',buff:{},dur:10,sumsong:.3,mods:[{n:'เพลงยาว',d:'+5 วิ',dur:5},{n:'เพลงดัง',d:'ตัวอัญเชิญแรง +15% เพิ่ม',sumsong:.15}]},
 pb_guard:{n:'ผู้พิทักษ์พันธะ',sp:30,cd:6,k:'summon',m:1.3,r:1.8,magic:1,el:'earth',minion:'guard',mods:[{n:'กายหิน',d:'HP ผู้พิทักษ์ +40%',ghp:.4},{n:'หมัดหนัก',d:'ดาเมจ +25%',m:1.25}]},
 pb_charge:{n:'คำสั่งตะลุย',sp:18,cd:7,k:'summon',m:2.4,len:6,w:1.6,magic:1,el:'earth',gcharge:1,mods:[{n:'ตะลุยไกล',d:'ระยะ +3',len:3},{n:'ตะลุยแรง',d:'ดาเมจ +25%',m:1.25}]},
 pb_share:{n:'แบ่งพลัง',sp:12,cd:10,k:'summon',share:.15,gshare:1,mods:[{n:'แบ่งน้อย',d:'ใช้ HP เรา 10% แทน',share:-.05},{n:'เติมเต็ม',d:'ผู้พิทักษ์ฟื้นเพิ่ม 20%',gh:.2}]}});
Object.assign(JOB,{
 summoner:{n:'นักอัญเชิญ',en:'Summoner',line:'mage',cls:'summon',t:1,hat:'wiz',weap:'staff',wt:'staff',c:'#9a7bff',h:'#ffd37a',hp:.95,sp:1.4,delay:1.1,range:4.5,proj:'star',magic:1,sk:['sm_sprite','sm_bind','sm_recall'],next:['spritekeeper','pactbinder'],st:{int:4,dex:2},d:'เรียกภูตมาสู้แทน ตัวเองบาง · แต้มอัญเชิญสูงสุด 6'},
 spritekeeper:{n:'ผู้เลี้ยงภูต',en:'Sprite Keeper',t:2,cls:'summon',c:'#7ad6ff',sk:['sk_swarm','sk_burst','sk_song'],next:[],st:{int:5,dex:2},d:'ฝูงภูตตัวเล็กจำนวนมาก ระเบิดภูตใส่ฝูง'},
 pactbinder:{n:'ผู้ผูกพันธะ',en:'Pactbinder',t:2,cls:'summon',c:'#c9a26b',sk:['pb_guard','pb_charge','pb_share'],next:[],st:{int:4,vit:3},d:'ผู้พิทักษ์ตัวใหญ่ 1 ตัว รับดาเมจแทนและพุ่งชน'}});
for(const k of['spritekeeper','pactbinder'])for(const f of['line','hat','weap','wt','hp','sp','delay','range','proj','magic'])if(JOB[k][f]==null&&JOB.summoner[f]!=null)JOB[k][f]=JOB.summoner[f];
if(!JOB.novice.next.includes('summoner'))JOB.novice.next.push('summoner');
for(const k of['summoner','spritekeeper','pactbinder'])for(const s of JOB[k].sk)if(SKT[s]==null||JOB[k].t<SKT[s])SKT[s]=JOB[k].t;
JOB.summoner.par='novice';JOB.spritekeeper.par='summoner';JOB.pactbinder.par='summoner';
AUTOB.summoner={int:6,dex:2,vit:2};
/* ---------- minions ---------- */
const SUMS=[],SUM_PTS=6;
function sumPts(){return SUMS.reduce((a,s)=>a+s.pts,0)}
function sumMax(){return SUM_PTS+((P&&P.sumPtsB)||0)}
function sumMake(kind,k,s,x,y){const big=kind==='guard',d={sum:1,isSum:1,kind,k,x,y,face:1,big,pts:big?3:1,mhp:Math.round(P.mhp*(big?1.2*(1+(s.ghp||0)):.5)),mul:s.mul,el:s.el,r:big?1.6:3.5,iv:big?1.1:.9,tt:R()*.5,spd:big?3.2:4.4,t:big?1e9:(s.dur||30),sc:big?1.25:.8,down:0,out:0,name:big?'ผู้พิทักษ์':'ภูต',fl:0};d.hp=d.mhp;
 while(sumPts()+d.pts>sumMax()&&SUMS.length){let i=SUMS.findIndex(q=>!q.big);if(i<0||big&&SUMS.filter(q=>!q.big).reduce((a,q)=>a+q.pts,0)+d.pts>sumMax()&&SUMS.some(q=>q.big))i=SUMS.findIndex(q=>q.big);if(i<0)i=0;const o=SUMS.splice(i,1)[0];burst(o,'#c9b8ff',6)}SUMS.push(d);burst(d,big?'#e0c49a':'#9fe8ff',10);return d}
function sumTarget(s){const bind=P.sumBind>G.t;if(P.tg&&!P.tg.dead&&(bind||dist(P.tg,s)<9))return P.tg;let b=null,bd=8;for(const m of mons)if(!m.dead&&!m.stat){const d=dist(m,s)-(m.foe===P?3:0);if(d<bd){bd=d;b=m}}return b}
function sumTick(dt){if(!P||!SUMS.length)return;const song=P.sumSong>G.t?1+(P.sumSongV||.3):1,bind=P.sumBind>G.t?1.2+(P.sumBindV||0):1;
 for(let i=SUMS.length-1;i>=0;i--){const s=SUMS[i];s.t-=dt;s.fl-=dt;if(s.t<=0||s.hp<=0||P.dead||MAP!==s.map&&s.map){if(s.hp<=0)burst(s,'#c9b8ff',8);SUMS.splice(i,1);continue}s.map=MAP;
  const tg=sumTarget(s);if(tg){const d=dist(tg,s);if(d>s.r+(tg.sc||1)*.45){step(s,tg.x-s.x,tg.y-s.y,s.spd,dt);s.walk=1}else{s.face=tg.x>=s.x?1:-1;s.tt-=dt;if(s.tt<=0){s.tt=s.iv;pDmg(tg,s.mul*song*bind*(!s.big&&!tg.boss?1.5:1),{magic:1,el:s.el,sk:s.k,sum:1});if(s.big){for(const m of inR(s.x,s.y,2.5))if(!m.boss&&m.foe===P){m.foe=s;m.ft=2}}G.fx.push({k:'ln',x:s.x,y:s.y,x2:tg.x,y2:tg.y,l:.12,col:s.big?'#e0c49a':'#9fe8ff'})}}}
  else if(dist(P,s)>2.5){step(s,P.x-s.x,P.y-s.y,s.spd,dt);s.walk=1}}}
{const _st=setTick;setTick=function(dt){_st.apply(this,arguments);try{sumTick(dt)}catch(e){console.error(e)}}}
{const _fo=foes;foes=function(){const a=_fo();for(const s of SUMS)if(s.hp>0)a.push(s);return a}}
{const _ah=allyHurt;allyHurt=function(a,d){if(!a||!a.isSum)return _ah.apply(this,arguments);d=Math.max(1,Math.round(d*(a.big?.6:.5)));a.hp-=d;a.fl=.12;txt(a,d,'#ffb0b0')}}
{const _sd=setDraw;setDraw=function(){_sd.apply(this,arguments);try{const SS=typeof sumSprInit==='function'?sumSprInit():null;for(const s of SUMS){if(s.skin==null)s.skin=R()<.5?'sprite_bunny':'sprite_bird';const fr=SS?SS[s.big?(s.star&&SS.star_guardian?'star_guardian':'guardian'):s.skin]:MSP[s.big?'golem':'puff'];if(!fr)continue;let im=fr[(G.t*(s.walk?6:3)|0)%fr.length]||fr[0];if(s.big&&fr.atk&&s.tt>s.iv-.25)im=fr.atk;s.walk=0;const b=s.big?0:Math.round(Math.sin(G.t*6+s.x)*1.5)+4;
 cx.fillStyle='rgba(50,25,60,.25)';cx.beginPath();cx.ellipse(SX(s.x,s.y),SY(s.x,s.y),s.big?9:5,s.big?3:2,0,0,7);cx.fill();ds(s.fl>0&&im.fl?im.fl:im,s.x,s.y,s.face,{sc:SS?(s.big?1.1*(s.sc/1.25):1):s.sc,b});
 if(s.hp<s.mhp){const sx=SX(s.x,s.y)-8,sy=SY(s.x,s.y)-(s.big?34:22);cx.fillStyle='#2a1420';cx.fillRect(sx,sy,16,2);cx.fillStyle='#9fe8ff';cx.fillRect(sx,sy,Math.round(16*s.hp/s.mhp),2)}}}catch(e){}}}
/* ---------- skill effects ---------- */
const SUMK=new Set(['sm_sprite','sk_swarm','sk_burst','pb_guard','pb_charge','pb_share','sm_bind','sm_recall','sk_song']);
{const _ca=cast;cast=function(k,s,t){if(!SUMK.has(k))return _ca.apply(this,arguments);P.atkA=.2;P.lastCombat=G.t;
 if(s.minion==='sprite'){const n=s.cnt||1;for(let i=0;i<n;i++){const a=i*6.283/n+R();sumMake('sprite',k,s,P.x+Math.cos(a)*.8,P.y+Math.sin(a)*.8)}return}
 if(s.minion==='guard'){const g=SUMS.find(q=>q.big);if(g){g.hp=g.mhp;g.mul=s.mul;burst(g,'#e0c49a',10);txt(g,'ฟื้น!','#8dff9a');return}sumMake('guard',k,s,P.x+.8,P.y+.8);return}
 if(s.sumburst){const sp=SUMS.filter(q=>!q.big);for(const q of sp){aoe(q.x,q.y,s.r,s.mul,{magic:1,el:s.el,sk:k});burst(q,'#9fe8ff',12)}SUMS.splice(0,SUMS.length,...SUMS.filter(q=>q.big));if(sp.length)G.shake=.25;return}
 if(s.gcharge){const g=SUMS.find(q=>q.big),tg=t||P.tg;if(!g||!tg)return;const a=Math.atan2(tg.y-g.y,tg.x-g.x),len=s.len||6,x2=g.x+Math.cos(a)*len,y2=g.y+Math.sin(a)*len;G.fx.push({k:'beam',x:g.x,y:g.y,x2,y2,w:s.w,l:.3,col:'#e0c49a'});for(const m of mons)if(!m.dead&&segD(m.x,m.y,g.x,g.y,x2,y2)<=s.w/2+m.sc*.3){pDmg(m,s.mul,{magic:1,el:s.el,sk:k});knock(m,g.x,g.y)}if(!blocked(x2,y2)){g.x=x2;g.y=y2}G.shake=.3;return}
 if(s.gshare){const g=SUMS.find(q=>q.big);if(!g)return;const c=Math.round(P.mhp*Math.max(.05,s.share));if(P.hp>c+1)P.hp-=c;g.hp=Math.min(g.mhp,g.hp+c*2+g.mhp*(s.gh||0));burst(g,'#8dff9a',10);txt(g,'+'+(c*2),'#8dff9a');return}
 if(s.sumbind){P.sumBind=G.t+s.dur;P.sumBindV=s.sb||0;ring(P.x,P.y,3,'#c9b8ff');addBuff(k,{},s.dur);return}
 if(s.recall){for(const q of SUMS){q.hp=Math.min(q.mhp,q.hp+q.mhp*s.recall);q.x=P.x+(R()-.5)*1.5;q.y=P.y+(R()-.5)*1.5;burst(q,'#8dff9a',6)}return}
 if(s.sumsong){P.sumSong=G.t+s.dur;P.sumSongV=s.sumsong;addBuff(k,{},s.dur);ring(P.x,P.y,4,'#ffe27a');return}}}
// auto rules: don't waste burst/charge/share/recall
{const _as=autoSkills;autoSkills=function(){if(!P||JOB[P.job].cls!=='summon')return _as.apply(this,arguments);const blk=[],B=(k,c)=>{if(c&&!(P.scd[k]>0)){P.scd[k]=.01;blk.push(k)}};
 const sp=SUMS.filter(q=>!q.big),g=SUMS.find(q=>q.big),tg=P.tg;
 if(sumUpkeep())return;
 B('sk_burst',!(sp.length>=3&&tg&&sp.filter(q=>dist(q,tg)<3).length>=2));B('pb_charge',!(g&&tg&&dist(g,tg)<7));B('pb_share',!(g&&g.hp<g.mhp*.5&&P.hp>P.mhp*.6));
 B('sm_sprite',!!(g&&sumPts()+1>sumMax())||(!g&&skLv('pb_guard')>0));const full=sumPts()>=sumMax()-1&&sp.length&&Math.min(...sp.map(q=>q.t))>6;B('sk_swarm',!!(g&&sumPts()+3>sumMax())||full);if(full)B('sm_sprite',1);B('sm_recall',!(SUMS.some(q=>q.hp<q.mhp*.5)));B('pb_guard',!!(g&&g.hp>g.mhp*.6));B('sm_bind',!(SUMS.length>=2&&tg));B('sk_song',!(SUMS.length>=3&&tg));
 try{return _as.apply(this,arguments)}finally{for(const k of blk)if(P.scd[k]===.01)P.scd[k]=0}}}
// summoner basic attacks stay ranged/magic; summon damage counts as player's (pDmg)
/* ---------- Summoner skill trees (T2 paths): spritekeeper 'sk', pactbinder 'pb' ---------- */
Object.assign(TREE,{
 spritekeeper:{px:'sk',b:[
  {n:'ภูตเจาะเกราะ',en:'Piercing Sprites',a:{sk1a:{n:'หอกภูต',sp:16,cd:6,k:'hit',m:3,magic:1,el:'wind'},sk1b:{n:'ดวงตาภูต',sp:14,cd:20,k:'buff',buff:{'matk':.12,crit:5},dur:12}},
   p:{n:'ภูตคม',b:{'matk%':1.5}},c:{n:'ภูตล่าบอส',d:'ภูตตีบอสแรงขึ้น 40%'}},
  {n:'พายุภูต',en:'Sprite Storm',a:{sk2a:{n:'ลมหมุนภูต',sp:18,cd:8,k:'aoeTarget',m:1.7,r:2.2,magic:1,el:'wind'},sk2b:{n:'ทุ่งประกายภูต',sp:16,cd:10,k:'dot',m:.4,r:2.6,ticks:8,magic:1,el:'wind'}},
   p:{n:'ฝูงหนาแน่น',b:{'aoe%':1.5}},c:{n:'ฝูงไม่สิ้นสุด',d:'แต้มอัญเชิญสูงสุด +2 และภูตหมดเวลาจะระเบิดเบาๆ'}},
  {n:'ภูตพยาบาล',en:'Healing Sprites',a:{sk3a:{n:'ละอองภูตฟื้น',sp:16,cd:12,k:'heal',heal:.18},sk3b:{n:'ปีกภูตคุ้มกัน',sp:14,cd:18,k:'buff',buff:{def:.12,mdef:.12},dur:12}},
   p:{n:'ผูกพันภูต',b:{'hp%':3}},c:{n:'วงภูตพิทักษ์',d:'ภูตตีโดนแล้วฟื้น HP เรา 0.5% ต่อครั้ง'}}]},
 pactbinder:{px:'pb',b:[
  {n:'ยักษ์พันธะ',en:'Colossus Pact',a:{pb1a:{n:'หมัดพันธะ',sp:18,cd:7,k:'hit',m:3.2,magic:1,el:'earth'},pb1b:{n:'ปลุกพลังยักษ์',sp:16,cd:20,k:'buff',buff:{'matk':.14},dur:12}},
   p:{n:'พันธะหนัก',b:{'matk%':1.5}},c:{n:'ยักษ์ใหญ่',d:'ผู้พิทักษ์ตัวใหญ่ขึ้น HP ×1.5 ดาเมจ ×1.3 แต่ใช้ 4 แต้ม'}},
  {n:'ผู้ล้างฝูง',en:'Crusher',a:{pb2a:{n:'กระทืบพันธะ',sp:18,cd:8,k:'aoeTarget',m:1.7,r:2.4,magic:1,el:'earth'},pb2b:{n:'กรงหิน',sp:16,cd:10,k:'dot',m:.4,r:2.6,ticks:8,magic:1,el:'earth'}},
   p:{n:'พื้นสั่น',b:{'aoe%':1.5}},c:{n:'หมัดแผ่นดิน',d:'ผู้พิทักษ์ตีกระจายรอบตัวรัศมี 2'}},
  {n:'พันธะชีวิต',en:'Life Pact',a:{pb3a:{n:'สายใยชีวิต',sp:16,cd:12,k:'heal',heal:.18},pb3b:{n:'เกราะพันธะ',sp:14,cd:18,k:'buff',buff:{def:.15,mdef:.1},dur:12}},
   p:{n:'กายพันธะ',b:{'hp%':3}},c:{n:'หัวใจร่วม',d:'ผู้พิทักษ์ฟื้น 2%/วิ และเราฟื้น 0.5%/วิ ขณะผู้พิทักษ์ยังอยู่'}}]}});
Object.assign(TRN,{
 spritekeeper:{ty:{'Piercing Sprites':'b','Sprite Storm':'s','Healing Sprites':'t'},r:[
  [['sm_sprite','sumBig','ภูตแรง'],['sk_swarm','sumN','ฝูงใหญ่'],['sk_song','sumHeal','เพลงยาว']],
  [['sk_burst','sumFocus','ระเบิดแรง'],['sm_sprite','sumBoom','ภูตทน'],['sm_recall','sumHeal','ฮีลแรง']],
  [['sk_swarm','sumBig','ฝูงทน'],['sk_burst','sumN','ระเบิดกว้าง'],['sm_bind','sumHeal','สายยาว']]]},
 pactbinder:{ty:{'Colossus Pact':'b','Crusher':'s','Life Pact':'t'},r:[
  [['pb_guard','sumBig','หมัดหนัก'],['pb_charge','gQuake','ตะลุยไกล'],['pb_share','gLink','เติมเต็ม']],
  [['pb_charge','sumFocus','ตะลุยแรง'],['pb_guard','gThorn','กายหิน'],['sm_recall','sumHeal','ฮีลแรง']],
  [['sm_bind','sumBig','สายแน่น'],['sm_sprite','sumBoom','ภูตทน'],['pb_guard','gLink','กายหิน']]]}});
for(const pth of['spritekeeper','pactbinder']){TREE[pth].b.forEach((br,i)=>{for(const k in br.a){const s=br.a[k];s.mods=s.mods||[];s.tree=1;SK[k]=s;TSK[k]={pth,b:i};if(s.el&&!NODMG.includes(s.k))SKEL[k]=s.el}});
 const d=TRN[pth];TRTY[pth]=TREE[pth].b.map(br=>d.ty[br.en]);TRSK[pth]={};TRABS[pth]={};
 d.r.forEach((row,ti)=>TREE[pth].b.forEach((br,i)=>{const[k,sh,was]=row[['b','s','t'].indexOf(TRTY[pth][i])],T=ti+2,id=TREE[pth].px+(i+1)+'s'+T,mi=SK[k]?(SK[k].mods||[]).findIndex(m=>m.n===was):-1;
  (TRSK[pth][k]=TRSK[pth][k]||[]).push({id,s:sh,mi,T});if(mi>=0)(TRABS[pth][k]=TRABS[pth][k]||new Set()).add(mi)}));
 TRF[pth]=.45}
Object.assign(TRSHT,{sumBig:'ตัวอัญเชิญจากสกิลนี้แรงขึ้น 30%',sumN:'เรียกเพิ่มอีก 1 ตัว',sumHeal:'ตัวอัญเชิญฟื้น HP เราเล็กน้อยทุกครั้งที่ตี ขณะสกิลทำงาน',sumFocus:'รวมพลังใส่เป้าเดียว แรงขึ้น 40% กับบอส',sumBoom:'ภูตหมดเวลาหรือตายจะระเบิดรัศมี 1.5',gQuake:'ตะลุยจบด้วยแรงสั่นรัศมี 2',gThorn:'ผู้พิทักษ์สะท้อนดาเมจที่รับ 30%',gLink:'ขณะมีผู้พิทักษ์ เราได้รับดาเมจลดลง 20%'});
function sumSh(k,s){const n=shapeOf(k);return n&&n.s===s?trF():0}
function sumCap(pth,i){return capOn(pth,i)}
// shape/capstone effects on minions
{const _mk=sumMake;sumMake=function(kind,k,s,x,y){const d=_mk.apply(this,arguments);let f=sumSh(k,'sumBig');if(f)d.mul*=1+.3*f;if(sumSh(k,'sumBoom'))d.boom=1;
 if(kind==='guard'&&sumCap('pactbinder',0)){d.mhp=Math.round(d.mhp*1.5);d.hp=d.mhp;d.mul*=1.3;d.sc*=1.2;d.pts=4}if(kind==='guard'&&sumSh(k,'gThorn'))d.thorn=.3*sumSh(k,'gThorn');if(kind==='guard'&&sumSh(k,'gLink'))d.link=.2*sumSh(k,'gLink');
 if(kind==='sprite'&&sumCap('spritekeeper',1))d.boom=1;return d}}
{const _ca2=cast;cast=function(k,s,t){const r=_ca2.apply(this,arguments);try{if(SUMK.has(k)){const fN=sumSh(k,'sumN');if(fN&&s.minion==='sprite'&&R()<fN*1.0+.0001)sumMake('sprite',k,s,P.x+R()-.5,P.y+R()-.5);
  if(sumSh(k,'sumHeal'))P.sumHealT=G.t+Math.max(6,s.dur||6);
  if(s.gcharge&&sumSh(k,'gQuake')){const g=SUMS.find(q=>q.big);if(g){aoe(g.x,g.y,2,s.mul*.5*sumSh(k,'gQuake'),{magic:1,el:s.el,sk:k});ring(g.x,g.y,2,'#e0c49a')}}}}catch(e){console.error(e)}return r}}
{const _sp=sumMax;sumMax=function(){return _sp()+(sumCap('spritekeeper',1)?2:0)}}
// damage hooks: wrap pDmg for summon hits
{const _pd=pDmg;pDmg=function(m,mul,o){if(o&&o.sum&&P){if(m&&m.boss){if(sumCap('spritekeeper',0))mul*=1.4;const fF=shapeOf(o.sk)&&shapeOf(o.sk).s==='sumFocus'?trF():0;if(fF)mul*=1+.4*fF}
  if(P.sumHealT>G.t||sumCap('spritekeeper',2))P.hp=Math.min(P.mhp,P.hp+Math.round(P.mhp*.005))}
 return _pd.apply(this,[m,mul,o])}}
// guard splash (pb2c), regen (pb3c), boom on expiry
{const _stk=sumTick;sumTick=function(dt){const pre=SUMS.slice();_stk(dt);
 for(const s of pre)if(!SUMS.includes(s)&&s.boom&&!s.big){aoe(s.x,s.y,1.5,s.mul*1.2,{magic:1,el:s.el,sk:s.k});burst(s,'#9fe8ff',10)}
 sumLinkTick();const g=SUMS.find(q=>q.big);if(g&&sumCap('pactbinder',2)){g.hp=Math.min(g.mhp,g.hp+g.mhp*.02*dt);P.hp=Math.min(P.mhp,P.hp+P.mhp*.005*dt)}
 if(g&&sumCap('pactbinder',1)&&g.tt>g.iv-dt*1.01&&g.tt<=g.iv){const tg=sumTarget(g);if(tg&&dist(tg,g)<=g.r+.1)for(const m of inR(tg.x,tg.y,2))if(m!==tg&&!m.dead)pDmg(m,g.mul*.5,{magic:1,el:g.el,sk:g.k,sum:1})}}}
{const _ah2=allyHurt;allyHurt=function(a,d){if(a&&a.isSum&&a.thorn){let b=null,bd=3;for(const m of mons)if(!m.dead&&m.foe===a){const q=dist(m,a);if(q<bd){bd=q;b=m}}if(b)hurt(b,Math.max(1,Math.round(d*a.thorn)),{thorn:1})}return _ah2.apply(this,arguments)}}
function sumLinkTick(){const B=P&&P.B;if(!B)return;const g=SUMS.find(q=>q.big&&q.link&&q.hp>0),v=g?Math.round(g.link*100):0;if((B._lk||0)!==v){B['resAll%']=(B['resAll%']||0)-(B._lk||0)+v;B._lk=v}}
// QA v4.95 yardstick: minion skills ×.20 (Lv20 band 450–520)
for(const k of['sm_sprite','sk_swarm','pb_guard','sk_burst','pb_charge'])SK[k].m=Math.round(SK[k].m*.2*1000)/1000;
// minions never outlive the summoner line (job swap / slot load)
{const _st2=sumTick;sumTick=function(dt){if(P&&JOB[P.job]&&JOB[P.job].cls!=='summon'){if(SUMS.length)SUMS.length=0;return}return _st2(dt)}}

/* v5.39 auto upkeep: keep sprites out, also between fights (QA field test) */
function sumUpkeep(){if(!P||P.dead||JOB[P.job].cls!=='summon'||P.chg)return false;const bar=barSkills(),i=bar.indexOf('sm_sprite');if(i<0||!skLv('sm_sprite')||P.scd.sm_sprite>0)return false;const sp=SUMS.filter(q=>!q.big),g=SUMS.find(q=>q.big);
 if(sumPts()+1>sumMax()||(!g&&skLv('pb_guard')>0))return false;if(sp.length&&sumPts()>=sumMax()-1&&Math.min(...sp.map(q=>q.t))>6)return false;const d=skData('sm_sprite');if(P.sp<d.sp+4)return false;useSkill(i);return true}
{const _ah=autoHunt;autoHunt=function(dt){const r=_ah.apply(this,arguments);try{if(P&&P.auto&&!(P.supT>G.t)){P.supT=G.t+.5;sumUpkeep()}}catch(e){}return r}}
