/* v5.30 boss weapons (GD boss spec 8.1 + 8.2): 34 realm boss weapons, drops with pity, 70% own-line roll on 2-weapon bosses,
 * one real effect each (same effect never stacks: one weapon slot, buffs refresh by key), damage amps share a +15% cap. */
const BW_CAP=.15;
const BWL={sword:'ดาบ',mage:'เวท',ranger:'ธนู',rogue:'โจร',aco:'บวช',trickster:'ไพ่',spear:'หอก',gunner:'ปืน',monk:'สนับมือ',elemental:'คทาธาตุ',summoner:'สมุดอัญเชิญ'};
const BWWT={trickster:'dagger',spear:'great',gunner:'bow',monk:'sword',elemental:'staff',summoner:'staff'};
const BWFX={guard0:'ฮีลเกินกลายเป็นโล่ระฆัง (สูงสุด 10% HP)',king0:'ร่ายสกิลแล้วฝุ่นทองตกจุดเป้า (ทุก 4 วิ)',guard1:'โดนตีแล้วลดดาเมจที่รับ 10% 3 วิ',king1:'ลูกยิงทุกลูกที่ 5 แยกเป็น 3',
 guard2:'สกิลตีใกล้ทิ้งเปลวไฟบนพื้น 2 วิ',king2:'ทุก 15 ฮิต ระเบิดลาวารอบตัว',guard3:'ติดพิษเห็ดสะสม 3 ชั้น',king3:'คริแล้ว 20% ได้ความเร็วตี +15% 2 วิ',guard4:'ร่ายครบ 3 ครั้งเรียกไฟจิ้งจอกไล่เป้า',
 king4:'หลังกลิ้งหลบ ลูกยิงถัดไปทะลุ',guard5:'ฮีลแล้วรากพันมอนรอบตัว 1 วิ',king5:'เวทดินทิ้งรากดาเมจต่อเนื่อง 3 วิ',guard6:'คริติดตราจันทร์ เป้ารับดาเมจ +6% 4 วิ',king6:'ดาเมจ +8% ใส่เป้าที่ HP เกิน 80%',
 guard7:'ฆ่ามอนแล้วหอน ความเร็วตี +10% 5 วิ',king7:'HP ต่ำกว่า 50% ดูดเลือด 3%',guard8:'ดาเมจใส่อันเดด +15%',king8:'ทุก 8 วิ ระฆังสตันมอนธรรมดารอบตัว 0.5 วิ',guard9:'กันฮิตแรกทุก 6 วิ',
 king9:'ใช้สกิลครบ 4 ครั้ง ลำแสงสุริยะตกที่เป้า',guard10:'กลิ้งหลบทิ้งไข่ระเบิดไว้ที่เดิม',king10:'เพื่อนและตัวอัญเชิญได้โล่ปุย 8% HP ทุก 15 วิ'};
for(const k in BWART)if(!BWART[k].effect)BWART[k].effect=BWFX[k]||'';
function bwLine(job){job=job||(P&&P.job);if(!job||!JOB[job])return null;if(TKJ.has(job))return'trickster';if(SPJ.has(job))return'spear';if(GNJ.has(job))return'gunner';if(MKJ.has(job))return'monk';if(ELJ.has(job))return'elemental';
 try{if(jobPath(job).includes('summoner'))return'summoner'}catch(e){}return JOB[job].line||null}
function bwOf(boss){return Object.keys(BWART).filter(k=>BWART[k].boss===boss)}
function bwKey(){const w=P&&P.eq&&P.eq.weapon;return w&&w.bw||null}
function bwHas(k){return bwKey()===k}
function bwRar(n,king){if(king&&n===10&&P.lv>=200)return RAR_RAIN;return n<=3?3:5}
function mkBW(k,n,king){const A=BWART[k],R0=RLM[n],lv=king?R0.k:R0.g,tier=gTier(Math.max(lv,P.lv)),wt=BWWT[A.line]||(WTOK[A.line]||['sword'])[0];
 const it=makeGear(tier,2,'weapon');it.wt=wt;it.base={};for(const s in WB[wt])it.base[s]=s==='crit'?WB[wt][s]:Math.round(WB[wt][s]*TMUL[tier]);delete it.el;setRar(it,bwRar(n,king));it.bw=k;it.n=A.name;return it}
