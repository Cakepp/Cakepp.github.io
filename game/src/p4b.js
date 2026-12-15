/* ---------- pathfinding (BFS on tiles, 8-way) ---------- */
function findPath(sx,sy,tx,ty){const s=Math.floor(sy)*N+Math.floor(sx);let gx=Math.floor(tx),gy=Math.floor(ty);if(blocked(gx+.5,gy+.5)){let best=null,bd=9;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(!blocked(gx+a+.5,gy+b+.5)){const d=Math.hypot(a,b);if(d<bd){bd=d;best=[gx+a,gy+b]}}if(!best)return null;[gx,gy]=best}
 const g=gy*N+gx;if(s===g)return[];const prev=new Int32Array(N*N).fill(-1);prev[s]=s;const q=[s];let h=0;
 const D=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 while(h<q.length&&h<4096){const c=q[h++];if(c===g)break;const cx0=c%N,cy0=(c/N)|0;for(const[dx,dy]of D){const nx=cx0+dx,ny=cy0+dy;if(nx<0||ny<0||nx>=N||ny>=N)continue;const n=ny*N+nx;if(prev[n]>=0||blocked(nx+.5,ny+.5))continue;if(dx&&dy&&(blocked(cx0+dx+.5,cy0+.5)||blocked(cx0+.5,cy0+dy+.5)))continue;prev[n]=c;q.push(n)}}
 if(prev[g]<0)return null;const out=[];let c=g;while(c!==s){out.push({x:c%N+.5,y:((c/N)|0)+.5});c=prev[c]}out.reverse();
 /* smooth: drop points that are reachable in a straight line */
 const sm=[];let from={x:sx,y:sy};for(let i=0;i<out.length;i++){const nx=out[i+1];if(nx&&clearLine(from,nx))continue;sm.push(out[i]);from=out[i]}
 if(sm.length)sm[sm.length-1]={x:tx,y:ty};return sm}
function clearLine(a,b){const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.ceil(d*3);for(let i=1;i<=n;i++){const t=i/n;if(blocked(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t))return false}return true}
function goTo(x,y){P.dest={x,y};P.path=clearLine(P,P.dest)?[{x,y}]:findPath(P.x,P.y,x,y)||[{x,y}]}
/* follow path; returns true while moving */
function followPath(e,spd,dt){if(!e.path||!e.path.length)return false;const w=e.path[0];const dx=w.x-e.x,dy=w.y-e.y;if(Math.hypot(dx,dy)<.12){e.path.shift();return e.path.length>0}if(step(e,dx,dy,spd,dt)===0){e.path.shift()}return true}
/* move toward an entity, using a path when straight line is blocked */
function chase(e,t,spd,dt){if(clearLine(e,t)){e.cpath=null;return step(e,t.x-e.x,t.y-e.y,spd,dt)}
 e.cpT=(e.cpT||0)-dt;if(!e.cpath||e.cpT<=0){e.cpath=findPath(e.x,e.y,t.x,t.y)||[];e.cpT=.6}const save=e.path;e.path=e.cpath;const r=followPath(e,spd,dt);e.cpath=e.path;e.path=save;return r?1:0}
/* ---------- skills ---------- */
function skData(k){const b=SK[k],md=P.mod[k]?b.mods[P.mod[k]-1]:null,s=Object.assign({},b,{buff:b.buff?Object.assign({},b.buff):null});
 if(md)for(const key in md){if(key==='n'||key==='d')continue;const v=md[key];if(key==='m')s.m=(s.m||1)*v;else if(key==='buff'){s.buff=s.buff||{};for(const a in v)s.buff[a]=typeof v[a]==='number'?(s.buff[a]||0)+v[a]:v[a]}else if(typeof v==='number'&&typeof s[key]==='number')s[key]+=v;else s[key]=v}
 if(k==='c_holy'&&jobPath(P.job).includes('priest'))s.cd-=1;s.lvm=s.tree?1+.08*(Math.max(1,trR(k))-1):skLvm(P.skl[k]||1);if(s.cyc)s.el=cycEl();s.mul=(s.m||1)*s.lvm;s.cd=Math.max(.5,s.cd*(1-((P.bf&&P.bf.cdr)||0)));if(s.r&&P.B&&P.B['aoeR%'])s.r*=1+P.B['aoeR%']/100;if(P.chgM>1){const f=1+.25*(P.chgM-1);if(s.r)s.r*=f;if(s.len)s.len*=f}return s}
