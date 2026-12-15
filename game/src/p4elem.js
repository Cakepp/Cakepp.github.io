/* ---------- v5.22: Elemental line (spec §3) — magician T2 elementalist → T3 circlesage → T4 tetrasov ----------
 * Mechanic "วงธาตุ": each elemental skill stores its element (fire / water / wind / earth) in a slot (3 slots, 4 under
 * ห่อธาตุ). Fusion spends the slots; the effect follows the pair, using the Lv12 element-combo reactions as the core.
 * Three of the same element = that element's strongest spell. Placeholder look until Art. */
Object.assign(SK,{
 el_orb:{n:'ลูกธาตุสลับ',sp:9,cd:2.2,k:'hit',m:2.1,magic:1,mods:[{n:'ลูกคู่',d:'+1 ลูก',shots:1},{n:'ลูกแรง',d:'ดาเมจ +25%',m:1.25}],d:'ยิงลูกธาตุ สลับธาตุทุกครั้ง (ไฟ → น้ำ → ลม → ดิน) · เก็บธาตุ 1 ช่อง'},
 el_wall:{n:'กำแพงดิน',sp:14,cd:8,k:'aoeTarget',m:1.5,r:2,magic:1,el:'earth',elroot:2,mods:[{n:'กำแพงกว้าง',d:'รัศมี +0.8',r:.8},{n:'กำแพงนาน',d:'ตรึง +1 วิ',elroot:1}],d:'ดินผุดล้อมเป้า ตรึงมอน (ไม่ใช่บอส) 2 วิ · เก็บธาตุดิน'},
 el_fuse:{n:'รวมธาตุ',sp:16,cd:3,k:'hit',m:1,magic:1,elfuse:3,mods:[{n:'รวมแรง',d:'ดาเมจ +25%',m:1.25},{n:'รวมกว้าง',d:'รัศมี +0.6',r:.6}],d:'ใช้ 3 ช่องธาตุ ร่ายเวทผสมตามคู่ธาตุ'},
 el_frost:{n:'พายุไฟน้ำแข็ง',sp:20,cd:6,k:'aoeTarget',m:2.5,r:2.5,magic:1,eltwo:1,mods:[{n:'พายุกว้าง',d:'รัศมี +0.8',r:.8},{n:'พายุแรง',d:'ดาเมจ +25%',m:1.25}],d:'พายุไฟและน้ำแข็งถล่มเป้า · เก็บธาตุ 2 ช่อง (ไฟ + น้ำ)'},
 el_wrap:{n:'ห่อธาตุ',sp:12,cd:20,k:'buff',buff:{matk:.08},dur:10,elwrap:1,mods:[{n:'ห่อนาน',d:'+4 วิ',dur:4},{n:'ห่อเต็ม',d:'ได้ธาตุสุ่ม 1 ช่องทันที',elgive:1}],d:'10 วิ วงธาตุมีช่องที่ 4'},
 el_gust:{n:'ลมกรรโชก',sp:14,cd:9,k:'aoeSelf',m:1.3,r:3.6,magic:1,el:'wind',pull:1,mods:[{n:'ลมกว้าง',d:'รัศมี +1',r:1},{n:'ลมแรง',d:'ดาเมจ +25%',m:1.25}],d:'ดูดมอนรอบตัวเข้ามา · เก็บธาตุลม'},
 el_star4:{n:'ดาวสี่ธาตุ',sp:24,cd:8,k:'meteor',m:2.2,r:2,cnt:4,magic:1,mods:[{n:'ดาวกว้าง',d:'รัศมี +0.6',r:.6},{n:'ดาวแรง',d:'ดาเมจ +25%',m:1.25}],d:'อุกกาบาต 4 ลูก ลูกละธาตุ · เก็บธาตุ 1 ช่อง'},
 el_gate:{n:'ประตูธาตุ',sp:20,cd:18,k:'summon',m:.9,r:3,dur:8,magic:1,elgate:1,mods:[{n:'ประตูนาน',d:'+4 วิ',dur:4},{n:'ประตูแรง',d:'ดาเมจ +25%',m:1.25}],d:'เปิดประตูธาตุที่ใช้บ่อยสุดล่าสุด เป็นโซนดาเมจ 8 วิ'},
 el_grand:{n:'รวมธาตุใหญ่',sp:26,cd:10,k:'hit',m:1.35,magic:1,elfuse:3,big:1,mods:[{n:'รวมใหญ่แรง',d:'ดาเมจ +25%',m:1.25},{n:'รวมใหญ่กว้าง',d:'รัศมี +0.8',r:.8}],d:'ใช้ทุกช่องธาตุ (3–4) แรง ×1.35 ต่อช่องที่ 4 เพิ่มอีก'}});
