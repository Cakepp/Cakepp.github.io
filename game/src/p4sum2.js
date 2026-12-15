/* ---------- v5.23: Summoner T3–4 (spec §7) ----------
 * A: spritekeeper → spritequeen (T3) → spriteemperor (T4)   B: pactbinder → pactfusion (T3) → starwarden (T4)
 * Also: summoner skills now pay SP and set cooldowns (the old cast wrapper skipped base cast), and T2 paths get an ult. */
/* --- fix: SUMK skills skipped SP cost / cooldown --- */
{const _ca=cast;cast=function(k,s,t){if(SUMK.has(k)&&P){P.sp-=spCost(s);P.scd[k]=s.cd;if(P.B.cdReset&&R()<P.B.cdReset/100){P.scd[k]=0;txt(P,'รีเซ็ต!','#c9b8ff')}txt(P,SK[k].n,'#c9f3ff');if(t)faceTo(P,t)}return _ca.apply(this,arguments)}}
Object.assign(SK,{
 sq_nest:{n:'รังภูต',sp:22,cd:18,k:'summon',m:.12,dur:15,magic:1,el:'wind',sqnest:3,mods:[{n:'รังนาน',d:'+5 วิ',dur:5},{n:'รังถี่',d:'เกิดภูตทุก 2 วิ',sqnest:-1}],d:'วางรังภูต เกิดภูตตัวเล็กทุก 3 วิ นาน 15 วิ'},
 sq_storm:{n:'พายุภูต',sp:20,cd:7,k:'aoeTarget',m:2.3,r:2.6,magic:1,el:'wind',sqstorm:.5,mods:[{n:'พายุกว้าง',d:'รัศมี +0.8',r:.8},{n:'พายุแรง',d:'ดาเมจ +25%',m:1.25}],d:'พายุภูตถล่มเป้า ภูตทุกตัวปล่อยลมรอบตัวด้วย'},
 sq_silver:{n:'ภูตเงิน',sp:14,cd:30,k:'summon',m:.1,dur:30,magic:1,el:'wind',sqsilver:1,mods:[{n:'เงินนาน',d:'+15 วิ',dur:15},{n:'เงินหนา',d:'ทองดรอปเพิ่มอีก',gold:1}],d:'เรียกภูตเงิน 1 ตัว มอนที่ตายใกล้ภูตเงินดรอปทองเพิ่ม'},
 se_giant:{n:'ภูตยักษ์',sp:26,cd:16,k:'summon',m:1,dur:20,magic:1,el:'wind',segiant:1.3,mods:[{n:'ยักษ์นาน',d:'+8 วิ',dur:8},{n:'ยักษ์แรง',d:'แรง ×1.3 → ×1.6',segiant:.3}],d:'รวมภูตตัวเล็ก (3 ตัวขึ้นไป) เป็นภูตยักษ์ตัวเดียว แรงรวม ×1.3'},
 se_rain:{n:'ฝนภูต',sp:24,cd:9,k:'meteor',m:1.1,r:1.6,cnt:8,magic:1,el:'wind',mods:[{n:'ฝนหนัก',d:'+3 ลูก',cnt:3},{n:'ฝนแรง',d:'ดาเมจ +25%',m:1.25}],d:'ภูตตกเป็นฝน 8 ลูกรอบเป้า'},
 se_crown:{n:'มงกุฎภูต',sp:18,cd:30,k:'buff',buff:{matk:.1},dur:20,secrown:2,mods:[{n:'มงกุฎนาน',d:'+10 วิ',dur:10},{n:'มงกุฎใหญ่',d:'แต้ม +3 แทน +2',secrown:1}],d:'20 วิ แต้มอัญเชิญสูงสุด +2'},
 pf_fuse:{n:'รวมร่าง',sp:20,cd:30,k:'buff',buff:{matk:.3,def:.3,dmgRed:.2,aspd:.15},dur:15,pffuse:1,mods:[{n:'รวมนาน',d:'+5 วิ',dur:5},{n:'รวมแกร่ง',d:'ลดดาเมจเพิ่ม 10%',buff:{dmgRed:.1}}],d:'รวมร่างกับผู้พิทักษ์ 15 วิ: แกร่งขึ้น ตีธรรมดากระแทกรอบเป้า'},
 pf_claw:{n:'กรงเล็บพันธะ',sp:18,cd:6,k:'hit',m:4.4,magic:1,el:'earth',mods:[{n:'เล็บกว้าง',d:'แตกรอบเป้า',splash:1.6},{n:'เล็บแรง',d:'ดาเมจ +25%',m:1.25}],d:'ฟันกรงเล็บพันธะใส่เป้าแรงมาก'},
 pf_shield:{n:'โล่พันธะ',sp:14,cd:16,k:'buff',buff:{dmgRed:.25},dur:8,pfshield:.25,mods:[{n:'โล่นาน',d:'+4 วิ',dur:4},{n:'โล่ฟื้น',d:'ผู้พิทักษ์ฟื้นเพิ่ม 20%',pfshield:.2}],d:'8 วิ รับดาเมจลด 25% · ผู้พิทักษ์ฟื้น 25%'},
 sw_star:{n:'ผู้พิทักษ์ดาว',sp:30,cd:20,k:'summon',m:.26,magic:1,el:'holy',swstar:1,mods:[{n:'ดาวแกร่ง',d:'HP +30%',ghp:.3},{n:'ดาวแรง',d:'ดาเมจ +25%',m:1.25}],d:'เรียก/ยกระดับผู้พิทักษ์เป็นร่างดาว ใหญ่ขึ้น HP ×1.5 แรง ×1.4'},
 sw_roar:{n:'คำรามพันธะ',sp:20,cd:12,k:'aoeSelf',m:2,r:3.2,magic:1,el:'earth',swroar:1.5,mods:[{n:'คำรามนาน',d:'ตรึง +1 วิ',swroar:1},{n:'คำรามแรง',d:'ดาเมจ +25%',m:1.25}],d:'ผู้พิทักษ์คำราม ตรึงบอส 1.5 วิ (มอนอื่น 2.5 วิ) บอสรับดาเมจเพิ่ม 4 วิ'},
 sw_eternal:{n:'พันธะนิรันดร์',sp:16,cd:45,k:'buff',buff:{def:.1},dur:30,sweternal:5,mods:[{n:'ปกป้องนาน',d:'+2 วิ',sweternal:2},{n:'ฟื้นแรง',d:'ฟื้น HP 40% แทน 25%',swheal:.15}],d:'30 วิ ถ้าจะตาย ผู้พิทักษ์ปกป้องแทน 5 วิ (ลดดาเมจ 90%)'}});