/* drop: kings 1/20 pity 30, guards 1/30 pity 45 (full-reward runs only); 2-weapon boss rolls the player's line 70% */
function bwPick(boss){const L=bwOf(boss);if(L.length<2)return L[0];const me=bwLine(),own=L.filter(k=>BWART[k].line===me),oth=L.filter(k=>BWART[k].line!==me);
 if(own.length&&oth.length)return R()<.7?pickOne(own):pickOne(oth);return pickOne(L)}
function bwGive(k,n,king){const it=mkBW(k,n,king);P.bwGot=P.bwGot||{};P.bwGot[k]=1;if(P.inv.length<40){P.inv.push(it);gearGot(it)}else dropAt(P,'gear',0,it);
 banner('⚔️ อาวุธบอส: '+it.n+'!',2.8);log('ได้อาวุธบอส '+it.n+' ('+(BWL[BWART[k].line]||'')+') · '+BWART[k].effect);burst(P,BWART[k].glow||'#ffd84a',30);return it}
/* realm extras */
const RLM_PAGE=['หน้า 1: ระฆังที่ท่าเรือยังดังเองตอนน้ำขึ้น ซีนอนจดไว้ว่า "เศษไพ่ใบแรกทำให้สนิมกินเวลาเร็วขึ้นสิบเท่า"',
 'หน้า 2: เต่าผาแก่บอกซีนอนว่าปะการังจำเสียงคนได้ เขาจึงเลิกพูดในถ้ำนั้นไปสามวัน',
 'หน้า 3: โอ่งทุกใบในโรงเผามีชื่อเขียนไว้ใต้ก้น ซีนอนไม่กล้าอ่านชื่อใบสุดท้าย',
 'หน้า 4: เถ้าจากป่าเห็ดหวาน ซีนอนเขียนว่ารสชาติเหมือนวันที่เขาทำไพ่หล่นครั้งแรก',
 'หน้า 5: โคมวิญญาณสว่างเฉพาะตอนมีคนคิดถึงบ้าน ศาลจึงไม่เคยมืดเลย',
 'หน้า 6: ต้นไม้ในบึงนับปีด้วยวง แต่คำสาปทำให้มันนับถอยหลัง',
 'หน้า 7: นาฬิกาบนหอตีบอกเวลาที่ยังไม่เกิด ซีนอนตั้งใจฟังแต่ไม่เคยจำได้ทัน',
 'หน้า 8: กุหลาบในสวนร้างหันหน้าตามเงา ไม่ใช่ตามแดด',
 'หน้า 9: ระฆังเหล็กร้าวเพราะพยายามดังพร้อมกันกับระฆังที่ท่าเรือ ทั้งที่อยู่ห่างกันทั้งเกาะ',
 'หน้า 10: ลานสุริยะร้อนแม้ตอนกลางคืน ซีนอนจดว่า "แสงที่ขังไว้นาน ๆ จะกลายเป็นความโกรธ"',
 'หน้า 11: แกะปุยตัวแรกที่เขาเลี้ยงไม่เคยกลัวคำสาป มันแค่นอนทับไพ่ไว้ทั้งสำรับ จนเขาเผลอหลับตามไป'];
