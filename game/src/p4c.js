/* ---------- monsters ---------- */
const AFX_LV=15,AFX={shield:['โล่ฟอง','#9fd8ff'],boom:['ระเบิดตอนตาย','#ff7a5c'],medic:['หมอฝูง','#7dff9a'],hasty:['รีบเร่ง','#ffe27a'],split:['แยกร่าง','#ffb3e6'],magnet:['แม่เหล็ก','#c49bff'],trail:['รอยไฟ','#ff9a3c'],thorn:['หนาม','#ff9fb0'],roots:['รากลึก','#c9a06a']};
function rollAfx(m,n){let ks=Object.keys(AFX).filter(k=>k!=='roots').sort(()=>R()-.5).slice(0,n);if(I3MAP())ks=['roots',...ks.slice(0,Math.max(0,n-1))];m.afx=ks;if(ks.includes('shield')){m.shd=m.shdM=Math.round(m.mhp*.3);m.shdEl=pickOne(['fire','water','wind','earth','holy','dark'])}m.afT=R()*3}
const hasA=(m,k)=>m.afx&&m.afx.includes(k);
function afxTick(m,dt,f){if(!m.afx)return;m.afT=(m.afT||0)+dt;
 if(hasA(m,'medic')&&m.afT%4<dt){for(const q of mons)if(!q.dead&&!q.boss&&dist(q,m)<4&&q.hp<q.mhp&&!(q.medT>G.t)){q.medT=G.t+4;const h=Math.round(q.mhp*.05);q.hp=Math.min(q.mhp,q.hp+h);txt(q,'+'+h,'#7dff9a')}ring(m.x,m.y,4,'#7dff9a')}
 if(hasA(m,'magnet')&&m.afT%6<dt&&f===P&&!P.dead&&!P.roll&&dist(P,m)<6&&dist(P,m)>1.2){const dx=m.x-P.x,dy=m.y-P.y,d=Math.hypot(dx,dy),s=Math.min(2,d-1);step(P,dx/d*s,dy/d*s,99,1);txt(P,'ดูด!','#c49bff');G.fx.push({k:'ln',x:m.x,y:m.y,x2:P.x,y2:P.y,l:.25,col:'#c49bff'})}
 if(hasA(m,'roots')&&m.afT%5<dt&&f===P&&!P.dead&&dist(P,m)<6&&G.tele.length<30){const px=P.x,py=P.y;tele(px,py,1.3,1.1,m.atk*1.2,{col:'#c9a06a',cb:()=>{if(!P.dead&&!P.roll&&Math.hypot(P.x-px,P.y-py)<1.3){addBuff('rooted',{move:-.9},1.2);txt(P,'รากรัด!','#c9a06a',1)}}});txt(m,'รากลึก!','#c9a06a')}
 if(hasA(m,'trail')&&m.st==='chase'&&(m.afT%.7)<dt&&G.tele.length<30)tele(m.x,m.y,.7,.8,m.atk*.6,{col:'#ff9a3c'});
 if(hasA(m,'split')&&!m.splitD&&m.hp<m.mhp*.5){m.splitD=1;m.hp=Math.round(m.mhp*.25);m.sc*=.85;const tw=addMon(m.t,m,1,{});if(tw){tw.mhp=tw.hp=Math.round(m.mhp*.25);tw.atk=m.atk*.6;tw.sc=m.sc;tw.exp=Math.round(m.exp*.2)}burst(m,'#ffb3e6',16);txt(m,'แยกร่าง!','#ffb3e6',1)}}
const hiHP=L=>(L>30?1+.0025*(L-30):1)*(L>60?1+.012*(L-60):1),hiAT=L=>L>60?1+.008*(L-60):1;
function mkMon(t,x,y,o={}){const d=MT[t],L=!!o.leader;const hp=Math.round(d.hp*(L?8:1)*(o.hpM||1)*hiHP(d.lv));
 const M_={afx:null,shd:0,splitD:0,t,x,y,hx:x,hy:y,hp,mhp:hp,atk:d.atk*(L?2.5:1)*(o.atkM||1)*hiAT(d.lv),def:d.def,sc:d.sc*(L?1.45:1),exp:Math.round(d.exp*(L?6:1)),leader:L,pack:o.pack??-1,st:o.chase?'chase':'idle',cd:R(),wx:x,wy:y,wt:R()*3,dead:false,rt:0,fl:0,slow:0,face:1,walk:0,atkA:0,temp:!!o.temp,kx:0,ky:0,vuln:0,taunt:0,sleep:0,boss:d.boss,cont:{},tag:o.tag||null,ai:0,ft:0,foe:null};if(L&&!d.boss&&P&&P.lv>=AFX_LV)rollAfx(M_,o.afxN||1);if(d.boss&&supJob())M_.hp=M_.mhp=Math.round(M_.mhp*.65);if(!d.boss&&!o.temp&&(MAP==='isle3'||MAP==='isle4'||MAP==='isle5'||MAP==='isle6')){const z=zoneAt(x,y),za=MAP==='isle6'?(z===Z6+1?1.25*1.15:z===Z6+2?1.15:1):MAP==='isle5'?(z===17?1.45/1.3:1):ZBATK[z]||1,zh=MAP==='isle6'&&z===Z6?.92:1;M_.atk*=za;if(zh!==1)M_.hp=M_.mhp=Math.round(M_.mhp*zh)}if(!d.boss&&!o.temp&&MAP==='isle7'){const z=zoneAt(x,y);if(z===Z7+1||z===Z7+2)M_.atk*=1.6}return M_}