Object.assign(JOB,{
 spritequeen:{n:'ราชินีภูต',en:'Sprite Queen',t:3,cls:'summon',c:'#5ac0f0',sk:['sq_nest','sq_storm','sq_silver'],next:['spriteemperor'],st:{int:7,dex:3},d:'รังภูต พายุภูต และภูตเงินเพิ่มดรอป'},
 spriteemperor:{n:'จักรพรรดิภูต',en:'Sprite Emperor',t:4,cls:'summon',c:'#3a98d8',sk:['se_giant','se_rain','se_crown'],st:{},d:'ภูตยักษ์ ฝนภูต และมงกุฎเพิ่มแต้ม'},
 pactfusion:{n:'ผู้รวมร่างพันธะ',en:'Pact Fusion',t:3,cls:'summon',c:'#b08850',sk:['pf_fuse','pf_claw','pf_shield'],next:['starwarden'],st:{int:6,vit:4},d:'รวมร่างกับผู้พิทักษ์ กรงเล็บ และโล่พันธะ'},
 starwarden:{n:'ผู้ผูกพันธะดาว',en:'Starpact Warden',t:4,cls:'summon',c:'#8a6a3a',sk:['sw_star','sw_roar','sw_eternal'],st:{},d:'ผู้พิทักษ์ดาว คำรามตรึงบอส และพันธะนิรันดร์'}});