const RLM_NPCPOS=[[34.5,38.5],[36.5,36.5],[46.5,35.5],[52.5,39.5],[53.5,45.5],[46.5,49.5],[40.5,49.5],[35.5,48.5],[31.5,40.5],[39.5,35.5],[44.5,39.5]];
function rlNpcPos(i){let[x,y]=RLM_NPCPOS[i];try{if(MAP==='town'&&blocked(x,y))for(let r=1;r<4;r++){let f=0;for(const[dx,dy]of[[r,0],[-r,0],[0,r],[0,-r]])if(!blocked(x+dx,y+dy)){x+=dx;y+=dy;f=1;break}if(f)break}}catch(e){}return[x,y]}
function rlNpcSync(){if(!P||typeof TNPC==='undefined')return;for(let i=TNPC.length-1;i>=0;i--)if(TNPC[i].rlm!=null)TNPC.splice(i,1);const S=P.rlm;if(!S||!S.fc)return;
 RLM.forEach((r,n)=>{if(!S.fc[n])return;const k='rb_king'+n,[x,y]=rlNpcPos(n);if(!MT[k])return;const nm=MT[k].n.replace(/คลั่ง|สาป/g,'').trim();
  TNPC.push({n:nm,rlm:n,mob:k,j:'novice',x,y,ic:'🕊',d:'สัตว์ที่ปลดสาปจาก'+r.n,act:()=>{const p=RLM_PAGE[n];ASKQ.push({t:'🕊 '+nm,b:[['คุย',()=>log('«ขอบคุณที่ปลดสาปให้นะ» · '+(p||''))],['ปิด',()=>{}]]})}})})}
if(typeof drawTNpc==='function'){const _dt=drawTNpc;drawTNpc=function(n){if(n.mob&&MSP[n.mob]){const fr=MSP[n.mob],r=ds(fr[(G.t*3|0)%fr.length],n.x,n.y,n.x>TCX?-1:1,{sc:.55});const near=dist(P,n)<2.3;label(n.n,r.sx,r.sy-2,near?'#8dff9a':'#ffe9a8');return}return _dt.apply(this,arguments)}}
function rlEgg(n){const k='rb_king'+n;if(P.pets.some(p=>p.t===k)){bpAdd(5,'ไข่ซ้ำ');return}P.pets.push({t:k,aff:0,evo:false,stg:0});banner('🥚 ไข่สัตว์เลี้ยง: '+MT[k].n+'!',2.6);log('ฟักไข่ได้สัตว์เลี้ยง '+MT[k].n+' (ปลดสาปแล้ว)')}
{const _rw=rlReward;rlReward=function(c,king){const n=c.n,S=rlS(),fc0=S.fc&&S.fc[n];const r=_rw.apply(this,arguments);try{if(!c.full)return r;const boss=(king?'king':'guard')+n;
  if(bwOf(boss).length&&rlPity((king?'bwk':'bwg')+n,king?1/20:1/30,king?30:45)){const k=bwPick(boss);if(k)bwGive(k,n,king)}
  if(king&&rlPity('egg'+n,.02,40))rlEgg(n);
  if(king&&n===10&&!fc0&&S.fc[n]){if(!P.pets.some(p=>p.t==='lamb')){P.pets.push({t:'lamb',aff:0,evo:false,stg:0});log('ได้ «แกะปุย» เป็นสัตว์เลี้ยง!');banner('🐑 แกะปุยมาอยู่ด้วยแล้ว',2.4)}}
  if(king&&!fc0&&S.fc[n])P.rlNpcD=1;save()}catch(e){console.warn(e)}return r}}
