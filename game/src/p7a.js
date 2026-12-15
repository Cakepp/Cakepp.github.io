/* ---------- Region 7: เมืองหาดพาสเทล Lv81–90 (v4.49, art batch 20, GD spec section 4) ---------- */
const MSPX={},MSPL={},GDEC={};let I7OK=0;const I7LV=80;{let need=0,got=0;for(const k in I7ART){const im=new Image();need++;im.onload=()=>{I3IMG[k]=im;if(++got===need)I7OK=1};im.src=I7ART[k]}}
ZN.push('ท่าเรือขนม · Lv 81–84','ตลาดริมหาด · Lv 84–87','แนวปะการัง · Lv 87–90');const Z7=ZN.length-3;
ZMON.push(['gull1','bjelly1','sturtle1'],['gull2','bjelly2','sturtle2'],['gull3','bjelly3','sturtle3']);ZTIER.push(5,5,5);
Object.assign(CARD,{gull2:{d:'ความเร็วเดิน +6%',e:{'move%':6}},bjelly2:{d:'ต้านทานทุกธาตุ +3% SP +3%',e:{'resAll%':3,'sp%':3}},sturtle2:{d:'HP +6%',e:{'hp%':6}},conchqueen:{d:'HP +8% ฟื้น SP +10%',e:{'hp%':8,'spReg%':10}}});
Object.assign(BOOK,{gull1:[[30,{'move%':2}],[150,{'atk%':2,'matk%':2}]],bjelly1:[[30,{'sp%':3}],[150,{'hp%':3}]],sturtle1:[[30,{'def%':2}],[150,{'hp%':3}]]});
/* mobs: Art char grids (first-map style). zone palettes from MOB7[*].lv */
{const mk=(e,z,rows)=>{const pal=Object.assign({},e.pal||{},(e.lv&&e.lv[z])||{});return(rows?[rows]:e.f).map(r=>sprG(r,pal))};
 const map={gull:'gull',bjelly:'bubblejelly',sturtle:'sandturtle'};
 for(const k in map)for(let z=1;z<=3;z++){const e=MOB7[map[k]];MSP[k+z]=mk(e,z-1);if(k==='gull')MSPL[k+z]=mk(MOB7.gullcaptain,0);if(k==='sturtle'&&e.extra&&e.extra.roll)MSPX[k+z]={slide:mk(e,z-1,e.extra.roll)}}
 MSP.conchqueen=mk(MOB7.conchqueen,0)}
