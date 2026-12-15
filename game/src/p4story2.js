/* ---------- v4.66 story chapters 7–9: Lv100–120 bosses (ink queen, echo dragon, moon-antler stag) ---------- */
{const add=(k,o)=>{const m=Object.assign({k},o);m.hp=Math.round((40+11.4*m.lv)*(m.hpM||1));m.atk=Math.round((3+.44*m.lv)*(m.atkM||1)*10)/10;m.def=Math.round(2+1.5*m.lv);m.exp=Math.round((2+7.5*m.lv+.03*m.lv*m.lv)*(m.expM||1));m.spd=m.spd||1.1;m.rng=m.rng||1.15;m.aspd=m.aspd||1.5;m.sc=m.sc||1;MT[k]=m;
  const B=B91[k],mk=f=>{const c=spr(B.grid[f],B.pal);c.fl=flashOf(c);return c};B.fr={idle:[mk('idle0'),mk('idle1')],atk:[mk('atk')],sp:[mk('special')],hurt:[mk('hurt')]};MSP[k]=B.fr.idle};
 add('inkqueen',{n:'ราชินีหมึกเงา',lv:100,el:'water',sz:'l',b:'boss',boss:'field',sc:2,hpM:270,atkM:2.6,expM:25,rng:2});
 add('echodragon',{n:'มังกรเสียงสะท้อน',lv:110,el:'wind',sz:'l',b:'boss',boss:'field',sc:2,hpM:270,atkM:2.6,expM:25,rng:2});
 add('crystalgiant',{n:'ยักษ์คริสตัล',lv:55,el:'earth',sz:'l',b:'boss',boss:'field',sc:2,hpM:240,atkM:2.4,expM:25,rng:2,spd:.9});
 add('moonstag',{n:'กวางเขาจันทร์',lv:120,el:'holy',sz:'l',b:'boss',boss:'field',sc:2,hpM:270,atkM:2.6,expM:25,rng:2,spd:1.3})}
