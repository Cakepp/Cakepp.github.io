/* ---------- v5.20: Gun line (spec §5) — ranger T2 cloudgunner → T3 stormslinger → T4 starcannoneer ----------
 * Mechanic "แม็ก 6 นัด + รีโหลด": each basic volley uses 1 round. Empty → 1.2 s reload. Tapping attack inside the
 * green zone of the reload bar finishes it at once and the next volley hits ×1.5; a miss adds 0.4 s. Ammo type
 * (fire / ice / pierce) is picked in town. Placeholder look (bow weapon) until Art delivers the gun set. */
Object.assign(SK,{
 gn_dbl:{n:'ยิงรัวคู่',sp:8,cd:2.4,k:'hit',m:1.5,shots:2,proj:'gun',mods:[{n:'ยิงสาม',d:'+1 นัด',shots:1},{n:'กระสุนหนัก',d:'ดาเมจ +25%',m:1.25}],d:'ยิง 2 นัดติด ไม่ใช้กระสุนในแม็ก'},
 gn_bomb:{n:'ระเบิดมือฟอง',sp:14,cd:5,k:'aoeTarget',m:2.2,r:2.2,el:'water',mods:[{n:'ฟองกว้าง',d:'รัศมี +1',r:1},{n:'ฟองแรง',d:'ดาเมจ +25%',m:1.25}],d:'ขว้างระเบิดฟองใส่เป้า กระแทกวงกว้าง'},
 gn_quick:{n:'รีโหลดเร็ว',sp:8,cd:9,k:'buff',buff:{aspd:.1},dur:4,gnquick:1,mods:[{n:'เติมเร็ว',d:'ความเร็วตี +10% นานขึ้น 2 วิ',dur:2},{n:'นัดแรง',d:'นัดแรกหลังรีโหลด ×1.8',gnboost:.3}],d:'เติมแม็กเต็มทันที นัดถัดไป ×1.5'},
 gn_spray:{n:'กระสุนแยก',sp:16,cd:5,k:'cone',m:2.4,r:4,arc:70,mods:[{n:'แยกกว้าง',d:'มุม +30°',arc:30},{n:'แยกแรง',d:'ดาเมจ +25%',m:1.25}],d:'กระสุนแตกเป็นพัด ยิงโดนทุกตัวข้างหน้า'},
 gn_slide:{n:'ยิงสไลด์',sp:12,cd:7,k:'hit',m:1.3,gnslide:3,mods:[{n:'สไลด์ไกล',d:'ถอยไกลขึ้น 1.5 ช่อง',far:1.5},{n:'สไลด์ยิงหนัก',d:'ดาเมจ +25%',m:1.25}],d:'สไลด์ถอยหลังแล้วยิง 3 นัด (ได้แม็กเต็ม)'},
 gn_eye:{n:'ตาเหยี่ยว',sp:12,cd:16,k:'buff',buff:{critD:.1},dur:8,gneye:5,mods:[{n:'ตาคม',d:'+2 นัด',gneye:2},{n:'ตานาน',d:'+4 วิ',dur:4}],d:'5 นัดถัดไปคริติคอลแน่นอน'},
 gn_cannon:{n:'ปืนใหญ่ดาว',sp:24,cd:9,k:'line',m:5.2,len:12,w:1.6,el:'fire',big:1,gncharge:1,mods:[{n:'ลำแสงยาว',d:'ระยะ +3',len:3},{n:'ชาร์จแรง',d:'ดาเมจ +25%',m:1.25}],d:'ชาร์จ 1 วิ แล้วยิงลำแสงยาวทะลุจอ'},
 gn_turret:{n:'ป้อมเมฆ',sp:20,cd:20,k:'summon',m:.9,r:3.2,dur:10,mods:[{n:'ป้อมนาน',d:'+4 วิ',dur:4},{n:'ป้อมแรง',d:'ดาเมจ +25%',m:1.25}],d:'วางป้อมยิงอัตโนมัติ 10 วิ'},
 gn_storm:{n:'ห่ากระสุน',sp:26,cd:16,k:'hit',m:.7,gnstorm:6,mods:[{n:'ห่ายาว',d:'+3 นัด',gnstorm:3},{n:'ห่าแรง',d:'ดาเมจ +25%',m:1.25}],d:'ยิงทั้งแม็กใน 1 วิ ไม่ต้องรีโหลด'}});