Object.assign(JOB,{
 elementalist:{n:'นักเวทสี่ธาตุ',en:'Elementalist',t:2,c:'#7a6fff',delay:1.0,range:5.5,sk:['el_orb','el_wall','el_fuse'],next:['circlesage'],st:{int:5,dex:3},d:'เก็บธาตุในวงธาตุ ครบ 3 ช่องรวมเป็นเวทผสม'},
 circlesage:{n:'ปราชญ์วงธาตุ',en:'Circle Sage',t:3,c:'#5a4fe0',sk:['el_frost','el_wrap','el_gust'],next:['tetrasov'],st:{int:7,dex:4},d:'พายุสองธาตุ ช่องที่ 4 และลมดูดมอน'},
 tetrasov:{n:'ผู้ครองธาตุทั้งสี่',en:'Tetra Sovereign',t:4,c:'#3f34b8',sk:['el_star4','el_gate','el_grand'],st:{},d:'ดาวสี่ธาตุ ประตูธาตุ และรวมธาตุใหญ่'}});
for(const f of['line','hat','weap','wt','h','hp','sp','proj','magic'])if(JOB.elementalist[f]==null)JOB.elementalist[f]=JOB.magician[f];
for(const k of['circlesage','tetrasov'])for(const f of['line','hat','weap','wt','h','hp','sp','delay','range','proj','magic'])if(JOB[k][f]==null){const p=k==='circlesage'?JOB.elementalist:JOB.circlesage;if(p[f]!=null)JOB[k][f]=p[f]}
{const p=JOB.circlesage,j=JOB.tetrasov;j.hp=(p.hp||1)+.1;j.delay=Math.round((p.delay||1)*.92*100)/100;const st={};for(const a in p.st)st[a]=p.st[a]+3;j.st=st}
if(!JOB.magician.next.includes('elementalist'))JOB.magician.next.push('elementalist');
JOB.elementalist.par='magician';JOB.circlesage.par='elementalist';JOB.tetrasov.par='circlesage';
for(const k of['elementalist','circlesage','tetrasov'])for(const s of JOB[k].sk)if(SKT[s]==null||JOB[k].t<SKT[s])SKT[s]=JOB[k].t;
JROLE.elementalist='เวทสี่ธาตุ รวมธาตุ';JROLE.circlesage='พายุสองธาตุ ดูดมอน';JROLE.tetrasov='ดาวสี่ธาตุ รวมใหญ่';
const ELJ=new Set(['elementalist','circlesage','tetrasov']);function elOn(){return!!P&&ELJ.has(P.job)}
const ELK=['el_orb','el_wall','el_fuse','el_frost','el_wrap','el_gust','el_star4','el_gate','el_grand'];
for(const k of ELK)if(!SKI[k])SKI[k]=SKICON.framed[k]||skIco(k);
/* ---------- ring ---------- */
const EL4=['fire','water','wind','earth'];
function elCap(){return P.buffs.some(b=>b.k==='el_wrap'&&b.t>0)?4:3}
function elRing(){if(!Array.isArray(P.ering))P.ering=[];return P.ering}
function elPush(e){if(!elOn()||!EL4.includes(e))return;const r=elRing();if(r.length>=elCap()&&P.scd)for(const k in SK)if(SK[k].elfuse&&P.scd[k]>0)P.scd[k]=Math.max(0,P.scd[k]-1);r.push(e);while(r.length>elCap())r.shift();(P.ehist=P.ehist||[]).push(e);if(P.ehist.length>8)P.ehist.shift()}
function elTop(){const c={};for(const e of P.ehist||[])c[e]=(c[e]||0)+1;let b='fire',n=-1;for(const e of EL4)if((c[e]||0)>n){n=c[e]||0;b=e}return b}
/* fusion table: key = sorted pair, or the element itself for three of a kind */
const ELF={
 fire:{n:'อุกกาบาตเพลิง',m:4.2,r:2.6},water:{n:'คลื่นยักษ์',m:3.6,r:3,slow:2},wind:{n:'ทอร์นาโด',m:3.8,r:2.8,pull:1},earth:{n:'แผ่นดินไหว',m:4,r:2.8,root:1.5},
 'fire+water':{n:'ไอน้ำระเบิด',m:3.3,r:2.8},'water+wind':{n:'พายุลูกเห็บ',m:.85,r:2.6,hits:4,slow:1.5},'fire+wind':{n:'ไฟลามทุ่ง',m:2.2,r:3,dot:.5},
 'earth+water':{n:'โคลนดูด',m:2.7,r:2.6,root:1.5},'earth+fire':{n:'ลาวา',m:3,r:2.4,dot:.45},'earth+wind':{n:'พายุทราย',m:2.9,r:3.2,knock:1}};