for(const[k,p]of[['spritequeen','spritekeeper'],['pactfusion','pactbinder'],['spriteemperor','spritequeen'],['starwarden','pactfusion']])for(const f of['line','hat','weap','wt','h','hp','sp','delay','range','proj','magic'])if(JOB[k][f]==null&&JOB[p][f]!=null)JOB[k][f]=JOB[p][f];
for(const[j,p]of[['spriteemperor','spritequeen'],['starwarden','pactfusion']]){const P_=JOB[p],J=JOB[j];J.hp=(P_.hp||1)+.1;J.delay=Math.round((P_.delay||1)*.92*100)/100;const st={};for(const a in P_.st)st[a]=P_.st[a]+3;J.st=st}
JOB.spritekeeper.next=['spritequeen'];JOB.pactbinder.next=['pactfusion'];
JOB.spritequeen.par='spritekeeper';JOB.spriteemperor.par='spritequeen';JOB.pactfusion.par='pactbinder';JOB.starwarden.par='pactfusion';
for(const k of['spritequeen','spriteemperor','pactfusion','starwarden'])for(const s of JOB[k].sk)if(SKT[s]==null||JOB[k].t<SKT[s])SKT[s]=JOB[k].t;
JROLE.spritequeen='รังภูต ฝูงไม่หมด';JROLE.spriteemperor='ภูตยักษ์ ฝนภูต';JROLE.pactfusion='รวมร่าง สู้ระยะใกล้';JROLE.starwarden='ผู้พิทักษ์ดาว ตรึงบอส';
const SM2K=['sq_nest','sq_storm','sq_silver','se_giant','se_rain','se_crown','pf_fuse','pf_claw','pf_shield','sw_star','sw_roar','sw_eternal'];
for(const k of SM2K)if(!SKI[k])SKI[k]=SKICON.framed[k]||skIco(k);
function smGuard(){return SUMS.find(q=>q.big&&!q.giant)}
function smPay(k,s,t){P.sp-=spCost(s);P.scd[k]=s.cd;if(P.B.cdReset&&R()<P.B.cdReset/100){P.scd[k]=0;txt(P,'รีเซ็ต!','#c9b8ff')}txt(P,SK[k].n,'#c9f3ff');if(t)faceTo(P,t);P.lastCombat=G.t;P.atkA=.2;anim(P,'cast',.2)}
/* crown: +points while active */
{const _m=sumMax;sumMax=function(){return _m()+(P&&P.crownT>G.t?(P.crownV||2):0)}}
/* ---------- skill effects ---------- */
{const _ca=cast;cast=function(k,s,t){if(!SM2K.includes(k))return _ca.apply(this,arguments);
 if(s.sqnest){smPay(k,s,t);const c=t&&!t.dead?t:P;G.sqNest={x:(c.x+P.x)/2,y:(c.y+P.y)/2,t:G.t+s.dur,iv:Math.max(1,s.sqnest),nx:G.t+.3,s:{mul:s.mul,dur:12,el:'wind'},k};burst(G.sqNest,'#9fe8ff',12);return}
 if(s.sqsilver){smPay(k,s,t);const d=sumMake('sprite',k,s,P.x+.6,P.y-.6);d.silver=1+(s.gold||0);d.name='ภูตเงิน';return}
 if(s.segiant){const sp=SUMS.filter(q=>!q.big);if(sp.length<3){txt(P,'ภูตไม่พอ','#ffb0b0');return}smPay(k,s,t);let mul=0,x=0,y=0;for(const q of sp){mul+=q.mul;x+=q.x;y+=q.y}SUMS.splice(0,SUMS.length,...SUMS.filter(q=>q.big));
  const d=sumMake('sprite',k,{...s,mul:0},x/sp.length,y/sp.length);Object.assign(d,{mul:mul*s.segiant,pts:Math.min(4,sp.length),giant:1,sc:1.4,r:2,iv:.8,mhp:Math.round(P.mhp*.9),t:s.dur,name:'ภูตยักษ์'});d.hp=d.mhp;banner('ภูตยักษ์!',.8);G.shake=.2;return}
 if(s.secrown){P.crownT=G.t+s.dur;P.crownV=s.secrown;return _ca.apply(this,arguments)}
 if(s.pffuse){const g=smGuard();if(!g){txt(P,'ไม่มีผู้พิทักษ์','#ffb0b0');return}smPay(k,s,t);const fr=g.hp/g.mhp;SUMS.splice(SUMS.indexOf(g),1);addBuff(k,s.buff,s.dur);P.pfT=G.t+s.dur;burst(P,'#e0c49a',16);banner('รวมร่าง!',.8);
  later(s.dur,()=>{if(!P||P.dead||JOB[P.job].cls!=='summon')return;const d=sumMake('guard','pb_guard',SK.pb_guard,P.x+.8,P.y+.8);d.hp=Math.max(1,Math.round(d.mhp*fr))});return}
 if(s.swstar){smPay(k,s,t);let g=smGuard();if(!g)g=sumMake('guard','pb_guard',SK.pb_guard,P.x+.8,P.y+.8);if(!g.star){g.star=1;g.mhp=Math.round(g.mhp*1.5*(1+(s.ghp||0)));g.mul*=1.4;g.sc*=1.15;g.el='holy';g.name='ผู้พิทักษ์ดาว'}g.mul=Math.max(g.mul,s.mul*1.4);g.hp=g.mhp;burst(g,'#fff3a0',14);return}
 if(s.swroar){smPay(k,s,t);const g=smGuard(),c=g||P,r=s.r||3.2;aoe(c.x,c.y,r,s.mul,{magic:1,el:s.el,sk:k});ring(c.x,c.y,r,'#e0c49a');G.shake=.25;for(const m of inR(c.x,c.y,r)){m.root=Math.max(m.root||0,m.boss?s.swroar:s.swroar+1);if(m.boss)m.vuln=Math.max(m.vuln||0,4)}return}
 if(s.sweternal){smPay(k,s,t);addBuff(k,s.buff,s.dur);P.swEt=G.t+s.dur;P.swEtD=s.sweternal;P.swEtH=.25+(s.swheal||0);return}
 const r=_ca.apply(this,arguments);
 if(s.sqstorm)for(const q of SUMS)if(!q.big){aoe(q.x,q.y,1.4,s.mul*s.sqstorm,{magic:1,el:'wind',sk:k,spx:1})}
 if(s.pfshield){const g=smGuard();if(g){g.hp=Math.min(g.mhp,g.hp+g.mhp*s.pfshield);burst(g,'#8dff9a',8)}}
 return r}}