Object.assign(JOB,{
 cloudgunner:{n:'มือปืนเมฆ',en:'Cloud Gunner',t:2,c:'#5a8fd0',delay:.62,range:6,proj:'gun',sk:['gn_dbl','gn_bomb','gn_quick'],next:['stormslinger'],st:{dex:5,agi:3},d:'ปืนยิงเร็ว แม็ก 6 นัด รีโหลดตรงแถบเขียวได้นัดแรง'},
 stormslinger:{n:'มือปืนพายุ',en:'Storm Gunslinger',t:3,c:'#3f6fb8',sk:['gn_spray','gn_slide','gn_eye'],next:['starcannoneer'],st:{dex:7,agi:4},d:'กระสุนแยก สไลด์ยิง และตาเหยี่ยวคริแน่นอน'},
 starcannoneer:{n:'ราชาปืนใหญ่ดาว',en:'Star Cannoneer',t:4,c:'#2a4f9a',sk:['gn_cannon','gn_turret','gn_storm'],st:{},d:'ปืนใหญ่ลำแสง ป้อมเมฆ และห่ากระสุน'}});
for(const f of['line','hat','weap','wt','h','hp','sp'])if(JOB.cloudgunner[f]==null)JOB.cloudgunner[f]=JOB.ranger[f];
for(const k of['stormslinger','starcannoneer'])for(const f of['line','hat','weap','wt','h','hp','sp','delay','range','proj','magic'])if(JOB[k][f]==null){const p=k==='stormslinger'?JOB.cloudgunner:JOB.stormslinger;if(p[f]!=null)JOB[k][f]=p[f]}
{const p=JOB.stormslinger,j=JOB.starcannoneer;j.hp=(p.hp||1)+.1;j.delay=Math.round((p.delay||1)*.92*100)/100;const st={};for(const a in p.st)st[a]=p.st[a]+3;j.st=st}
if(!JOB.ranger.next.includes('cloudgunner'))JOB.ranger.next.push('cloudgunner');
JOB.cloudgunner.par='ranger';JOB.stormslinger.par='cloudgunner';JOB.starcannoneer.par='stormslinger';
for(const k of['cloudgunner','stormslinger','starcannoneer'])for(const s of JOB[k].sk)if(SKT[s]==null||JOB[k].t<SKT[s])SKT[s]=JOB[k].t;
JROLE.cloudgunner='ปืนยิงเร็ว แม็ก+รีโหลด';JROLE.stormslinger='ปืนแยก สไลด์ คริแน่นอน';JROLE.starcannoneer='ปืนใหญ่ลำแสง ป้อม';
const GNJ=new Set(['cloudgunner','stormslinger','starcannoneer']);function gnOn(){return!!P&&GNJ.has(P.job)}
const GNK=['gn_dbl','gn_bomb','gn_quick','gn_spray','gn_slide','gn_eye','gn_cannon','gn_turret','gn_storm'];
for(const k of GNK)if(!SKI[k])SKI[k]=SKICON.framed[k]||skIco(k);
/* ---------- magazine ---------- */
const GN_REL=1.2,GN_G0=.45,GN_G1=.75,GN_AM=[{n:'ไฟ',el:'fire',c:'#ff8a5c'},{n:'น้ำแข็ง',el:'water',c:'#7ab8ff'},{n:'เจาะเกราะ',el:null,c:'#e8e8f0'}];
function gnMax(){return 6+(capOn('cloudgunner',1)?2:0)}
function gnMag(){if(P.gMag==null)P.gMag=gnMax();return P.gMag}
function gnRelOn(){return P.gRel>0}
function gnStartRel(){if(gnRelOn())return;if(P.gQuick){P.gQuick=0;gnFill(1);return}P.gRel=G.t;P.gRelD=GN_REL;P.gTry=0;P.gAuto=R()<.75}
function gnFill(boost){P.gMag=gnMax();P.gRel=0;if(boost){P.gBoost=1;txt(P,'รีโหลดเป๊ะ!','#8dff9a');burst(P,'#8dff9a',6)}}
function gnTap(){if(!gnOn()||!gnRelOn()||P.gTry)return false;P.gTry=1;const e=G.t-P.gRel;if(e>=GN_G0&&e<=GN_G1)gnFill(1);else{P.gRelD+=.4;txt(P,'พลาด!','#ffb0b0')}return true}
{const _b=basic;basic=function(t){if(!gnOn())return _b.apply(this,arguments);if(gnRelOn())return;if(gnMag()<=0){gnStartRel();if(gnRelOn())return}
 P.gMag--;P.gVol=G.t+.45;P.gVB=P.gBoost?1.5+(P.gBoostX||0):1;P.gBoost=0;const r=_b.apply(this,arguments);if(P.gMag<=0)gnStartRel();return r}}
{const _st=setTick;setTick=function(dt){_st.apply(this,arguments);try{if(!gnOn()||!gnRelOn())return;const e=G.t-P.gRel;if(P.auto&&!P.gTry&&P.gAuto&&e>=.6){gnTap();return}if(e>=P.gRelD)gnFill(0)}catch(e){}}}
{const _pd=pDmg;pDmg=function(m,mul,o){if(gnOn()&&o&&o.basic){const am=GN_AM[P.gAm|0]||GN_AM[0];o={...o};if(am.el)o.el=am.el;else mul*=1.1;if(P.gVol>G.t)mul*=P.gVB||1;if(am.el==='water'&&m&&!m.boss)m.slow=Math.max(m.slow||0,1)}
 return _pd.call(this,m,mul,o)}}