/* equip: line-locked */
{const _ce=canEq;canEq=function(it){if(it&&it.bw&&BWART[it.bw])return BWART[it.bw].line===bwLine();return _ce.apply(this,arguments)}}
/* wardrobe look follows an equipped boss weapon */
for(const k in BWART){const A=BWART[k];WRO['bw_'+k]={g:'BOSSW',name:A.name,wpn:{rows:A.rows,pivot:A.pivot},pal:A.pal}}
{const _wo=wrOwn;wrOwn=function(id){const o=WRO[id];if(o&&o.g==='BOSSW')return!!(P&&P.bwGot&&P.bwGot[id.slice(3)]);return _wo.apply(this,arguments)}}
{const _wl=wrLockTxt;wrLockTxt=function(id){const o=WRO[id];if(o&&o.g==='BOSSW'){const A=BWART[id.slice(3)];return'ดรอปจาก'+(MT['rb_'+A.boss]?MT['rb_'+A.boss].n:'บอสภูมิสาป')}return _wl.apply(this,arguments)}}
function bwLook(){const k=bwKey(),a=P.look=P.look||defLook(),W=a.wr=a.wr||{},want=k&&wrOwn('bw_'+k)?'bw_'+k:null;
 if(want&&(!W.wpn||P.bwAuto)&&W.wpn!==want){W.wpn=want;P.bwAuto=1}else if(!want&&P.bwAuto){if(W.wpn&&W.wpn.startsWith('bw_'))delete W.wpn;P.bwAuto=0}}
{const _dv=derive;derive=function(){const r=_dv.apply(this,arguments);try{if(P&&P.eq)bwLook()}catch(e){}return r}}
/* item text */
{const _bt=baseTxt;baseTxt=function(it){let h=_bt.apply(this,arguments);try{if(it&&it.bw&&BWART[it.bw]){const A=BWART[it.bw];h+=`<br><span class="bwfx" style="color:${A.glow||'#ffd84a'}">⚔️ ${esc(BWL[A.line]||'')} · ${esc(A.effect)}</span>`}}catch(e){}return h}}
/* ---------- effects ---------- */
function bwAmp(t){const k=bwKey();if(!k||!t)return 0;let a=0;
 if((k==='guard6'||k==='guard6_gun')&&t.bwMk>G.t)a+=.06;
 if(k==='king6'&&t.hp>t.mhp*.8)a+=.08;
 if(k==='guard8'&&MT[t.t]&&(MT[t.t].tr||[]).includes('undead'))a+=.15;
 return Math.min(BW_CAP,a)}