/* nest spawns, fusion splash, silver drops, eternal pact */
{const _st=setTick;setTick=function(dt){_st.apply(this,arguments);try{const n=G.sqNest;if(!n)return;if(!P||P.dead||n.t<=G.t||JOB[P.job].cls!=='summon'){G.sqNest=null;return}if(G.t>=n.nx){n.nx=G.t+n.iv;sumMake('sprite',n.k,n.s,n.x+(R()-.5),n.y+(R()-.5))}}catch(e){}}}
{const _sd=setDraw;setDraw=function(){_sd.apply(this,arguments);try{const n=G.sqNest;if(!n)return;const sx=SX(n.x,n.y),sy=SY(n.x,n.y);cx.fillStyle='rgba(159,232,255,.35)';cx.beginPath();cx.ellipse(sx,sy,10,4,0,0,7);cx.fill();cx.fillStyle='#9fe8ff';cx.fillRect(sx-3,sy-8,6,6)}catch(e){}}}
{const _pd=pDmg;pDmg=function(m,mul,o){const r=_pd.apply(this,arguments);try{if(P&&P.pfT>G.t&&o&&o.basic&&m&&!(P.pfDT>G.t)){P.pfDT=G.t+.2;for(const q of inR(m.x,m.y,1.6))if(q!==m)_pd.call(this,q,.6,{magic:1,el:'earth',sk:'pf_fuse'});ring(m.x,m.y,1.6,'#e0c49a')}}catch(e){}return r}}
{const _k=kill;kill=function(m){const r=_k.apply(this,arguments);try{const sv=SUMS.find(q=>q.silver&&dist(q,m)<6);if(sv&&MT[m.t]){const L=MT[m.t].lv;dropAt(m,'gold',Math.max(1,Math.round(ri(2,5)*L*.6*sv.silver)))}}catch(e){}return r}}
{const _d=die;die=function(){try{const g=SUMS.find(q=>q.big&&q.hp>0);if(P.swEt>G.t&&g){P.swEt=0;P.hp=Math.round(P.mhp*(P.swEtH||.25));addBuff('sw_guard',{dmgRed:.9},P.swEtD||5);g.hp=Math.max(1,Math.round(g.hp*.5));banner('พันธะนิรันดร์!',.9);burst(P,'#fff3a0',18);return}}catch(e){}return _d.apply(this,arguments)}}
/* ---------- auto ---------- */
{const _as=autoSkills;autoSkills=function(){if(!P||JOB[P.job].cls!=='summon'||JOB[P.job].t<3)return _as.apply(this,arguments);const blk=[],B=(k,c)=>{if(c&&!(P.scd[k]>0)){P.scd[k]=.01;blk.push(k)}};
 const tg=P.tg,boss=tg&&tg.boss,crowd=tg&&inR(tg.x,tg.y,3).length>=3,sp=SUMS.filter(q=>!q.big),g=smGuard(),giant=SUMS.some(q=>q.giant);
 B('sq_nest',!(tg&&!G.sqNest));B('sq_silver',SUMS.some(q=>q.silver)||boss);B('se_giant',!(sp.length>=4&&!giant&&(boss||crowd)));B('se_crown',!(tg&&(boss||crowd)));
 B('pf_fuse',!(g&&tg&&(boss||crowd)&&P.hp>P.mhp*.4));B('pf_shield',!(P.hp<P.mhp*.7||g&&g.hp<g.mhp*.5));B('sw_star',!!(g&&g.star&&g.hp>g.mhp*.6));B('sw_roar',!(tg&&(boss||crowd)));B('sw_eternal',!(boss||P.hp<P.mhp*.5));
 if(tg&&!tg.dead&&!P.dead){const bar=barSkills();for(const k of['sw_eternal','sw_star','pf_fuse','se_crown','se_giant','sq_nest','sw_roar','se_rain','sq_storm','pf_claw','pf_shield','sq_silver']){if(blk.includes(k)||P.scd[k]>0||!skLv(k))continue;const i=bar.indexOf(k);if(i<0)continue;const s=skData(k);if(P.sp<s.sp+4)continue;if(['sq_storm','se_rain','pf_claw'].includes(k)&&dist(P,tg)>skRange(s)+1)continue;useSkill(i);for(const q of blk)if(P.scd[q]===.01)P.scd[q]=0;return}}
 try{return _as.apply(this,arguments)}finally{for(const k of blk)if(P.scd[k]===.01)P.scd[k]=0}}}