/* manual active reload: attack button / Tab while reloading */
document.addEventListener('pointerdown',e=>{try{if(!gnOn()||!gnRelOn())return;const a=e.target.closest&&e.target.closest('#skA');if(a&&gnTap()){e.stopImmediatePropagation();e.preventDefault()}}catch(x){}},true);
document.addEventListener('keydown',e=>{try{if(e.key==='Tab'&&gnOn()&&gnRelOn()&&gnTap()){e.stopImmediatePropagation();e.preventDefault()}}catch(x){}},true);
/* bullet look */
{const _sh=shoot;shoot=function(f,t,kind,cb){_sh.apply(this,arguments);if(kind==='gun'){const p=G.pr[G.pr.length-1];if(p&&p.kind==='gun')p.s=20}}}
function gunProjDraw(p,sx,sy){const c=(GN_AM[P&&P.gAm|0]||GN_AM[0]).c;cx.fillStyle='#fffaf0';cx.fillRect(Math.round(sx-2),Math.round(sy-1),4,2);cx.fillStyle=c;cx.fillRect(Math.round(sx-4),Math.round(sy-1),2,2)}
/* ---------- skill effects ---------- */
{const _ca=cast;cast=function(k,s,t){if(!GNK.includes(k))return _ca.apply(this,arguments);
 if(!(s.gnslide||s.gnstorm||s.gncharge)){const r=_ca.apply(this,arguments);if(s.gnquick){gnFill(1);if(s.gnboost)P.gBoostX=s.gnboost}if(s.gneye){P.fcrit=Math.max(P.fcrit||0,s.gneye|0);txt(P,'ตาเหยี่ยว ×'+(s.gneye|0),'#ffd84a')}return r}
 P.sp-=spCost(s);P.scd[k]=s.cd;if(P.B.cdReset&&R()<P.B.cdReset/100){P.scd[k]=0;txt(P,'รีเซ็ต!','#c9b8ff')}txt(P,SK[k].n,'#c9f3ff');if(t)faceTo(P,t);P.lastCombat=G.t;P.atkA=.2;anim(P,'shoot',.2);const o={sk:k,el:s.el};
 if(s.gnslide){const c=t&&!t.dead?t:nearest(7);if(!c)return;const a=Math.atan2(P.y-c.y,P.x-c.x),d=2.5+(s.far||0);for(let q=d;q>=.5;q-=.5){const nx=P.x+Math.cos(a)*q,ny=P.y+Math.sin(a)*q;if(!blocked(nx,ny)){G.fx.push({k:'ln',x:P.x,y:P.y,x2:nx,y2:ny,l:.2,col:'#bcd8ff'});P.x=nx;P.y=ny;break}}
  for(let i=0;i<(s.gnslide|0);i++)later(.08+i*.1,()=>{const q=c.dead?nearest(7):c;if(q)shoot(P,q,'gun',()=>pDmg(q,s.mul,o))});gnFill(0);return}
 if(s.gnstorm){const n=s.gnstorm|0;P.chan=G.t+1;for(let i=0;i<n;i++)later(i/n,()=>{const c=t&&!t.dead?t:nearest(7);if(c&&!P.dead)shoot(P,c,'gun',()=>{pDmg(c,s.mul*n/6,o);if(R()<.5)for(const m of inR(c.x,c.y,1.2))if(m!==c)pDmg(m,s.mul*n/12,{...o,spx:1})})});return}
 if(s.gncharge){const a=t?Math.atan2(t.y-P.y,t.x-P.x):(P.face>0?-Math.PI/4:Math.PI*3/4);{const dx=P.x+Math.cos(a)*2,dy=P.y+Math.sin(a)*2,x=blocked(dx,dy)?P.x:dx,y=blocked(dx,dy)?P.y:dy,D=2.5;G.ecDecoy={x,y,t:G.t+D,hp:1e9,mhp:1e9,def:0,decoy:1,n:'ป้อมล่อเมฆ'};for(const m of mons)if(!m.dead&&Math.hypot(m.x-x,m.y-y)<12){if(m.boss){m.tauntA=G.ecDecoy;m.tauntT=G.t+D}if(m.foe===P)m.foe=G.ecDecoy}burst({x,y},'#bcd8ff',10)}P.chan=G.t+1;burst(P,'#ffd84a',10);txt(P,'ชาร์จ...','#ffd84a');
  later(1,()=>{if(P.dead)return;const x2=P.x+Math.cos(a)*s.len,y2=P.y+Math.sin(a)*s.len;G.fx.push({k:'beam',x:P.x,y:P.y,x2,y2,w:s.w,l:.4,col:'#ffd84a'});for(const m of mons)if(!m.dead&&segD(m.x,m.y,P.x,P.y,x2,y2)<=s.w/2+m.sc*.3)pDmg(m,s.mul,o);G.shake=.3;G.hs=.05});return}}}