function elFuseKey(sl){const c={};for(const e of sl)c[e]=(c[e]||0)+1;const ks=Object.keys(c).sort((a,b)=>c[b]-c[a]||EL4.indexOf(a)-EL4.indexOf(b));if(c[ks[0]]>=3)return ks[0];if(ks.length===1)return ks[0];return[ks[0],ks[1]].sort().join('+')}
function elFuse(t,s,k,sl){const key=elFuseKey(sl),f=ELF[key]||ELF.fire,c=t&&!t.dead?t:nearest(6)||P,el=key.split('+')[0],n=sl.length,div=new Set(sl).size;
 const mul=s.mul*f.m*(n>=4?1.35:1)*(div>=3?1.1:1),r=f.r+.5+(s.r||0),o={magic:1,sk:k,el,big:1};banner(f.n,.8);
 const hit=()=>{aoe(c.x,c.y,r,mul/(f.hits||1),{...o,slow:f.slow,knock:f.knock,pull:f.pull});if(f.root)for(const m of inR(c.x,c.y,r))if(!m.boss)m.root=Math.max(m.root||0,f.root)};
 for(let i=0;i<(f.hits||1);i++)later(i*.2,hit);
 if(f.dot){for(let i=1;i<=6;i++)later(i*.5,()=>aoe(c.x,c.y,r,s.mul*f.dot,{...o,big:0,spx:1}))}
 G.shake=Math.max(G.shake,.25);for(const e of new Set(sl))burst(c,EL[e].c,6)}
