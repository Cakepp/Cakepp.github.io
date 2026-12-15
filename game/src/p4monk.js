/* ---------- v5.21: Monk line (spec §4) — acolyte T2 cloudfist → T3 palmmaster → T4 skyfist ----------
 * Mechanic "ลูกพลังจิต": every basic hit +1 orb (max 5). Orb skills spend them either as damage (palm/thunder) or as a
 * heal (breath/bell); the player picks. Not a support job: no ×0.65 boss-HP discount. Placeholder look until Art. */
Object.assign(SK,{
 mk_flurry:{n:'หมัดพันเมฆ',sp:9,cd:3,k:'hit',m:.62,shots:4,magic:1,mods:[{n:'หมัดรัว',d:'+1 หมัด',shots:1},{n:'หมัดหนัก',d:'ดาเมจ +25%',m:1.25}],d:'ต่อยรัว 4 หมัด · ได้ลูกพลังจิต 1 ลูก'},
 mk_palm:{n:'ฝ่ามือคลื่น',sp:12,cd:4,k:'aoeSelf',m:1.1,r:2.4,magic:1,mkdmg:1,mods:[{n:'คลื่นกว้าง',d:'รัศมี +0.8',r:.8},{n:'คลื่นแรง',d:'ดาเมจ +25%',m:1.25}],d:'ใช้ลูกพลังจิตทั้งหมด: คลื่นดาเมจรอบตัว แรงขึ้นตามจำนวนลูก'},
 mk_breath:{n:'ลมหายใจสงบ',sp:12,cd:5,k:'heal',heal:.06,mkheal:1,mods:[{n:'ฮีลมาก',d:'ฮีล +30%',heal:.3},{n:'ฮีลกว้าง',d:'ฮีลเพื่อนไกลขึ้น',far:3}],d:'ใช้ลูกพลังจิตทั้งหมด: ฮีลตัวเองและเพื่อนรอบตัว ตามจำนวนลูก'},
 mk_moon:{n:'เตะวงพระจันทร์',sp:16,cd:5,k:'aoeSelf',m:2.1,r:2.6,magic:1,el:'holy',mods:[{n:'วงกว้าง',d:'รัศมี +0.8',r:.8},{n:'เตะแรง',d:'ดาเมจ +25%',m:1.25}],d:'เตะหมุนวงพระจันทร์รอบตัว'},
 mk_step:{n:'ก้าวลม',sp:10,cd:6,k:'dash',m:1.8,r:1.4,magic:1,mkgive:1,mods:[{n:'ก้าวคู่',d:'ได้ 2 ลูก',mkgive:1},{n:'ก้าวแรง',d:'ดาเมจ +25%',m:1.25}],d:'พุ่งหลบไปหาเป้า · +1 ลูกพลังจิต'},
 mk_iron:{n:'กายเหล็ก',sp:12,cd:18,k:'buff',buff:{dmgRed:.3},dur:6,mods:[{n:'เหล็กนาน',d:'+3 วิ',dur:3},{n:'เหล็กใจ',d:'ได้ลูกเต็มทันที',mkgive:5}],d:'รับดาเมจลด 30% 6 วิ'},
 mk_thunder:{n:'หมัดฟ้าผ่า',sp:20,cd:7,k:'hit',m:7.5,magic:1,el:'holy',big:1,mkneed:5,mods:[{n:'ฟ้าผ่ากว้าง',d:'แตกรอบเป้า',splash:2},{n:'ฟ้าผ่าแรง',d:'ดาเมจ +25%',m:1.25}],d:'ใช้ 5 ลูก: หมัดสายฟ้าลูกเดียวแรงมาก'},
 mk_thousand:{n:'ร่างพันมือ',sp:16,cd:22,k:'buff',buff:{aspd:.15},dur:10,mkx2:1,mods:[{n:'พันมือนาน',d:'+4 วิ',dur:4},{n:'พันมือไว',d:'ความเร็วตี +10%',buff:{aspd:.1}}],d:'10 วิ ตีธรรมดาได้ลูกพลังจิตครั้งละ 2 ลูก'},
 mk_bell:{n:'ระฆังจิต',sp:20,cd:12,k:'heal',heal:.22,mkneed:5,mkbell:1,mods:[{n:'ระฆังดัง',d:'ฮีล +30%',heal:.3},{n:'ระฆังคุ้ม',d:'ทีมรับดาเมจลด 15% 5 วิ',bellDR:.15}],d:'ใช้ 5 ลูก: ฮีลทั้งทีม + ล้างสถานะ'}});