/* ---------- ults for both summoner paths (T2+) ---------- */
Object.assign(ULTD,{spritekeeper:{n:'ราชาภูตลงมา',col:'#9fe8ff',el:'wind'},pactbinder:{n:'พันธะปฐพี',col:'#e0c49a',el:'earth'}});
Object.assign(ULT3,{spritekeeper:{n:'ราชันภูตทั้งปวง',d:8},pactbinder:{n:'พันธะดาวปฐพี',d:8}});ULTM.spritekeeper=4;ULTM.pactbinder=4;
{const _u=useUlt;useUlt=function(){const c0=P&&P.ultCd||0,p=ultPath();const r=_u.apply(this,arguments);try{if((p==='spritekeeper'||p==='pactbinder')&&c0<=0&&P.ultCd>0){const m=ULTM[p]*(JOB[P.job].t>=4?2.6:JOB[P.job].t>=3?2:1);
 if(p==='spritekeeper'){for(let i=0;i<4;i++){const a=i*1.57;sumMake('sprite','sm_sprite',{...SK.sm_sprite,dur:20},P.x+Math.cos(a),P.y+Math.sin(a))}for(let i=0;i<5;i++)later(i*.15,()=>{aoe(P.x,P.y,3,m/5,{ult:1,magic:1,el:'wind'})})}
 else{let g=smGuard();if(!g)g=sumMake('guard','pb_guard',SK.pb_guard,P.x+.8,P.y+.8);g.hp=g.mhp;for(let i=0;i<3;i++)later(i*.3,()=>{const c=smGuard()||P;aoe(c.x,c.y,3,m/3,{ult:1,magic:1,el:'earth'});G.shake=.3})}}}catch(e){console.error(e)}return r}}