const ANCH_I7={HOME:{x:17.5,y:66.5},BEAR:{x:-99,y:-99},BOARD:{x:-99,y:-99},FORT:{x:-99,y:-99},PQN:{x:-99,y:-99}};let I7M=null,I7T=null,I7C=null;
const TC7=['#f7dcae','#e2c08e','#e0a8a0','#c8e8f0','#b8e0a0','#f7dcae','#7ad8e8'],I7A={x:42.5,y:12.5};
function r7Zone(x,y){return y<27.5?Z7+2:y<51.5?Z7+1:Z7}
const r7Coast=j=>Math.round(11+3*Math.sin(j/6.5)+1.5*Math.sin(j/2.3));
function r7Tiles(){if(I7T)return I7T;const g=n=>I3IMG['i7_t_'+n];I7T={0:[0,1,2,3,4,5,6,7].map(i=>g('sand'+i)),1:[0,1,2].map(i=>g('wet'+i)),2:[g('plank0'),g('plank1')],3:[g('plaza0'),g('plaza1')],4:[g('dune0'),g('dune1')],6:[g('water0'),g('water1')]};I7T[5]=I7T[0];I7C=[g('cliffL'),g('cliffR')];GDEC.isle7=['shell','starfish','ripple','puddle','seaweed','pebbles','footprints'].map(n=>I3IMG['i7_d_'+n]).filter(Boolean);return I7T}
function genIsle7(){const T2=new Uint8Array(N*N).fill(6),B2=new Uint8Array(N*N),D2=[];let s=24681;const r=()=>(s=s*16807%2147483647)/2147483647;const at=(i,j)=>j*N+i;
 for(let j=4;j<77;j++){const c=r7Coast(j);for(let i=c;i<74;i++)T2[at(i,j)]=i<c+2?1:0}
 for(let i=0;i<N;i++)for(const j of[27,51])if(T2[at(i,j)]!==6)T2[at(i,j)]=2;                       // boardwalks between zones
 for(let i=r7Coast(66)-7;i<r7Coast(66)+2;i++)for(const j of[66,67])T2[at(i,j)]=2;                  // pier
 for(let j=60;j<74;j++)for(let i=r7Coast(j)+2;i<28;i++)T2[at(i,j)]=3;                                // home plaza
 for(let j=30;j<50;j++)for(let i=14;i<72;i++)if(T2[at(i,j)]===0&&(Math.abs(i-30)<1||Math.abs(i-50)<1||Math.abs(j-40)<1))T2[at(i,j)]=3; // market streets
 for(let k=0;k<14;k++){const ci=Math.floor(45+r()*25),cj=Math.floor(30+r()*44);for(let j=cj-2;j<=cj+2;j++)for(let i=ci-3;i<=ci+3;i++)if(T2[at(i,j)]===0&&Math.hypot((i-ci)/3,(j-cj)/2)<1&&r()<.85)T2[at(i,j)]=4}
 for(let j=5;j<27;j++)for(let i=14;i<73;i++)if(T2[at(i,j)]===0&&r()<.3)T2[at(i,j)]=1;              // reef: lots of wet sand
 for(let j=4;j<22;j++)for(let i=34;i<52;i++)if(Math.hypot(i+.5-I7A.x,j+.5-I7A.y)<7.5)T2[at(i,j)]=1;  // boss tidal flat
 const put=(x,y,k,o={})=>{const c=I3IMG['i7_p_'+k];if(c)D2.push(Object.assign({x:Math.floor(x)+.5,y:Math.floor(y)+.5,c},o))};const blk=(x,y)=>{B2[at(Math.floor(x),Math.floor(y))]=1};
 const free=(i,j)=>T2[at(i,j)]!==6&&T2[at(i,j)]!==2&&T2[at(i,j)]!==3&&!B2[at(i,j)]&&Math.hypot(i+.5-I7A.x,j+.5-I7A.y)>9&&!(i<30&&j>57);
 put(21,62,'stall');blk(21,62);put(25,64,'fruitcrate');blk(25,64);put(23,70,'umbrella');blk(23,70);put(26,71,'chair');put(19,72,'lifebuoy');put(27,61,'surfboard');
 for(let k=0;k<22;k++){const i=Math.floor(30+r()*42),j=Math.floor(53+r()*22);if(free(i,j)){const p=pickOne(['palm','palm','umbrella','sandcastle','chair','surfboard']);put(i,j,p);if(p!=='chair')blk(i,j)}}
 for(let k=0;k<34;k++){const i=Math.floor(15+r()*56),j=Math.floor(29+r()*21);if(free(i,j)){const p=pickOne(['stall','stall','fruitcrate','umbrella','palm','chair']);put(i,j,p);if(p!=='chair')blk(i,j)}}
 for(let k=0;k<20;k++){const i=Math.floor(15+r()*56),j=Math.floor(5+r()*21);if(free(i,j)){const p=pickOne(['palm','sandcastle','lifebuoy']);put(i,j,p);blk(i,j)}}
 for(const[a,b]of[[36,7],[49,7],[36,18],[49,18]]){put(a,b,'palm');blk(a,b)}
 for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(T2[at(i,j)]===6)B2[at(i,j)]=1;else if(T2[at(i,j)]===2&&(T2[at(i-1,j)]===6||T2[at(i+1,j)]===6)&&!(j===66||j===67))B2[at(i,j)]=0;
 return{T:T2,TB:B2,deco:D2}}
const R7PACKS=[[0,'gull1',4],[0,'bjelly1',3],[0,'sturtle1',2],[1,'gull2',3],[1,'bjelly2',3],[1,'sturtle2',3],[2,'gull3',3],[2,'bjelly3',3],[2,'sturtle3',4]];
function r7Enter(){let pid=0;for(const[zz,t,n]of R7PACKS){const z=Z7+zz;for(let i=0;i<n;i++){let c;for(let k=0;k<40;k++){c=randPt(z);if(G.packs.every(p=>Math.hypot(p.x-c.x,p.y-c.y)>5)&&Math.hypot(c.x-I7A.x,c.y-I7A.y)>9)break}const pk={id:pid++,z,t,x:c.x,y:c.y};G.packs.push(pk);const cnt=t[0]==='g'?5:ri(4,6);for(let j=0;j<cnt;j++){const p=nearPt(c,2.5,z);mons.push(mkMon(t,p.x,p.y,{pack:pk.id}))}const p=nearPt(c,1,z);mons.push(mkMon(t,p.x,p.y,{pack:pk.id,leader:1}))}}G.r7b=null;G.r7bT=0;G.r7tide=null;G.r7pud=[]}
function r7Go(){if(P.lv<I7LV){log('เมืองหาดพาสเทลเปิดที่ Lv '+I7LV);return}if(G.pq||G.dung||G.swarm||G.secret||G.ch){log('วาร์ปไม่ได้ตอนนี้');return}swapMap('isle7');P.x=ANCH_I7.HOME.x;P.y=ANCH_I7.HOME.y;for(const a of allies){a.x=P.x-1+R()*2;a.y=P.y+1;a.path=null}camSnap();burst(P,'#ffd0e0',18);banner('เมืองหาดพาสเทล',1.6);if(typeof closePanel==='function')closePanel();log('เมืองหาดพาสเทล: นางนวลโฉบลงเป็นวง (หลบออกจากวง) · แมงกะพรุนทิ้งแอ่งน้ำทำให้ช้า · เต่ากลิ้งเป็นเส้นตรง · ราชินีหอยสังข์ที่แนวปะการัง')}
const I7NPC=[
 {n:'คนพายเรือขนม',j:'gale',x:15.5,y:65.5,ic:'⛵',d:'เรือข้ามฟาก',act:()=>openPanel('warp')},
 {n:'ร้านไอศกรีมริมหาด',j:'bear',x:20.5,y:63.5,ic:'🍦',d:'ยา ขนม แร่',act:()=>openPanel('shop','buy')}];
