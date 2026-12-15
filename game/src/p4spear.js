/* ---------- v5.19: Spear line (spec §2) — swordman T2 galelancer → T3 thrustknight → T4 starlancer ----------
 * Mechanic "จังหวะแทง": every hit +1 stack (max 10), +3% attack speed per stack; 1.5 s without a hit drops them all.
 * Finishers spend every stack. Placeholder look (sword weapon, palette) until Art delivers the spear set. */
Object.assign(SK,{
 sp_tri:{n:'แทงสามจังหวะ',sp:10,cd:3,k:'line',m:1.45,len:3.2,w:1.1,spst:2,mods:[{n:'แทงยาว',d:'ระยะ +1',len:1},{n:'แทงแรง',d:'ดาเมจ +25%',m:1.25}],d:'แทงเป็นแนวสั้น 3 ครั้ง · +2 ชั้นจังหวะแทง'},
 sp_leap:{n:'กระโดดแทง',sp:14,cd:7,k:'hit',m:3,r:1.4,spleap:1,mods:[{n:'กระโดดไกล',d:'ไกลขึ้น 2 ช่อง',far:2},{n:'ลงแรง',d:'ดาเมจ +25%',m:1.25}],d:'กระโดดลงใส่เป้า แทงรอบจุดตก'},
 sp_fin:{n:'แทงทะลวง',sp:16,cd:6,k:'line',m:3.4,len:4.5,w:1.2,spfin:.35,mods:[{n:'ทะลวงลึก',d:'ระยะ +2',len:2},{n:'เก็บจังหวะ',d:'เหลือ 3 ชั้นหลังใช้',spkeep:3}],d:'ท่าปิด: ใช้ชั้นจังหวะแทงทั้งหมด แรง ×0.35 ต่อชั้น'},
 sp_drill:{n:'หอกเกลียวสว่าน',sp:20,cd:7,k:'line',m:1.6,len:7,w:1.4,sphits:4,spst:1,mods:[{n:'สว่านยาว',d:'ระยะ +2',len:2},{n:'สว่านแรง',d:'ดาเมจ +25%',m:1.25}],d:'หอกหมุนพุ่งเป็นแนวยาว ตี 4 ครั้ง'},
 sp_pin:{n:'ตรึงเป้า',sp:16,cd:12,k:'hit',m:4.6,sppin:2,vsb:1.3,mods:[{n:'ตรึงนาน',d:'+1 วิ',sppin:1},{n:'ตรึงแรง',d:'ดาเมจ +25%',m:1.25}],d:'แทงตรึงเป้า (บอส) 2 วิ · ใส่บอสแรง ×1.3'},
 sp_will:{n:'ใจไม่หยุด',sp:12,cd:22,k:'buff',buff:{atk:.08},dur:8,splock:1,mods:[{n:'ใจนาน',d:'+3 วิ',dur:3},{n:'ใจร้อน',d:'ได้ 5 ชั้นทันที',spgive:5}],d:'8 วิ ชั้นจังหวะแทงไม่หาย'},
 sp_sky:{n:'หอกฟ้าถล่ม',sp:22,cd:8,k:'aoeTarget',m:2.3,r:2.4,el:'wind',spleap:1,mods:[{n:'ถล่มกว้าง',d:'รัศมี +0.8',r:.8},{n:'ถล่มแรง',d:'ดาเมจ +25%',m:1.25}],d:'กระโดดสูงแล้วปักหอกลงพื้น กระแทกวงกว้าง'},
 sp_comet:{n:'แทงดาวหาง',sp:22,cd:7,k:'line',m:2.5,len:12,w:1.6,el:'wind',spst:2,mods:[{n:'ดาวหางยาว',d:'ระยะ +3',len:3},{n:'ดาวหางแรง',d:'ดาเมจ +25%',m:1.25}],d:'แทงพุ่งเป็นแนวยาวมาก'},
 sp_hundred:{n:'ร้อยแทง',sp:26,cd:18,k:'hit',m:.34,sphund:15,big:1,mods:[{n:'แทงรัว',d:'+5 ครั้ง',sphund:5},{n:'แทงหนัก',d:'ดาเมจ +25%',m:1.25}],d:'แทงรัว 3 วิ แล้วได้ 10 ชั้นทันที'}});
