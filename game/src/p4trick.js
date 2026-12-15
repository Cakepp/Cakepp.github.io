/* ---------- v5.18: Trickster line (spec "อาชีพใหม่ 6 สาย" §6) — rogue T2 cardthief → T3 cardmagician → T4 fatedealer ----------
 * Mechanic "มือไพ่": basic hits draw 1 card (max 5). Own deck: 4 suits (cloud/star/moon/drop) × 1–7, separate from tarot.
 * Discarding the best set: single < pair < triple < straight-3 < flush-5; suit majority sets the element. Art: ART_J6 batch28 + SKICON batch35. */
const TK_SU=['cloud','star','moon','drop'],TK_SUN=['เมฆ','ดาว','จันทร์','หยดน้ำ'],TK_EL=['wind','fire','dark','water'],TK_COL=['#bfe8ff','#ffd84a','#c9a6ff','#7ad6ff'];
const TK_KN=['','เดี่ยว','คู่','ตอง','เรียง','ดอกเดียวกัน'],TK_MUL=[0,1,2,3.2,4.2,6];
Object.assign(SK,{
 tc_fan:{n:'ขว้างไพ่พัด',sp:12,cd:3,k:'multi',m:1.15,cnt:3,mods:[{n:'พัดกว้าง',d:'+2 เป้า',cnt:2},{n:'ไพ่คม',d:'ดาเมจ +25%',m:1.25}],d:'ขว้างไพ่ 3 ใบใส่ 3 เป้า · จั่วเพิ่ม 1 ใบ'},
 tc_swap:{n:'สลับมือ',sp:8,cd:6,k:'buff',buff:{},dur:1,tkswap:3,mods:[{n:'มือไว',d:'จั่ว 4 ใบแทน',tkswap:1},{n:'คูลไว',d:'คูลดาวน์ -2 วิ',cd:-2}],d:'ทิ้งไพ่ทั้งมือ จั่วใหม่ 3 ใบ'},
 tc_show:{n:'เปิดไพ่',sp:14,cd:2.5,k:'hit',m:1.6,tkplay:1,mods:[{n:'เปิดแรง',d:'ดาเมจ +25%',m:1.25},{n:'เก็บไพ่',d:'จั่วคืน 1 ใบหลังเปิด',tkback:1}],d:'ทิ้งชุดที่ดีที่สุดในมือ ผลตามชุด · ดอกให้ธาตุ'},
 tc_decoy:{n:'ร่างลวงไพ่',sp:16,cd:10,k:'buff',buff:{dodge:.4},dur:2,tkdecoy:3,mods:[{n:'ลวงนาน',d:'ตัวล่ออยู่ +1.5 วิ',tkdecoy:1.5},{n:'ระเบิดลวง',d:'ตัวล่อระเบิดตอนหายไป',tkboom:1}],d:'กระโดดถอยและทิ้งตัวล่อไพ่ บอสหันไปตีตัวล่อ 3 วิ'},
 tc_bomb:{n:'ไพ่ระเบิด',sp:18,cd:6,k:'hit',m:2.4,r:1.8,tkbomb:2,el:'fire',mods:[{n:'ระเบิดกว้าง',d:'รัศมี +0.7',r:.7},{n:'ระเบิดแรง',d:'ดาเมจ +25%',m:1.25}],d:'ติดไพ่ที่เป้า 2 วิแล้วระเบิดรอบตัวมัน · จั่ว 1 ใบ'},
 tc_cheat:{n:'ไพ่โกง',sp:10,cd:12,k:'buff',buff:{crit:.05},dur:8,tkcheat:2,mods:[{n:'โกงหนัก',d:'+1 ใบ',tkcheat:1},{n:'โกงนาน',d:'บัฟนาน +4 วิ',dur:4}],d:'ไพ่ 2 ใบถัดไปเป็นดอกที่มีในมือมากที่สุด'},
 tc_wheel:{n:'วงไพ่หมุน',sp:20,cd:5,k:'aoeSelf',m:.95,r:2.6,tkwheel:.25,mods:[{n:'วงกว้าง',d:'รัศมี +0.8',r:.8},{n:'หมุนแรง',d:'ดาเมจ +25%',m:1.25}],d:'ไพ่ในมือหมุนรอบตัว 3 รอบ แรงขึ้น 25% ต่อไพ่ในมือ'},
 tc_deal:{n:'แจกไพ่ทีม',sp:24,cd:30,k:'buff',buff:{},dur:15,tkdeal:1,mods:[{n:'แจกนาน',d:'+5 วิ',dur:5},{n:'แจกแรง',d:'ผลบัฟ +30%',tkdeal:.3}],d:'บัฟทั้งทีมตามดอกที่มากสุดในมือ: เมฆ เร็ว · ดาว ATK · จันทร์ คริ · หยดน้ำ ฟื้น HP'},
 tc_allin:{n:'ออลอิน',sp:20,cd:8,k:'hit',m:1.6,tkplay:2,tkall:1,big:1,mods:[{n:'เดิมพันสูง',d:'ดาเมจ +25%',m:1.25},{n:'ถอนทุน',d:'จั่วคืน 2 ใบ',tkback:2}],d:'ทิ้งชุดที่ดีที่สุด ×2 แต่ไพ่ในมือหายหมด'}});