const skRange=s=>s.magic||s.proj||s.k==='chain'||s.k==='multi'?Math.max(P.range,5):s.k==='dash'?6:Math.max(P.range,1.6);
function addBuff(k,b,dur){P.buffs=P.buffs.filter(f=>f.k!==k);P.buffs.push({k,b,t:dur});derive()}
function useSkill(i,man){if(!P||P.dead)return;if(man&&P.chg)return;const k=barSkills()[i];if(!k)return;if(!skLv(k)){log('ยังไม่ได้เรียนสกิลนี้ กด K เพื่ออัปสกิล');return}const s=skData(k);
 if(P.scd[k]>0)return;if(s.shareRoll&&P.rollCd>0)return;if(P.sp<spCost(s)){txt(P,'SP ไม่พอ','#7ab8ff');return}
 if(man&&pmPath()==='brute'&&!GG_NOATK.includes(s.k)){chgStart(i,k);return}
 if(NEEDT[s.k]){const bb=typeof bossNow==='function'?bossNow():null;let t=P.tg&&!P.tg.dead?P.tg:bb&&dist(P,bb)<skRange(s)+5?bb:nearest(skRange(s)+3);if(!t){log('ไม่มีเป้าหมายใกล้ ๆ');return}P.tg=t;if(dist(P,t)>skRange(s)+t.sc*.3){P.q=i;return}cast(k,s,t)}
 else cast(k,s,P.tg&&!P.tg.dead?P.tg:nearest(8))}