const supJob=()=>P&&['priest','shaman','oracle','elder','eternal','ancient'].includes(P.job);const ZBATK={9:1.6,10:1.6,11:1.6,13:1.6,14:1.5,15:1.7,16:1.7};
function spawnPacks(){mons=[];G.packs=[];let pid=0;for(const[z,t,n]of PACKS)for(let i=0;i<n;i++){let c;for(let k=0;k<40;k++){c=randPt(z);if(G.packs.every(p=>Math.hypot(p.x-c.x,p.y-c.y)>7)&&WARPS.every(w=>Math.hypot(w.x-c.x,w.y-c.y)>6)&&dist(c,BELLK)>6)break}
 const pk={id:pid++,z,t,x:c.x,y:c.y};G.packs.push(pk);const cnt=MT[t].pack||ri(7,10);for(let j=0;j<cnt;j++){const p=nearPt(c,2.5,z);mons.push(mkMon(t,p.x,p.y,{pack:pk.id}))}const p=nearPt(c,1,z);mons.push(mkMon(t,p.x,p.y,{pack:pk.id,leader:1}))}}
function respawn(m){const pk=G.packs[m.pack];const p=pk?nearPt(pk,2.5,pk.z):randPt(zoneAt(m.hx,m.hy));Object.assign(m,mkMon(m.t,p.x,p.y,{pack:m.pack,leader:m.leader}));mapRespawn(m,pk);burst(m,'#ffffff',6)}
function foes(){const a=[];if(!P.dead)a.push(P);for(const x of allies)if(!x.down&&!x.out)a.push(x);return a}
function pickFoe(m){if(G.cry&&m.tag==='pqd')return G.cry;let b=null,bd=1e9;for(const f of foes()){let d=dist(f,m);if(d>(m.boss?20:16))continue;if(f===P&&m.taunt>0)d-=50;if(m.tauntA===f&&m.tauntT>G.t)d-=60;if(f.pal==='tank'&&d<3)d-=3;if(d<bd){bd=d;b=f}}return b}
function upM(m,dt){const d=MT[m.t];
 if(m.dead){if(!m.temp&&m.rt>0){m.rt-=dt;if(m.rt<=0)respawn(m)}return}
 m.fl-=dt;m.slow-=dt;m.cd-=dt;m.atkA-=dt;m.vuln-=dt;m.taunt-=dt;if(m.boss==='world'&&m.hp<m.mhp&&G.t-(m.lastHurt||G.t)>30){m.hp=m.mhp;m.cont={};m.nap=0;m.enr=0;log('แมวเมฆยักษ์ฟื้นพลังเต็ม (ไม่มีใครตีนาน 30 วิ)')}
 if(m.kx||m.ky){step(m,m.kx,m.ky,Math.hypot(m.kx,m.ky),dt);m.kx*=Math.pow(.02,dt);m.ky*=Math.pow(.02,dt);if(Math.hypot(m.kx,m.ky)<.3)m.kx=m.ky=0}
 stTick(m,dt);if(m.frz>0)return;if(m.afx&&m.st==='chase')afxTick(m,dt,m.foe);
 if(m.sleep>0){m.sleep-=dt;if(m.sleep<=0)log(d.n+' ตื่นแล้ว!');return}
 if(m.st==='idle'){if(!P.dead&&d.aggro&&dist(m,P)<d.aggro){m.st='chase';linkAggro(m)}m.wt-=dt;if(m.wt<=0){m.wt=2+R()*3;m.wx=m.hx+(R()-.5)*4;m.wy=m.hy+(R()-.5)*4}if(Math.hypot(m.wx-m.x,m.wy-m.y)>.1&&step(m,m.wx-m.x,m.wy-m.y,d.spd*.4,dt)===0)m.wt=0;return}
 m.ft-=dt;if(m.ft<=0||!m.foe||m.foe.down||(m.foe===P&&P.dead)){m.ft=.5;m.foe=pickFoe(m)}const f=m.foe;
 if(!f){if(!m.temp||m.boss)m.st='idle';return}const leash=m.boss?16:12,home=Math.hypot(m.x-m.hx,m.y-m.hy);
 if((!m.temp||m.boss)&&(home>leash||dist(f,m)>leash+4)){m.st='idle';m.cpath=null;if(m.boss==='world'){m.x=m.hx;m.y=m.hy;if(P.tg===m)P.tg=null;burst(m,'#ffffff',10);return}m.hp=m.mhp;m.cont={};m.enr=0;m.sum=0;m.nap=0;if(P.tg===m){m.ban=G.t+30;P.tg=null}if(m.boss){m.x=m.hx;m.y=m.hy}return}
 if(!f)return;const rng=d.rng+(f.sc||0)*.2;
 if(m.boss)bossAI(m,dt,f);else if(!d.spin&&P.lv>=3&&!(m.busy>0))mobSpec(m,f,d,dt);if(d.spin&&m.busy<=0){m.spc=(m.spc??2)-dt;if(m.spc<=0&&dist(f,m)<2.6){m.spc=5;m.busy=1.1;tele(m.x,m.y,2.5,1.0,m.atk*1.5)}}if(m.busy>0){m.busy-=dt;return}
 if(d.kite&&dist(f,m)<2){step(m,m.x-f.x,m.y-f.y,d.spd,dt);m.walk=1}
 if(dist(f,m)>rng){if(!(m.root>0))chase(m,f,d.spd*(m.enr?1.35:1)*(hasA(m,'hasty')?1.4:1)*(m.st5&&m.st5.k==='wet'?.8:1),dt)}else{faceTo(m,f);if(m.cd<=0){m.cd=d.aspd*(m.enr?.7:1)*(m.ph?.87:1)*(hasA(m,'hasty')?.714:1)*(m.st5?m.st5.k==='heavy'?1.2:m.st5.k==='gust'?1.1:1:1);m.atkA=.15;if(d.proj){const ff=f;shoot(m,ff,'star',()=>{if(ff===P)mhit(m,1);else if(!ff.cry&&!ff.down)allyHurt(ff,m.atk)})}else if(f===P){if(m.blind>0&&R()<.3)txt(P,'MISS','#a8e8ff');else mhit(m,1)}else if(f.cry){G.pq.chp-=m.atk;txt(f,m.atk,'#ff4d5e')}else allyHurt(f,m.atk)}}}