function bwHitN(){return P.bwN=(P.bwN|0)+1}
function bwDot(x,y,r,mul,dur,col,el){const n=Math.round(dur/.5);for(let i=0;i<n;i++)later(i*.5+.5,()=>{if(!P||P.dead)return;aoe(x,y,r,mul,{bwx:1,el,magic:1});if(!P.fxLow)ring(x,y,r,col)})}
function bwBeam(c,mul,col){const a=Math.atan2(c.y-P.y,c.x-P.x),X=P.x+Math.cos(a)*7,Y=P.y+Math.sin(a)*7;G.fx.push({k:'beam',x:P.x,y:P.y,x2:X,y2:Y,w:1,l:.35,col});for(const m of mons)if(!m.dead&&segD(m.x,m.y,P.x,P.y,X,Y)<=.6+(m.sc||1)*.3)pDmg(m,mul,{bwx:1})}
function bwStunNear(r){for(const m of mons)if(!m.dead&&!m.boss&&dist(m,P)<=r)m.frz=Math.max(m.frz||0,.5);ring(P.x,P.y,r,'#ffe08a')}
{const _pd=pDmg;pDmg=function(t,mult,o){o=o||{};const k=bwKey();if(!k||o.bwx)return _pd.call(this,t,mult,o);
 const amp=bwAmp(t);if(amp)mult*=1+amp;const c0=G.lcrN|0,hp0=t?t.hp:0,r=_pd.call(this,t,mult,o);const cr=(G.lcrN|0)>c0;
 try{if(!(r>0)||!t)return r;const near=JOB[P.job]&&(JOB[P.job].range||1)<=2.5;
  if(k==='king1'&&o.basic&&bwHitN()%5===0){const L=mons.filter(m=>!m.dead&&m!==t&&dist(m,t)<4).slice(0,2);for(const m of L){pDmg(m,.5,{bwx:1,basic:1});burst(m,BWART.king1.glow,5)}}
  if(k==='guard2'&&o.sk&&near&&!(P.bwT>G.t)){P.bwT=G.t+1;bwDot(t.x,t.y,1,.12,2,'#ff8a4a','fire')}
  if(k==='king2'&&bwHitN()%15===0){aoe(P.x,P.y,2,.8,{bwx:1,el:'fire'});ring(P.x,P.y,2,'#ff6a2a');G.shake=.15}
  if(k==='guard3'&&!t.dead){t.bwPs=Math.min(3,((t.bwPsT>G.t)?t.bwPs|0:0)+1);t.bwPsT=G.t+4}
  if(k==='king3'&&cr&&R()<.2)addBuff('bw_k3',{aspd:.15},2);
  if(k==='king4'&&P.bwPierce&&o.basic){P.bwPierce=0;bwBeam(t,.7,'#ffe27a')}
  if(k==='king5'&&o.sk&&o.el==='earth'&&!(P.bwT>G.t)){P.bwT=G.t+3;bwDot(t.x,t.y,1.2,.15,3,'#8fd86b','earth')}
  if(k==='guard6'&&cr)t.bwMk=G.t+4;
  if(k==='guard6_gun'&&P.bwMoon&&o.basic){P.bwMoon=0;t.bwMk=G.t+4;txt(t,'ตราจันทร์','#c8b8ff')}
  if(k==='king7'&&P.hp<P.mhp*.5)P.hp=Math.min(P.mhp,P.hp+Math.round(r*.03));
 }catch(e){}return r}}
{const _us=useSkill;useSkill=function(i,man){const k=bwKey(),sp0=P&&P.sp,cd0=P&&P.scd?JSON.stringify(P.scd):'';const r=_us.apply(this,arguments);
 try{if(!k||!P||(P.sp===sp0&&JSON.stringify(P.scd)===cd0))return r;const t=P.tg&&!P.tg.dead?P.tg:nearest(7);if(!t)return r;
  if(k==='king0'&&!(P.bwT>G.t)){P.bwT=G.t+4;later(.3,()=>{aoe(t.x,t.y,1.4,.9,{bwx:1,magic:1,el:'holy'});ring(t.x,t.y,1.4,'#ffe27a')})}
  if(k==='guard4'&&bwHitN()%3===0){later(.25,()=>{if(!t.dead){pDmg(t,1.4,{bwx:1,magic:1,el:'fire'});burst(t,'#ff9a3a',12)}})}
  if(k==='king9'&&bwHitN()%4===0){later(.3,()=>{if(!t.dead){aoe(t.x,t.y,1.6,1.6,{bwx:1,el:'holy'});ring(t.x,t.y,1.6,'#fff0a0');G.shake=.2}})}
 }catch(e){}return r}}
{const _hp=healP;healP=function(f,flat){const k=bwKey(),h0=P?P.hp:0;const before=k==='guard0'?Math.round((P.mhp*f+(flat||0))):0;const r=_hp.apply(this,arguments);
 try{if(k==='guard0'&&before>0){const over=Math.max(0,h0+before-P.mhp);if(over>0){const cap=P.mhp*.1,s=P.shd&&P.shd.t>G.t?P.shd:{v:0,t:0};s.v=Math.min(cap,s.v+over);s.t=G.t+8;P.shd=s}}
  if(k==='guard5'&&!(P.bwT>G.t)){P.bwT=G.t+2;for(const m of mons)if(!m.dead&&!m.boss&&dist(m,P)<=2.5)m.frz=Math.max(m.frz||0,1);ring(P.x,P.y,2.5,'#8fd86b')}}catch(e){}return r}}
{const _rh=rawHitP;rawHitP=function(d,lv){const k=bwKey();if(k==='guard9'&&P&&!P.dead&&!P.roll&&!(P.bwBlk>G.t)){P.bwBlk=G.t+6;txt(P,'กัน!','#ffe27a');ring(P.x,P.y,1,'#ffe27a');return}
 const h0=P&&P.hp,r=_rh.apply(this,arguments);try{if(k==='guard1'&&P.hp<h0)addBuff('bw_g1',{dmgRed:.1},3)}catch(e){}return r}}
{const _ro=roll;roll=function(){const k=bwKey(),x0=P&&P.x,y0=P&&P.y,c0=P&&P.rollCd;const r=_ro.apply(this,arguments);try{if(k&&P&&P.rollCd>(c0||0)){
  if(k==='king4')P.bwPierce=1;
  if(k==='guard10')later(1,()=>{aoe(x0,y0,1.5,1.3,{bwx:1,el:'dark'});ring(x0,y0,1.5,'#c49bff')})}}catch(e){}return r}}
{const _kl=kill;kill=function(m){const was=m&&m.dead;const r=_kl.apply(this,arguments);try{const k=bwKey();if(!was&&k&&m&&!m.temp){
  if(k==='guard7')addBuff('bw_g7',{aspd:.1},5);
  if(k==='guard7_cards'&&tkOn()){const h=tkHand();if(h.length&&h.length<5){h.push({s:h[h.length-1].s,n:1+(R()*7|0)})}}}}catch(e){}return r}}