Object.assign(JOB,{
 cardthief:{n:'โจรไพ่',en:'Card Trickster',t:2,weap:'shur',wt:'shur',c:'#b0485a',h:'#3a2a40',range:4.5,proj:'card',delay:.78,sk:['tc_fan','tc_swap','tc_show'],next:['cardmagician'],st:{dex:4,luk:5},d:'ขว้างไพ่ระยะกลาง เก็บไพ่เข้ามือแล้วเปิดเป็นชุด'},
 cardmagician:{n:'นักมายากลไพ่',en:'Card Illusionist',t:3,c:'#8a3a6a',sk:['tc_decoy','tc_bomb','tc_cheat'],next:['fatedealer'],st:{dex:6,luk:7},d:'ตัวล่อไพ่ ไพ่ระเบิด และโกงดอกไพ่'},
 fatedealer:{n:'เจ้ามือแห่งโชคชะตา',en:'Fate Dealer',t:4,c:'#5a2a5a',sk:['tc_wheel','tc_deal','tc_allin'],st:{},d:'วงไพ่หมุนตามไพ่ในมือ แจกไพ่บัฟทีม และออลอิน'}});
for(const f of['line','hat','hp','sp'])if(JOB.cardthief[f]==null)JOB.cardthief[f]=JOB.rogue[f];
for(const k of['cardmagician','fatedealer'])for(const f of['line','hat','weap','wt','h','hp','sp','delay','range','proj','magic'])if(JOB[k][f]==null){const p=k==='cardmagician'?JOB.cardthief:JOB.cardmagician;if(p[f]!=null)JOB[k][f]=p[f]}
{const p=JOB.cardmagician,j=JOB.fatedealer;j.hp=(p.hp||1)+.15;j.delay=Math.round((p.delay||1)*.92*100)/100;const st={};for(const a in p.st)st[a]=p.st[a]+3;j.st=st;JOB.cardmagician.hp=(JOB.cardthief.hp||1.15)}
if(!JOB.rogue.next.includes('cardthief'))JOB.rogue.next.push('cardthief');
JOB.cardthief.par='rogue';JOB.cardmagician.par='cardthief';JOB.fatedealer.par='cardmagician';
for(const k of['cardthief','cardmagician','fatedealer'])for(const s of JOB[k].sk)if(SKT[s]==null||JOB[k].t<SKT[s])SKT[s]=JOB[k].t;
JROLE.cardthief='ไพ่ระยะกลาง เปิดชุดไพ่';JROLE.cardmagician='ตัวล่อ ไพ่ระเบิด';JROLE.fatedealer='วงไพ่ บัฟทีม ออลอิน';
for(const k of['tc_fan','tc_swap','tc_show','tc_decoy','tc_bomb','tc_cheat','tc_wheel','tc_deal','tc_allin'])if(SKICON.bleed[k])SKI[k]=SKICON.framed[k]||SKICON.bleed[k];
const TKJ=new Set(['cardthief','cardmagician','fatedealer']);
function tkOn(){return!!P&&TKJ.has(P.job)}
/* ---------- the hand ---------- */
function tkHand(){P.hand=P.hand||[];return P.hand}
function tkMajor(h){h=h||tkHand();const c=[0,0,0,0];for(const x of h)c[x.s]++;let b=0;for(let i=1;i<4;i++)if(c[i]>c[b])b=i;return h.length?b:-1}
function tkDraw(n,why){const h=tkHand();let got=0;for(let i=0;i<(n||1);i++){if(h.length>=5)break;let s=R()*4|0;if(P.tkCheat>0){const m=tkMajor();if(m>=0)s=m;P.tkCheat--}h.push({s,n:1+(R()*7|0)});got++}if(got&&P.tkFx!==false)txt(P,'+'+got+' ไพ่','#ffd0f0');return got}
function tkBest(h){h=h||tkHand();if(!h.length)return null;const idx=h.map((_,i)=>i),byN={};h.forEach((x,i)=>(byN[x.n]=byN[x.n]||[]).push(i));
 if(h.length>=5&&h.every(x=>x.s===h[0].s))return{kind:5,use:idx.slice(0,5)};
 for(let n=7;n>=3;n--)if(byN[n]&&byN[n-1]&&byN[n-2])return{kind:4,use:[byN[n][0],byN[n-1][0],byN[n-2][0]]};
 let best=null;for(const n in byN){const L=byN[n];if(L.length>=3&&(!best||best.kind<3||+n>best.n))best={kind:3,use:L.slice(0,3),n:+n}}if(best)return best;
 for(const n in byN){const L=byN[n];if(L.length>=2&&(!best||+n>best.n))best={kind:2,use:L.slice(0,2),n:+n}}if(best)return best;
 let hi=0;h.forEach((x,i)=>{if(x.n>h[hi].n)hi=i});return{kind:1,use:[hi]}}