const _drawMonB=drawMon;drawMon=function(m){const B=B91[m.t];if(!B||!B.fr)return _drawMonB.apply(this,arguments);const o=MSP[m.t];MSP[m.t]=m.fl>0&&!(m.busy>0)?B.fr.hurt:m.busy>0?(m.spec?B.fr.sp:B.fr.atk):B.fr.idle;try{return _drawMonB.apply(this,arguments)}finally{MSP[m.t]=o}};
function b91Adds(m,n){const pool=Object.keys(MT).filter(k=>{const d=MT[k];return!d.boss&&d.lv>=80&&d.lv<=100&&MSP[k]});for(let i=0;i<n&&pool.length;i++){const a=addMon(pickOne(pool),m,2.5,{tag:'add'});if(a)chScale(a,Math.max(P.lv,MT[m.t].lv)-5)}}
function b91AI(m,dt,f){if(m.ai>0||m.busy>0)return;const fs=foes(),q=fs.includes(P)?P:fs[0];if(!q)return;const enr=m.hp<m.mhp*.5;
 if(enr&&!m.b9p){m.b9p=1;banner(MT[m.t].n+' เฟส 2!',1.6);G.shake=.5;ring(m.x,m.y,3.2,'#ff5d6c');if(m.t!=='echodragon'&&m.t!=='crystalgiant')b91Adds(m,2);m.ai=1.2;return}
 m.alt=((m.alt||0)+1)%3;m.ai=enr?2.6:3.6;m.spec=0;const A=m.atk;
 if(m.t==='inkqueen'){
  if(m.alt===0){m.busy=.9;const a=Math.atan2(q.y-m.y,q.x-m.x);for(const o of enr?[-.35,0,.35]:[0])teleL(m.x,m.y,m.x+Math.cos(a+o)*7,m.y+Math.sin(a+o)*7,1.4,.8,A*1.6,{col:'#7ad8ff'})}
  else if(m.alt===1){m.busy=1.3;m.spec=1;tele(m.x,m.y,3.4,1.2,A*1.8,{col:'#3a2a70'});if(enr)later(1.3,()=>{if(m.dead||!G.ch)return;G.tele.push({k:'a',x:m.x,y:m.y,r0:3.4,r:6.5,ga:0,gw:0,t:1,m:1,dmg:A*1.6,hos:1,col:'#3a2a70'})})}
  else{m.busy=.7;for(const t of fs.slice(0,3))tele(t.x,t.y,1.8,1.1,A*1.5,{col:'#24184a'})}}
 else if(m.t==='echodragon'){
  if(m.alt===0){m.busy=.9;const a=Math.atan2(q.y-m.y,q.x-m.x);for(const o of[-.5,-.25,0,.25,.5])teleL(m.x,m.y,m.x+Math.cos(a+o)*6,m.y+Math.sin(a+o)*6,.9,.8,A*1.5,{col:'#ffe27a'})}
  else if(m.alt===1){m.busy=1.6;m.spec=1;const ga=R()*6.283,n=enr?4:3;for(let i=0;i<n;i++)G.tele.push({k:'a',x:m.x,y:m.y,r0:1+i*1.6,r:2.2+i*1.6,ga:ga+i*1.9,gw:1.3,t:1.1+i*.45,m:1.1+i*.45,dmg:A*1.7,hos:1,col:'#ffe27a'});log('คลื่นเสียง! หาช่องว่างในวง')}
  else{m.busy=1;for(let i=0;i<(enr?4:3);i++){const tx=q.x+(R()-.5)*4,ty=q.y+(R()-.5)*4;later(i*.35,()=>{if(m.dead||!G.ch)return;tele(tx,ty,1.6,.9,A*1.5,{col:'#b8f0ff'})})}if(enr)tele(m.x,m.y,3,1.2,A*1.6,{col:'#ffd45a'})}}
 else if(m.t==='crystalgiant'){
  if(enr&&!m.cdef){m.cdef=1;m.def=Math.round(m.def*1.3);txt(m,'ผิวคริสตัล DEF +30%','#9fe0ff')}
  if(m.alt===0){m.busy=1.1;const a=Math.atan2(q.y-m.y,q.x-m.x);tele(m.x,m.y,1.8,.9,A*1.5,{col:'#9fe0ff'});for(let i=1;i<=6;i++){const x=m.x+Math.cos(a)*i*1.2,y=m.y+Math.sin(a)*i*1.2;later(.9+i*.12,()=>{if(m.dead||!G.ch)return;tele(x,y,.8,.35,A*1.4,{col:'#bfe6ff'})})}}
  else if(m.alt===1){m.busy=1.5;m.spec=1;tele(m.x,m.y,2.6,1.2,A*1.8,{col:'#9fe0ff'});const ga=R()*6.283;for(let i=0;i<8;i++){const a=ga+i*.785;later(1.2,()=>{if(m.dead||!G.ch)return;teleL(m.x,m.y,m.x+Math.cos(a)*7,m.y+Math.sin(a)*7,.8,.6,A*1.4,{col:'#bfe6ff'})})}log('แกนคริสตัลกำลังชาร์จ!')}
  else{m.busy=.8;for(const t of fs.slice(0,3))for(let i=0;i<(enr?3:2);i++)tele(t.x+(R()-.5)*3,t.y+(R()-.5)*3,1.3,1+i*.3,A*1.4,{col:'#9fe0ff'})}}
 else if(m.t==='moonstag'){
  if(m.alt===0){const a=Math.atan2(q.y-m.y,q.x-m.x),x2=m.x+Math.cos(a)*8,y2=m.y+Math.sin(a)*8;m.busy=1.4;teleL(m.x,m.y,x2,y2,1.6,.9,A*1.9,{col:'#e8f4ff',cb:()=>{let ex=m.x,ey=m.y;for(let i=1;i<=18;i++){const nx=m.x+(x2-m.x)*i/18,ny=m.y+(y2-m.y)*i/18;if(blocked(nx,ny))break;ex=nx;ey=ny}m.x=ex;m.y=ey;G.shake=.4;burst(m,'#e8f4ff',16)}})}
  else if(m.alt===1){m.busy=1.2;m.spec=1;for(let i=0;i<(enr?8:6);i++){const a=R()*6.283,r=R()*3.5;tele(q.x+Math.cos(a)*r,q.y+Math.sin(a)*r,1.2,1+i*.18,A*1.6,{col:'#a8e0ff'})}log('เสาแสงจันทร์ตกลงมา!')}
  else{m.busy=1;G.tele.push({k:'a',x:m.x,y:m.y,r0:1.5,r:4.5,ga:0,gw:0,t:1.1,m:1.1,dmg:A*1.7,hos:1,col:'#c9b8ff'})}}}