Object.assign(JOB,{
 cloudfist:{n:'นักพรตหมัดเมฆ',en:'Cloudfist Monk',t:2,c:'#f0c060',hp:1.35,delay:.72,range:1.5,sk:['mk_flurry','mk_palm','mk_breath'],next:['palmmaster'],st:{int:4,agi:3,vit:2},d:'หมัดเร็ว เก็บลูกพลังจิต แล้วเลือกใช้เป็นดาเมจหรือฮีล'},
 palmmaster:{n:'ปรมาจารย์ฝ่ามือ',en:'Palm Master',t:3,c:'#d89a3a',hp:1.5,sk:['mk_moon','mk_step','mk_iron'],next:['skyfist'],st:{int:6,agi:4,vit:3},d:'เตะวง ก้าวหลบ และกายเหล็ก'},
 skyfist:{n:'ผู้ตื่นรู้แห่งหมัดฟ้า',en:'Skyfist Ascendant',t:4,c:'#b8782a',sk:['mk_thunder','mk_thousand','mk_bell'],st:{},d:'หมัดฟ้าผ่า ร่างพันมือ และระฆังจิตฮีลทีม'}});
for(const f of['line','hat','weap','wt','h','sp'])if(JOB.cloudfist[f]==null)JOB.cloudfist[f]=JOB.acolyte[f];
for(const k of['palmmaster','skyfist'])for(const f of['line','hat','weap','wt','h','hp','sp','delay','range','proj','magic'])if(JOB[k][f]==null){const p=k==='palmmaster'?JOB.cloudfist:JOB.palmmaster;if(p[f]!=null)JOB[k][f]=p[f]}
{const p=JOB.palmmaster,j=JOB.skyfist;j.hp=(p.hp||1)+.15;j.delay=Math.round((p.delay||1)*.92*100)/100;const st={};for(const a in p.st)st[a]=p.st[a]+3;j.st=st}
if(!JOB.acolyte.next.includes('cloudfist'))JOB.acolyte.next.push('cloudfist');
JOB.cloudfist.par='acolyte';JOB.palmmaster.par='cloudfist';JOB.skyfist.par='palmmaster';
for(const k of['cloudfist','palmmaster','skyfist'])for(const s of JOB[k].sk)if(SKT[s]==null||JOB[k].t<SKT[s])SKT[s]=JOB[k].t;
JROLE.cloudfist='หมัดเร็ว ดาเมจหรือฮีล';JROLE.palmmaster='เตะวง หลบ ทนทาน';JROLE.skyfist='หมัดฟ้าผ่า ฮีลทีม';
const MKJ=new Set(['cloudfist','palmmaster','skyfist']);function mkOn(){return!!P&&MKJ.has(P.job)}
const MKK=['mk_flurry','mk_palm','mk_breath','mk_moon','mk_step','mk_iron','mk_thunder','mk_thousand','mk_bell'];
for(const k of MKK)if(!SKI[k])SKI[k]=SKICON.framed[k]||skIco(k);
/* ---------- orbs ---------- */
function mkOrb(){return P.orb|0}
function mkAdd(n){if(!mkOn())return;const o=mkOrb(),v=Math.min(5,o+(n||1));P.orb=v;if(v===5&&o<5)txt(P,'พลังจิตเต็ม','#ffe08a')}
function mkTake(){const n=mkOrb();P.orb=0;return n}
{const _pd=pDmg;pDmg=function(m,mul,o){const r=_pd.apply(this,arguments);try{if(mkOn()&&o&&o.basic&&o.last!==false&&!(P.orbDT>G.t)){P.orbDT=G.t+.15;mkAdd(P.buffs.some(b=>b.k==='mk_thousand')?2:1)}}catch(e){}return r}}
function mkPals(){return typeof trPals==='function'?trPals():allies.filter(a=>!a.down)}
function mkHealAll(f,far){healP(f);for(const a of mkPals())if(!a.down&&dist(a,P)<6+(far||0)){a.hp=Math.min(a.mhp,a.hp+a.mhp*f*1.2);burst(a,'#ffe08a',6)}}
/* ---------- skill effects ---------- */
{const _ca=cast;cast=function(k,s,t){if(!MKK.includes(k))return _ca.apply(this,arguments);
 if(s.mkneed&&mkOrb()<s.mkneed){txt(P,'ลูกพลังจิตไม่พอ','#ffb0b0');return}
 if(s.mkdmg||s.mkheal||s.mkbell){P.sp-=spCost(s);P.scd[k]=s.cd;if(P.B.cdReset&&R()<P.B.cdReset/100){P.scd[k]=0;txt(P,'รีเซ็ต!','#c9b8ff')}txt(P,SK[k].n,'#c9f3ff');P.lastCombat=G.t;P.atkA=.2;anim(P,'cast',.2);
  const n=mkTake();
  if(s.mkdmg){const r=s.r||2.4,mul=s.mul*(.5+.5*n);aoe(P.x,P.y,r,mul,{magic:1,sk:k,el:s.el});ring(P.x,P.y,r,'#ffe08a');G.shake=Math.max(G.shake,.1+.03*n);return}
  if(s.mkheal){mkHealAll(s.heal*(s.lvm||1)*(.5+.5*n),s.far);G.fx.push({k:'pil',x:P.x,y:P.y,l:.4});return}
  if(s.mkbell){mkHealAll(s.heal*(s.lvm||1),3);P.slow=0;for(const a of mkPals()){a.slow=0;a.invT=Math.max(a.invT||0,G.t+1)}if(s.bellDR)P.mkBell=G.t+5;ring(P.x,P.y,6,'#ffe08a');banner('ระฆังจิต',.8);return}}
 if(s.mkneed)mkTake();
 const r=_ca.apply(this,arguments);if(k==='mk_flurry')mkAdd(1);if(s.mkgive)mkAdd(s.mkgive);return r}}
{const _ah=allyHurt;allyHurt=function(a,d){if(P&&P.mkBell>G.t)d=Math.max(1,Math.round(d*.85));return _ah.call(this,a,d)}}
/* ---------- auto: heal when anyone < 50%, otherwise damage ---------- */
function mkLow(){if(P.hp<P.mhp*.5)return true;for(const a of mkPals())if(!a.down&&a.hp<a.mhp*.5&&dist(a,P)<7)return true;return false}
{const _as=autoSkills;autoSkills=function(){if(!mkOn())return _as.apply(this,arguments);const blk=[],B=(k,c)=>{if(c&&!(P.scd[k]>0)){P.scd[k]=.01;blk.push(k)}};
 const n=mkOrb(),low=mkLow(),tg=P.tg,boss=tg&&tg.boss;
 B('mk_breath',!(low&&n>=2));B('mk_bell',!(low&&n>=5));const crowd=tg&&inR(P.x,P.y,2.6).length>=2;B('mk_palm',!(n>=4&&!low&&(crowd||!mkKnown('mk_thunder')||P.scd.mk_thunder>2.5)));B('mk_thunder',!(n>=5&&!low));B('mk_iron',!(boss||P.hp<P.mhp*.6));B('mk_thousand',!(boss||n<3));
 if(!P.dead){const bar=barSkills();for(const k of['mk_bell','mk_breath','mk_thunder','mk_palm','mk_iron','mk_thousand','mk_moon']){if(blk.includes(k)||P.scd[k]>0||!skLv(k))continue;const i=bar.indexOf(k);if(i<0)continue;const s=skData(k);if(P.sp<s.sp+4)continue;
  if(!['mk_bell','mk_breath','mk_iron','mk_thousand'].includes(k)&&(!tg||tg.dead||dist(P,tg)>(s.r||skRange(s))+.5))continue;useSkill(i);for(const q of blk)if(P.scd[q]===.01)P.scd[q]=0;return}}
 try{return _as.apply(this,arguments)}finally{for(const k of blk)if(P.scd[k]===.01)P.scd[k]=0}}}