function tkPlay(t,s,k,x2){const h=tkHand(),b=tkBest(h);if(!b){txt(P,'ไม่มีไพ่ในมือ','#ffb0b0');return 0}const cards=b.use.map(i=>h[i]),sum=cards.reduce((a,c)=>a+c.n,0),su=tkMajor(cards),el=TK_EL[su],col=TK_COL[su];
 P.hand=s.tkall?[]:h.filter((_,i)=>!b.use.includes(i));const mul=s.mul*TK_MUL[b.kind]*(1+sum/28)*(x2||1),o={el,sk:k,col};const c=t&&!t.dead?t:nearest(6);
 banner(TK_KN[b.kind]+(b.kind>=4?'!':'')+' '+TK_SUN[su],.9);
 if(c){if(b.kind<=2){pDmg(c,mul,o);burst(c,col,8+b.kind*4)}
  else if(b.kind===3){aoe(c.x,c.y,1.6,mul,o);ring(c.x,c.y,1.6,col)}
  else if(b.kind===4){const a=Math.atan2(c.y-P.y,c.x-P.x),X=P.x+Math.cos(a)*7,Y=P.y+Math.sin(a)*7;G.fx.push({k:'beam',x:P.x,y:P.y,x2:X,y2:Y,w:1.2,l:.35,col});for(const m of mons)if(!m.dead&&segD(m.x,m.y,P.x,P.y,X,Y)<=.6+m.sc*.3)pDmg(m,mul,o)}
  else{aoe(c.x,c.y,2.8,mul,{...o,big:1});ring(c.x,c.y,2.8,col);for(const m of inR(c.x,c.y,2.8))applySt(m,el);G.shake=.3}}
 if(s.tkback)tkDraw(s.tkback);return b.kind}