/* boss wet: lightning (wind) hits her harder while she stands in the tide */
function r7Mul(t,o){if(!t||t.t!=='conchqueen')return 1;const td=G.r7tide;if(td&&td.on&&r7InTide(t)&&(o.el||(o.basic?P.wel:null))==='wind')return 1.3;return 1}
function r7InTide(e){const td=G.r7tide;if(!td||!td.on)return false;return Math.hypot(e.x-I7A.x,e.y-I7A.y)<9.5&&(e.x-I7A.x)*td.side>=0}
function r7Kill(m){if(m.t==='conchqueen'){G.r7bT=G.t+180;G.r7tide=null;dropAt(P,'chest',94);if(P.i7b!==1){P.i7b=1;const e=Math.round(need(P.lv)*.5);gain(e);P.gold+=22000;banner('ปราบราชินีหอยสังข์ครั้งแรก!',2.4);log('โบนัสครั้งแรก: '+e+' EXP · 22000 ทอง');save()}}}
function r7Boss(){if(MAP!=='isle7')return;const g=G.r7b;if(g&&!g.dead)return;if(G.t<(G.r7bT||0)||P.auto||Math.hypot(P.x-I7A.x,P.y-I7A.y)>3.5)return;const m=mkMon('conchqueen',I7A.x,I7A.y,{temp:1});mons.push(m);G.r7b=m;G.r7tT=G.t+8;banner('ราชินีหอยสังข์ตื่นแล้ว!',2);log('ทุก 20 วิ น้ำขึ้นท่วมครึ่งลาน อยู่ในน้ำจะช้าลง 30% ย้ายไปฝั่งแห้ง · ตอนเธอยืนในน้ำ สายฟ้า/ลมตีแรงขึ้น')}
function r7BossAI(m,dt,f){if(m.ai>0)return;m.alt=(m.alt||0)+1;const enr=m.hp<m.mhp*.5;
 if(m.alt%2){m.ai=enr?2.6:3.4;m.busy=.8;const a=Math.atan2(f.y-m.y,f.x-m.x);for(const o of enr?[-.35,0,.35]:[0])teleL(m.x,m.y,m.x+Math.cos(a+o)*8,m.y+Math.sin(a+o)*8,1.3,1,m.atk*1.4,{col:'#7ad8e8'});txt(m,'สายน้ำพุ่ง!','#7ad8e8')}
 else{m.ai=enr?3:3.8;m.busy=1;for(const q of foes())tele(q.x,q.y,1.6,1.1,m.atk*1.3,{col:'#ffb8e0'});if(enr)for(let i=0;i<3;i++){const p=nearPt(m,5);tele(p.x,p.y,1.4,1.3,m.atk*1.1,{col:'#ffb8e0'})}txt(m,'ฟองระเบิด!','#ffb8e0')}}