const _bossAIB=bossAI;bossAI=function(m,dt,f){const r=_bossAIB.apply(this,arguments);if(B91[m.t]&&!m.dead)b91AI(m,dt,f);return r};
/* chapters 7–9 */
{const c=STYC.tower;c.b='crystalgiant';delete c.hue}
CHS.push(
 {k:'priestess',maj:'priestess',b:'inkqueen',lv:100,map:'isle7',area:'หาดพาสเทล (ทางไปหาดราตรี)',bn:'ราชินีหมึกเงา',cn:'นักบวชหญิง',
  pre:['พอพระอาทิตย์ตก ทะเลก็กลายเป็นสีหมึก โคมไฟทุกดวงริมหาดเหลือแต่แสงสีฟ้าซีด','ผ้าคลุมเทาทิ้งเศษไพ่ไว้ในน้ำ แล้วหมึกก็ลุกขึ้นเป็นราชินี','"ความลับทุกอย่างของทะเลเป็นของข้า แม้แต่ชื่อของเจ้า"'],
  post:['หมึกค่อย ๆ จางกลับเป็นน้ำทะเลใส','เศษไพ่ใบที่เจ็ดเย็นเฉียบ มีรูปหญิงสาวถือม้วนคัมภีร์','รอยเท้าผ้าคลุมเทามุ่งขึ้นไปทางภูเขากระซิบ']},
 {k:'hermit',maj:'hermit',b:'echodragon',lv:110,map:'isle7',area:'หาดพาสเทล (ทางขึ้นภูเขากระซิบ)',bn:'มังกรเสียงสะท้อน',cn:'ฤๅษี',
  pre:['ทุกคำที่พูดบนภูเขาสะท้อนกลับมาเป็นเสียงคนอื่น','มังกรโคมไฟขดตัวอยู่ในถ้ำ ถือเศษไพ่ไว้แทนโคม','"อยู่คนเดียวที่นี่... ใครเข้ามาก็จะได้ยินแต่เสียงตัวเอง"'],
  post:['เสียงสะท้อนเงียบลง เหลือแต่เสียงลมเบา ๆ','เศษไพ่ใบที่แปดมีรูปฤๅษีถือตะเกียง','มังกรกระซิบว่า "ผ้าคลุมเทา... เขาก็เคยเป็นผู้ดูแลสำรับ"']},
 {k:'strength',maj:'strength',b:'moonstag',lv:120,map:'isle7',area:'หาดพาสเทล (ทางเข้าป่ารัตติกาล)',bn:'กวางเขาจันทร์',cn:'ความแข็งแกร่ง',
  pre:['ป่ารัตติกาลเงียบจนได้ยินเสียงหัวใจตัวเอง','กวางตัวใหญ่ที่เขาเรืองแสงจันทร์ยืนขวางทาง เศษไพ่ฝังอยู่กลางหน้าผาก','"แข็งแกร่งพอไหม ที่จะเดินผ่านข้าไป"'],
  post:['กวางเขาจันทร์ก้มหัวลง แล้วถอยหลีกทางให้','เศษไพ่ใบที่เก้าอุ่นเหมือนมือที่จับไว้แน่น','ไกลออกไป หอนาฬิกาทรายตั้งตระหง่าน... ผ้าคลุมเทารออยู่ที่นั่น (ต่อบทที่ 10)']});
for(const c of CHS.slice(6))STYC[c.k]=c;
Object.assign(STYM,{priestess:[.5,.9],hermit:[.47,.9],strength:[.7,1.8]});
/* signature weapons, auras, hit fx for the new chapters */
const SIGCH={},HITK={priestess_1:'moon',priestess_2:'moon',hermit_1:'chariot',hermit_2:'chariot',strength_1:'star',strength_2:'star'};
for(const c of CHS.slice(6)){const B=B91[c.b];c.ws=[];B.w.forEach((w,i)=>{const wk=c.k+'_'+(i+1);ARCW[wk]=w;ARCI.wpn[wk]=w.png;SIGCH[wk]=c.k;c.ws.push(wk);WRO['arcW_'+wk]={g:'STORY',name:w.name,wpn:{rows:w.rows,pivot:w.pivot},pal:w.pal}});
 ARCI.aura[c.k]=B.aura;const im=new Image();im.src=B.aura;WRAUI['arc_'+c.k]=im;WRO['arcA_'+c.k]={g:'STORY',name:'ออร่าไพ่'+c.cn,aura:'arc_'+c.k};ARCI.wpn[c.k]=B.w[0].png;ARCW[c.k]=Object.assign({},B.w[0],{name:B.w.map(w=>w.name).join(' / ')});SIGD[c.k]='อาวุธ 2 แบบตามสายอาชีพ'}