Object.assign(JOB,{
 galelancer:{n:'นักหอกลมกรด',en:'Gale Lancer',t:2,c:'#3f9fb0',hp:1.45,delay:.9,range:2.2,sk:['sp_tri','sp_leap','sp_fin'],next:['thrustknight'],st:{str:5,agi:3},d:'หอกระยะ 2.2 ตีเร็วขึ้นทุกครั้งที่แทงโดน แล้วปิดด้วยแทงทะลวง'},
 thrustknight:{n:'อัศวินพันแทง',en:'Thousand-Thrust Knight',t:3,c:'#2f7f9a',hp:1.6,sk:['sp_drill','sp_pin','sp_will'],next:['starlancer'],st:{str:7,agi:4},d:'สว่านหอกแนวยาว ตรึงบอส และจังหวะไม่หลุด'},
 starlancer:{n:'ราชันหอกดาวตก',en:'Starfall Lancer',t:4,c:'#1f5f8a',sk:['sp_sky','sp_comet','sp_hundred'],st:{},d:'กระโดดถล่ม แทงดาวหางทะลุจอ และร้อยแทง'}});
for(const f of['line','hat','weap','wt','h','sp'])if(JOB.galelancer[f]==null)JOB.galelancer[f]=JOB.swordman[f];
for(const k of['thrustknight','starlancer'])for(const f of['line','hat','weap','wt','h','hp','sp','delay','range','proj','magic'])if(JOB[k][f]==null){const p=k==='thrustknight'?JOB.galelancer:JOB.thrustknight;if(p[f]!=null)JOB[k][f]=p[f]}
{const p=JOB.thrustknight,j=JOB.starlancer;j.hp=(p.hp||1)+.15;j.delay=Math.round((p.delay||1)*.92*100)/100;const st={};for(const a in p.st)st[a]=p.st[a]+3;j.st=st}
if(!JOB.swordman.next.includes('galelancer'))JOB.swordman.next.push('galelancer');
JOB.galelancer.par='swordman';JOB.thrustknight.par='galelancer';JOB.starlancer.par='thrustknight';
for(const k of['galelancer','thrustknight','starlancer'])for(const s of JOB[k].sk)if(SKT[s]==null||JOB[k].t<SKT[s])SKT[s]=JOB[k].t;
JROLE.galelancer='หอกจังหวะเร็ว';JROLE.thrustknight='หอกแนวยาว ตรึงบอส';JROLE.starlancer='หอกถล่ม แทงทะลุจอ';
const SPJ=new Set(['galelancer','thrustknight','starlancer']);function spOn(){return!!P&&SPJ.has(P.job)}
for(const k of['sp_tri','sp_leap','sp_fin','sp_drill','sp_pin','sp_will','sp_sky','sp_comet','sp_hundred'])if(!SKI[k])SKI[k]=SKICON.framed[k]||skIco(k);
/* ---------- stacks ---------- */
function spSt(){return P.sst|0}
function spAdd(n){if(!spOn())return;const v=Math.min(10,spSt()+(n||1));P.sst=v;P.sstT=G.t;addBuff('sst',{aspd:.03*v},P.sstLock>G.t?Math.max(1.6,P.sstLock-G.t):1.6)}
function spTake(keep){const n=spSt();P.sst=keep|0;P.buffs=P.buffs.filter(b=>b.k!=='sst');if(P.sst)addBuff('sst',{aspd:.03*P.sst},1.6);else derive();return n}
{const _st=setTick;setTick=function(dt){_st.apply(this,arguments);try{if(P&&P.sst&&!(P.sstLock>G.t)&&!P.buffs.some(b=>b.k==='sst'&&b.t>0))P.sst=0}catch(e){}}}
{const _pd=pDmg;pDmg=function(m,mul,o){const r=_pd.apply(this,arguments);try{if(spOn()&&o&&(o.basic||o.sk)&&!o.spx&&!(P.sstDT>G.t)){P.sstDT=G.t+.12;spAdd(1)}}catch(e){}return r}}
function spLineHit(len,w,mul,o,ang){const a=ang!=null?ang:P.tg?Math.atan2(P.tg.y-P.y,P.tg.x-P.x):(P.face>0?0:Math.PI),X=P.x+Math.cos(a)*len,Y=P.y+Math.sin(a)*len;G.fx.push({k:'beam',x:P.x,y:P.y,x2:X,y2:Y,w,l:.18,col:'#bfefff'});let n=0;for(const m of mons)if(!m.dead&&segD(m.x,m.y,P.x,P.y,X,Y)<=w/2+m.sc*.3){pDmg(m,mul,o);n++}return n}
/* ---------- skill effects ---------- */
const SPK=new Set(['sp_tri','sp_leap','sp_fin','sp_drill','sp_pin','sp_will','sp_sky','sp_comet','sp_hundred']);
{const _ca=cast;cast=function(k,s,t){if(!SPK.has(k)||!(s.splock||s.sphund||s.spleap||s.spfin||s.sppin||s.k==='line'))return _ca.apply(this,arguments);P.sp-=spCost(s);P.scd[k]=s.cd;if(P.B.cdReset&&R()<P.B.cdReset/100){P.scd[k]=0;txt(P,'รีเซ็ต!','#c9b8ff')}txt(P,SK[k].n,'#c9f3ff');if(t)faceTo(P,t);P.atkA=.2;P.lastCombat=G.t;anim(P,'atk',.2);const tg=t||P.tg,o={sk:k,el:s.el};
 if(s.splock){P.sstLock=G.t+(s.dur||8);addBuff(k,s.buff||{},s.dur||8);if(s.spgive)spAdd(s.spgive);else if(spSt())spAdd(0);ring(P.x,P.y,2,'#bfefff');return}
 if(s.sphund){const c=tg&&!tg.dead?tg:nearest(3);if(!c)return;const n=s.sphund|0;P.chan=G.t+3;for(let i=0;i<n;i++)later(i*3/n,()=>{const q=c.dead?nearest(2.5):c;if(q&&!P.dead){pDmg(q,s.mul,{...o,spx:1});G.fx.push({k:'ln',x:P.x,y:P.y,x2:q.x,y2:q.y,l:.08,col:'#bfefff'})}});later(3,()=>{P.sst=0;spAdd(10);banner('จังหวะเต็ม!',.8)});return}
 if(s.spleap){const c=tg&&!tg.dead?tg:nearest(6+(s.far||0));if(!c)return;if(dist(P,c)<=6+(s.far||0)&&losOk(P,c)){const a=Math.atan2(P.y-c.y,P.x-c.x),nx=c.x+Math.cos(a)*.8,ny=c.y+Math.sin(a)*.8;if(!blocked(nx,ny)){G.fx.push({k:'ln',x:P.x,y:P.y,x2:nx,y2:ny,l:.2,col:'#bfefff'});P.x=nx;P.y=ny}}
  const r=s.r||1.4;aoe(c.x,c.y,r,s.mul,o);ring(c.x,c.y,r,'#bfefff');G.shake=Math.max(G.shake,.15);return}
 if(s.spfin){const n=spTake(s.spkeep||0),mul=s.mul*s.spfin*Math.max(1,n);spLineHit(s.len,s.w,mul,{...o,spx:1});if(n>=10)banner('แทงทะลวง ×'+n,.8);burst(P,'#bfefff',6+n);return}
 if(s.sppin){if(!tg||tg.dead)return;pDmg(tg,s.mul*(tg.boss?(s.vsb||1):1),o);tg.root=Math.max(tg.root||0,s.sppin);txt(tg,'ตรึง!','#bfefff');return}
 if(s.k==='line'){const h=s.sphits||(k==='sp_tri'?3:1);for(let i=0;i<h;i++)later(i*.1,()=>{if(!P.dead)spLineHit(s.len,s.w,s.mul,{...o,spx:i>0?1:0})});if(s.spst)spAdd(s.spst);return}
 return _ca.apply(this,arguments)}}