function r7Slow(k,v){if(!P.buffs.some(b=>b.k===k&&b.t>.2))addBuff(k,{move:-v},.6)}
function r7Tick(dt){if(!P)return;
 for(const m of mons){if(m.dead||m.temp||m.boss)continue;const dx=m.x-I7A.x,dy=m.y-I7A.y,d=Math.hypot(dx,dy);if(d<8.5){m.st='idle';m.foe=null;const nx=m.x+dx/(d||1)*.25,ny=m.y+dy/(d||1)*.25;if(!blocked(nx,ny)){m.x=nx;m.y=ny}}}
 if(P.dead){G.r7tide=null;return}G.r7bc=(G.r7bc||0)-dt;if(G.r7bc<=0){G.r7bc=1;r7Boss()}
 const b=G.r7b;
 if(b&&!b.dead){if(Math.hypot(b.x-I7A.x,b.y-I7A.y)>14){b.x=I7A.x;b.y=I7A.y;txt(b,'กลับลานน้ำขึ้น','#7ad8e8');if(Math.hypot(P.x-I7A.x,P.y-I7A.y)>16){b.st='idle';b.foe=null;b.hp=Math.min(b.mhp,b.hp+b.mhp*.1)}}
  if((b.st==='chase'||b.hp<b.mhp)&&G.t>(G.r7tT||0)){G.r7tT=G.t+20;const side=R()<.5?-1:1;G.r7tide={side,on:0,t0:G.t};txt(b,'น้ำกำลังขึ้น!','#7ad8e8');banner('🌊 น้ำกำลังขึ้นฝั่ง'+(side<0?'ซ้าย':'ขวา')+'!',1.6);later(2,()=>{if(G.r7tide&&G.r7tide.side===side)G.r7tide.on=1});later(8,()=>{if(G.r7tide&&G.r7tide.side===side)G.r7tide=null})}
  if(r7InTide(P))r7Slow('tide7',.3)}else if(G.r7tide&&(!b||b.dead))G.r7tide=null;
 G.r7pud=(G.r7pud||[]).filter(p=>p.u>G.t);for(const p of G.r7pud)if(Math.hypot(P.x-p.x,P.y-p.y)<p.r){r7Slow('pud7',.25);break}
 for(const m of mons){if(m.dead||m.st!=='chase'||m.busy>0)continue;const d=MT[m.t],dd=dist(m,P);
  if(d.dive7&&!(m.dvCd>G.t)&&dd>1.4&&dd<6){m.dvCd=G.t+(m.leader?9:7);const n=m.leader?3:1;for(let i=0;i<n;i++)later(i*.9,()=>{if(m.dead||P.dead)return;const x=P.x,y=P.y;tele(x,y,1.2,.6,m.atk*1.6,{col:'#ffffff'});later(.6,()=>{if(!m.dead&&!blocked(x,y)){m.x=x;m.y=y}})});m.busy=.6;txt(m,m.leader?'โฉบ ×3!':'โฉบ!','#ffffff')}
  else if(d.puddle7&&!(m.pdCd>G.t)&&dd<6){m.pdCd=G.t+6;tele(m.x,m.y,1.4,.5,m.atk*.6,{col:'#a8e0ff'});G.r7pud.push({x:m.x,y:m.y,r:1.5,u:G.t+5});m.busy=.5}
  else if(d.roll7&&!(m.rlCd>G.t)&&dd>2&&dd<7){m.rlCd=G.t+8;const ux=(P.x-m.x)/dd,uy=(P.y-m.y)/dd,x2=m.x+ux*6,y2=m.y+uy*6;teleL(m.x,m.y,x2,y2,1.2,.9,m.atk*2,{col:'#e8b888'});m.busy=1.3;m.root=Math.max(m.root||0,1.3);m.slT=G.t+1.4;txt(m,'กลิ้ง!','#e8b888');later(.9,()=>{if(m.dead)return;for(let i=6;i>0;i--){const x=m.x+ux*i,y=m.y+uy*i;if(!blocked(x,y)){m.x=x;m.y=y;break}}})}}}
const v7=(x,y)=>Math.abs(x-P.x)<18&&Math.abs(y-P.y)<18;
function r7Draw(){if(MAP!=='isle7')return;
 for(const p of G.r7pud||[])if(v7(p.x,p.y)){cx.fillStyle='rgba(122,200,240,.28)';cx.beginPath();cx.ellipse(SX(p.x,p.y),SY(p.x,p.y),p.r*16,p.r*8,0,0,7);cx.fill()}
 const td=G.r7tide;if(td){const R9=9.5,a0=td.side>0?-Math.PI/2:Math.PI/2;cx.fillStyle=td.on?'rgba(90,190,235,.34)':'rgba(90,190,235,'+(.1+.1*Math.sin(G.t*10))+')';cx.beginPath();cx.moveTo(SX(I7A.x,I7A.y),SY(I7A.x,I7A.y));
  for(let i=0;i<=24;i++){const a=a0+Math.PI*i/24,x=I7A.x+Math.cos(a)*R9,y=I7A.y+Math.sin(a)*R9;cx.lineTo(SX(x,y),SY(x,y))}cx.closePath();cx.fill()}}
DESTS.push({id:'isle7',ic:'🏖️',n:'เมืองหาดพาสเทล',d:'Lv 81–90 · ท่าเรือขนม · ตลาดริมหาด · แนวปะการัง',lv:()=>I7LV,map:'isle7',go:()=>r7Go(),col:'#ffd0e0'});