/* ---------- skill effects ---------- */
function elPay(k,s,t){P.sp-=spCost(s);P.scd[k]=s.cd;if(P.B.cdReset&&R()<P.B.cdReset/100){P.scd[k]=0;txt(P,'รีเซ็ต!','#c9b8ff')}txt(P,SK[k].n,'#c9f3ff');if(t)faceTo(P,t);P.lastCombat=G.t;P.atkA=.2;anim(P,'cast',.2)}
{const _ca=cast;cast=function(k,s,t){if(!ELK.includes(k)||!elOn())return _ca.apply(this,arguments);
 if(s.elfuse){if(elRing().length<s.elfuse){txt(P,'ธาตุยังไม่ครบ','#ffb0b0');return}elPay(k,s,t);const sl=P.ering.slice();P.ering=[];elFuse(t,s,k,sl);return}
 if(k==='el_orb'){elPay(k,s,t);const el=EL4[(P.erot|0)%4];P.erot=((P.erot|0)+1)%4;const c=t&&!t.dead?t:nearest(7);if(!c)return;for(let i=0;i<(s.shots||1);i++)later(i*.12,()=>{if(!c.dead)shoot(P,c,'star',()=>pDmg(c,s.mul,{magic:1,el,sk:k}))});elPush(el);return}
 if(s.eltwo){const r=_ca.call(this,k,{...s,el:'fire',mul:s.mul/2},t);if(t)later(.15,()=>aoe(t.x,t.y,s.r||2.5,s.mul/2,{magic:1,el:'water',sk:k,slow:1}));elPush('fire');elPush('water');return r}
 if(s.elgate){elPay(k,s,t);const el=elTop(),c=t&&!t.dead?t:P;G.totems.push({x:c.x,y:c.y,t:s.dur,iv:.8,tt:0,r:s.r,mul:s.mul,o:{magic:1,el,sk:k}});ring(c.x,c.y,s.r,EL[el].c);elPush(el);return}
 if(k==='el_star4'){elPay(k,s,t);const c=t&&!t.dead?t:P,st=P.erot|0;for(let i=0;i<(s.cnt||4);i++)later(i*.14,()=>{const el=EL4[(st+i)%4],tg=pickOne(inR(c.x,c.y,5))||c,x=tg.x+(R()-.5)*1.2,y=tg.y+(R()-.5)*1.2;G.fx.push({k:'met',x,y,l:.35,m:.35});later(.3,()=>{aoe(x,y,s.r,s.mul,{magic:1,el,sk:k});G.shake=.2})});elPush(EL4[st%4]);P.erot=(st+1)%4;return}
 const r=_ca.apply(this,arguments);
 if(s.elroot&&t)for(const m of inR(t.x,t.y,s.r||2))if(!m.boss)m.root=Math.max(m.root||0,s.elroot);
 if(s.elwrap&&s.elgive)elPush(EL4[(R()*4)|0]);
 if(s.el&&EL4.includes(s.el))elPush(s.el);return r}}
/* ---------- auto ---------- */
{const _as=autoSkills;autoSkills=function(){if(!elOn())return _as.apply(this,arguments);const blk=[],B=(k,c)=>{if(c&&!(P.scd[k]>0)){P.scd[k]=.01;blk.push(k)}};
 const n=elRing().length,cap=elCap(),tg=P.tg,boss=tg&&tg.boss,crowd=tg&&inR(tg.x,tg.y,3).length>=3,wrap=P.buffs.find(b=>b.k==='el_wrap'&&b.t>0),grand=!!skLv('el_grand')&&barSkills().includes('el_grand');
 const fuseOk=n>=3&&!(wrap&&n<4&&wrap.t>1.2);
 B('el_fuse',!(fuseOk&&(!grand||P.scd.el_grand>0)));B('el_grand',!fuseOk);B('el_wrap',!(n<=1&&(boss||crowd)));B('el_gust',!(inR(P.x,P.y,3.6).length>=3||boss&&dist(P,tg)<=3.6+(tg.sc||1)*.4));B('el_gate',!(boss||crowd));B('el_wall',!(crowd||boss||inR(P.x,P.y,2).length>=1));
 if(tg&&!tg.dead&&!P.dead){autoUlt();const bar=barSkills();for(const k of['el_grand','el_fuse','el_wrap','el_star4','el_gate','el_frost','el_gust','el_wall','el_orb']){if(blk.includes(k)||P.scd[k]>0||!skLv(k))continue;const i=bar.indexOf(k);if(i<0)continue;const s=skData(k);if(P.sp<s.sp+4||dist(P,tg)>skRange(s)+1)continue;useSkill(i);for(const q of blk)if(P.scd[q]===.01)P.scd[q]=0;return}}
 try{return _as.apply(this,arguments)}finally{for(const k of blk)if(P.scd[k]===.01)P.scd[k]=0}}}