/* ---------- auto ---------- */
{const _as=autoSkills;autoSkills=function(){if(!spOn())return _as.apply(this,arguments);const blk=[],B=(k,c)=>{if(c&&!(P.scd[k]>0)){P.scd[k]=.01;blk.push(k)}};
 const n=spSt(),tg=P.tg,boss=tg&&tg.boss,bf=P.buffs.find(b=>b.k==='sst'),ending=bf&&bf.t<.5&&!(P.sstLock>G.t);
 B('sp_fin',!(n>=10||n>=6&&ending));B('sp_will',!(boss||n>=7));B('sp_pin',!boss);B('sp_hundred',!(boss||tg&&inR(tg.x,tg.y,2.5).length>=3));
 if(tg&&!tg.dead&&!P.dead){autoUlt();const bar=barSkills();for(const k of['sp_fin','sp_hundred','sp_comet','sp_sky','sp_drill','sp_pin','sp_will']){if(blk.includes(k)||P.scd[k]>0||!skLv(k))continue;const i=bar.indexOf(k);if(i<0)continue;const s=skData(k);if(P.sp<s.sp+4||dist(P,tg)>skRange(s)+1)continue;useSkill(i);for(const q of blk)if(P.scd[q]===.01)P.scd[q]=0;return}}
 try{return _as.apply(this,arguments)}finally{for(const k of blk)if(P.scd[k]===.01)P.scd[k]=0}}}
