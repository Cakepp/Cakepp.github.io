/* ---------- tier-2 mini-ultimate (V / big button), gated on job tier >= 2 ---------- */
const ULT_CD=60;
const ULTD={
 lumen:{n:'รุ่งอรุณ',col:'#fff3a0',el:'holy'},brute:{n:'ผ่าพื้น',col:'#ff8a5c',el:'earth'},
 warlock:{n:'หุบเหวเล็ก',col:'#c49bff',el:'dark'},starmage:{n:'ดาวตก',col:'#ffd84a',el:'fire'},
 gale:{n:'ตาพายุเล็ก',col:'#9dff8a',el:'wind'},sharp:{n:'ดาวหาง',col:'#9dd8ff',el:'wind'},
 twin:{n:'เงาเก็บวิญญาณเล็ก',col:'#c49bff',el:'dark'},thrower:{n:'ตาข่ายเล็ก',col:'#ffd84a',el:'dark'},
 priest:{n:'ปาฏิหาริย์เล็ก',col:'#fff3a0',el:'holy'},shaman:{n:'ต้นไม้วิญญาณเล็ก',col:'#8dff9a',el:'water'}};
const ULT3={lumen:{n:'อรุณรุ่ง',d:10},brute:{n:'ผ่าพิภพ',d:8},warlock:{n:'หุบเหวเปิด',d:8},starmage:{n:'ฝนดาวตก',d:8},gale:{n:'ตาพายุ',d:8},sharp:{n:'ดาวหางพิฆาต',d:8},twin:{n:'เงาเก็บวิญญาณ',d:6,inv:1},thrower:{n:'ตาข่ายดารา',d:8},priest:{n:'ปาฏิหาริย์',d:8},shaman:{n:'ป่าบรรพกาล',d:12}};
const ULTM={lumen:.5,brute:5.5,warlock:4.5,starmage:1.2,gale:.5,sharp:4.4,twin:3.5,thrower:3.5,priest:2.5,shaman:.48};
function ultPath(){const j=JOB[P&&P.job];if(!j||(j.t||0)<2)return null;const p=jobPath(P.job)[2];return ULTD[p]?p:null}
function ultReady(){return!!ultPath()&&!(P.ultCd>0)&&!P.dead}
function useUlt(){const p=ultPath();if(!p){log('ไม้ตายเล็กปลดเมื่อเปลี่ยนอาชีพขั้น 2');return}if(P.dead)return;if(P.ultCd>0){txt(P,'ไม้ตายยังไม่พร้อม','#7ab8ff');return}
 if(MAP==='town'){log('ใช้ไม่ได้ในเมือง');return}
 const t3=JOB[P.job].t>=3,u3=ULT3[p],d=t3?{...ULTD[p],n:u3.n}:ULTD[p],m=ULTM[p]*(JOB[P.job].t>=4?2.6:t3?2:1),ln=JOB[P.job].line,o={magic:ln==='mage'||ln==='aco',el:d.el,ult:1,noSt:0};const bb=typeof bossNow==='function'?bossNow():null;const t=P.tg&&!P.tg.dead?P.tg:bb&&dist(P,bb)<9?bb:nearest(8);
 P.ultCd=t3?75:ULT_CD;if(t3){P.tf={col:d.col,t:G.t+u3.d,inv:u3.inv};addBuff('tf',{move:.2},u3.d);txt(P,'ร่างแปลง!',d.col,1)}P.lastCombat=G.t;anim(P,'cast',.3);banner(d.n+'!',1.2);burst(P,d.col,22);G.shake=.25;
 switch(p){
 case'lumen':G.zones.push({x:P.x,y:P.y,f:P,r:2.6,n:12,iv:.42,tt:0,mul:m,o,col:d.col,k:'ult'});P.hot={v:.02,t:5};P.ultDr=G.t+5;break;
 case'brute':{const a=t?Math.atan2(t.y-P.y,t.x-P.x):(P.face>0?-Math.PI/4:Math.PI*3/4);later(.6,()=>{const x2=P.x+Math.cos(a)*6,y2=P.y+Math.sin(a)*6;G.fx.push({k:'beam',x:P.x,y:P.y,x2,y2,w:1.6,l:.4,col:d.col});for(const q of mons)if(!q.dead&&segD(q.x,q.y,P.x,P.y,x2,y2)<=.8+q.sc*.3)pDmg(q,m,o);G.shake=.4});break}
 case'warlock':{const c=t||P;later(.3,()=>{aoe(c.x,c.y,3,m,{...o,big:1,col:d.col});for(const q of inR(c.x,c.y,3))applySt(q,'dark')});break}
 case'starmage':{const c=t||P;for(let i=0;i<6;i++)later(i*.15,()=>{const tg=pickOne(inR(c.x,c.y,4.5))||c,x=tg.x+(R()-.5),y=tg.y+(R()-.5);G.fx.push({k:'met',x,y,l:.35,m:.35});later(.3,()=>{aoe(x,y,1.5,m,o);G.shake=.2})});break}
 case'gale':for(let i=0;i<16;i++)later(i*.25,()=>{const q=nearest(6);if(q&&!q.dead)shoot(P,q,JOB[P.job].proj||'arrow',()=>pDmg(q,m,o))});break;
 case'sharp':if(t){const a=Math.atan2(t.y-P.y,t.x-P.x),x2=P.x+Math.cos(a)*14,y2=P.y+Math.sin(a)*14;later(.4,()=>{G.fx.push({k:'beam',x:P.x,y:P.y,x2,y2,w:1.2,l:.45,col:d.col});for(const q of mons)if(!q.dead&&segD(q.x,q.y,P.x,P.y,x2,y2)<=.6+q.sc*.3)pDmg(q,m*(q===t?1.6:1),{...o,crit:.5})})}break;
 case'twin':{const ts=inR(P.x,P.y,7).sort((a,b)=>a.hp/a.mhp-b.hp/b.mhp).slice(0,6);ts.forEach((q,i)=>later(i*.14,()=>{if(q.dead)return;const ox0=P.x,oy0=P.y;if(!losOk(P,q))return;P.x=q.x-.5;P.y=q.y-.5;if(blocked(P.x,P.y)){P.x=ox0;P.y=oy0}G.fx.push({k:'ln',x:ox0,y:oy0,x2:P.x,y2:P.y,l:.2,col:d.col});pDmg(q,m,{...o,crit:.3})}));break}
 case'thrower':{for(const q of inR(P.x,P.y,4.5)){if(!q.boss)q.root=Math.max(q.root||0,1.5);else q.root=Math.max(q.root||0,.5)}aoe(P.x,P.y,4.5,m,{...o,col:d.col});break}
 case'priest':P.moonT=G.t+(t3?8:3);healP(.2);for(const a of allies){if(t3&&a.down){a.down=0;a.hp=a.mhp}if(!a.down){a.invT=G.t+(t3?8:3);a.hp=Math.min(a.mhp,a.hp+a.mhp*(t3?1:.2))}}if(t3)healP(1);aoe(P.x,P.y,3,m,{...o,col:d.col});G.fx.push({k:'pil',x:ix(P.x,P.y),y:iy(P.x,P.y),l:1.2});break;
 case'shaman':{const c=t||P;G.totems.push({x:c.x,y:c.y,t:6,iv:.5,tt:0,r:3,mul:m,o});for(const q of inR(c.x,c.y,4))if(!q.boss){q.st='chase';q.slow=Math.max(q.slow||0,2)}break}
 }}
function ultTick(dt){if(P.ultCd>0)P.ultCd=Math.max(0,P.ultCd-dt)}
function autoUlt(){if(!ultReady()||MAP==='town')return;const bb=typeof bossNow==='function'?bossNow():null;const n=inR(P.x,P.y,6).length;if(n>=7||(bb&&dist(P,bb)<8)||(P.tg&&!P.tg.dead&&(P.tg.leader||P.tg.boss)&&dist(P,P.tg)<8))useUlt()}