function mobSpec(m,f,d,dt){if(m.spc==null)m.spc=2+R()*5;m.spc-=dt;if(m.spc>0||dist(f,m)>(d.proj?d.rng+.5:2.4))return;if(G.tele.filter(t=>t.ms).length>=3){m.spc=.3+R()*.5;return}
 const L=!!m.leader,w=L?1:.8,mul=(L?3:f===P&&P.auto?2:2.5)*(d.telM||1);m.spc=L?6:(f===P&&P.auto?11:7)+R()*2;m.busy=w+.3;faceTo(m,f);m.atkA=w;
 if(d.proj||d.kite)tele(f.x,f.y,L?1.7:1.3,w,m.atk*mul,{hos:1,ms:1});else tele(m.x,m.y,(L?2.1:1.6)+(m.sc-1)*.6,w,m.atk*mul,{hos:1,ms:1})}
function sepAllies(){const L=allies.filter(a=>!a.down&&!a.out);for(let i=0;i<L.length;i++){const a=L[i];for(let j=i+1;j<=L.length;j++){const b=j<L.length?L[j]:P,dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),r=b===P?.8:.75;if(d<r){const k=d>1e-4?d:1,ux=d>1e-4?dx/k:Math.cos(i*2.1),uy=d>1e-4?dy/k:Math.sin(i*2.1),p=(r-d)*(b===P?.5:.25);if(!blocked(a.x-ux*p,a.y-uy*p)){a.x-=ux*p;a.y-=uy*p}if(b!==P&&!blocked(b.x+ux*p,b.y+uy*p)){b.x+=ux*p;b.y+=uy*p}}}}}
function separate(){sepAllies();const near=mons.filter(m=>!m.dead&&Math.abs(m.x-P.x)<14&&Math.abs(m.y-P.y)<14);for(let i=0;i<near.length;i++)for(let j=i+1;j<near.length;j++){const a=near[i],b=near[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),r=.32*(a.sc+b.sc);if(d<r&&d>1e-4){const p=(r-d)/2*.5,ux=dx/d*p,uy=dy/d*p;if(!a.boss&&!blocked(a.x-ux,a.y-uy)){a.x-=ux;a.y-=uy}if(!b.boss&&!blocked(b.x+ux,b.y+uy)){b.x+=ux;b.y+=uy}}}}
/* ---------- rewards ---------- */
function dropAt(e,k,v,it){G.drops.push({x:e.x+(R()-.5)*1.2,y:e.y+(R()-.5)*1.2,k,v,it,t:0})}
function kill(m){m.dead=true;if(m.t==='shadowself')trialWin();pmKill(m);if(MAP==='isle3')i3Kill(m);if(MAP==='castle')c3Kill(m);if(MAP==='isle5')r5Kill(m);if(MAP==='isle6')r6Kill(m);if(MAP==='isle7')r7Kill(m);if(G.ch)chKill(m);if(ggLine()==='aco')ggAdd(2);if(hasA(m,'boom')){tele(m.x,m.y,2,1.2,m.atk*3,{col:'#ff7a5c'});txt(m,'จะระเบิด!','#ff7a5c',1)}const AN=m.afx?m.afx.length:0;m.rt=m.leader?30:12;const d=MT[m.t],ec=(EL[d.el]||EL.neutral).c;burst(m,ec,m.leader||m.boss?20:8);burst(m,'#ffffff',m.leader||m.boss?8:3);if(m.leader||m.boss){G.hs=Math.max(G.hs||0,.15);G.slowT=.2}for(let i=0;i<(m.leader?9:5);i++)G.fx.push({k:'puf',x:ix(m.x,m.y)+(R()-.5)*12,y:iy(m.x,m.y)-6+(R()-.5)*6,l:.4});
 if(P.tg===m){P.tg=nearest(5,P,x=>x.st==='chase'&&!x.boss)||nearest(4,P,x=>!x.boss);P.q=null}const mine=!P.dead&&((m.cont.__me||0)>0||dist(P,m)<12);
 if(mine&&!(m.boss==='world'&&!(m.cont.__me>0))){G.combo.n++;G.combo.t=3;if(G.combo.n===50||G.combo.n===100||G.combo.n%100===0&&G.combo.n>100){banner(G.combo.n+' COMBO!',1.4);G.shake=Math.max(G.shake,.3)}G.combo.best=Math.max(G.combo.best,G.combo.n);
  const cb=Math.min(.5,G.combo.n/200),B=P.B,gap=d.lv>P.lv?Math.min(1.25,1+.05*(d.lv-P.lv)):P.lv-d.lv>5?Math.max(.1,1-.1*(P.lv-d.lv-5)):1;P.stk=(P.stk||0)+1;if(P.lv>=3&&P.stk%10===0&&P.stk<=(P.auto?100:200))txt(P,'สตรีค +'+Math.round((stkMul()-1)*100)+'%','#ffb3e6');gain(Math.round(m.exp*gap*(1+cb+(B['exp%']||0)/100)*stkMul()*Math.pow(1.2,AN)));
  P.book[m.t]=(P.book[m.t]||0)+1;qbKill(m);const bk=BOOK[m.t];if(bk)for(const[th]of bk)if(P.book[m.t]===th){log('สมุดมอน: '+d.n+' ครบ '+th+' ตัว ได้โบนัสถาวร!');derive()}
  if(B.killHeal)P.hp=Math.min(P.mhp,P.hp+P.mhp*B.killHeal/100);if(B.loveHeal){P.hp=Math.min(P.mhp,P.hp+P.mhp*B.loveHeal/100);for(const a of allies)if(!a.down&&a.hp>0)a.hp=Math.min(a.mhp,a.hp+a.mhp*B.loveHeal/100)}tarotKill();if(m.boss)tarotBossKill(m);bondKill(m);
  const pt=P.pets[P.petI];if(pt&&pt.aff<300){pt.aff++;const rq=petReq(pt);if(rq&&pt.aff===rq.aff)log(MT[pt.t].n+' ผูกพันครบ '+rq.aff+' แล้ว! ไปวิวัฒนาการที่ เมนู → กระเป๋า → สัตว์เลี้ยง')}
  if(m.leader||m.boss==='dungeon'){const ld=!!m.leader,ev=P.evp||(P.evp={l:0,b:0});const c=ld?'l':'b';ev[c]++;const ch=ld?1/40:1/3,pity=ld?80:6;if(R()<ch||ev[c]>=pity){ev[c]=0;P.evst=(P.evst||0)+1;banner('ได้หินวิวัฒน์!',2);txt(P,'หินวิวัฒน์','#c9b8ff',1)}}
  const gm=(1+(B['gold%']||0)/100)*stkMul()*(1+.25*AN),big=m.boss?8:m.leader?3:1;
  if(R()<(m.boss?1:.7))for(let i=0;i<big;i++)dropAt(m,'gold',Math.max(1,Math.round(ri(d.lv,d.lv*3)*gm*(d.lv>=30?GOLD_HI:1))));
  if(R()<(m.boss?1:m.leader?.4*(1+.25*AN):.05))dropAt(m,'pot',m.boss?3:1);
  if(R()<(m.boss?1:m.leader?.3*(1+.25*AN):.04))dropAt(m,'ore',m.boss?ri(3,5):1);
  const tier=gTier(d.lv);
  if(R()<(m.boss?1:m.leader?.25*(1+.25*AN):.015)*(1+(P.B['drop%']||0)/100))dropAt(m,'gear',0,rarUp(makeGear(tier,m.boss?2:m.leader?1:0),m,d.lv));
  if(m.tag==='rare')cardDrop(m);else if(CARD[cardK(m.t)]){const ck=cardK(m.t),cr=m.boss==='world'?1/4:m.boss?1/8:m.leader?1/40:1/400;P.pity=P.pity||{};const pv=(P.pity[ck]||0)+cr;if(R()<cr||pv>=(m.boss?1.5:2)-1e-9){P.pity[ck]=0;cardDrop(m,ck)}else P.pity[ck]=pv}}
 if(mine&&P.story){if(m.t==='chimebird'&&P.story.bell===1&&P.story.frag<10&&R()<.35)dropAt(m,'frag',1);if(m.t==='kiteking'&&P.story.bell===2){P.story.bell=3;log('ระฆังเงียบ: กลับไปหาป้าระฆังเพื่อรับรางวัล')}}
 if(m.tag==='sw'&&G.swarm){G.swarm.left--}
 if(m.tag==='pq'&&G.pq&&G.pq.stage===1&&R()<.75)dropAt(m,'key',1);
 if(m.boss==='dungeon')dungWin(m);if(m.boss==='pq')pqWin(m);
 if(m.boss==='world'){if(m.cont.__me>0)wbWin(m);else{wbEnd();log('เพื่อน NPC ล้มแมวเมฆยักษ์ไปแล้ว ต้องร่วมตีถึงจะได้รางวัล')}}}