/* ring pips under the player */
{const _sd=setDraw;setDraw=function(){_sd.apply(this,arguments);try{if(!elOn()||P.dead)return;const r=elRing(),cap=elCap(),sx=SX(P.x,P.y),sy=SY(P.x,P.y)+6,x0=Math.round(sx-cap*3);for(let i=0;i<cap;i++){cx.fillStyle=r[i]?EL[r[i]].c:'#2a1830';cx.fillRect(x0+i*6,sy,4,4)}}catch(e){}}}
/* ---------- ult ---------- */
Object.assign(ULTD,{elementalist:{n:'วงธาตุบรรจบ',col:'#b8b0ff',el:'fire'}});Object.assign(ULT3,{elementalist:{n:'สี่ธาตุสวรรค์',d:8}});ULTM.elementalist=4.5;
{const _u=useUlt;useUlt=function(){const c0=P&&P.ultCd||0,p=ultPath();const r=_u.apply(this,arguments);try{if(p==='elementalist'&&c0<=0&&P.ultCd>0){const m=ULTM.elementalist*(JOB[P.job].t>=4?2.6:JOB[P.job].t>=3?2:1);
 EL4.forEach((el,i)=>later(i*.25,()=>{if(P.dead)return;aoe(P.x,P.y,3.2,m/2.4,{ult:1,magic:1,el});ring(P.x,P.y,3.2,EL[el].c)}));later(1,()=>{P.ering=EL4.slice(0,elCap())})}}catch(e){console.error(e)}return r}}
/* ---------- tier passives / buffs ---------- */
{const SJ={elementalist:[['ps_el1','ใจธาตุ','p',{'matk%':4}],['ps_el2','ลมปราณธาตุ','p',{'sp%':10}],['sb_el','สมาธิธาตุ','s',{matk:.12}],['pb_el','ธงสี่ธาตุ','t',{matk:.08,palDmg:.08}]],
 circlesage:[['ps_cs1','วงธาตุคม','p',{'critD%':10.5}],['ps_cs2','เกราะธาตุ','p',{'hp%':8}],['sb_cs','วงสงบ','s',{matk:.12,dmgRed:.05}],['pb_cs','วงคุ้มกัน','t',{defP:.11,palDR:.11}]],
 tetrasov:[['ps_ts1','อำนาจธาตุ','p',{'matk%':8}],['ps_ts2','ก้าวธาตุ','p',{'move%':8}],['sb_ts','มงกุฎธาตุ','s',{matk:.12,crit:.05}],['pb_ts','ทัพสี่ธาตุ','t',{matk:.09,palDmg:.09}]]},HU={elementalist:160,circlesage:190,tetrasov:220};
 for(const j in SJ){if(P2X[j])continue;const base=P2D[JOB[j].line],t=JOB[j].t;P2X[j]=SJ[j].map((d,i)=>{const[k,n,kd,v]=d,ic=base[i][1],mx=kd==='p'?10:5;P2K.add(k);
  if(kd==='p'){const per={};for(const q in v)per[q]=v[q]/5;return[k,ic,n,kd,l=>p2Txt(Object.fromEntries(Object.keys(per).map(q=>[q,per[q]*psEff(l)]))),per,mx,HU[j],t]}
  return[k,ic,n,kd,f=>p2Txt(Object.fromEntries(Object.keys(v).map(q=>[q,v[q]/1.1*f])),1),f=>Object.fromEntries(Object.keys(v).map(q=>[q,v[q]/1.1*f])),mx,HU[j],t,'']})}}