/* new-line hooks */
{const _tp=tkPlay;tkPlay=function(){const r=_tp.apply(this,arguments);try{if(bwHas('king3_cards')&&r>=3)addBuff('bw_k3c',{aspd:.15},3)}catch(e){}return r}}
{const _sa=spAdd;spAdd=function(n){const r=_sa.apply(this,arguments);try{if(bwHas('guard9_spear')&&spOn()&&P.sst&&!(P.sstLock>G.t))addBuff('sst',{aspd:.03*P.sst},2.5)}catch(e){}return r}}
{const _st=spTake;spTake=function(keep){const r=_st.apply(this,arguments);try{if(bwHas('king9_spear')&&r>=10){const t=P.tg&&!P.tg.dead?P.tg:nearest(7);if(t)later(.15,()=>bwBeam(t,1.6,'#fff0a0'))}}catch(e){}return r}}
{const _gf=gnFill;gnFill=function(b){const r=_gf.apply(this,arguments);try{if(b&&bwHas('guard6_gun'))P.bwMoon=1}catch(e){}return r}}
{const _gm=gnMax;gnMax=function(){return _gm.apply(this,arguments)+(bwHas('king4_gun')?1:0)}}
{const _mt=mkTake;mkTake=function(){const n=_mt.apply(this,arguments);try{if(n>=5&&bwHas('king8_fist'))bwStunNear(2.5)}catch(e){}return n}}
{const _ef=elFuse;elFuse=function(t,s,k,sl){const r=_ef.apply(this,arguments);try{const key=elFuseKey(sl),c=t&&!t.dead?t:nearest(6);if(c&&c!==P){
  if(bwHas('king0_elstaff'))later(.25,()=>{aoe(c.x,c.y,1.4,.7,{bwx:1,magic:1,el:'holy'});ring(c.x,c.y,1.4,'#ffe27a')});
  if(bwHas('king5_elstaff')&&key.includes('earth'))bwDot(c.x,c.y,1.2,.12,3,'#8fd86b','earth')}}catch(e){}return r}}
/* timed effects */
{const _tk=setTick;setTick=function(dt){try{const k=bwKey();if(P&&!P.dead&&k){
  if(k==='guard5_book'&&typeof SUMS!=='undefined')for(const s of SUMS)if(s.hp<=0&&!s.bwD){s.bwD=1;healP(.03)}
  if(k==='guard1_fist'&&mkOrb()>=5&&!P.buffs.some(b=>b.k==='bw_g1f'&&b.t>.2))addBuff('bw_g1f',{dmgRed:.08},.6);
  if(k==='king8'&&!(P.bwT8>G.t)&&mons.some(m=>!m.dead&&dist(m,P)<3)){P.bwT8=G.t+8;bwStunNear(2.5)}
  if((k==='king10'||k==='king10_book')&&!(P.bwT10>G.t)){P.bwT10=G.t+15;const L=k==='king10'?allies.filter(a=>!a.down):[];if(typeof SUMS!=='undefined')for(const s of SUMS)L.push(s);
   for(const a of L)if(a.mhp){a.hp=Math.min(a.mhp*1.08,a.hp+a.mhp*.08);if(!P.fxLow)ring(a.x,a.y,.6,'#fff0f8')}}
  if(k==='guard3'&&!(P.bwPT>G.t)){P.bwPT=G.t+1;for(const m of mons)if(!m.dead&&m.bwPsT>G.t&&m.bwPs){pDmg(m,.04*m.bwPs,{bwx:1,dot:1});if(!P.fxLow)txt(m,'☠'+m.bwPs,'#9dff8a')}}
 }}catch(e){}return _tk.apply(this,arguments)}}