function cast(k,s,t){P.lastCombat=G.t;P.sp-=spCost(s);P.scd[k]=s.cd;if(s.shareRoll)P.rollCd=Math.max(P.rollCd||0,1.2);if(P.B.cdReset&&R()<P.B.cdReset/100){P.scd[k]=0;txt(P,'รีเซ็ต!','#c9b8ff')}P.atkA=.15;anim(P,'cast',.2);if(t)faceTo(P,t);const o={magic:s.magic,el:s.el,big:s.big,sk:k};const mul=s.mul*(P.chgM||1)*ggPre(k,s,t)*(s.exec&&t&&t.hp<t.mhp*.3?2:1);if(s.gg)ggAdd(s.gg);
 txt(P,SK[k].n,'#c9f3ff');if(P.ggAoe){const c=P.ggAoe;P.ggAoe=null;later(.05,()=>{aoe(c.x,c.y,1.6,s.mul*.4,{...o});ring(c.x,c.y,1.6,'#ff8a5c');G.shake=.15})}
 switch(s.k){
 case'hit':{const n=s.shots||1;for(let i=0;i<n;i++)later(i*.12,()=>fire(t,s,mul));break}
 case'multi':{const ts=inR(P.x,P.y,skRange(s)+2).sort((a,b)=>dist(a,P)-dist(b,P)).slice(0,s.cnt);if(t&&!ts.includes(t))ts[0]=t;ts.forEach((m,i)=>later(i*.05,()=>fire(m,s,mul)));break}
 case'chain':{let cur=t,prev={x:P.x,y:P.y};const hit=new Set();for(let i=0;i<s.cnt+1&&cur;i++){const c=cur,p=prev;hit.add(c);later(i*.13,()=>{if(c.dead)return;G.fx.push({k:'ln',x:p.x,y:p.y,x2:c.x,y2:c.y,l:.18,col:EL[s.el||'wind'].c});pDmg(c,mul*(i?0.85:1),o)});prev={x:c.x,y:c.y};cur=mons.filter(m=>!m.dead&&!hit.has(m)&&dist(m,c)<3.5).sort((a,b)=>dist(a,c)-dist(b,c))[0]}break}
 case'aoeSelf':{aoe(P.x,P.y,s.r,mul,{...o,slow:s.slow,knock:s.knock,pull:s.pull});if(s.heal)healP(s.heal);if(s.big)G.fx.push({k:'pil',x:ix(P.x,P.y),y:iy(P.x,P.y),l:1});burst(P,EL[s.el||'neutral'].c,14);break}
 case'aoeTarget':{const x=t.x,y=t.y,go=()=>{if(s.rain)for(let i=0;i<10;i++)rainFx(x,y,s.r);aoe(x,y,s.r,mul,{...o,slow:s.slow,knock:s.knock});if(s.gold)for(let i=0;i<s.gold;i++){const L=(MT[t.t]||{lv:P.lv}).lv;dropAt({x,y},'gold',Math.max(1,Math.round(ri(2,5)*L*(1+(P.B['gold%']||0)/100)*(L>=30?GOLD_HI:1))))}};later(s.delay||(s.rain?.15:0),go);if(s.twice)later(.4,go);break}
 case'line':{const a=t?Math.atan2(t.y-P.y,t.x-P.x):(P.face>0?-Math.PI/4:Math.PI*3/4),x2=P.x+Math.cos(a)*s.len,y2=P.y+Math.sin(a)*s.len,go=()=>{G.fx.push({k:'beam',x:P.x,y:P.y,x2,y2,w:s.w,l:.3,col:EL[s.el||'neutral'].c});for(const m of mons)if(!m.dead&&segD(m.x,m.y,P.x,P.y,x2,y2)<=s.w/2+m.sc*.3){pDmg(m,mul,o);if(s.knock)knock(m,P.x,P.y)}if(s.big){G.shake=.3;G.hs=.05}};go();if(s.twice)later(.4,go);break}
 case'dot':{const c=s.self?P:t||P;G.zones.push({x:c.x,y:c.y,f:s.self?P:null,r:s.r,n:s.ticks,iv:.4,tt:0,mul,o,pull:s.pull,hl:s.hl,slow:s.slow,col:EL[s.el||'neutral'].c,k});if(s.big)G.shake=.25;break}
 case'cone':coneHit(s,t,mul,o);break;
 case'buff':addBuff(k,s.buff,s.dur);burst(P,'#fff3a0',10);break;
 case'taunt':addBuff(k,s.buff,s.dur);for(const m of inR(P.x,P.y,s.r)){m.st='chase';m.taunt=s.dur}ring(P.x,P.y,s.r,'#ff8a5c');break;
 case'heal':if(P.ggHeal){P.ggHeal=0;healP(s.heal*s.lvm*.5);for(const a of allies)if(!a.down)a.hp=Math.min(a.mhp,a.hp+a.mhp*s.heal*1.5);burst(P,'#fff3a0',16)}healP(s.heal*s.lvm);if(s.hot)P.hot={v:s.hot,t:6};for(const a of allies)if(!a.down&&dist(a,P)<6)a.hp=Math.min(a.mhp,a.hp+a.mhp*s.heal);G.fx.push({k:'pil',x:ix(P.x,P.y),y:iy(P.x,P.y),l:.8});break;
 case'leap':{const a=t?Math.atan2(P.y-t.y,P.x-t.x):Math.PI/4,d=3*(s.far||1);for(let i=0;i<12;i++){const nx=P.x+Math.cos(a)*d*i/12,ny=P.y+Math.sin(a)*d*i/12;if(blocked(nx,ny))break;P.x=nx;P.y=ny}addBuff(k,s.buff,s.dur);burst(P,'#ffffff',8);break}
 case'dash':{if(!losOk(P,t)){txt(P,'ทางถูกขวาง','#ffb0b0');break}const a=Math.atan2(P.y-t.y,P.x-t.x);const nx=t.x+Math.cos(a)*.7,ny=t.y+Math.sin(a)*.7;G.fx.push({k:'ln',x:P.x,y:P.y,x2:nx,y2:ny,l:.2,col:'#c49bff'});if(!blocked(nx,ny)){P.x=nx;P.y=ny}aoe(t.x,t.y,s.r,mul,{...o,crit:.25});break}
 case'meteor':{const c=t||P;for(let i=0;i<s.cnt;i++)later(i*.14,()=>{const tg=pickOne(inR(c.x,c.y,5))||c,x=tg.x+(R()-.5)*1.5,y=tg.y+(R()-.5)*1.5;G.fx.push({k:'met',x,y,l:.35,m:.35});later(.3,()=>{aoe(x,y,s.r,mul,{...o});G.shake=.2})});break}
 case'reap':{const ts=inR(P.x,P.y,6).sort((a,b)=>a.hp/a.mhp-b.hp/b.mhp).slice(0,s.cnt);ts.forEach((m,i)=>later(i*.14,()=>{if(m.dead||!losOk(P,m))return;const ox0=P.x,oy0=P.y;P.x=m.x-.5;P.y=m.y-.5;if(blocked(P.x,P.y)){P.x=ox0;P.y=oy0}G.fx.push({k:'ln',x:ox0,y:oy0,x2:P.x,y2:P.y,l:.2,col:'#c49bff'});pDmg(m,mul*(m.hp<m.mhp*.3?2:1),{crit:.3});G.fx.push({k:'sl',x:ix(m.x,m.y),y:iy(m.x,m.y)-6,l:.16,face:P.face})}));break}
 case'summon':{const c=t||P,n=s.cnt||1;for(let i=0;i<n;i++){const a=i*6.283/n,d=n>1?.9:0;G.totems.push({x:c.x+Math.cos(a)*d,y:c.y+Math.sin(a)*d,t:s.dur,iv:.8,tt:0,r:s.r,mul,o,pull:s.pull})}break}
 case'revive':{aoe(P.x,P.y,s.r,mul,o);healP(s.heal);P.angel=true;for(const a of allies)if(a.down){a.down=0;a.hp=a.mhp*.5}G.fx.push({k:'pil',x:ix(P.x,P.y),y:iy(P.x,P.y),l:1.2});log('ได้รับพรชุบชีวิต ล้มครั้งต่อไปจะลุกขึ้นทันที');break}
 }pmCast(k,s,t)}