/* ---------- tree (prefix 'ex') ---------- */
Object.assign(TREE,{elementalist:{px:'ex',b:[
 {n:'ธาตุล่าบอส',en:'Boss Element',a:{ex1a:{n:'หอกธาตุ',sp:16,cd:6,k:'hit',m:3.2,magic:1,el:'fire'},ex1b:{n:'ตาธาตุ',sp:14,cd:20,k:'buff',buff:{crit:.08,matk:.08},dur:12}},p:{n:'ธาตุคม',b:{'matk%':1.5}},c:{n:'ธาตุพิฆาต',d:'เวทผสมใส่บอสแรงขึ้น 40%'}},
 {n:'พายุธาตุ',en:'Element Storm',a:{ex2a:{n:'ระเบิดธาตุ',sp:18,cd:8,k:'aoeSelf',m:1.6,r:2.6,magic:1,el:'wind'},ex2b:{n:'บึงธาตุ',sp:16,cd:10,k:'dot',m:.4,r:2.4,ticks:8,magic:1,el:'water'}},p:{n:'ธาตุกระจาย',b:{'aoe%':1.5}},c:{n:'ธาตุไม่ดับ',d:'รวมธาตุแล้วเหลือธาตุสุดท้ายไว้ 1 ช่อง'}},
 {n:'ธาตุพิทักษ์',en:'Ward Element',a:{ex3a:{n:'น้ำฟื้นฟู',sp:16,cd:12,k:'heal',heal:.18},ex3b:{n:'เกราะดิน',sp:14,cd:18,k:'buff',buff:{def:.15,mdef:.1},dur:12}},p:{n:'กายธาตุ',b:{'hp%':3}},c:{n:'ม่านธาตุ',d:'รวมธาตุแล้วทีมรับดาเมจลด 10% 4 วิ'}}]}});
Object.assign(TRN,{elementalist:{ty:{'Boss Element':'b','Element Storm':'s','Ward Element':'t'},r:[
 [['el_orb','splash','ลูกแรง'],['el_wall','twice','กำแพงกว้าง'],['el_fuse','cleanse','รวมกว้าง']],
 [['el_orb','lance','ลูกคู่'],['el_wall','trail','กำแพงนาน'],['el_fuse','shieldpal','รวมกว้าง']],
 [['el_fuse','burst','รวมแรง'],['el_orb','twice','ลูกคู่'],['el_wall','healzone','กำแพงนาน']]]}});
{const pth='elementalist';TREE[pth].b.forEach((br,i)=>{for(const k in br.a){const s=br.a[k];s.mods=s.mods||[];s.tree=1;SK[k]=s;TSK[k]={pth,b:i};if(s.el&&!NODMG.includes(s.k))SKEL[k]=s.el}});
 const d=TRN[pth];TRTY[pth]=TREE[pth].b.map(br=>d.ty[br.en]);TRSK[pth]={};TRABS[pth]={};
 d.r.forEach((row,ti)=>TREE[pth].b.forEach((br,i)=>{const[k,sh,was]=row[['b','s','t'].indexOf(TRTY[pth][i])],T=ti+2,id=TREE[pth].px+(i+1)+'s'+T,mi=SK[k]?(SK[k].mods||[]).findIndex(m=>m.n===was):-1;
  (TRSK[pth][k]=TRSK[pth][k]||[]).push({id,s:sh,mi,T});if(mi>=0)(TRABS[pth][k]=TRABS[pth][k]||new Set()).add(mi)}));TRF[pth]=.45}
{const _pd2=pDmg;pDmg=function(m,mul,o){if(o&&(o.sk==='el_fuse'||o.sk==='el_grand')&&m&&m.boss&&capOn('elementalist',0))mul*=1.4;return _pd2.apply(this,[m,mul,o])}}
{const _f=elFuse;elFuse=function(t,s,k,sl){_f(t,s,k,sl);try{if(JOB[P.job].t>=4){addBuff('el_shd',{dmgRed:.3},2);P.hp=Math.min(P.mhp,P.hp+Math.round(P.mhp*.08))}if(capOn('elementalist',1)&&sl.length)P.ering=[sl[sl.length-1]];if(capOn('elementalist',2))P.elWard=G.t+4}catch(e){}}}
{const _ah=allyHurt;allyHurt=function(a,d){if(P&&P.elWard>G.t&&capOn('elementalist',2))d=Math.max(1,Math.round(d*.9));return _ah.call(this,a,d)}}
if(!PK.includes('ering'))PK.push('ering','erot');
Object.assign(JDMF,{elementalist:.55,circlesage:1.2,tetrasov:1.22});
JOB.tetrasov.hp=Math.round(JOB.tetrasov.hp*1.15*100)/100;