for(const k in HITK)SIGD[k]=SIGD[SIGCH[k]];
const _mkSigB=mkSig;mkSig=function(k,L){const ck=SIGCH[k];if(!ck)return _mkSigB.apply(this,arguments);const c=STYC[ck],W=ARCW[k],ln=ARCL[W.line]||'sword',wt=WTOK[ln][0],tier=gTier(Math.max(L||P.lv,c.lv));const it=makeGear(tier,2,'weapon');it.wt=wt;it.base={};for(const s in WB[wt])it.base[s]=s==='crit'?WB[wt][s]:Math.round(WB[wt][s]*TMUL[tier]);delete it.el;setRar(it,3);it.sig=k;it.n=W.name;return it};
const _sigGiveB=sigGive;sigGive=function(k){const c=STYC[k];if(!c||!c.ws)return _sigGiveB.apply(this,arguments);const ln=JOB[P.job].line,mine=c.ws.filter(w=>ARCL[ARCW[w].line]===ln),wk=pickOne(mine.length?mine:c.ws);const r=_sigGiveB.call(this,wk);styAR().w[k]=1;return r};
const _wrLockB=wrLockTxt;wrLockTxt=function(id){const o=WRO[id];if(o&&o.g==='STORY'&&id.startsWith('arcW_')&&SIGCH[id.slice(5)])return'ได้อาวุธลายเซ็นจาก'+STYC[SIGCH[id.slice(5)]].bn;return _wrLockB.apply(this,arguments)};
for(const k in HITK)if(HITI[HITK[k]])HITI[k]=HITI[HITK[k]];
/* chapter sets */
Object.assign(SETS,{
 sink:{n:'ชุดหมึกเงา',boss:'ราชินีหมึกเงา',lv:100,tier:gTier(100),col:'#7ad8ff',b2:{'skill%':6},d2:'ดาเมจสกิล +6%',d4:'สกิลโดนมีโอกาส 10% ทำให้ศัตรูตาบอด 3 วิ',aura:'หยดหมึก'},
 secho:{n:'ชุดเกล็ดเสียงสะท้อน',boss:'มังกรเสียงสะท้อน',lv:110,tier:gTier(110),col:'#ffe27a',b2:{'aspd%':6},d2:'ความเร็วตี +6%',d4:'ตีธรรมดาครั้งที่ 5 ทุกครั้ง เกิดเสียงสะท้อนดาเมจ 50%',aura:'คลื่นเสียง'},
 sstag:{n:'ชุดเขาจันทร์',boss:'กวางเขาจันทร์',lv:120,tier:gTier(120),col:'#e8f4ff',b2:{'hp%':8},d2:'HP +8%',d4:'HP ต่ำกว่า 30% ดาเมจ +15%',aura:'แสงเขาจันทร์'}});
Object.assign(STSET,{priestess:'sink',hermit:'secho',strength:'sstag'});
const _setBB=setB;setB=function(B){_setBB.apply(this,arguments);if(setCnt('sstag')>=4)addE(B,{lowHp:15})};
const _pDmgB9=pDmg;pDmg=function(t,mult,o={}){const r=_pDmgB9.call(this,t,mult,o);try{if(r>0&&t&&!t.dead){if(o.sk&&o.sk!=='tarot'&&setCnt('sink')>=4&&R()<.1&&!t.boss)t.blind=3;if(o.basic&&!o.echoP&&setCnt('secho')>=4){P.echoN=(P.echoN||0)+1;if(P.echoN>=5){P.echoN=0;hurt(t,Math.max(1,Math.round(r*.5)),{src:'__me',echoP:1});txt(t,'สะท้อน!','#ffe27a')}}}}catch(e){}return r};
