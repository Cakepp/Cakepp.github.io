/* ---------- v4.50: party quest board — 7 quests, each with its own goal ---------- */
const PQS=[
 {id:'mush',lv:8,ic:'🍄',n:'ราชาเห็ดพองลม',d:'เก็บกุญแจ 10 ดอก → ปกป้องคริสตัล 40 วิ → ล้มราชาเห็ด'},
 {id:'cart',lv:20,ic:'💎',n:'คุ้มกันคริสตัลเดินทาง',d:'คริสตัลจะลอยไปตามทางเมื่อเราอยู่ใกล้ มอนจะรุมตีคริสตัล ห้ามให้แตก → ล้มราชาว่าวพายุ',mobs:['bee','hornet','ghost','golem'],boss:'kiteking',bh:.6,ba:.7,mul:.45},
 {id:'hold',lv:35,ic:'🚩',n:'ยึดธงสวนกุหลาบ',d:'ยืนในวงธงจนเต็ม 3 จุด ถ้ามีมอนในวง ธงจะหยุดเดิน → ล้มคนสวนไม้กวาดยักษ์',mobs:['snail','snaprose','topiary','snail2','snaprose2'],boss:'gardener',bh:.9,ba:.9,mul:.525},
 {id:'storm',lv:48,ic:'❄️',n:'รอดพายุหิมะ',d:'อยู่รอด 60 วิ มอนมาเป็นระลอกและแรงขึ้นเรื่อยๆ มีก้อนหิมะตกใส่ → ล้มราชินีหนาม',mobs:['penguin','snowball','owl','crab','penguin2','goat'],boss:'thornqueen',bh:1.3,ba:1.25,mul:.59},
 {id:'lamp',lv:62,ic:'🏮',n:'จุดโคมตามลำดับ',d:'โคม 4 ดวงมีเลขกำกับ ยืนข้างโคมตามลำดับ 1→4 ถ้าผิดลำดับ โคมดับหมดและมีมอนโผล่ → ล้มเจ้าแม่โคมจันทร์',mobs:['lan1','cat1','kasa1','lan2','cat2','kasa2'],boss:'moonlantern',bh:.7,ba:.9,mul:.34},
 {id:'hunt',lv:75,ic:'🎯',n:'ล่าหัวหน้ากองพัน',d:'ล่าหัวหน้า 4 ตัวที่เดินทั่วเกาะให้ครบใน 150 วิ → ล้มราชาหุ่นเกราะ',mobs:['hound2','armour2','archer2','hound3','armour3','archer3'],boss:'armourking',bh:.9,ba:.9,mul:.17},
 {id:'rush',lv:85,ic:'👑',n:'ศึกบอสต่อเนื่อง',d:'บอส 3 ตัวมาต่อกันแบบไม่มีพัก: เจ้าแม่โคมจันทร์ → ราชาหุ่นเกราะ → ราชินีหอยสังข์',mobs:['gull2','bjelly2','sturtle2'],boss:'conchqueen',rush:[['moonlantern',.9,1.15],['armourking',.6,1.1],['conchqueen',.75,1]],mul:.4}];