function gain(e){if(P.lv>=MAXLV){tarotOverflow(e);return}P.exp+=e;txt(P,'+'+e+' EXP','#ffd84a');let up=false;while(P.lv<MAXLV&&P.exp>=need(P.lv)){P.exp-=need(P.lv);P.lv++;P.pts+=5;P.spt+=1;up=true;destUnlockCheck();tarotLevelUp();if(P.lv===AFX_LV){banner('ปลดล็อก: หัวโจกสุ่มนิสัย!',2.6);log('หัวโจกฝูงจะมีนิสัยพิเศษเขียนไว้เหนือหัว ระวังระเบิดตอนตายและโล่ฟอง ดรอปดีขึ้น')}if(P.lv===ST_LV){banner('ปลดล็อก: คอมโบธาตุ!',2.6);log('ตีติดสถานะธาตุบนมอน แล้วใช้อีกธาตุซ้อนให้เกิดปฏิกิริยา ดูสูตรได้ที่เมนู ปลดล็อก')}if(P.lv===10){banner('ได้สัตว์ขี่: นกปุยวิ่ง!',2.6);log('นกปุยวิ่งพาวิ่งเร็วขึ้น 40% นอกการต่อสู้ ขึ้นขี่เองเมื่อไม่ได้สู้ 3 วิ · กด R เปิด/ปิด')}if(P.lv===3){banner('ปลดล็อก: วงแดง + กลิ้งหลบ!',2.6);log('มอนจะมีท่าพิเศษวงแดง กด Space หรือปุ่มกลิ้ง (สีชมพู) เพื่อกลิ้งออก หลบตอนวงใกล้ระเบิด = เฉียด! ATK +30% 3 วิ')}if(P.lv===10){if((P.party||[]).length>1)spawnPals();else log('Lv 10! พาเพื่อน AI ได้ 2 คนแล้ว (ปาร์ตี้ P ในหมู่บ้าน)')}}
 if(up){derive();askPoints();const inBoss=G.dung&&dist(P,ALTAR)<20||G.wb.boss&&dist(P,G.wb.boss)<15||G.pq;if(!inBoss){P.hp=P.mhp;P.sp=P.msp}banner('เลเวลอัป! Lv '+P.lv,1.8);burst(P,'#ffd84a',24);log('Lv '+P.lv+' ได้แต้มสเตตัส 5 และแต้มสกิล 1');if(canJob())log('เปลี่ยนอาชีพได้แล้ว! กดปุ่มด้านบน');else if(canJobLv()&&P.lv===JOBLV[JOB[P.job].t])log('ถึงเลเวลเปลี่ยนอาชีพแล้ว · '+jobGate());save()}}