/* ---------- draw on basic hits ---------- */
{const _pd=pDmg;pDmg=function(m,mul,o){const r=_pd.apply(this,arguments);try{if(tkOn()&&o&&o.basic&&!(P.tkDrT>G.t)){P.tkDrT=G.t+.18;P.tkFx=false;tkDraw(1);P.tkFx=true}}catch(e){}return r}}
/* ---------- skill effects ---------- */
const TKK=new Set(['tc_swap','tc_show','tc_decoy','tc_bomb','tc_cheat','tc_wheel','tc_deal','tc_allin']);
{const _ca=cast;cast=function(k,s,t){if(k==='tc_fan'){const r=_ca.apply(this,arguments);tkDraw(1);return r}if(!TKK.has(k)||!(s.tkswap||s.tkplay||s.tkbomb||s.tkdecoy||s.tkcheat||s.tkwheel||s.tkdeal))return _ca.apply(this,arguments);P.sp-=spCost(s);P.scd[k]=s.cd;if(P.B.cdReset&&R()<P.B.cdReset/100){P.scd[k]=0;txt(P,'รีเซ็ต!','#c9b8ff')}txt(P,SK[k].n,'#c9f3ff');if(t)faceTo(P,t);P.atkA=.2;P.lastCombat=G.t;anim(P,'cast',.2);
 if(s.tkswap){const n=tkHand().length;P.hand=[];tkDraw(s.tkswap);burst(P,'#ffd0f0',6+n);return}
 if(s.tkplay){tkPlay(t||P.tg,s,k,s.tkplay);return}
 if(s.tkbomb){const tg=t||P.tg;if(!tg)return;tkDraw(1);const r=s.r||1.8;G.fx.push({k:'ln',x:P.x,y:P.y,x2:tg.x,y2:tg.y,l:.15,col:'#ff8a5c'});tg.tkBomb=G.t+s.tkbomb;later(s.tkbomb,()=>{const x=tg.x,y=tg.y;aoe(x,y,r,s.mul,{el:'fire',sk:k});ring(x,y,r,'#ff8a5c');burst({x,y},'#ffb36b',14);G.shake=Math.max(G.shake,.15)});return}
 if(s.tkdecoy){const tg=t||P.tg||nearest(6),x=P.x,y=P.y;G.ecDecoy={x,y,t:G.t+s.tkdecoy,hp:1e9,mhp:1e9,def:0,decoy:1,n:'ตัวล่อไพ่',tk:1,boom:s.tkboom?s.mul||1.5:0};for(const m of mons)if(!m.dead&&Math.hypot(m.x-x,m.y-y)<12){if(m.boss){m.tauntA=G.ecDecoy;m.tauntT=G.t+s.tkdecoy}if(m.foe===P)m.foe=G.ecDecoy}
  if(tg){const a=Math.atan2(P.y-tg.y,P.x-tg.x),nx=P.x+Math.cos(a)*2.5,ny=P.y+Math.sin(a)*2.5;if(!blocked(nx,ny)){P.x=nx;P.y=ny}}addBuff(k,s.buff||{dodge:.4},s.dur||2);burst({x,y},'#ffd0f0',12);return}
 if(s.tkcheat){P.tkCheat=(s.tkcheat|0);addBuff(k,s.buff||{},s.dur||8);txt(P,'โกง!','#ffd84a');return}
 if(s.tkwheel){const n=tkHand().length,tot=s.mul*(1+s.tkwheel*n),r=s.r||2.6;for(let i=0;i<3;i++)later(i*.25,()=>{aoe(P.x,P.y,r,tot/3,{sk:k,el:TK_EL[Math.max(0,tkMajor())]});ring(P.x,P.y,r,TK_COL[Math.max(0,tkMajor())])});return}
 if(s.tkdeal){const su=Math.max(0,tkMajor()),f=s.tkdeal||1,B=[{move:.15*f,aspd:.1*f,palDmg:.05*f},{atk:.12*f,matk:.12*f,palDmg:.12*f},{crit:.08*f,palDmg:.08*f},{regen:.015*f,palReg:.015*f,palDR:.05*f}][su];addBuff(k,B,s.dur||15);for(const a of allies)if(!a.down)burst(a,TK_COL[su],6);banner('แจกไพ่'+TK_SUN[su],.9);return}}}