/* ---------- auto ---------- */
{const _as=autoSkills;autoSkills=function(){if(!gnOn())return _as.apply(this,arguments);const blk=[],B=(k,c)=>{if(c&&!(P.scd[k]>0)){P.scd[k]=.01;blk.push(k)}};
 const tg=P.tg,boss=tg&&tg.boss,crowd=tg&&inR(tg.x,tg.y,3).length>=3,near=inR(P.x,P.y,1.8).length;
 B('gn_quick',!(gnRelOn()||gnMag()<=1));B('gn_eye',!(boss||crowd));B('gn_slide',!(near>=1||boss));B('gn_storm',!(boss||crowd));B('gn_turret',!(boss||crowd));
 if(tg&&!tg.dead&&!P.dead){autoUlt();const bar=barSkills();for(const k of['gn_quick','gn_cannon','gn_storm','gn_turret','gn_eye','gn_spray','gn_slide','gn_bomb']){if(blk.includes(k)||P.scd[k]>0||!skLv(k))continue;const i=bar.indexOf(k);if(i<0)continue;const s=skData(k);if(P.sp<s.sp+4||dist(P,tg)>skRange(s)+1)continue;if((k==='gn_spray'||k==='gn_bomb')&&!crowd&&!boss)continue;useSkill(i);for(const q of blk)if(P.scd[q]===.01)P.scd[q]=0;return}}
 try{return _as.apply(this,arguments)}finally{for(const k of blk)if(P.scd[k]===.01)P.scd[k]=0}}}
/* magazine pips + reload bar under the player */
{const _sd=setDraw;setDraw=function(){_sd.apply(this,arguments);try{if(!gnOn()||P.dead)return;const sx=SX(P.x,P.y),sy=SY(P.x,P.y)+5,mx=gnMax(),n=gnMag(),x0=Math.round(sx-mx*2.5);
 if(gnRelOn()){const w=36,bx=Math.round(sx-w/2),e=Math.min(1,(G.t-P.gRel)/P.gRelD);cx.fillStyle='#2a1830';cx.fillRect(bx,sy,w,3);cx.fillStyle='#3fae5a';cx.fillRect(bx+Math.round(w*GN_G0/GN_REL),sy,Math.round(w*(GN_G1-GN_G0)/GN_REL),3);cx.fillStyle='#fffaf0';cx.fillRect(bx+Math.round(w*Math.min(1,(G.t-P.gRel)/GN_REL)),sy-1,1,5)}
 else{const c=(GN_AM[P.gAm|0]||GN_AM[0]).c;for(let i=0;i<mx;i++){cx.fillStyle=i<n?(P.gBoost?'#8dff9a':c):'#2a1830';cx.fillRect(x0+i*5,sy,4,2)}}}catch(e){}}}