const JOBLV=[10,40,70,120,160];
function jobGate(){const t=JOB[P.job].t;if(t===0)return'';return''}
function canJobLv(){const j=JOB[P.job];return j.next&&j.next.length&&P.lv>=JOBLV[j.t]}
function canJob(){return canJobLv()&&!jobGate()}
function changeJob(k){if(!canJob()||!JOB[P.job].next.includes(k))return;P.job=k;P.trFree=1;P.apFree=1;pmReset();for(const s of JOB[k].sk)P.skl[s]=P.skl[s]||1;const w=P.eq.weapon;if(w&&!canEq(w)){P.inv.push(w);P.eq.weapon=null;log('อาวุธเดิมใช้ไม่ได้กับสายนี้ ย้ายเข้ากระเป๋าแล้ว')}
 derive();P.hp=P.mhp;P.sp=P.msp;buildSkills();banner('เป็น '+JOB[k].n+' แล้ว!',2.6);jobFan(k);burst(P,'#fff3a0',30);G.fx.push({k:'pil',x:ix(P.x,P.y),y:iy(P.x,P.y),l:1.4});if(JOB[k].t===2)log('สกิลเชื่อม "'+LINKB[JOB[k].line].n+'" จะช่วยตัวละครอื่นในบัญชีนี้');save()}