function fire(t,s,mul){if(!t||t.dead)return;const p=s.proj||JOB[P.job].proj;const hit=()=>{const x=pDmg(t,mul,{magic:s.magic,el:s.el});if(s.splash)for(const m of inR(t.x,t.y,s.splash))if(m!==t)pDmg(m,mul*.3,{magic:s.magic,el:s.el});if(s.splash)ring(t.x,t.y,s.splash,'#ffb3ff');if(s.knock)knock(t,P.x,P.y);if(s.slow)t.slow=Math.max(t.slow||0,s.slow);if(s.drain)healP(0,x*s.drain);if(s.gold)for(let i=0;i<s.gold;i++){const L=MT[t.t].lv;dropAt(t,'gold',Math.max(1,Math.round(ri(2,5)*L*(1+(P.B['gold%']||0)/100)*(L>=30?GOLD_HI:1))))}};
 if(p&&(s.magic||s.proj||JOB[P.job].proj))shoot(P,t,p,hit);else{hit();G.fx.push({k:'sl',x:ix(t.x,t.y),y:iy(t.x,t.y)-6,l:.16,face:P.face})}}
function healP(f,flat=0){const v=Math.round((P.mhp*f+flat)*(1+((P.B&&P.B['healRcv%'])||0)/100+((P.B&&P.B['heal%'])||0)/100));if(v<=0)return;P.hp=Math.min(P.mhp,P.hp+v);txt(P,'+'+v,'#8dff9a')}
function sigFx(t,last){const pth=jobPath(P.job),k=pth[2],big=pth.length>3;if(!k||!t)return;const X=ix(t.x,t.y),Y=iy(t.x,t.y)-6,pp=(n,col,vy=-40)=>{for(let i=0;i<n;i++)G.fx.push({k:'p',x:X+(R()-.5)*10,y:Y+(R()-.5)*6,vx:(R()-.5)*50,vy:vy*(.5+R()),l:.45,col})};
 if(k==='brute'){G.fx.push({k:'sl',x:X,y:Y,l:.16,face:P.face,sz:big?2.2:1.7,col:'#ffb0a0'});if(big&&last)ring(t.x,t.y,1.4,'#ff7a5c')}
 else if(k==='lumen'){ring(t.x,t.y,big?1.5:1,'#9fd8ff')}
 else if(k==='twin'){G.fx.push({k:'sl',x:X,y:Y,l:.16,face:-P.face,sz:1.1,col:'#c9b8ff'});pp(big?4:2,'#7dff9a',-30)}
 else if(k==='thrower'){if(last){const o=mons.find(m=>m!==t&&!m.dead&&dist(m,t)<3.5);if(o)G.fx.push({k:'ln',x:t.x,y:t.y,x2:o.x,y2:o.y,l:.2,col:'#d0b0ff'})}}
 else if(k==='sharp'){const a=Math.atan2(t.y-P.y,t.x-P.x),L=big?4:2.5;G.fx.push({k:'ln',x:t.x,y:t.y,x2:t.x+Math.cos(a)*L,y2:t.y+Math.sin(a)*L,l:.2,col:'#d8ff9a'})}
 else if(k==='gale'){const a=Math.atan2(t.y-P.y,t.x-P.x);for(const s of big?[-.35,0,.35]:[-.3,.3])G.fx.push({k:'ln',x:t.x,y:t.y,x2:t.x+Math.cos(a+s)*1.8,y2:t.y+Math.sin(a+s)*1.8,l:.18,col:'#bfffe8'})}
 else if(k==='starmage'){pp(big?10:5,'#ffe27a',-60)}
 else if(k==='warlock'){if(last){ring(t.x,t.y,big?.9:.6,'#b07aff');pp(3,'#c49bff',-25)}}
 else if(k==='priest'){if(last){const h=Math.max(1,Math.round(P.mhp*(big?.015:.01)));P.hp=Math.min(P.mhp,P.hp+h);G.fx.push({k:'p',x:ix(P.x,P.y),y:iy(P.x,P.y)-14,vx:0,vy:-30,l:.5,col:'#7dff9a'})}pp(2,'#ffd6ea',-30)}
 else if(k==='shaman'){pp(big?3:2,'#9dffb0',-18)}}