/* ammo picker: a chip shown in town only */
{const b=document.createElement('button');b.id='gnAm';b.className='pp';b.style.cssText='position:fixed;left:12px;bottom:190px;z-index:30;display:none;padding:4px 10px;border-radius:12px;font-size:13px';document.body.appendChild(b);
 b.addEventListener('click',()=>{if(!gnOn())return;P.gAm=((P.gAm|0)+1)%3;const a=GN_AM[P.gAm];log('เปลี่ยนกระสุนเป็น '+a.n);gnChip()});
 window.gnChip=function(){const on=gnOn()&&MAP==='town';b.style.display=on?'block':'none';if(on){const a=GN_AM[P.gAm|0];b.textContent='🔫 กระสุน: '+a.n;b.style.borderColor=a.c}};
 const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{gnChip()}catch(e){}return r}}
/* ---------- ult ---------- */
Object.assign(ULTD,{cloudgunner:{n:'ระดมยิงเมฆ',col:'#bcd8ff',el:'wind'}});Object.assign(ULT3,{cloudgunner:{n:'พายุกระสุนดาว',d:8}});ULTM.cloudgunner=4.5;
{const _u=useUlt;useUlt=function(){const c0=P&&P.ultCd||0,p=ultPath();const r=_u.apply(this,arguments);try{if(p==='cloudgunner'&&c0<=0&&P.ultCd>0){const m=ULTM.cloudgunner*(JOB[P.job].t>=4?2.6:JOB[P.job].t>=3?2:1);
 for(let i=0;i<12;i++)later(i*.1,()=>{const L=inR(P.x,P.y,7),c=L[i%Math.max(1,L.length)];if(c){shoot(P,c,'gun',()=>{aoe(c.x,c.y,1.3,m/5,{ult:1,el:'wind'});ring(c.x,c.y,1.3,'#bcd8ff')})}});gnFill(1)}}catch(e){console.error(e)}return r}}
/* ---------- tier passives / buffs ---------- */
{const SJ={cloudgunner:[['ps_cg1','นิ้วไว','p',{'aspd%':5}],['ps_cg2','ตาปืน','p',{'crit%':4}],['sb_cg','ลำกล้องร้อน','s',{aspd:.12}],['pb_cg','ธงมือปืน','t',{atk:.08,palDmg:.08}]],
 stormslinger:[['ps_ss1','กระสุนคม','p',{'critD%':10.5}],['ps_ss2','ก้าวพายุ','p',{'move%':8}],['sb_ss','สมาธิเล็ง','s',{atk:.12}],['pb_ss','พายุคุ้มกัน','t',{defP:.11,palDR:.11}]],
 starcannoneer:[['ps_sc1','ดินปืนดาว','p',{'atk%':8}],['ps_sc2','เกราะปืนใหญ่','p',{'hp%':8}],['sb_sc','ศูนย์เล็งดาว','s',{atk:.12,crit:.05}],['pb_sc','ปืนใหญ่ทัพ','t',{atk:.09,palDmg:.09}]]},HU={cloudgunner:160,stormslinger:190,starcannoneer:220};
 for(const j in SJ){if(P2X[j])continue;const base=P2D[JOB[j].line],t=JOB[j].t;P2X[j]=SJ[j].map((d,i)=>{const[k,n,kd,v]=d,ic=base[i][1],mx=kd==='p'?10:5;P2K.add(k);
  if(kd==='p'){const per={};for(const q in v)per[q]=v[q]/5;return[k,ic,n,kd,l=>p2Txt(Object.fromEntries(Object.keys(per).map(q=>[q,per[q]*psEff(l)]))),per,mx,HU[j],t]}
  return[k,ic,n,kd,f=>p2Txt(Object.fromEntries(Object.keys(v).map(q=>[q,v[q]/1.1*f])),1),f=>Object.fromEntries(Object.keys(v).map(q=>[q,v[q]/1.1*f])),mx,HU[j],t,'']})}}