/* ---------- items ---------- */
function rollRar(b=0){const x=R()*100;if(x<.1+.3*b)return 3;const r=x-b*12;return r<13?2:r<38?1:0}
/* ---------- card drop ceremony ---------- */
let ACX=null;function chime(){try{ACX=ACX||new(window.AudioContext||window.webkitAudioContext)();const t0=ACX.currentTime;[784,988,1175,1568].forEach((f,i)=>{const o=ACX.createOscillator(),g=ACX.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t0+i*.09);g.gain.linearRampToValueAtTime(.12,t0+i*.09+.02);g.gain.exponentialRampToValueAtTime(.001,t0+i*.09+.5);o.connect(g);g.connect(ACX.destination);o.start(t0+i*.09);o.stop(t0+i*.09+.55)})}catch(e){}}
function showShot(){if(window.top!==window)return;let b=document.getElementById('shotB');if(!b){b=document.createElement('button');b.id='shotB';b.textContent='📸 เก็บภาพ';b.onclick=()=>{cv.toBlob(bl=>{if(!bl)return;const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='puffpuff-card.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3)});b.style.display='none';fr.classList.remove('cfx')};fr.appendChild(b)}b.style.display='block';clearTimeout(b._t);b._t=setTimeout(()=>{b.style.display='none';fr.classList.remove('cfx')},6e3)}
function cardDrop(m,ck){ck=ck||m.t;fr.classList.add('cfx');clearTimeout(cardDrop._t);if(window.top!==window)cardDrop._t=setTimeout(()=>fr.classList.remove('cfx'),2400);dropAt(m,'card',ck);G.hs=Math.max(G.hs||0,1);G.cardFx={t:2.2,k:ck};chime();log('การ์ด'+MT[ck].n+' ดรอป!');if(typeof showShot==='function')showShot()}
/* ---------- story: the silent bell ---------- */
function bellAct(a){P.story=P.story||{bell:0,frag:0};const s=P.story;if(dist(P,BELLK)>3){log('คุยกับป้าระฆังที่ทางเข้าทุ่งระฆังลม');return}
 if(a==='take'&&s.bell===0){if(P.lv<24){log('ป้าระฆัง: กลับมาตอน Lv 24 นะจ๊ะ ทุ่งนี้ลมแรง');return}s.bell=1;log('เควสต์ระฆังเงียบ: เก็บเศษกระดิ่ง 10 ชิ้นจากนกกระดิ่ง')}
 else if(a==='give'&&s.bell===1&&s.frag>=10){s.frag-=10;s.bell=2;banner('ระฆังเกือบดังแล้ว...',2);log('ปราบราชาว่าวพายุ: กวาดฝูงบุกในทุ่งระฆังลมครบ 3 ระลอกแล้วมันจะโผล่มา')}
 else if(a==='claim'&&s.bell===3){s.bell=4;const x=Math.round(need(P.lv)*.1);gain(x);P.title='ผู้ปลุกระฆัง';const it=makeGear(3,2,'neck');it.n='กระดิ่งลมสงบ';it.opts=[{k:'res_wind%',v:20},{k:'move%',v:3}];if(P.inv.length<40)P.inv.push(it);else dropAt(P,'gear',0,it);
  banner('ระฆังดังกังวาน! ได้ฉายา "ผู้ปลุกระฆัง"',3);log('รางวัล: +'+x+' EXP · ฉายา ผู้ปลุกระฆัง · กระดิ่งลมสงบ (กันลม 20% · เดินเร็ว 3%)');burst(P,'#bfe8ff',24)}
 save()}
/* ---------- hunt quest board ---------- */
function qbPool(){const all=[...new Set(ZMON.slice(0,5).flat())];let p=all.filter(t=>MT[t].lv<=P.lv+3&&MT[t].lv>=P.lv-9);if(!p.length)p=all.filter(t=>MT[t].lv<=P.lv+3).slice(-3);return p}
function mkQuest(){const pool=qbPool();if(!pool.length)return null;const lead=R()<.2&&P.lv>=5,t=pickOne(pool),ml=MT[t].lv;
 if(lead)return{t,lead:1,n:3,got:0,g:Math.round(3*(40+ml*12)),ore:2,ms:P.lv>=12?1:0};const n=5*ri(4,8);return{t,n,got:0,x:Math.round(n*MT[t].exp*.2),g:Math.round(n*(4+ml*1.2)),ore:R()<.5?1:0,candy:R()<.3?1:0}}
function qbInit(){P.qb=P.qb||{offer:[],act:[],done:0};while(P.qb.offer.length<3){const q=mkQuest();if(!q)break;P.qb.offer.push(q)}}
function qbTake(i){qbInit();if(P.qb.act.length>=3){log('รับเควสต์ได้พร้อมกันสูงสุด 3 อัน');return}const q=P.qb.offer.splice(i,1)[0];if(!q)return;P.qb.act.push(q);qbInit();log('รับเควสต์: ล่า'+(q.lead?'หัวหน้าฝูง':'')+MT[q.t].n+' '+q.n+' ตัว');save()}
function qbDrop(i){P.qb.act.splice(i,1);save()}
function qbTurn(i){const q=P.qb.act[i];if(!q||q.got<q.n)return;if(dist(P,BOARD)>3){log('ส่งเควสต์ที่บอร์ดเควสต์ในหมู่บ้าน');return}P.qb.act.splice(i,1);P.gold+=q.g;P.ore+=q.ore||0;P.candy+=q.candy||0;P.mstone+=q.ms||0;P.qb.done++;const qx=q.lead?Math.round(need(P.lv)*.04):(q.x||0);if(qx)gain(qx);
 txt(P,'+'+q.g+'G','#ffd84a');log('ส่งเควสต์สำเร็จ +'+q.g+'G'+(qx?' +'+qx+' EXP':'')+(q.ore?' แร่ '+q.ore:'')+(q.candy?' ขนม '+q.candy:'')+(q.ms?' หินเวท '+q.ms:''));burst(P,'#ffd84a',12);qbInit();save()}
function qbKill(m){if(!P.qb)return;for(const q of P.qb.act)if(q.t===m.t&&(!q.lead||m.leader)&&q.got<q.n){q.got++;if(q.got===q.n){log('เควสต์ครบแล้ว! กลับไปส่งที่บอร์ดในหมู่บ้าน');txt(P,'เควสต์ครบ!','#8dff9a')}}}
function makeGear(tier,rb=0,kind){if(kind==='armor')kind='top';if(!kind){const r=R()*95;kind=r<25?'weapon':r<45?'top':r<60?'hat':r<75?'bot':pickOne(ACCS)}const rar=rollRar(rb),tm=TMUL[tier];const it={id:UID++,k:kind,tier,rar,ref:0,opts:[],cards:[],slots:RSLOT[rar]};
 if(kind==='weapon'){const line=JOB[P.job].line;const wt=line&&R()<.75?pickOne(WTOK[line]):pickOne(Object.keys(WB));it.wt=wt;it.base={};for(const k in WB[wt])it.base[k]=k==='crit'?WB[wt][k]:Math.round(WB[wt][k]*tm);if(R()<.15)it.el=pickOne(['fire','water','earth','wind']);it.n=TIERN[tier]+' '+WTN[wt]+(it.el?' ('+EL[it.el].n+')':'')}
 else if(ARMF[kind]){const a=mkArm(kind,tier,rar);it.base=a.base;it.n=a.n}
 else if(kind==='ring'){const OF=['str','int','dex','agi','luk'];let ms=null;try{const w=autoBuild();ms=OF.filter(k=>w[k]!=null).sort((a,b)=>w[b]-w[a])[0]}catch(e){}const s=ms&&R()<.7?ms:pickOne(OF);it.base={['st_'+s]:Math.max(1,Math.round((1+tier*2)*.55))};it.n='แหวน'+TIERN[tier]+' '+STN[s]}
 else if(kind==='neck'){const s=pickOne(['vit','int']);it.base={hp:Math.round(6.5*tm),['st_'+s]:Math.max(1,Math.round((1+tier*2)*.3))};it.n='สร้อย'+TIERN[tier]+' '+STN[s]}
 else{it.k='cloak';it.base={def:Math.max(1,Math.round(.4*tm)),'move%':3};it.n='ผ้าคลุม'+TIERN[tier]}
 rollOpts(it);return it}
const ACCX=[['crit',3],['exp%',3],['gold%',5],['aspd%',2],['vsBoss%',4]];
function rollOpts(it){it.opts=[];const pool=OPT.slice(),ac=ACCS.includes(it.k);for(let i=0;i<RAROPT[it.rar]-(ac?1:0);i++){const o=pool.splice(Math.floor(R()*pool.length),1)[0];it.opts.push({k:o.k,v:Math.round(ri(o.lo,o.hi)*(1+Math.min(3,it.tier)*.25)*OPTM[it.rar])})}if(ac){const o=pickOne(ACCX);it.opts.push({k:o[0],v:o[1]})}}
function canEq(it){if(it.k!=='weapon')return true;const l=JOB[P.job].line;return!l||WTOK[l].includes(it.wt)}
function equip(id){const i=P.inv.findIndex(x=>x.id===id);if(i<0)return;const it=P.inv[i];if(!canEq(it)){log('สายอาชีพนี้ใช้ '+WTN[it.wt]+' ไม่ได้');return}P.inv.splice(i,1);if(P.eq[it.k])P.inv.push(P.eq[it.k]);P.eq[it.k]=it;derive()}
function unequip(s){if(!P.eq[s])return;if(P.inv.length>=40){log('กระเป๋าเต็ม');return}P.inv.push(P.eq[s]);P.eq[s]=null;derive()}
const GOLD_HI=.3,REF_HI=4,SCROLL_COST=10000,SALV_ORE=.4,MS_COST=2000,MS_DAY=20;let salvArm=null;function msLeft(){const d=new Date().toDateString();if(!P.msBuy||P.msBuy.d!==d)P.msBuy={d,n:0};return Math.max(0,MS_DAY-P.msBuy.n)}const salvJunk=i=>i.rar===0&&!i.ref&&!i.set&&!i.cards.length;
function salvage(id,q){const i=P.inv.findIndex(x=>x.id===id);if(i<0)return{o:0,m:0};const it=P.inv[i];P.inv.splice(i,1);const o=Math.max(1,Math.round(((1+it.tier)*(1+it.rar)+(it.ref||0))*SALV_ORE)),m=it.rar>=2?it.rar-1:it.rar===1&&R()<.3?1:0;P.ore+=o;P.mstone+=m;for(const c of it.cards||[])P.cards.push(c);if(!q){log('ย่อย '+it.n+' ได้แร่ '+o+(m?' หินเวท '+m:'')+(it.cards&&it.cards.length?' (คืนการ์ดแล้ว)':''));txt(P,'+'+o+' แร่','#c9e0ff')}return{o,m}}
function sellIt(id){const i=P.inv.findIndex(x=>x.id===id);if(i<0)return;const it=P.inv[i];P.inv.splice(i,1);const g=Math.round(15*TMUL[it.tier]*(1+it.rar)*(1+it.ref*.3));P.gold+=g;log('ขาย '+it.n+' ได้ '+g+'G')}
const refCost=it=>{const n=it.ref+1;return{g:Math.round(40*n**1.7*(1+it.tier*.5)*({hat:.4,top:.65,bot:.45}[it.k]||1)*(it.ref>=5&&it.ref<=9?REF_HI:1)*(it.ref>=10?6:1)),o:1+Math.floor(n/3),s:it.ref>=10?it.ref-9:0}};
function refine(it,useScroll){if(!it)return;if(it.ref>=REFMAX){log('ตีบวกสูงสุด +'+REFMAX);return}if(it.ref>=10&&JOB[P.job].t<4){log('ตีบวกเกิน +10 ปลดเมื่อเปลี่ยนอาชีพขั้น 4');return}const c=refCost(it);if(P.gold<c.g||P.ore<c.o||(P.star||0)<c.s){log(c.s?'เหรียญ แร่ หรือแร่ดาวไม่พอ':'เหรียญหรือแร่ไม่พอ');return}if(c.s)P.star-=c.s;if(useScroll&&P.scroll<1){log('ไม่มีคัมภีร์กันพัง');return}
 P.gold-=c.g;P.ore-=c.o;if(R()<REFR[it.ref]){it.ref++;banner('ตีบวกสำเร็จ! +'+it.ref,1.4);burst(P,'#ffd84a',16)}else{if(it.ref>=5){if(useScroll){P.scroll--;log('ตีบวกพลาด แต่คัมภีร์ช่วยไว้')}else{const l=1;it.ref=Math.max(0,it.ref-l);log('ตีบวกพลาด! ลดลง '+l+' ขั้น เหลือ +'+it.ref);G.shake=.3}}else log('ตีบวกพลาด แต่ระดับไม่ลด');banner('พลาด...',1)}derive();save()}
function reroll(it){if(!it||!it.rar)return;if(P.mstone<1){log('ต้องใช้หินเวท 1 ก้อน');return}P.mstone--;rollOpts(it);burst(P,'#c9b8ff',12);derive();save()}
function socket(it,ck){const i=P.cards.indexOf(ck);if(i<0||!it||it.cards.length>=it.slots)return;P.cards.splice(i,1);it.cards.push(ck);derive();log('ใส่การ์ด '+MT[ck].n+' ลงใน '+it.n);save()}
function pickup(d){if(d.k==='frag'){P.story=P.story||{bell:1,frag:0};P.story.frag++;txt(P,'เศษกระดิ่ง '+P.story.frag+'/10','#bfe8ff');if(P.story.frag===10)log('เศษกระดิ่งครบ 10 แล้ว! กลับไปหาป้าระฆัง');return}if(d.k==='gold'){P.gold+=d.v;txt(P,'+'+d.v+'G','#ffe27a')}else if(d.k==='pot'){P.pots+=d.v;txt(P,'+ยา','#8dff9a')}else if(d.k==='ore'){P.ore+=d.v;txt(P,'+แร่ '+d.v,'#c9b8ff')}else if(d.k==='mstone'){P.mstone+=d.v;txt(P,'+หินเวท '+d.v,'#e6b8ff')}
 else if(d.k==='gear'){if(P.inv.length>=40){if(!d.full){log('กระเป๋าเต็ม (40 ช่อง) ขายของกับคุณหมีก่อน');d.full=1}return false}P.inv.push(d.it);log('ได้ '+RARN[d.it.rar]+': '+d.it.n);gearGot(d.it);txt(P,d.it.n,RARC[d.it.rar],d.it.rar>=2)}
 else if(d.k==='card'){P.cards.push(d.v);banner('ได้การ์ด '+MT[d.v].n+'!',2);log('การ์ด '+MT[d.v].n+': '+CARD[d.v].d)}else if(d.k==='key'){if(G.pq){G.pq.keys++;txt(P,'กุญแจ '+G.pq.keys+'/10','#ffd84a')}}
 else if(d.k==='chest'){openChest(d.v)}return true}
function openChest(lv){const t=gTier(lv);P.gold+=lv*40;P.ore+=2;const g=makeGear(t,1);if(P.inv.length<40){P.inv.push(g);gearGot(g)}banner('เปิดหีบ! ได้ '+g.n,2.2);log('หีบรางวัล: '+lv*40+'G แร่ 2 และ '+g.n);burst(P,'#ffd84a',20)}

/* arcana rarity (rar 4) */
function setRar(it,r,msg){it.rar=r;it.slots=RSLOT[r];rollOpts(it);if(msg)banner(msg,2.4);return it}
function arcRoll(it,p){if(!it||!p||R()>=p)return it;return setRar(it,RAR_ARC,'✨ ได้ของระดับอาร์คานา!')}
/* boss-only high rarities: green (boss), red/pink (boss Lv150+), arcana */
function rarUp(it,m,lv){if(!m.boss)return it;const w=m.boss==='world';if(R()<(w?.01:.0025))return setRar(it,RAR_ARC,'✨ ได้ของระดับอาร์คานา!');if(lv>=150){if(R()<.015)return setRar(it,6,'🌸 ได้ของระดับซากุระ!');if(R()<.05)return setRar(it,5,'❤️ ได้ของระดับทับทิม!')}if(R()<(w?.016:.006))return setRar(it,4,'💚 ได้ของระดับมรกต!');return it}