/* ---------- tier passives / buffs ---------- */
{const SJ={spritequeen:[['ps_sq1','ภูตคล่อง','p',{'summon%':12}],['ps_sq2','ใจราชินี','p',{'matk%':6}],['sb_sq','มงกุฎเล็ก','s',{matk:.12}],['pb_sq','ฝูงคุ้มกัน','t',{matk:.09,palDmg:.09}]],
 spriteemperor:[['ps_se1','ภูตสวรรค์','p',{'summon%':14}],['ps_se2','จิตจักรพรรดิ','p',{'sp%':10}],['sb_se','บัลลังก์ภูต','s',{matk:.12,crit:.05}],['pb_se','ธงจักรพรรดิ','t',{matk:.09,palDmg:.09}]],
 pactfusion:[['ps_pf1','กายผสาน','p',{'hp%':8,'def%':6}],['ps_pf2','พันธะลึก','p',{'summon%':12}],['sb_pf','ร่างพันธะ','s',{dmgRed:.1,matk:.06}],['pb_pf','กำแพงพันธะ','t',{defP:.11,palDR:.11}]],
 starwarden:[['ps_sw1','ดาวพิทักษ์','p',{'summon%':14}],['ps_sw2','กายดาว','p',{'hp%':8}],['sb_sw','โล่ดาว','s',{dmgRed:.1,matk:.08}],['pb_sw','ทัพดาวพันธะ','t',{defP:.11,palDR:.11}]]},HU={spritequeen:190,spriteemperor:220,pactfusion:190,starwarden:220};
 for(const j in SJ){if(P2X[j])continue;const base=P2D[JOB[j].line],t=JOB[j].t;P2X[j]=SJ[j].map((d,i)=>{const[k,n,kd,v]=d,ic=base[i][1],mx=kd==='p'?10:5;P2K.add(k);
  if(kd==='p'){const per={};for(const q in v)per[q]=v[q]/5;return[k,ic,n,kd,l=>p2Txt(Object.fromEntries(Object.keys(per).map(q=>[q,per[q]*psEff(l)]))),per,mx,HU[j],t]}
  return[k,ic,n,kd,f=>p2Txt(Object.fromEntries(Object.keys(v).map(q=>[q,v[q]/1.1*f])),1),f=>Object.fromEntries(Object.keys(v).map(q=>[q,v[q]/1.1*f])),mx,HU[j],t,'']})}}
/* v5.25: summon damage scales by job tier (minions don't get skill-tier multipliers); QA tunes SUMF */
const SUMF={summoner:1.35,spritekeeper:4.2,pactbinder:2.65,spritequeen:5.7,pactfusion:7.2,spriteemperor:6.9,starwarden:17.5};
{const _pd=pDmg;pDmg=function(m,mul,o){if(o&&o.sum&&P&&SUMF[P.job])mul*=SUMF[P.job];return _pd.call(this,m,mul,o)}}
/* v5.27: raw SK entries have m but no mul → NaN minions. Default mul from skData; NaN damage never reaches hp. */
{const _mk=sumMake;sumMake=function(kind,k,s,x,y){if(s&&!(s.mul===s.mul&&s.mul!=null)){const d=typeof skData==='function'&&SK[k]?skData(k):null;s={...s,mul:(d&&d.mul===d.mul&&d.mul!=null)?d.mul:(s.m||.1)}}return _mk.call(this,kind,k,s,x,y)}}
{const _h=hurt;hurt=function(m,x,o){if(!(x===x))return;return _h.apply(this,arguments)}}