/* stack pips under the player */
{const _sd=setDraw;setDraw=function(){_sd.apply(this,arguments);try{if(!spOn()||P.dead)return;const n=spSt();const sx=SX(P.x,P.y),sy=SY(P.x,P.y)+5,x0=Math.round(sx-25);for(let i=0;i<10;i++){cx.fillStyle=i<n?(P.sstLock>G.t?'#ffd84a':'#bfefff'):'#2a1830';cx.fillRect(x0+i*5,sy,4,2)}}catch(e){}}}
/* ---------- ult ---------- */
Object.assign(ULTD,{galelancer:{n:'พายุหอก',col:'#bfefff',el:'wind'}});Object.assign(ULT3,{galelancer:{n:'พายุพันหอก',d:8}});ULTM.galelancer=4.5;
{const _u=useUlt;useUlt=function(){const c0=P&&P.ultCd||0,p=ultPath();const r=_u.apply(this,arguments);try{if(p==='galelancer'&&c0<=0&&P.ultCd>0){const m=ULTM.galelancer*(JOB[P.job].t>=4?2.6:JOB[P.job].t>=3?2:1);for(let i=0;i<8;i++)later(i*.1,()=>spLineHit(7,1.4,m/4,{ult:1,el:'wind',spx:1},i*Math.PI/4));spAdd(10)}}catch(e){console.error(e)}return r}}
/* ---------- tier passives / buffs ---------- */
{const SJ={galelancer:[['ps_gl1x','หอกไว','p',{'aspd%':5}],['ps_gl2x','กายหอก','p',{'hp%':8}],['sb_glx','ลมหอก','s',{aspd:.12}],['pb_glx','ธงหอก','t',{defP:.08,palDmg:.08}]],
 thrustknight:[['ps_tk1','ปลายหอกคม','p',{'critD%':10.5}],['ps_tk2','เกราะอัศวิน','p',{'def%':8}],['sb_tk','สมาธิแทง','s',{atk:.12}],['pb_tk','กำแพงหอก','t',{defP:.11,palDR:.11}]],
 starlancer:[['ps_sl1','ดาวหาง','p',{'atk%':8}],['ps_sl2','ลมดาว','p',{'move%':8}],['sb_sl','ดาวนำทาง','s',{atk:.12,aspd:.05}],['pb_sl','ทัพดาวตก','t',{atk:.09,palDmg:.09}]]},HU={galelancer:160,thrustknight:190,starlancer:220};
 for(const j in SJ){if(P2X[j])continue;const base=P2D[JOB[j].line],t=JOB[j].t;P2X[j]=SJ[j].map((d,i)=>{const[k,n,kd,v]=d,ic=base[i][1],mx=kd==='p'?10:5;P2K.add(k);
  if(kd==='p'){const per={};for(const q in v)per[q]=v[q]/5;return[k,ic,n,kd,l=>p2Txt(Object.fromEntries(Object.keys(per).map(q=>[q,per[q]*psEff(l)]))),per,mx,HU[j],t]}
  return[k,ic,n,kd,f=>p2Txt(Object.fromEntries(Object.keys(v).map(q=>[q,v[q]/1.1*f])),1),f=>Object.fromEntries(Object.keys(v).map(q=>[q,v[q]/1.1*f])),mx,HU[j],t,'']})}}