const PQT=['pq','pqd','pqa','pqh','pqs'];
const _startPQ0=startPQ,_upPQ0=upPQ,_pqWin0=pqWin,_pqEnd0=pqEnd,_bossAI0=bossAI;
function pqReach(p){if(blocked(p.x,p.y))return false;const w=findPath(ISLE.x,ISLE.y,p.x,p.y);if(!w)return false;if(!w.length)return true;const e=w[w.length-1],ex=e.x!=null?e.x:e[0],ey=e.y!=null?e.y:e[1];return Math.hypot(ex-p.x,ey-p.y)<1.5}
function pqRing(n,r){const C=ISLE,o=[];for(let i=0;i<n;i++){const a=i*6.283/n+.4;let got=null;for(let rr=r;rr>=1.5&&!got;rr-=.75)for(const da of[0,.25,-.25,.5,-.5]){const p={x:Math.floor(C.x+Math.cos(a+da)*rr)+.5,y:Math.floor(C.y+Math.sin(a+da)*rr)+.5};if(pqReach(p)){got=p;break}}if(got)o.push(got)}return o.length?o:[{x:C.x,y:C.y}]}
function pqMobAtk(q){const d=MT[q.def.mobs[0]];return d.atk*hiAT(d.lv)}
startPQ=function(id){id=id||'mush';const def=PQS.find(q=>q.id===id);if(!def)return;if(P.lv<def.lv){log(def.n+' ต้อง Lv '+def.lv+' ขึ้นไป');return}if(G.pq)return;if(G.ch||G.dung||G.swarm||G.secret||G.trial){log('ทำกิจกรรมอื่นอยู่ ลองใหม่ทีหลัง');return}
 if(MAP!=='world')swapMap('world');if(id==='mush')return _startPQ0();
 closePanel();G.pq={id,def,stage:1,t:0,keys:0,chp:0,cmax:1,wv:0,boss:null};P.x=ISLE.x;P.y=ISLE.y+2;P.tg=null;P.dest=null;P.path=null;P.auto=false;G.cam.x=ix(P.x,P.y)-W/2;G.cam.y=iy(P.x,P.y)-H/2;
 allies=allies.filter(a=>a.home||a.pal);for(let i=0;i<3;i++)allies.push(mkAlly(i,P,null));const q=G.pq;
 if(id==='cart'){q.path=pqRing(8,4.6);q.pi=0;const s=q.path[0];G.cry={x:s.x,y:s.y,cry:true,sc:1.5};q.cmax=q.chp=Math.round(pqMobAtk(q)*90);q.dist=0;banner('คุ้มกันคริสตัล! อยู่ใกล้ๆ มันถึงจะเดิน',2.6)}
 else if(id==='hold'){q.flags=pqRing(3,4.2).map(p=>({x:p.x,y:p.y,r:1.7,p:0}));q.fi=0;banner('ยึดธง 3 จุด ยืนในวงที่เรืองแสง',2.6)}
 else if(id==='storm'){q.left=60;q.sn=3;banner('พายุหิมะ! อยู่รอด 60 วิ',2.6)}
 else if(id==='lamp'){const pts=pqRing(4,4.4);const ord=[0,1,2,3].sort(()=>R()-.5);q.lamps=pts.map((p,i)=>({x:p.x,y:p.y,n:ord[i]+1,lit:0,h:0}));q.next=1;banner('จุดโคมตามเลข 1 → 4',2.6)}
 else if(id==='hunt'){q.left=150;q.hs=[];for(const p of pqRing(4,6.5)){const m=addMon(pickOne(def.mobs),p,1,{tag:'pqh',leader:true,chase:0});if(m){q.hs.push(m);for(let i=0;i<2;i++)addMon(pickOne(def.mobs),p,2,{tag:'pq',chase:0})}}banner('ล่าหัวหน้า 4 ตัวใน 150 วิ',2.6)}
 else if(id==='rush'){q.ri=0;q.stage=3;pqBoss(q)}
 log('เควสต์ปาร์ตี้: '+def.n)};