function mkKnown(k){return!!skLv(k)&&barSkills().includes(k)}
/* orb pips under the player */
{const _sd=setDraw;setDraw=function(){_sd.apply(this,arguments);try{if(!mkOn()||P.dead)return;const n=mkOrb(),sx=SX(P.x,P.y),sy=SY(P.x,P.y)+6,x0=Math.round(sx-12);for(let i=0;i<5;i++){cx.fillStyle=i<n?'#ffe08a':'#2a1830';cx.fillRect(x0+i*5,sy,3,3)}}catch(e){}}}
/* ---------- ult ---------- */
Object.assign(ULTD,{cloudfist:{n:'หมัดเมฆพันสาย',col:'#ffe08a',el:'holy'}});Object.assign(ULT3,{cloudfist:{n:'ฟ้าตื่นรู้',d:8}});ULTM.cloudfist=4.5;
{const _u=useUlt;useUlt=function(){const c0=P&&P.ultCd||0,p=ultPath();const r=_u.apply(this,arguments);try{if(p==='cloudfist'&&c0<=0&&P.ultCd>0){const m=ULTM.cloudfist*(JOB[P.job].t>=4?2.6:JOB[P.job].t>=3?2:1);
 for(let i=0;i<6;i++)later(i*.15,()=>{if(P.dead)return;aoe(P.x,P.y,2.8,m/3,{ult:1,magic:1,el:'holy'});ring(P.x,P.y,2.8,'#ffe08a')});later(.9,()=>{mkHealAll(.1);P.orb=5})}}catch(e){console.error(e)}return r}}