/* boss point shop: pink piece 120 bp (Lv140+), upgrade stone 40 bp */
CRAFT.push({k:'ustone',n:'หินยกระดับ ×1 (ยกส้ม +15 เป็นแดง)',ic:'🔺',c:40,f:()=>{P.ustone=(P.ustone|0)+1}},
 ...GSL.filter(sl=>sl!=='costume').map(sl=>({k:'pink_'+sl,n:'ชมพู · '+(GSLN[sl]||sl)+' (Lv140+)',ic:'🌸',c:120,f:()=>{const it=makeGear(gTier(P.lv),3,sl);setRar(it,RAR_PINK);if(P.inv.length<40){P.inv.push(it);gearGot(it)}else dropAt(P,'gear',0,it);banner('🌸 '+it.n,2)}})));
{const _cb=craftBuy;craftBuy=function(kind,v){if(kind==='mat'&&String(v).startsWith('pink_')){if(P.lv<140){log('ต้อง Lv 140');return}if(P.inv.length>=40){log('กระเป๋าเต็ม');return}}return _cb.apply(this,arguments)}}
/* red refine transfer: 30% fee, red status moves with the refine */
{const _xc=xferCost;xferCost=function(s,d){const c=_xc.apply(this,arguments);return s&&s.rar===RAR_RED?Math.round(c*1.5):c}}
{const _xr=refXfer;refXfer=function(sid,did){const all=[...P.inv,...GSL.map(s=>P.eq[s]).filter(Boolean)],src=all.find(i=>i.id===sid),dst=all.find(i=>i.id===did),red=src&&src.rar===RAR_RED&&dst&&dst.rar===3,g0=P.gold;
 const r=_xr.apply(this,arguments);try{if(red&&P.gold<g0){dst.rar=RAR_RED;dst.slots=Math.max(dst.slots||0,RSLOT[RAR_RED]);dst.lockN=1;src.rar=3;src.lockN=0;log('สถานะสีแดงย้ายไปที่ '+dst.n);derive()}}catch(e){}return r}}
PK.push('bwGot','bwAuto');
{const _ip=initP;initP=function(d){const r=_ip.apply(this,arguments);try{rlNpcSync()}catch(e){}return r}}
/* wool aura: first clear of realm 10 */
if(typeof AURA_WOOL!=='undefined'){const im=new Image();im.src=AURA_WOOL.strip;WRAUI.wool=im;WRO.aura_wool={g:'RLMA',name:AURA_WOOL.name,aura:'wool'}}
{const _wo2=wrOwn;wrOwn=function(id){const o=WRO[id];if(o&&o.g==='RLMA')return!!(P&&P.rlm&&P.rlm.fc&&P.rlm.fc[10]);return _wo2.apply(this,arguments)}}
{const _wl2=wrLockTxt;wrLockTxt=function(id){const o=WRO[id];if(o&&o.g==='RLMA')return'เคลียร์ภูมิสาป 10 ครั้งแรก';return _wl2.apply(this,arguments)}}
/* ---------- pink / rainbow item effects: 1 per item, same key never stacks (highest wins), damage amps share the +15% cap ---------- */
const IFX={boss:{n:'ดาเมจใส่บอส',v:[.05,.08],d:v=>'ดาเมจใส่บอส +'+Math.round(v*100)+'%'},
 mob:{n:'ดาเมจใส่มอนธรรมดา',v:[.04,.06],d:v=>'ดาเมจใส่มอนธรรมดา +'+Math.round(v*100)+'%'},
 crit:{n:'ฮีลเมื่อคริ',v:[.01,.015],d:v=>'คริแล้วฮีล '+(v*100).toFixed(1).replace('.0','')+'% HP'},
 guard:{n:'โล่เลือดต่ำ',v:[.08,.12],d:v=>'HP ต่ำกว่า 35% ได้โล่ '+Math.round(v*100)+'% HP (ทุก 30 วิ)'}};