function pqBoss(q){const d=q.def,r=d.rush?d.rush[q.ri]:[d.boss,d.bh||1,d.ba||1];clearTag('pq','pqd','pqh','pqs');G.cry=null;const m=mkMon(r[0],ISLE.x,ISLE.y-1,{temp:1,chase:1,hpM:r[1],atkM:r[2]});m.boss='pq';m.pqb=1;mons.push(m);q.boss=m;q.stage=3;G.shake=.5;burst(m,'#ff5d6c',24);banner((d.rush?'บอส '+(q.ri+1)+'/'+d.rush.length+': ':'บอส: ')+MT[r[0]].n,2.4)}
function pqSpawn(q,c,n,tag,r){const lim=tag==='pqd'?12:14;if(mons.filter(m=>!m.dead&&PQT.includes(m.tag)).length>=lim)return;for(let i=0;i<n;i++)addMon(pickOne(q.def.mobs),c,r||3,{tag:tag||'pq'})}
upPQ=function(dt){const q=G.pq;if(!q.id)return _upPQ0(dt);q.t+=dt;q.wv-=dt;const d=q.def;if(q.stage!==1)return;
 if(q.id==='cart'){if(q.chp<=0){banner('คริสตัลแตก! เควสต์ล้มเหลว',2.4);pqEnd(false);return}const c=G.cry,tg=q.path[(q.pi+1)%q.path.length],dx=tg.x-c.x,dy=tg.y-c.y,L=Math.hypot(dx,dy);
  if(dist(P,c)<4.5){const s=Math.min(L,.7*dt);c.x+=dx/L*s;c.y+=dy/L*s;q.dist+=s;if(L<.1)q.pi++}
  if(q.wv<=0){q.wv=4.5;const a=R()*6.283;pqSpawn(q,{x:c.x+Math.cos(a)*5,y:c.y+Math.sin(a)*5},3,'pqd',1.2)}
  if(q.pi>=q.path.length){banner('คริสตัลถึงที่หมาย!',2);pqBoss(q)}}
 else if(q.id==='hold'){const f=q.flags[q.fi];const inside=!P.dead&&Math.hypot(P.x-f.x,P.y-f.y)<f.r,cont=mons.some(m=>!m.dead&&PQT.includes(m.tag)&&Math.hypot(m.x-f.x,m.y-f.y)<f.r);if(inside&&!cont)f.p+=dt/12;f.cont=cont;
  if(q.wv<=0){q.wv=5;pqSpawn(q,f,3+q.fi,'pq',4)}
  if(f.p>=1){f.p=1;q.fi++;ring(f.x,f.y,2,'#9dff8a');if(q.fi>=q.flags.length)pqBoss(q);else banner('ยึดได้ '+q.fi+'/3 ไปธงถัดไป!',1.6)}}
 else if(q.id==='storm'){q.left-=dt;if(q.wv<=0){q.wv=4;pqSpawn(q,P,Math.min(7,3+Math.floor(q.t/15)),'pq',5)}q.sn-=dt;if(q.sn<=0){q.sn=Math.max(1.2,2.6-q.t/40);const A=pqMobAtk(q)*1.8;for(const f of foes().slice(0,3))tele(f.x+(R()-.5)*1.5,f.y+(R()-.5)*1.5,1.3,1.2,A,{col:'#dff4ff'})}
  if(q.left<=0){banner('รอดพายุแล้ว!',1.8);pqBoss(q)}}
 else if(q.id==='lamp'){if(q.wv<=0){q.wv=5;pqSpawn(q,ISLE,3,'pq',5)}for(const l of q.lamps){if(l.lit)continue;if(!P.dead&&Math.hypot(P.x-l.x,P.y-l.y)<1.4){l.h+=dt;if(l.h>=1.2){l.h=0;if(l.n===q.next){l.lit=1;q.next++;ring(l.x,l.y,1.6,'#ffd84a');txt(l,'โคม '+l.n+' ติด!','#ffd84a')}else{for(const o of q.lamps)o.lit=0;q.next=1;txt(P,'ผิดลำดับ! โคมดับหมด','#ff5d6c');pqSpawn(q,l,4,'pq',2)}}}else l.h=0}
  if(q.next>4)pqBoss(q)}
 else if(q.id==='hunt'){q.left-=dt;for(const h of q.hs){if(h.dead)h.pqGot=1;else if(h.pqGot)h.dead=true}for(const h of q.hs)if(!h.dead){if(h.sx==null||Math.hypot(h.x-h.sx,h.y-h.sy)>.4){h.sx=h.x;h.sy=h.y;h.st8=q.t}else if(q.t-h.st8>8&&dist(h,P)>3){const p=nearPt(ISLE,3);h.x=h.hx=p.x;h.y=h.hy=p.y;h.sx=h.x;h.sy=h.y;h.st8=q.t;burst(h,'#ff5d6c',10)}}const n=q.hs.filter(m=>m.pqGot).length;q.got=n;if(n>=q.hs.length){banner('ล่าครบ 4 ตัว!',1.8);pqBoss(q);return}if(q.left<=0){banner('หมดเวลา! เควสต์ล้มเหลว',2.4);pqEnd(false);return}if(q.wv<=0){q.wv=8;for(const h of q.hs)if(!h.pqGot)pqSpawn(q,h,1,'pq',2)}}};