/* ---------- tier passives / buffs ---------- */
{const SJ={cloudfist:[['ps_cf1','หมัดไว','p',{'aspd%':5}],['ps_cf2','จิตสงบ','p',{'heal%':12}],['sb_cf','ลมปราณ','s',{matk:.12}],['pb_cf','ธงศิษย์วัด','t',{matk:.08,palDmg:.08}]],
 palmmaster:[['ps_pm1','ฝ่ามือหนัก','p',{'critD%':10.5}],['ps_pm2','กายหิน','p',{'hp%':8}],['sb_pm','สมาธิฝ่ามือ','s',{matk:.12,dmgRed:.05}],['pb_pm','วงพิทักษ์','t',{defP:.11,palDR:.11}]],
 skyfist:[['ps_sf1','ฟ้าคำราม','p',{'matk%':8}],['ps_sf2','ใจตื่นรู้','p',{'sp%':10}],['sb_sf','ร่างฟ้า','s',{matk:.12,aspd:.05}],['pb_sf','แสงตื่นรู้','t',{matk:.09,palDmg:.09}]]},HU={cloudfist:160,palmmaster:190,skyfist:220};
 for(const j in SJ){if(P2X[j])continue;const base=P2D[JOB[j].line],t=JOB[j].t;P2X[j]=SJ[j].map((d,i)=>{const[k,n,kd,v]=d,ic=base[i][1],mx=kd==='p'?10:5;P2K.add(k);
  if(kd==='p'){const per={};for(const q in v)per[q]=v[q]/5;return[k,ic,n,kd,l=>p2Txt(Object.fromEntries(Object.keys(per).map(q=>[q,per[q]*psEff(l)]))),per,mx,HU[j],t]}
  return[k,ic,n,kd,f=>p2Txt(Object.fromEntries(Object.keys(v).map(q=>[q,v[q]/1.1*f])),1),f=>Object.fromEntries(Object.keys(v).map(q=>[q,v[q]/1.1*f])),mx,HU[j],t,'']})}}