/* ---------- tree (prefix 'gx') ---------- */
Object.assign(TREE,{galelancer:{px:'gx',b:[
 {n:'หอกล่าบอส',en:'Boss Spear',a:{gx1a:{n:'แทงจุดอ่อน',sp:16,cd:6,k:'hit',m:3.2},gx1b:{n:'ตาหอก',sp:14,cd:20,k:'buff',buff:{crit:.08,atk:.08},dur:12}},p:{n:'หอกคม',b:{'atk%':1.5}},c:{n:'ทะลวงหัวใจ',d:'แทงทะลวงใส่บอสแรงขึ้น 40%'}},
 {n:'พายุหอก',en:'Spear Storm',a:{gx2a:{n:'กวาดหอก',sp:18,cd:8,k:'aoeSelf',m:1.6,r:2.4,el:'wind'},gx2b:{n:'ลมหอกค้าง',sp:16,cd:10,k:'dot',m:.4,r:2.4,ticks:8,el:'wind'}},p:{n:'หอกกวาด',b:{'aoe%':1.5}},c:{n:'จังหวะไม่สิ้นสุด',d:'ชั้นจังหวะแทงหายช้าลงเป็น 3 วิ'}},
 {n:'หอกพิทักษ์',en:'Guard Spear',a:{gx3a:{n:'หอกฟื้นแรง',sp:16,cd:12,k:'heal',heal:.18},gx3b:{n:'กำแพงหอก',sp:14,cd:18,k:'buff',buff:{def:.15,mdef:.1},dur:12}},p:{n:'กายเหล็ก',b:{'hp%':3}},c:{n:'ธงรบ',d:'ชั้นจังหวะ 10 ชั้น ทีมรับดาเมจลด 10%'}}]}});
Object.assign(TRN,{galelancer:{ty:{'Boss Spear':'b','Spear Storm':'s','Guard Spear':'t'},r:[
 [['sp_fin','splash','ทะลวงลึก'],['sp_tri','twice','แทงยาว'],['sp_leap','healzone','กระโดดไกล']],
 [['sp_tri','lance','แทงแรง'],['sp_leap','twice','ลงแรง'],['sp_fin','shieldpal','เก็บจังหวะ']],
 [['sp_leap','splash','ลงแรง'],['sp_fin','trail','ทะลวงลึก'],['sp_tri','cleanse','แทงยาว']]]}});
{const pth='galelancer';TREE[pth].b.forEach((br,i)=>{for(const k in br.a){const s=br.a[k];s.mods=s.mods||[];s.tree=1;SK[k]=s;TSK[k]={pth,b:i};if(s.el&&!NODMG.includes(s.k))SKEL[k]=s.el}});
 const d=TRN[pth];TRTY[pth]=TREE[pth].b.map(br=>d.ty[br.en]);TRSK[pth]={};TRABS[pth]={};
 d.r.forEach((row,ti)=>TREE[pth].b.forEach((br,i)=>{const[k,sh,was]=row[['b','s','t'].indexOf(TRTY[pth][i])],T=ti+2,id=TREE[pth].px+(i+1)+'s'+T,mi=SK[k]?(SK[k].mods||[]).findIndex(m=>m.n===was):-1;
  (TRSK[pth][k]=TRSK[pth][k]||[]).push({id,s:sh,mi,T});if(mi>=0)(TRABS[pth][k]=TRABS[pth][k]||new Set()).add(mi)}));TRF[pth]=.45}
{const _pd2=pDmg;pDmg=function(m,mul,o){if(o&&o.sk==='sp_fin'&&m&&m.boss&&capOn('galelancer',0))mul*=1.4;return _pd2.apply(this,[m,mul,o])}}
{const _a=spAdd;spAdd=function(n){_a(n);try{if(capOn('galelancer',1)&&!(P.sstLock>G.t)){const b=P.buffs.find(x=>x.k==='sst');if(b)b.t=3}if(capOn('galelancer',2)&&spSt()>=10)P.spBanner=G.t+1.6}catch(e){}}}
{const _ah=allyHurt;allyHurt=function(a,d){if(P&&P.spBanner>G.t&&capOn('galelancer',2))d=Math.max(1,Math.round(d*.9));return _ah.call(this,a,d)}}
if(!PK.includes('sst'))PK.push('sst');
Object.assign(JDMF,{thrustknight:1.24,starlancer:1.16});