pqWin=function(m){const q=G.pq;if(!q||!q.id)return _pqWin0(m);if(q.stage>=4)return;const d=q.def;
 if(d.rush&&q.ri<d.rush.length-1){q.ri++;q.boss=null;later(2,()=>{if(G.pq===q)pqBoss(q)});return}
 clearTag('pqa');const mul=d.mul||(.35+d.lv/200),L=Math.min(P.lv,d.lv+10),e=Math.round(need(L)*mul),g=Math.round((300+L*40)*mul*10);gain(e);P.gold+=g;log('รางวัล: '+e+' EXP · '+g+' ทอง');dropAt(P,'chest',L);P.mstone+=1+Math.floor(d.lv/30);P.ore+=4+Math.floor(d.lv/10);P.candy+=3;P.pqk++;const it=makeGear(Math.min(TMUL.length-1,Math.max(1,Math.floor((d.lv-5)/10)+1)),2);if(P.inv.length<40){P.inv.push(it);gearGot(it)}
 banner('เควสต์สำเร็จ! '+d.n,3);q.stage=4;later(4,()=>pqEnd(true))};
pqEnd=function(win){const q=G.pq;if(q&&q.id){clearTag(...PQT);if(q.boss)q.boss.dead=true;for(const m of mons)if(m.pqb)m.dead=true}return _pqEnd0(win)};
bossAI=function(m,dt,f){if(!m.pqb)return _bossAI0(m,dt,f);m.ai-=dt;const q=G.pq;if(!q)return;
 if(!m.enr&&m.hp<m.mhp*.4){m.enr=1;m.atk*=1.2;banner(MT[m.t].n+' โกรธ!',1.4);ring(m.x,m.y,3,'#ff5d6c')}if(m.ai>0)return;
 const k=(m.alt=(m.alt||0)+1)%3,A=m.atk,col='#ff8a5c';
 if(k===1){m.ai=m.enr?2.6:3.4;m.busy=.7;for(const o of foes())tele(o.x,o.y,1.7,1.2,A*1.5,{col})}
 else if(k===2){m.ai=3.6;m.busy=.9;const n=m.enr?6:4,a0=R()*6.283;for(let i=0;i<n;i++){const a=a0+i*6.283/n;teleL(m.x,m.y,m.x+Math.cos(a)*7,m.y+Math.sin(a)*7,.9,1.3,A*1.7,{col:'#ffb35c'})}}
 else{m.ai=4;m.busy=.6;if(mons.filter(o=>!o.dead&&o.tag==='pqa').length<5){for(let i=0;i<(m.enr?4:3);i++)addMon(pickOne(q.def.mobs),m,3,{tag:'pqa'});txt(m,'เรียกลูกน้อง!','#ff8a5c')}else tele(m.x,m.y,3.2,1.5,A*2,{col:'#ff5d6c'})}};
function pqHud(){const q=G.pq;if(!q)return'';if(!q.id)return q.stage===1?'กุญแจ '+q.keys+'/10':q.stage===2?'ปกป้องคริสตัล '+Math.ceil(q.left)+' วิ':'ล้มราชาเห็ด!';
 if(q.stage>=3)return q.def.rush?'บอส '+(q.ri+1)+'/'+q.def.rush.length:'ล้มบอส!';
 if(q.id==='cart')return'คริสตัล '+Math.max(0,Math.round(q.chp/q.cmax*100))+'% · ทาง '+Math.min(q.pi,q.path.length)+'/'+q.path.length;
 if(q.id==='hold'){const f=q.flags[q.fi];return'ธง '+(q.fi+1)+'/3 · '+Math.round(f.p*100)+'%'+(f.cont?' (มีมอนในวง!)':'')}
 if(q.id==='storm')return'รอดอีก '+Math.ceil(q.left)+' วิ';if(q.id==='lamp')return'จุดโคมดวงที่ '+Math.min(4,q.next)+'/4';if(q.id==='hunt')return'หัวหน้า '+(q.got||0)+'/4 · '+Math.ceil(q.left)+' วิ';return''}