/* decoy that explodes when it ends (mod) */
{const _st=setTick;setTick=function(dt){_st.apply(this,arguments);try{const d=G.ecDecoy;if(d&&d.tk&&d.t<=G.t){if(d.boom){aoe(d.x,d.y,2,d.boom,{sk:'tc_decoy'});ring(d.x,d.y,2,'#ffd0f0')}G.ecDecoy=null}}catch(e){}}}
/* ---------- auto: play the mechanic ---------- */
{const _as=autoSkills;autoSkills=function(){if(!tkOn())return _as.apply(this,arguments);const blk=[],B=(k,c)=>{if(c&&!(P.scd[k]>0)){P.scd[k]=.01;blk.push(k)}};
 const h=tkHand(),b=tkBest(h),kd=b?b.kind:0,tg=P.tg,boss=tg&&tg.boss,crowd=tg&&inR(tg.x,tg.y,3).length>=3;
 B('tc_show',!(kd>=3||kd===2&&h.length>=4||h.length>=5));B('tc_allin',!(kd>=4||kd>=3&&boss));
 B('tc_swap',!(h.length>=5&&kd<=1));B('tc_wheel',!(h.length>=3&&(crowd||boss)));B('tc_cheat',!(h.length>=2&&h.length<=4));B('tc_deal',!(tg&&h.length>=2));B('tc_decoy',!(boss&&dist(P,tg)<4||P.hp<P.mhp*.45));
 try{return _as.apply(this,arguments)}finally{for(const k of blk)if(P.scd[k]===.01)P.scd[k]=0}}}
/* ---------- hand HUD over the player + card projectile ---------- */
let TKSPR=null;function tkSpr(){if(TKSPR)return TKSPR;TKSPR={};try{const H=ART_J6.HUD;for(const k in H)if(/^(card_|suit_|proj_card)/.test(k))TKSPR[k]=spr(H[k].rows,H[k].pal)}catch(e){}return TKSPR}
{const _sd=setDraw;setDraw=function(){_sd.apply(this,arguments);try{if(!tkOn()||P.dead)return;const h=tkHand();if(!h.length)return;const S=tkSpr(),sx=SX(P.x,P.y),sy=SY(P.x,P.y)-38,w=9,x0=Math.round(sx-(h.length*w)/2);
 const b=tkBest(h),use=new Set(b&&b.kind>=2?b.use:[]);h.forEach((c,i)=>{const im=S['card_'+TK_SU[c.s]+'_'+c.n];const y=sy-(use.has(i)?2:0);if(im)cx.drawImage(im,x0+i*w,y);else{cx.fillStyle='#fffaf0';cx.fillRect(x0+i*w,y,8,10);cx.fillStyle=TK_COL[c.s];cx.fillRect(x0+i*w+2,y+3,4,4)}})}catch(e){}}}