function basic(t){P.lastCombat=G.t;{const l=ggLine();if(l==='sword')ggAdd(2);else if(l==='rogue')ggAdd(1)}P.atkA=.12;{const f=heroOf(P.job,P.eq.costume,P.look),k=f.act||'atk';anim(P,k,{atk:.11,cast:.16,shoot:.14,stab:0}[k]||0)}faceTo(P,t);const p=JOB[P.job].proj,n=Math.max(1,Math.min(3,JOB[P.job].t|0)),mu=1/n;let hi=0;const one=()=>{if(!t||t.dead||P.dead)return;const lst=++hi===n;if(p)shoot(P,t,p,()=>(pDmg(t,mu,{basic:1,last:lst}),sigFx(t,lst),tBounce(t,p,mu),lst&&spHit()));else{pDmg(t,mu,{basic:1,last:lst});if(lst)spHit();sigFx(t,lst);G.fx.push({k:'sl',x:ix(t.x,t.y),y:iy(t.x,t.y)-6-(n>1?4:0),l:.16,face:P.face})}};one();for(let i=1;i<n;i++)(G.hq||(G.hq=[])).push({t:.13*i,f:one})}
function potion(){if(!P||P.dead)return;if(P.potCd>0)return;if(P.pots<=0){log('ยาหมดแล้ว ซื้อเพิ่มกับคุณหมี');return}if(P.hp>=P.mhp){txt(P,'HP เต็มแล้ว','#8dff9a');return}P.pots--;P.potCd=1.2;healP(.35);burst(P,'#ff9fb0',6)}
function roll(ax,ay,ai){if(!P||P.dead||P.rollCd>0||P.dig)return;let dx=0,dy=0;if(ax!=null){dx=ax;dy=ay}else{if(JOY.x||JOY.y){dx=JOY.x+JOY.y;dy=JOY.y-JOY.x}if(K.up){dx--;dy--}if(K.down){dx++;dy++}if(K.left){dx--;dy++}if(K.right){dx++;dy--}}
 if(!dx&&!dy){if(P.dest){dx=P.dest.x-P.x;dy=P.dest.y-P.y}else if(P.tg){dx=P.x-P.tg.x;dy=P.y-P.tg.y}else{dx=P.face;dy=-P.face}}const d=Math.hypot(dx,dy)||1;P.roll={t:.35+(P.B.rollT||0),dx:dx/d,dy:dy/d,ai:!!ai};if(P.B.moon)P.moonT=G.t+.35+P.B.moon;P.rollCd=1.2-(P.bf.rollCdR||0);P.dest=null;P.path=null;
 if(!ai&&!(P.pdT>G.t)&&G.tele.some(t=>t.hos&&t.dmg&&t.t<=.2&&teleIn(t,P))){P.pdT=G.t+6;addBuff('pdodge',{atk:.3,matk:.3},3);P.sp=Math.min(P.msp,P.sp+5);txt(P,'เฉียด!','#ff7ac8',1);burst(P,'#ff9fd6',12);G.slowT=Math.max(G.slowT||0,.12);P.pdN=(P.pdN||0)+1}}

const spCost=s=>Math.round(s.sp*(1-((P.B&&P.B.spCut)||0)/100));