/* ---------- tree (prefix 'mo') ---------- */
Object.assign(TREE,{cloudfist:{px:'mo',b:[
 {n:'หมัดล่าบอส',en:'Boss Fist',a:{mo1a:{n:'หมัดเจาะจุด',sp:16,cd:6,k:'hit',m:3.2,magic:1},mo1b:{n:'จิตจดจ่อ',sp:14,cd:20,k:'buff',buff:{crit:.08,matk:.08},dur:12}},p:{n:'หมัดคม',b:{'matk%':1.5}},c:{n:'หมัดเทพ',d:'หมัดฟ้าผ่าและฝ่ามือคลื่นใส่บอสแรงขึ้น 40%'}},
 {n:'พายุหมัด',en:'Fist Storm',a:{mo2a:{n:'หมุนหมัด',sp:18,cd:8,k:'aoeSelf',m:1.6,r:2.4,magic:1},mo2b:{n:'วงปราณ',sp:16,cd:10,k:'dot',m:.4,r:2.4,ticks:8,magic:1,el:'holy'}},p:{n:'หมัดกวาด',b:{'aoe%':1.5}},c:{n:'จิตไหลเวียน',d:'ใช้ลูกพลังจิตแล้วได้คืน 1 ลูก'}},
 {n:'หมัดพิทักษ์',en:'Guardian Fist',a:{mo3a:{n:'ปราณฟื้นฟู',sp:16,cd:12,k:'heal',heal:.18},mo3b:{n:'ผนังปราณ',sp:14,cd:18,k:'buff',buff:{def:.15,mdef:.1},dur:12}},p:{n:'กายปราณ',b:{'hp%':3}},c:{n:'ใจเมตตา',d:'ฮีลจากลูกพลังจิตแรงขึ้น 25%'}}]}});
Object.assign(TRN,{cloudfist:{ty:{'Boss Fist':'b','Fist Storm':'s','Guardian Fist':'t'},r:[
 [['mk_flurry','splash','หมัดหนัก'],['mk_palm','twice','คลื่นกว้าง'],['mk_breath','cleanse','ฮีลกว้าง']],
 [['mk_flurry','lance','หมัดรัว'],['mk_palm','trail','คลื่นแรง'],['mk_breath','shieldpal','ฮีลมาก']],
 [['mk_palm','burst','คลื่นแรง'],['mk_flurry','twice','หมัดรัว'],['mk_breath','healzone','ฮีลมาก']]]}});
{const pth='cloudfist';TREE[pth].b.forEach((br,i)=>{for(const k in br.a){const s=br.a[k];s.mods=s.mods||[];s.tree=1;SK[k]=s;TSK[k]={pth,b:i};if(s.el&&!NODMG.includes(s.k))SKEL[k]=s.el}});
 const d=TRN[pth];TRTY[pth]=TREE[pth].b.map(br=>d.ty[br.en]);TRSK[pth]={};TRABS[pth]={};
 d.r.forEach((row,ti)=>TREE[pth].b.forEach((br,i)=>{const[k,sh,was]=row[['b','s','t'].indexOf(TRTY[pth][i])],T=ti+2,id=TREE[pth].px+(i+1)+'s'+T,mi=SK[k]?(SK[k].mods||[]).findIndex(m=>m.n===was):-1;
  (TRSK[pth][k]=TRSK[pth][k]||[]).push({id,s:sh,mi,T});if(mi>=0)(TRABS[pth][k]=TRABS[pth][k]||new Set()).add(mi)}));TRF[pth]=.45}
{const _pd2=pDmg;pDmg=function(m,mul,o){if(o&&(o.sk==='mk_thunder'||o.sk==='mk_palm')&&m&&m.boss&&capOn('cloudfist',0))mul*=1.4;return _pd2.apply(this,[m,mul,o])}}
{const _t=mkTake;mkTake=function(){const n=_t();try{if(n>0&&capOn('cloudfist',1))P.orb=1}catch(e){}return n}}
{const _h=mkHealAll;mkHealAll=function(f,far){return _h(f*(capOn('cloudfist',2)?1.25:1),far)}}
if(!PK.includes('orb'))PK.push('orb');
Object.assign(JOB_VSB,{palmmaster:50,skyfist:50});