function cardProjDraw(p,sx,sy){const S=tkSpr(),im=S['proj_card_'+((G.t*12|0)%4)];if(im)cx.drawImage(im,Math.round(sx-im.width/2),Math.round(sy-im.height/2));else{cx.fillStyle='#fffaf0';cx.fillRect(sx-2,sy-3,4,6)}}
{const _t1=t1Frames;t1Frames=function(job){const fr=_t1.apply(this,arguments);if(fr&&TKJ.has(job))fr.act='shoot';return fr}}
/* ---------- mini-ult / T3 ult ---------- */
Object.assign(ULTD,{cardthief:{n:'ฝนไพ่',col:'#ff9ad5',el:'wind'}});Object.assign(ULT3,{cardthief:{n:'สำรับโชคชะตา',d:8}});ULTM.cardthief=3.5;
{const _u=useUlt;useUlt=function(){const c0=P&&P.ultCd||0,p=ultPath();const r=_u.apply(this,arguments);try{if(p==='cardthief'&&c0<=0&&P.ultCd>0){const m=ULTM.cardthief*(JOB[P.job].t>=4?2.6:JOB[P.job].t>=3?2:1);const L=inR(P.x,P.y,6).slice(0,12);
 L.forEach((q,i)=>later(i*.08,()=>{if(!q.dead)shoot(P,q,'card',()=>pDmg(q,m*(L.length<3?2:1),{ult:1,el:'wind',col:'#ff9ad5'}))}));P.hand=[];tkDraw(5)}}catch(e){console.error(e)}return r}}
/* ---------- tier passives / buffs (P2 rows) so every tier's SP has somewhere to go ---------- */
{const SJ={cardthief:[['ps_ct1','มือไพ่ไว','p',{'aspd%':5}],['ps_ct2','ไพ่คม','p',{'critD%':10.5}],['sb_ct','สับไพ่','s',{aspd:.12}],['pb_ct','ไพ่นำโชค','t',{atk:.09,palDmg:.09}]],
 cardmagician:[['ps_cm1','มายากล','p',{'el_fire%':8}],['ps_cm2','ตาไว','p',{crit:5}],['sb_cm2','ม่านไพ่','s',{dodge:.06,crit:.06}],['pb_cm2','ไพ่ปกป้อง','t',{palDR:.1,defP:.06}]],
 fatedealer:[['ps_fd1','เจ้ามือ','p',{'critD%':12}],['ps_fd2','ดวงดี','p',{crit:5}],['sb_fd','โชคชะตา','s',{atk:.12,crit:.04}],['pb_fd','วงไพ่ทีม','t',{atk:.09,matk:.09,palDmg:.09}]]},HU={cardthief:-20,cardmagician:300,fatedealer:280};
 for(const j in SJ){if(P2X[j])continue;const base=P2D[JOB[j].line],t=JOB[j].t;P2X[j]=SJ[j].map((d,i)=>{const[k,n,kd,v]=d,ic=base[i][1],mx=kd==='p'?10:5;P2K.add(k);
  if(kd==='p'){const per={};for(const q in v)per[q]=v[q]/5;return[k,ic,n,kd,l=>p2Txt(Object.fromEntries(Object.keys(per).map(q=>[q,per[q]*psEff(l)]))),per,mx,HU[j],t]}
  return[k,ic,n,kd,f=>p2Txt(Object.fromEntries(Object.keys(v).map(q=>[q,v[q]/1.1*f])),1),f=>Object.fromEntries(Object.keys(v).map(q=>[q,v[q]/1.1*f])),mx,HU[j],t,'']})}}
/* ---------- skill tree (T2 path 'cardthief', prefix 'ct'): boss / swarm / team ---------- */
Object.assign(TREE,{cardthief:{px:'ct',b:[
 {n:'ไพ่ตาย',en:'Death Card',a:{ct1a:{n:'ไพ่ปักหัวใจ',sp:16,cd:6,k:'hit',m:3},ct1b:{n:'ตาเซียน',sp:14,cd:20,k:'buff',buff:{crit:.08,atk:.08},dur:12}},p:{n:'เซียนไพ่',b:{'atk%':1.5}},c:{n:'ไพ่ตายตัวจริง',d:'เปิดไพ่ใส่บอสแรงขึ้น 40%'}},
 {n:'พายุไพ่',en:'Card Storm',a:{ct2a:{n:'ห่าไพ่',sp:18,cd:8,k:'aoeTarget',m:1.7,r:2.2,el:'wind'},ct2b:{n:'ไพ่ปักพื้น',sp:16,cd:10,k:'dot',m:.4,r:2.6,ticks:8}},p:{n:'สำรับหนา',b:{'aoe%':1.5}},c:{n:'จั่วไม่หยุด',d:'ตีธรรมดาจั่วไพ่ได้ทุกครั้ง (ไม่มีคูลดาวน์)'}},
 {n:'ไพ่เพื่อน',en:'Friendly Deck',a:{ct3a:{n:'ไพ่ฟื้นใจ',sp:16,cd:12,k:'heal',heal:.18},ct3b:{n:'โล่ไพ่',sp:14,cd:18,k:'buff',buff:{def:.12,mdef:.12},dur:12}},p:{n:'มิตรภาพ',b:{'hp%':3}},c:{n:'แจกไพ่ให้เพื่อน',d:'เปิดชุดตองขึ้นไป ฟื้น HP ทีม 4%'}}]}});