/* ---------- class gauges (tier 1+, gated on job tier) ---------- */
const GGD={sword:{n:'ใจนักสู้',mx:100,col:'#ff8a5c'},mage:{n:'ประจุเวท',mx:3,col:'#c49bff'},ranger:{n:'สมาธิ',mx:5,col:'#9dff8a'},rogue:{n:'คอมโบ',mx:5,col:'#ffd84a'},aco:{n:'ศรัทธา',mx:100,col:'#fff3a0'}};
const GGB={sword:.96,mage:.76,ranger:.8,rogue:.5,aco:1};
function ggLine(){const j=P&&JOB[P.job];return j&&(j.t||0)>=1?j.line:null}
function ggAdd(v){if(v>0)v*=1+((P.bf&&P.bf.ggM)||0);const l=ggLine();if(!l)return;const d=GGD[l],o=P.gg||0;P.gg=Math.max(0,Math.min(d.mx,o+v));if(P.gg>=d.mx&&o<d.mx&&l!=='ranger'){txt(P,d.n+' เต็ม!',d.col);burst(P,d.col,10)}}
function ggFull(){const l=ggLine();return!!l&&(P.gg||0)>=GGD[l].mx}
const GG_NOATK=['buff','taunt','heal','leap','summon','revive'];
function ggPre(k,s,t){const l=ggLine();if(!l)return 1;const atk=!GG_NOATK.includes(s.k);let m=1;
 {const r=pmGauge(l,k,s,t,atk);if(r!=null)return r}
 if(l==='sword'){ggAdd(2);if(atk&&ggFull()){P.gg=0;m=1.5;if(t)P.ggAoe={x:t.x,y:t.y};txt(P,'ใจนักสู้!','#ff8a5c')}}
 else if(l==='mage'){if(atk&&ggFull()){P.gg=0;P.sp=Math.min(P.msp,P.sp+spCost(s));P.ggSt=G.t+2;txt(P,'ประจุเวท!','#c49bff')}else if(atk){ggAdd(P.ggLast&&P.ggLast!==k?1:0);}if(atk)P.ggLast=k}
 else if(l==='rogue'){if(atk&&(P.gg||0)>0){m=1+.3*P.gg;if(P.gg>=5)txt(P,'คอมโบ x'+P.gg+'!','#ffd84a');P.gg=0}}
 else if(l==='aco'){if(ggFull()){if(s.k==='heal'){P.gg=0;P.ggHeal=1;txt(P,'ฮีลหมู่!','#fff3a0')}else if(atk){P.gg=0;m=2;txt(P,'ศรัทธา!','#fff3a0')}}if(s.k==='heal'||s.k==='buff')ggAdd(10)}
 return m*(atk?GGB[l]:1)}
function ggTick(dt){const l=ggLine();if(!l){P.gg=0;return}if(l==='ranger'){const mv=Math.hypot(P.x-(P.ggX??P.x),P.y-(P.ggY??P.y))>.02;P.ggX=P.x;P.ggY=P.y;const o=P.gg||0;P.ggA=Math.max(0,Math.min(5,(P.ggA||0)+((galeInv()?!mv:mv)||P.dead?-dt:dt)));P.gg=Math.floor(P.ggA);if(P.gg===5&&o<5)txt(P,'สมาธิเต็ม','#9dff8a')}}
const ggCrit=()=>ggLine()==='ranger'?(P.gg||0)*.06:0;

function tBounce(t,p,mu){if(P.job!=='thrower'&&P.job!=='shadowstar')return;let o=null,bd=3.5;for(const m of mons){if(m.dead||m===t||m.ally)continue;const d=Math.hypot(m.x-t.x,m.y-t.y);if(d<bd){bd=d;o=m}}if(o)shoot({x:t.x,y:t.y,sc:t.sc||1},o,p,()=>{if(!o.dead)pDmg(o,mu*.5,{basic:1,bn:1})})}

function losOk(a,b){const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.ceil(d/.35);for(let i=1;i<n;i++){const x=a.x+(b.x-a.x)*i/n,y=a.y+(b.y-a.y)*i/n;if(TB[Math.floor(y)*N+Math.floor(x)]===1)return false}return true}

const SPHIT_ON=0,SPHIT_TH=.3;function spHit(){if(!SPHIT_ON||P.sp>=P.msp*SPHIT_TH)return;P.sp=Math.min(P.msp,P.sp+P.msp*.03*Math.min(2,P.delay||1))}