/* ---------- tree (prefix 'cg') ---------- */
Object.assign(TREE,{cloudgunner:{px:'cg',b:[
 {n:'ปืนล่าบอส',en:'Boss Gun',a:{cg1a:{n:'นัดเจาะจุด',sp:16,cd:6,k:'hit',m:3.2,proj:'gun'},cg1b:{n:'ศูนย์เล็งนิ่ง',sp:14,cd:20,k:'buff',buff:{crit:.08,atk:.08},dur:12}},p:{n:'ลำกล้องยาว',b:{'atk%':1.5}},c:{n:'นัดสังหาร',d:'นัดหลังรีโหลดเป๊ะใส่บอสแรงขึ้นอีก 40%'}},
 {n:'ห่ากระสุน',en:'Bullet Rain',a:{cg2a:{n:'ยิงกวาด',sp:18,cd:8,k:'aoeSelf',m:1.6,r:2.6},cg2b:{n:'ไฟลุกค้าง',sp:16,cd:10,k:'dot',m:.4,r:2.4,ticks:8,el:'fire'}},p:{n:'กระสุนแตก',b:{'aoe%':1.5}},c:{n:'แม็กขยาย',d:'แม็กจุเพิ่มเป็น 8 นัด'}},
 {n:'ปืนคุ้มกัน',en:'Cover Fire',a:{cg3a:{n:'กระสุนฟื้นฟู',sp:16,cd:12,k:'heal',heal:.18},cg3b:{n:'ม่านควัน',sp:14,cd:18,k:'buff',buff:{dodge:.15,def:.08},dur:10}},p:{n:'เสื้อเกราะ',b:{'hp%':3}},c:{n:'ยิงคุ้มกัน',d:'รีโหลดเป๊ะแล้วทีมรับดาเมจลด 10% 4 วิ'}}]}});
Object.assign(TRN,{cloudgunner:{ty:{'Boss Gun':'b','Bullet Rain':'s','Cover Fire':'t'},r:[
 [['gn_dbl','splash','กระสุนหนัก'],['gn_bomb','twice','ฟองกว้าง'],['gn_quick','healzone','เติมเร็ว']],
 [['gn_dbl','lance','ยิงสาม'],['gn_bomb','trail','ฟองแรง'],['gn_quick','shieldpal','นัดแรง']],
 [['gn_dbl','burst','กระสุนหนัก'],['gn_dbl','twice','ยิงสาม'],['gn_bomb','cleanse','ฟองกว้าง']]]}});
{const pth='cloudgunner';TREE[pth].b.forEach((br,i)=>{for(const k in br.a){const s=br.a[k];s.mods=s.mods||[];s.tree=1;SK[k]=s;TSK[k]={pth,b:i};if(s.el&&!NODMG.includes(s.k))SKEL[k]=s.el}});
 const d=TRN[pth];TRTY[pth]=TREE[pth].b.map(br=>d.ty[br.en]);TRSK[pth]={};TRABS[pth]={};
 d.r.forEach((row,ti)=>TREE[pth].b.forEach((br,i)=>{const[k,sh,was]=row[['b','s','t'].indexOf(TRTY[pth][i])],T=ti+2,id=TREE[pth].px+(i+1)+'s'+T,mi=SK[k]?(SK[k].mods||[]).findIndex(m=>m.n===was):-1;
  (TRSK[pth][k]=TRSK[pth][k]||[]).push({id,s:sh,mi,T});if(mi>=0)(TRABS[pth][k]=TRABS[pth][k]||new Set()).add(mi)}));TRF[pth]=.45}
{const _pd2=pDmg;pDmg=function(m,mul,o){if(gnOn()&&o&&o.basic&&m&&m.boss&&P.gVol>G.t&&(P.gVB||1)>1&&capOn('cloudgunner',0))mul*=1.4;return _pd2.apply(this,[m,mul,o])}}
{const _f=gnFill;gnFill=function(b){_f(b);try{if(b&&capOn('cloudgunner',2))P.gnCover=G.t+4}catch(e){}}}
{const _ah=allyHurt;allyHurt=function(a,d){if(P&&P.gnCover>G.t&&capOn('cloudgunner',2))d=Math.max(1,Math.round(d*.9));return _ah.call(this,a,d)}}
if(!PK.includes('gAm'))PK.push('gAm');
Object.assign(JDMF,{cloudgunner:.85,stormslinger:1.38,starcannoneer:1.31});