function pqDraw(){const q=G.pq;if(!q||!q.id||MAP!=='world'||q.stage!==1)return;const el=(x,y,r,f,s)=>{cx.beginPath();cx.ellipse(SX(x,y),SY(x,y),r*16,r*8,0,0,7);if(f){cx.fillStyle=f;cx.fill()}if(s){cx.strokeStyle=s;cx.lineWidth=2;cx.stroke()}};
 if(q.id==='hold')q.flags.forEach((f,i)=>{const on=i===q.fi;el(f.x,f.y,f.r,f.p>=1?'rgba(157,255,138,.25)':on?'rgba(255,216,74,.18)':'rgba(255,255,255,.08)',f.cont&&on?'#ff5d6c':on?'#ffd84a':'#ffffff80');if(on&&f.p>0){cx.beginPath();cx.ellipse(SX(f.x,f.y),SY(f.x,f.y),f.r*16,f.r*8,0,-1.57,-1.57+f.p*6.283);cx.strokeStyle='#9dff8a';cx.lineWidth=4;cx.stroke()}ds(SP.totem,f.x,f.y,1,{})});
 if(q.id==='lamp')for(const l of q.lamps){el(l.x,l.y,1.4,l.lit?'rgba(255,216,74,.3)':'rgba(40,20,60,.25)',l.n===q.next?'#ffd84a':'#ffffff60');const r=ds(SP.totem,l.x,l.y,1,{});if(l.lit){cx.globalCompositeOperation='lighter';glow(SX(l.x,l.y),SY(l.x,l.y)-17,22,.5);cx.globalCompositeOperation='source-over'}cx.font='bold 14px sans-serif';cx.textAlign='center';cx.lineWidth=3;cx.strokeStyle='#3a2230';cx.fillStyle=l.lit?'#ffd84a':'#fff';const t=String(l.n),X=SX(l.x,l.y),Y=SY(l.x,l.y)-34;cx.strokeText(t,X,Y);cx.fillText(t,X,Y);if(l.h>0){cx.fillStyle='#ffd84a';cx.fillRect(X-10,Y+4,Math.round(20*l.h/1.2),3)}}
 if(q.id==='cart'){const n=q.path[(q.pi+1)%q.path.length];if(n)el(n.x,n.y,.6,null,'#7ad8ff');if(G.cry&&dist(P,G.cry)>=4.5)el(G.cry.x,G.cry.y,4.5,null,'rgba(122,216,255,.5)')}
 if(q.id==='hunt')for(const h of q.hs)if(!h.pqGot)el(h.x,h.y,1.1,null,'#ff5d6c')}
function pqPanel(){return H3('ประตูเควสต์ปาร์ตี้')+`<p class="small" style="margin:0 0 6px">ไปกับเพื่อน NPC 3 คน · ทุกเควสต์จบด้วยบอส · ถ้าเราล้มถือว่าล้มเหลว</p><div class="pqlist">`+PQS.map(q=>{const lock=P.lv<q.lv;return`<div class="pqc${lock?' off':''}"><div class="pqi">${q.ic}</div><div><b>${esc(q.n)}</b> <span class="tag ta">Lv ${q.lv}+</span><div class="small">${esc(q.d)}</div></div><button data-a="pqgo" data-x="${q.id}" ${lock?'disabled':''}>${lock?'Lv '+q.lv:'เริ่ม'}</button></div>`}).join('')+`</div>`}