Object.assign(TRN,{cardthief:{ty:{'Death Card':'b','Card Storm':'s','Friendly Deck':'t'},r:[
 [['tc_show','splash','เปิดแรง'],['tc_fan','twice','พัดกว้าง'],['tc_swap','cleanse','มือไว']],
 [['tc_fan','lance','ไพ่คม'],['tc_show','twice','เก็บไพ่'],['tc_show','healzone','เก็บไพ่']],
 [['tc_show','burst','เปิดแรง'],['tc_fan','trail','ไพ่คม'],['tc_swap','shieldpal','คูลไว']]]}});
{const pth='cardthief';TREE[pth].b.forEach((br,i)=>{for(const k in br.a){const s=br.a[k];s.mods=s.mods||[];s.tree=1;SK[k]=s;TSK[k]={pth,b:i};if(s.el&&!NODMG.includes(s.k))SKEL[k]=s.el}});
 const d=TRN[pth];TRTY[pth]=TREE[pth].b.map(br=>d.ty[br.en]);TRSK[pth]={};TRABS[pth]={};
 d.r.forEach((row,ti)=>TREE[pth].b.forEach((br,i)=>{const[k,sh,was]=row[['b','s','t'].indexOf(TRTY[pth][i])],T=ti+2,id=TREE[pth].px+(i+1)+'s'+T,mi=SK[k]?(SK[k].mods||[]).findIndex(m=>m.n===was):-1;
  (TRSK[pth][k]=TRSK[pth][k]||[]).push({id,s:sh,mi,T});if(mi>=0)(TRABS[pth][k]=TRABS[pth][k]||new Set()).add(mi)}));TRF[pth]=.45}
/* capstones */
{const _pd2=pDmg;pDmg=function(m,mul,o){if(o&&o.sk&&(o.sk==='tc_show'||o.sk==='tc_allin')&&m&&m.boss&&capOn('cardthief',0))mul*=1.4;return _pd2.apply(this,[m,mul,o])}}
{const _tp=tkPlay;tkPlay=function(t,s,k,x2){const kd=_tp.apply(this,arguments);try{if(kd>=3&&capOn('cardthief',2)){healP(.04);for(const a of allies)if(!a.down)a.hp=Math.min(a.mhp,a.hp+a.mhp*.04)}}catch(e){}return kd}}
{const _pd3=pDmg;pDmg=function(m,mul,o){const r=_pd3.apply(this,arguments);try{if(tkOn()&&o&&o.basic&&capOn('cardthief',1)&&P.tkDrT>G.t){P.tkDrT=0}}catch(e){}return r}}
/* status line + save */
if(!PK.includes('hand'))PK.push('hand');
{const _ti=initP;initP=function(d){const r=_ti.apply(this,arguments);try{if(!Array.isArray(P.hand))P.hand=[];P.hand=P.hand.filter(c=>c&&c.s>=0&&c.s<4&&c.n>=1&&c.n<=7).slice(0,5)}catch(e){}return r}}
Object.assign(JDMF,{cardmagician:1.33,fatedealer:1.12});