function ifxRoll(it){if(!it||it.rar<RAR_PINK||it.fx&&IFX[it.fx])return it;it.fx=pickOne(Object.keys(IFX));return it}
function ifxV(it){const F=IFX[it.fx];return F?F.v[it.rar>=RAR_RAIN?1:0]:0}
function ifxAll(){const o={};if(!P||!P.eq)return o;for(const s in P.eq){const it=P.eq[s];if(it&&it.fx&&it.rar>=RAR_PINK){const v=ifxV(it);if(v>(o[it.fx]||0))o[it.fx]=v}}return o}
{const _sr=setRar;setRar=function(it,r,msg){const o=_sr.apply(this,arguments);try{ifxRoll(o||it)}catch(e){}return o}}
{const _dv2=derive;derive=function(){try{if(P&&P.eq)for(const s in P.eq)if(P.eq[s])ifxRoll(P.eq[s]);P.ifx=ifxAll()}catch(e){}return _dv2.apply(this,arguments)}}
{const _bt2=baseTxt;baseTxt=function(it){let h=_bt2.apply(this,arguments);try{if(it&&it.fx&&IFX[it.fx]&&it.rar>=RAR_PINK)h+=`<br><span style="color:${it.rar>=RAR_RAIN?'#ffe27a':'#ff9ad5'}">✦ ${esc(IFX[it.fx].d(ifxV(it)))}</span>`}catch(e){}return h}}
function ifxAmp(t){const F=P.ifx||{};let a=0;if(t.boss)a+=F.boss||0;else a+=F.mob||0;return a}
{const _pd2=pDmg;pDmg=function(t,mult,o){o=o||{};const F=P&&P.ifx;if(!F||!t||o.bwx)return _pd2.call(this,t,mult,o);
 const a=Math.min(BW_CAP-Math.min(BW_CAP,bwAmp(t)),ifxAmp(t));if(a>0)mult*=1+a;const c0=G.lcrN|0,r=_pd2.call(this,t,mult,o);
 try{if(r>0&&F.crit&&(G.lcrN|0)>c0&&!(P.ifxC>G.t)){P.ifxC=G.t+.5;P.hp=Math.min(P.mhp,P.hp+Math.round(P.mhp*F.crit))}}catch(e){}return r}}
{const _tk2=setTick;setTick=function(dt){try{const F=P&&P.ifx;if(F&&F.guard&&!P.dead&&P.hp<P.mhp*.35&&!(P.ifxG>G.t)){P.ifxG=G.t+30;P.shd={v:Math.round(P.mhp*F.guard),t:G.t+8};txt(P,'โล่','#ff9ad5');ring(P.x,P.y,1,'#ff9ad5')}}catch(e){}return _tk2.apply(this,arguments)}}

{const _mn=mapNpcs;mapNpcs=function(){try{if(MAP==='town'&&P&&(P.rlNpcD||!P.rlNpcT)){P.rlNpcD=0;P.rlNpcT=1;rlNpcSync()}}catch(e){}return _mn.apply(this,arguments)}}
/* v5.40 keep the panel's scroll position across re-renders of the same panel/tab (Cake: equipment list jumped to top) */
{const _dpS=drawPanel;drawPanel=function(){const pn=$('panel'),key=G.panel+':'+(pTab[G.panel]||''),same=pn&&pn.dataset.sk===key,st=same?pn.scrollTop:0;const r=_dpS.apply(this,arguments);try{if(pn){pn.dataset.sk=key;if(same&&st)pn.scrollTop=st}}catch(e){}return r}}
