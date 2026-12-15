/* ---------- bosses ---------- */
function trialGo(){if(JOB[P.job].t<2||P.lv<JOBLV[2]){log('บททดสอบเงาเปิดให้อาชีพขั้น 2 ที่ Lv '+JOBLV[2]);return}if(P.tr3){openPanel('jtree');return}if(G.trial&&!G.trial.dead){log('เงาของคุณยังรออยู่');return}
 ASKQ.push({t:'บททดสอบเงา',d:'(ไม่บังคับ เปลี่ยนอาชีพได้เลยที่ปุ่มด้านบน) เงาของคุณจะออกมาสู้ด้วยพลังเท่าตัวคุณ ชนะครั้งแรกได้ EXP ก้อนใหญ่ 15000 ทอง และหินเวท 3',b:[['เริ่มเลย',()=>{leaveTown(WARPS[0]);const m=addMon('shadowself',P,4,{});if(!m)return;m.mhp=m.hp=Math.round(P.mhp*6+P.atk*40);m.atk=Math.round(P.mhp*.05);G.trial=m;banner('เงาของคุณปรากฏตัว!',2)}],['ไว้ก่อน',()=>{}]]});askShow()}
function trialWin(){if(!P.tr3){const e=Math.round(need(P.lv)*.5);gain(e);P.gold+=15000;P.mstone=(P.mstone||0)+3;log('โบนัสผ่านครั้งแรก: '+e+' EXP · 15000 ทอง · หินเวท 3')}P.tr3=1;G.trial=null;banner('ผ่านบททดสอบเงา!',2.4);log('ได้รางวัลบททดสอบเงาแล้ว');save()}
function clearTag(...tags){for(const m of mons)if(m.temp&&!m.dead&&tags.includes(m.tag)){m.dead=true;burst(m,'#ffffff',6)}}
function addMon(t,c,r,o){let p=nearPt(c,r);if(blocked(p.x,p.y))p=nearPt(P,Math.max(3,r));if(blocked(p.x,p.y))return null;const m=mkMon(t,p.x,p.y,Object.assign({temp:1,chase:1},o));mons.push(m);burst(m,'#ffffff',6);return m}
function summonDung(){if(G.dung){log('บรัมเบิ้ลออกมาแล้ว!');return}if(P.lv<10){log('แท่นพิธีไม่ตอบสนอง ต้อง Lv 10 ขึ้นไป');return}if(G.dungCd>0){log('แท่นพิธีกำลังชาร์จพลัง อีก '+Math.ceil(G.dungCd)+' วิ');return}
 const m=mkMon('brumble',ALTAR.x,ALTAR.y-1.5,{temp:1,chase:1});{const n=allies.filter(a=>a.pal&&!a.out).length;if(n){m.mhp=m.hp=Math.round(m.mhp*(1+.4*n))}}mons.push(m);G.dung={boss:m};G.shake=.5;banner('บรัมเบิ้ล ราชาเยลลี่ ปรากฏตัว!',2.4);log(TOUCH?'ระวังวงสีแดง กดปุ่มกลิ้งหลบวงแดงได้':'ระวังวงสีแดง กด Space กลิ้งหลบวงแดงได้')}
function dungWin(){G.dung=null;G.dungCd=90;P.bk++;setDrop('brumble');clearTag('add');banner('ปราบบรัมเบิ้ลได้!',3);log('ได้รางวัลบอส แท่นพิธีจะพร้อมอีกใน 90 วิ');save()}
function bossAI(m,dt,f){const d=MT[m.t];m.ai-=dt;
 const PH2={brumble:'บรัมเบิ้ล',kiteking:'ราชาว่าวพายุ',cloudcat:'แมวเมฆยักษ์',gardener:'คนสวนไม้กวาดยักษ์',thornqueen:'ราชินีหนาม'};
 if(PH2[m.t]&&!m.ph&&m.hp<m.mhp*.5){m.ph=2;m.busy=1;m.ai=1.3;m.p2=0;banner(PH2[m.t]+' เฟส 2!',1.6);G.shake=Math.max(G.shake,.5);burst(m,'#ff5d6c',26);ring(m.x,m.y,3.2,'#ff5d6c');return}
 if(m.ph&&m.busy<=0){m.p2-=dt;if(m.p2<=0&&m.ai>.6){const fs=foes(),q=fs.includes(P)?P:fs[0];if(q){
  if(m.t==='brumble'){m.p2=7*.87;m.busy=1.6;const ga=R()*6.283;for(let i=0;i<3;i++)G.tele.push({k:'a',x:m.x,y:m.y,r0:1+i*1.6,r:2.2+i*1.6,ga:ga+i*2.1,gw:1.2,t:1.1+i*.45,m:1.1+i*.45,dmg:m.atk*1.8,hos:1});log('บรัมเบิ้ลปล่อยวงหนาม! หาช่องว่างในวง')}
  else if(m.t==='kiteking'){m.p2=8*.87;m.busy=1.2;const cx0=q.x,cy0=q.y;for(const o of[-1.1,1.1]){teleL(cx0-6,cy0+o,cx0+6,cy0+o,1,1.3,m.atk*1.6,{col:'#b8f0ff'});teleL(cx0+o,cy0-6,cx0+o,cy0+6,1,1.3,m.atk*1.6,{col:'#b8f0ff'})}log('สายว่าวเป็นตาราง # ยืนช่องกลางปลอดภัย!')}
  else if(m.t==='gardener')i3BossP2(m,q);
  else if(m.t==='thornqueen')c3QueenP2(m,q);
  else if(m.t==='cloudcat'){m.p2=8*.87;m.busy=.8;for(let i=0;i<8;i++){const a=R()*6.283,r=R()*3.2;tele(q.x+Math.cos(a)*r,q.y+Math.sin(a)*r,1.3,1.1+i*.28,m.atk*1.5,{col:'#9dd8ff'})}log('เมฆฝนตกเป็นจุด ๆ!')}}}}
 if(m.ph)m.ai-=dt*.15;
 if(m.t==='brumble'){if(!m.sum&&m.hp<m.mhp*.5){m.sum=1;for(let i=0;i<5;i++)addMon('pjelly',m,2.5,{tag:'add'});log('บรัมเบิ้ลเรียกลูกน้อง!')}
  if(!m.enr&&m.hp<m.mhp*.25){m.enr=1;banner('บรัมเบิ้ลโกรธจัด!',1.6)}
  if(m.ai<=0){m.ai=m.enr?2.2:3.2;m.busy=.7;const fs=foes();for(const q of fs.slice(0,3))tele(q.x,q.y,1.6,1.1,m.atk*1.6);if(m.enr)for(let i=0;i<3;i++)tele(m.x+(R()-.5)*6,m.y+(R()-.5)*6,1.4,1.3,m.atk*1.4)}}
 else if(m.t==='mushking'){if(m.ai<=0){m.ai=3.4;m.busy=.6;m.alt=!m.alt;if(m.alt){for(const q of foes())tele(q.x,q.y,1.8,1.2,m.atk*1.4,{col:'#c49bff'})}else{for(let i=0;i<3;i++)addMon('mush',m,3,{tag:'pq'});log('ราชาเห็ดเรียกเห็ดน้อย!')}}
  if(!m.enr&&m.hp<m.mhp*.3){m.enr=1;banner('ราชาเห็ดพองลมโกรธ!',1.4)}}
 else if(m.t==='kiteking'){if(!m.enr&&m.hp<m.mhp*.5){m.enr=1;banner('ราชาว่าวพายุโกรธ! ระวังลมหมุนดูด',2)}
  if(m.ai<=0){m.alt=!m.alt;if(m.enr&&m.alt){m.ai=4.5;m.busy=1;const vx=m.x,vy=m.y;tele(vx,vy,2.2,1.0,0,{col:'#9dd8ff',cb:()=>{G.vortex={x:vx,y:vy,t:1.5,atk:m.atk,acc:0};G.tele.push({k:'c',x:vx,y:vy,r:2,t:1.5,m:1.5,dmg:0,col:'#9dd8ff'})}})}
   else{m.ai=m.enr?3.2:4.2;m.busy=.8;for(const q of foes()){const tx=q.x,ty=q.y;tele(tx,ty,1.8,1.2,m.atk,{col:'#b8f0ff',cb:()=>{if(q===P&&!P.dead&&!P.roll&&Math.hypot(P.x-tx,P.y-ty)<1.8)pushP(m,3)}})}}}}
 else if(m.t==='gardener')i3BossAI(m,dt,f);
 else if(m.t==='thornqueen')c3QueenAI(m,dt,f);else if(m.t==='moonlantern')r5BossAI(m,dt,f);else if(m.t==='armourking')r6BossAI(m,dt,f);else if(m.t==='conchqueen')r7BossAI(m,dt,f);
 else if(m.t==='shadowself'){if(m.ai<=0){m.ai=4.5;m.busy=.7;tele(f.x,f.y,1.6,1.1,m.atk*2,{col:'#9b7bff'});if(R()<.4)for(let i=0;i<3;i++)tele(m.x+(R()-.5)*6,m.y+(R()-.5)*6,1.3,1.3,m.atk*1.5,{col:'#9b7bff'})}}
 else if(m.t==='cloudcat'){
  if((m.nap||0)<1&&m.hp<m.mhp*.5||(m.nap||0)<2&&m.hp<m.mhp*.2){m.nap=(m.nap||0)+1;m.sleep=5;for(let i=0;i<6;i++)addMon('puff',m,4,{tag:'add'});banner('แมวเมฆหลับปุ๋ย! ตีแรงขึ้น 50%',2);return}
  if(m.ai<=0){m.ai=m.enr?3.2:4.4;if(R()<.5){const a=Math.atan2(f.y-m.y,f.x-m.x),dl=m.ex?5:9,x2=m.x+Math.cos(a)*dl,y2=m.y+Math.sin(a)*dl;m.busy=1.5;teleL(m.x,m.y,x2,y2,1.6,1.1,m.atk*2,{cb:()=>{let ex=m.x,ey=m.y;for(let i=1;i<=18;i++){const nx=m.x+(x2-m.x)*i/18,ny=m.y+(y2-m.y)*i/18;if(blocked(nx,ny))break;ex=nx;ey=ny}m.x=ex;m.y=ey;G.shake=.4;burst(m,'#ffffff',16)}})}
   else{m.busy=.8;for(const q of foes())for(let i=0;i<2;i++)tele(q.x+(R()-.5)*3,q.y+(R()-.5)*3,1.5,1.3,m.atk*1.5,{col:'#9dd8ff'})}}
  if(!m.enr&&m.hp<m.mhp*.35){m.enr=1}}}
/* ---------- allies ---------- */
function mkAlly(i,c,home){const j=ALLYJ[i],p=nearPt(c,2);return{name:ALLYN[i],job:j,x:p.x,y:p.y,hp:Math.round(P.mhp*1.2),mhp:Math.round(P.mhp*1.2),atk:Math.round(P.atk*.6+P.matk*.2+8),range:JOB[j].range,proj:JOB[j].proj,healer:j==='acolyte',cd:R(),hc:0,face:1,walk:0,fl:0,atkA:0,down:0,sc:1,home}}
function allyHurt(a,d){if(a.invT>G.t)return;d=Math.max(1,Math.round(d*.7*(1-(a.dr||0))*(1-p2Ex('palDR'))));if(a.shd>0){const ab=Math.min(a.shd,d);a.shd-=ab;d-=ab;if(d<=0){txt(a,'โล่','#9fd8ff');return}}a.hp-=d;a.fl=.12;if(!a.anim||a.anim.k!=='atk')anim(a,'hit');txt(a,d,'#ffb0b0');if(a.hp<=0){a.hp=0;a.down=8;log(a.name+' หมดแรง (ฟื้นใน 8 วิ)')}}
function upAlly(a,dt){a.fl-=dt;a.atkA-=dt;if(a.down>0){a.down-=dt;if(a.down<=0){a.hp=a.mhp*.5;txt(a,'ฟื้นแล้ว','#8dff9a')}return}if(a.pal){const wb=G.wb.boss&&!G.wb.boss.dead?G.wb.boss:null,o=!!(wb&&dist(P,wb)<24);if(o!==!!a.out){a.out=o;if(o)log(a.name+' รอนอกลานบอสโลก');else{const p=nearPt(P,1.5);a.x=p.x;a.y=p.y}}if(a.out)return;if(!P.dead&&dist(a,P)>12){const p=nearPt(P,1.5);a.x=p.x;a.y=p.y;a.path=null;burst(a,'#c9b8ff',6)}}
 a.cd-=dt;a.hc-=dt;if(a.pal&&(a.lv!==P.lv||a.bl!==bondOf(a.pal).lv)){a.bl=bondOf(a.pal).lv;const r=a.hp/a.mhp;palStat(a);a.hp=Math.round(a.mhp*r)}
 if(palAI(a,dt))return;if(a.pal&&palSkill(a,null))return;
 const away=a.home&&dist(P,a.home)>18;
 if(a.healer&&!P.dead&&!away&&P.hp<P.mhp*(a.pal?.5:.7)&&a.hc<=0&&dist(a,P)<7&&!(a.pal==='heal'&&allies.some(b=>b!==a&&!b.down&&dist(a,b)<7&&b.hp/b.mhp<P.hp/P.mhp-.1))){a.hc=a.pal?5:4;healP((a.pal?.08:.15)*(a.b5&&a.pal==='heal'?1.1:1));G.fx.push({k:'ln',x:a.x,y:a.y,x2:P.x,y2:P.y,l:.25,col:'#8dff9a'})}
 if(a.pal==='heal'&&a.hc<=0){const w=allies.find(b=>b!==a&&!b.down&&b.hp<b.mhp*.5&&dist(a,b)<7);if(w){a.hc=5;const v=Math.round(w.mhp*.15);w.hp=Math.min(w.mhp,w.hp+v);txt(w,'+'+v,'#8dff9a');G.fx.push({k:'ln',x:a.x,y:a.y,x2:w.x,y2:w.y,l:.25,col:'#8dff9a'})}}
 const boss=G.wb.boss&&!G.wb.boss.dead&&a.home?G.wb.boss:G.pq&&G.pq.boss&&!G.pq.boss.dead?G.pq.boss:null;
 let t=boss&&dist(boss,a)<16?boss:null;if(!t&&a.pal&&P.tg&&!P.tg.dead&&dist(P.tg,a)<9)t=P.tg;if(!t)t=nearest(7,a,m=>m.st==='chase');
 if(t&&a.pal&&palSkill(a,t))return;if(t){const rg=a.range+t.sc*.3;if(dist(a,t)>rg)chase(a,t,3.4,dt);else{faceTo(a,t);if(a.cd<=0){a.cd=a.acd||1.1;a.atkA=.12;anim(a,a.healer||PALS[a.pal]&&PALS[a.pal].heal?'cast':'atk',.11);const pd=a.pal?PALS[a.pal]:{},cr=pd.crit&&R()<pd.crit+(a.b5&&a.pal==='knife'?.05:0);const dm=()=>{if(t.dead)return;hurt(t,Math.max(1,Math.round(a.atk*(cr?1.5:1)*(.9+R()*.2)*(1-DR(t.def,P.lv)))),{src:a.name,col:cr?'#ffe25a':'#ffd0a0'});{const jl=JOB[a.job]&&ELS[JOB[a.job].line];if(jl&&(a.eh=(a.eh||0)+1)%2===0)applySt(t,jl[(a.eh/2|0)%jl.length]);else if(jl&&a.b5&&a.pal==='mage'&&R()<.1&&!t.dead)applySt(t,jl[0])}if(a.b5&&a.pal==='bow'){const m2=nearest(2,t,m=>m!==t);if(m2)hurt(m2,Math.max(1,Math.round(a.atk*.6*(1-DR(m2.def,P.lv)))),{src:a.name,col:'#c8ffb0'})}if(pd.splash)for(const m of mons)if(m!==t&&!m.dead&&dist(m,t)<pd.splash)hurt(m,Math.max(1,Math.round(a.atk*.5*(1-DR(m.def,P.lv)))),{src:a.name,col:'#c9b8ff'})};if(a.proj)shoot(a,t,a.proj,dm);else dm()}}return}
 if(away)return;if(dist(a,P)>14&&!P.dead){const p=nearPt(P,1.5);a.x=p.x;a.y=p.y}else{const s=fmSlot(a);if(dist(a,s)>.7)chase(a,s,dist(a,P)>4?3.9:3.2,dt)}}
const FMS=[[-1.5,.9],[-1.5,-.9],[-2.6,0],[-.2,1.6],[-.2,-1.6],[-2.6,1.6]];
function fmSlot(a){const L=allies.filter(b=>!b.down&&!b.out&&!(b.home&&dist(P,b.home)>18)),i=Math.max(0,L.indexOf(a)),o=FMS[i%FMS.length],f=((P.face||1)<0?-1:1)*.7071,s=.7071,x=P.x+o[0]*f+o[1]*s,y=P.y-o[0]*f+o[1]*s;return blocked(x,y)?{x:P.x,y:P.y}:{x,y}}
/* ---------- companions (recruitable party) ---------- */
const PALS={tank:{n:'ทองหยอด',job:'swordman',d:'แท็งก์ เลือดหนา รับดาเมจแค่ครึ่ง มอนใกล้ ๆ หันมาตีแทนคุณ',hp:2,f:.45,cd:1.2,dr:.5},heal:{n:'ข้าวเหนียว',job:'acolyte',d:'ฮีลคุณและเพื่อนเมื่อเลือดต่ำกว่าครึ่ง',hp:1.2,f:.25,cd:1.3,heal:1},bow:{n:'ลูกชุบ',job:'ranger',d:'ยิงไกล ดาเมจเป้าเดียวสูง',hp:1,f:.32,cd:1.1},mage:{n:'สังขยา',job:'magician',d:'เวทกระจาย โดนมอนรอบเป้าด้วย',hp:.9,f:.3,cd:1.4,splash:1.6},knife:{n:'ทับทิม',job:'rogue',d:'ตีเร็ว คริบ่อย',hp:1.1,f:.26,cd:.8,crit:.25}};
const PAL_FM=.75,palSlots=()=>P.lv>=10?2:1;
function palStat(a){const d=PALS[a.pal],ap=(1+((P.B&&P.B.allyP)||0)/100)*(1+bondP(a.pal)/100);a.lv=P.lv;a.mhp=Math.round(P.mhp*d.hp*ap);a.atk=Math.round((Math.max(P.atk,P.matk)*d.f*PAL_FM+6)*ap);const b5=bondOf(a.pal).lv>=5;a.dr=(d.dr||0)+(b5&&a.pal==='tank'?.05:0);a.acd=d.cd;a.b5=b5;const j=palJob(a.pal);if(a.job!==j){a.job=j;a.range=JOB[j].range||a.range;a.proj=JOB[j].proj||a.proj}}
/* bond level: 1-10, from adventuring together. +1%/lv after Lv1, max +5% (same for every companion) */
const BOND_MAX=10,BCOL=[4,7,10],BLINE={
 tank:[['ยืนข้างหลังเรานะ!','ตีมาเลย ไม่สะเทือน'],'ทองหยอดชอบเดินทางกับเธอนะ','เหนื่อยก็พักบ้าง เดี๋ยวเรากันให้','เพื่อนซี้ตลอดไป สัญญานะ!'],
 heal:[['เจ็บตรงไหนบอกนะ','ฮีลมาแล้ว~'],'วันนี้อากาศดีจัง เดินเล่นกันต่อ','ข้าวเหนียวเก็บขนมไว้ให้ด้วยนะ','ไปไหนไปด้วย ไม่ทิ้งกันแน่นอน'],
 bow:[['เล็งแล้ว ยิง!','ตรงเป้าเป๊ะ!'],'ลูกศรวันนี้แม่นเป็นพิเศษ','เธอคือเพื่อนร่วมทีมที่ดีที่สุด','มีเธอแล้วไม่กลัวบอสตัวไหนเลย'],
 mage:[['ระเบิดไปเลย!','เวทมนตร์พร้อม'],'สังขยากำลังคิดคาถาใหม่อยู่','อยากดูดาวตกด้วยกันจัง','เวทที่แรงที่สุดคือมิตรภาพ… ล้อเล่น ฮิ'],
 knife:[['เร็วกว่าเงาซะอีก','ฉึบ! คริติคอล'],'ตามทันเราไหมล่ะ','ทับทิมแอบเก็บของดีไว้ให้นะ','คู่หูที่ไว้ใจได้ที่สุดก็เธอนี่แหละ']};
const BCOLS=[-1,6,3,4,5];
function bondOf(k){P.bond=P.bond||{};const b=P.bond[k]||(P.bond[k]={lv:1,xp:0,c:0});if(!(b.lv>=1))b.lv=1;if(!(b.xp>=0))b.xp=0;return b}
function bondP(k){if(!k||!PALS[k])return 0;const l=bondOf(k).lv;return l>=10?20:Math.min(18,(l-1)*2)}
const bondNeed=lv=>lv<=5?30*lv:15*lv;
function bondLines(k){const L=BLINE[k];if(!L)return[];const b=bondOf(k);return L[0].concat(L.slice(1).filter((_,i)=>b.lv>=(i+1)*3))}
function bondCols(k){return 1+BCOL.filter(v=>bondOf(k).lv>=v).length}
function palLook(k){const L=allyLook(PALS[k].n),ci=bondOf(k).c%bondCols(k),c=BCOLS[ci]||-1;L.tc=c;if(ci)L.tc3=[0,4,3,8,7][ci];return L}
function palSay(a,s){G.txt.push({x:ix(a.x,a.y),y:iy(a.x,a.y)-20,s,col:'#ffe6f2',l:2.6})}
function bondKill(m){let said=false;for(const a of allies){if(!a.pal||a.down>0)continue;const b=bondOf(a.pal);if(b.lv>=BOND_MAX)continue;b.xp+=m.boss?15:1;while(b.lv<BOND_MAX&&b.xp>=bondNeed(b.lv)){b.xp-=bondNeed(b.lv);b.lv++;palStat(a);const nl=b.lv%3===0&&BLINE[a.pal][b.lv/3],nc=BCOL.includes(b.lv);log('ความสนิทกับ '+a.name+' Lv '+b.lv+'!'+(b.lv<=6?' (เพื่อนแรงขึ้น '+bondP(a.pal)+'%)':'')+(nl?' · ปลดล็อกบทพูดใหม่':'')+(nc?' · ปลดล็อกสีชุดใหม่':''));palSay(a,nl||'♥ สนิทกันขึ้นแล้ว!');said=true}}
 if(!said&&R()<1/25){const c=allies.filter(a=>a.pal&&!(a.down>0));if(c.length){const a=c[Math.floor(R()*c.length)];palSay(a,pickOne(bondLines(a.pal)))}}}
function bondColor(k){const b=bondOf(k);b.c=(b.c+1)%bondCols(k);const a=allies.find(x=>x.pal===k);if(a)a.look=palLook(k)}
function mkPal(k){const d=PALS[k],j=JOB[d.job],p=nearPt(P,2);const a={name:d.n,job:d.job,pal:k,look:palLook(k),x:p.x,y:p.y,range:j.range,proj:j.proj,healer:!!d.heal,cd:R(),hc:0,face:1,walk:0,fl:0,atkA:0,down:0,sc:1,home:null};palStat(a);a.hp=a.mhp;return a}
function spawnPals(){P.party=(P.party||[]).filter(k=>PALS[k]).slice(0,2);allies=allies.filter(a=>!a.pal);for(const k of P.party.slice(0,palSlots()))allies.push(mkPal(k))}
function togglePal(k){if(dist(P,HOME)>12){log('ชวนหรือแยกกับเพื่อนได้เฉพาะในหมู่บ้าน');return}P.party=P.party||[];if(P.party.includes(k))P.party=P.party.filter(x=>x!==k);else{if(P.party.length>=palSlots()){log(P.lv<10?'ตอนนี้พาเพื่อนได้ 1 คน (Lv 10 พาได้ 2 คน)':'ปาร์ตี้เต็มแล้ว (2 คน)');return}const c=20*P.lv;if(P.gold<c){log('ค่าจ้างเพื่อน '+c+'G เงินไม่พอ');return}P.gold-=c;log('ชวน '+PALS[k].n+' เข้าปาร์ตี้ (-'+c+'G)');P.party.push(k)}spawnPals();save()}
/* ---------- world boss ---------- */
function spawnWB(){const m=mkMon('cloudcat',PLAZA.x,PLAZA.y,{temp:1});m.hp=m.mhp=Math.round((40+11.4*MT.cloudcat.lv)*150*Math.pow(1+.6*4,.9)*(supJob()?.65:1));m.hx=PLAZA.x;m.hy=PLAZA.y;mons.push(m);G.wb.boss=m;G.wb.life=480;allies=allies.filter(a=>!a.home);for(let i=0;i<4;i++)allies.push(mkAlly(i,PLAZA,PLAZA));
 banner('บอสโลก แมวเมฆยักษ์มุกมิก ปรากฏที่ลานเมฆ!',3);log('บอสโลกมาแล้ว! กด M วาร์ปไปลานเมฆ เพื่อน NPC 4 คนรออยู่')}
function wbEnd(){G.wb.boss=null;G.wb.t=240;clearTag('add');later(5,()=>{allies=allies.filter(a=>!a.home)})}
function wbWin(m){const rows=[{n:P.name,v:Math.round(m.cont.__me||0),me:1}].concat(ALLYN.map(n=>({n,v:Math.round(m.cont[n]||0)}))).sort((a,b)=>b.v-a.v);const r=rows.findIndex(x=>x.me);
 const tot=rows.reduce((s,x)=>s+x.v,0)||1;rows.forEach(x=>x.p=Math.round(x.v/tot*100));const g=[1200,800,600,400,300][r];P.gold+=g;P.mstone+=r<2?2:1;const it=makeGear(3,3-Math.min(2,r));if(P.inv.length<40){P.inv.push(it);gearGot(it)}if(R()<[.5,.3,.2,.1,.1][r])P.cards.push('cloudcat');
 P.wbk++;G.lastRank={rows,r,g,it:it.n};wbEnd();banner('ล้มบอสโลกได้! อันดับ '+(r+1),3);openPanel('rank');save()}
/* ---------- party quest ---------- */
function startPQ(){if(P.lv<8){log('เควสต์ปาร์ตี้ต้อง Lv 8 ขึ้นไป');return}if(G.pq)return;closePanel();G.pq={stage:1,keys:0,t:0,chp:0,cmax:1500,wv:0,boss:null};P.x=ISLE.x;P.y=ISLE.y+2;P.tg=null;P.dest=null;P.path=null;P.auto=false;
 G.cam.x=ix(P.x,P.y)-W/2;G.cam.y=iy(P.x,P.y)-H/2;allies=allies.filter(a=>a.home||a.pal);for(let i=0;i<3;i++)allies.push(mkAlly(i,P,null));banner('เควสต์ปาร์ตี้: เก็บกุญแจ 10 ดอก',2.6);log('ขั้น 1: ล่าเห็ดบนเกาะ เก็บกุญแจ 10 ดอก')}
function upPQ(dt){const q=G.pq;q.t+=dt;
 if(q.stage===1){const n=mons.filter(m=>!m.dead&&m.tag==='pq').length;if(n<10)addMon(pickOne(['mush','mush','bmush']),ISLE,4,{tag:'pq',chase:0});
  if(q.keys>=10){q.stage=2;clearTag('pq');G.drops=G.drops.filter(d=>d.k!=='key');G.cry={x:ISLE.x,y:ISLE.y-1,cry:true,sc:1.5};q.chp=q.cmax;q.left=40;banner('ขั้น 2: ปกป้องคริสตัล 40 วิ',2.4)}}
 else if(q.stage===2){q.left-=dt;q.wv-=dt;if(q.wv<=0){q.wv=4;for(let i=0;i<4;i++){const a=R()*6.283,c={x:ISLE.x+Math.cos(a)*4.5,y:ISLE.y+Math.sin(a)*4.5};addMon(pickOne(['mush','bmush']),c,.8,{tag:'pqd'})}}
  if(q.chp<=0){banner('คริสตัลแตก! เควสต์ล้มเหลว',2.4);pqEnd(false);return}
  if(q.left<=0){q.stage=3;clearTag('pqd');G.cry=null;const m=mkMon('mushking',ISLE.x,ISLE.y-1,{temp:1,chase:1});mons.push(m);q.boss=m;G.shake=.5;banner('ขั้น 3: ราชาเห็ดพองลม!',2.4)}}}
function pqWin(){P.gold+=600;P.candy+=3;P.ore+=4;P.mstone+=1;P.pqk++;const it=makeGear(1,2);if(P.inv.length<40){P.inv.push(it);gearGot(it)}banner('เควสต์สำเร็จ!',3);log('รางวัล: 600G ขนม 3 แร่ 4 หินเวท 1 และ '+it.n);G.pq.stage=4;later(4,()=>pqEnd(true))}
function pqEnd(win){clearTag('pq','pqd');for(const m of mons)if(m.t==='mushking')m.dead=true;allies=allies.filter(a=>a.home||a.pal);G.cry=null;G.pq=null;if(!P.dead){P.x=PQN.x+1;P.y=PQN.y+1;P.tg=null;P.path=null}save()}
/* ---------- swarm event ---------- */
function pushP(src,n){if(P.B.noKnock||P.bf.noKnock){txt(P,'ต้านแรงผลัก','#ffd84a');return}const a=Math.atan2(P.y-src.y,P.x-src.x);for(let i=0;i<12;i++){const nx=P.x+Math.cos(a)*n/12,ny=P.y+Math.sin(a)*n/12;if(blocked(nx,ny))break;P.x=nx;P.y=ny}P.path=null;P.dest=null;G.shake=.3;txt(P,'ปลิว!','#bfe8ff')}
function upVortex(dt){const v=G.vortex;if(!v)return;v.t-=dt;if(v.t<=0){G.vortex=null;return}if(P.dead||P.roll)return;const d=dist(P,v);if(d<7&&d>.4){const s=Math.min(d-.3,2.5*dt),nx=P.x+(v.x-P.x)/d*s,ny=P.y+(v.y-P.y)/d*s;if(!blocked(nx,ny)){P.x=nx;P.y=ny}}if(d<2){v.acc+=dt;if(v.acc>=.5){v.acc-=.5;rawHitP(v.atk*.75)}}}
function upSwarm(dt){upVortex(dt);const z=zoneAt(P.x,P.y);
 if(!G.swarm){if(P.dead||(z>3&&z!==7)||G.pq||G.dung||P.lv<5||dist(P,HOME)<9)return;G.swarmT-=dt;if(G.swarmT<=0){G.swarm={z,wave:0,left:0,next:1.5,c:{x:P.x,y:P.y},life:90};banner('ฝูงมอนบุก! เตรียมกวาด',2.2)}return}
 const s=G.swarm;if(s.king){if(s.king.dead){dropAt(P,'chest',MT.kiteking.lv+4);banner('ราชาว่าวพายุร่วงแล้ว! หีบรางวัลตก',2.4);G.swarm=null;G.swarmT=180;return}if(P.dead||dist(P,s.king)>30){s.king.dead=true;G.swarm=null;G.swarmT=180;G.vortex=null;log('ราชาว่าวพายุลอยหายไปกับลม');return}return}s.life-=dt;if(P.dead||dist(P,s.c)>25||s.life<=0){clearTag('sw');G.swarm=null;G.swarmT=180;log('ฝูงมอนสลายตัวไปแล้ว');return}
 if(s.left<=0){s.next-=dt;if(s.next<=0){s.wave++;if(s.wave>3){if(s.z===7){const k=addMon('kiteking',P,5,{chase:1});if(k){s.king=k;G.shake=.5;banner('ราชาว่าวพายุ ปรากฏตัว!',2.4);log('ระวังวงลม: โดนแล้วปลิว · ช่วงหลังมีลมหมุนดูด กด Space กลิ้งหนี');return}}dropAt(P,'chest',MT[ZMON[s.z][0]].lv+4);banner('กวาดฝูงหมด! หีบรางวัลตกแล้ว',2.2);G.swarm=null;G.swarmT=180;return}
  let n=0;for(let i=0;i<10;i++){const a=i/10*6.283,c={x:P.x+Math.cos(a)*7,y:P.y+Math.sin(a)*7};if(addMon(pickOne(ZMON[s.z]),c,1.5,{tag:'sw'}))n++}if(s.wave===3&&addMon(ZMON[s.z][ZMON[s.z].length-1],P,6,{tag:'sw',leader:1}))n++;s.left=n;s.next=2;banner('ระลอก '+s.wave+'/3',1.2)}}}
/* ---------- digging ---------- */
function upSpots(dt){if(dt==null){while(G.spots.length<7){const p=randPt(ri(0,3));G.spots.push({x:p.x,y:p.y})}return}G.spT=(G.spT||0)-dt;if(G.spots.length<7&&G.spT<=0){G.spT=G.spots.length<3?8:25;const p=randPt(ri(0,3));G.spots.push({x:p.x,y:p.y})}}
const digBase=()=>1.08/(1+(P.shovel-1)*.35),digMax=()=>Math.min(5,P.shovel+1);
function startDig(sp){if(P.dig)return;if(G.secret){log('ขุดไม่ได้ตอนอยู่ในห้องลับ');return}const d=sp.d||0;P.dig={t:0,m:digBase()*(1+.2*d),s:sp,d};P.tg=null;P.dest=null;P.path=null;if(!d&&!G.digHint){G.digHint=1;log('ขุดลงไปได้ลึกสุด '+digMax()+' ชั้น (ตามระดับพลั่ว) · เดินออกเพื่อหยุดและรับของ')}}
function digStep(){const g=P.dig,sp=g.s;g.d++;sp.d=g.d;txt(P,'ชั้น '+g.d,'#e0a96d');if(g.d>=digMax()){P.dig=null;digResult(sp,g.d)}else{g.t=0;g.m=digBase()*(1+.2*g.d)}}
function digStop(){const g=P.dig;P.dig=null;if(g&&g.d>0)digResult(g.s,g.d)}
function digResult(sp,dp=1){const ix0=G.spots.indexOf(sp);if(ix0<0)return;G.spots.splice(ix0,1);const z=Math.min(3,zoneAt(sp.x,sp.y)%7),lv=MT[ZMON[z][0]].lv,b=(dp-1)*2.25;
 if(dp>=5&&R()<.03)return secretRoom(sp,z);
 const W8=[['gold',30-b*2],['ore',18],['pot',14],['mstone',8+b*.5],['candy',7],['card',5+b*.5],['cos',4+b*.5],['gear',6+b],['amb',8]];let r=R()*W8.reduce((s,x)=>s+x[1],0),k='gold';for(const[a,w]of W8){r-=w;if(r<=0){k=a;break}}
 burst(sp,'#e0a96d',12);
 if(k==='gold'){const g=lv*ri(8,15);P.gold+=g;txt(P,'+'+g+'G','#ffe27a');log('ขุดเจอเหรียญ '+g+'G')}
 else if(k==='ore'){P.ore+=2;log('ขุดเจอแร่ 2 ก้อน')}else if(k==='pot'){P.pots+=2;log('ขุดเจอยา 2 ขวด')}else if(k==='mstone'){P.mstone++;banner('ขุดเจอหินเวท!',1.6)}else if(k==='candy'){P.candy+=2;log('ขุดเจอขนม 2 ชิ้น ใช้จับสัตว์ได้')}
 else if(k==='card'){const c=pickOne(ZMON[z]);P.cards.push(c);banner('ขุดเจอการ์ด '+MT[c].n+'!',2)}
 else if(k==='cos'){const left=Object.keys(COS).filter(c=>!P.cos.includes(c));if(left.length){const c=pickOne(left);P.cos.push(c);banner('ขุดเจอคอสตูม '+COS[c].n+'!',2.2)}else{P.gold+=lv*20;log('ขุดเจอเหรียญ '+lv*20+'G')}}
 else if(k==='gear'){const it=makeGear(gTier(lv),1);if(P.inv.length<40){P.inv.push(it);log('ขุดเจอ '+it.n);gearGot(it)}}
 else{banner('โดนซุ่มโจมตี!',1.6);for(let i=0;i<6;i++)addMon(pickOne(ZMON[z]),sp,2.5,{tag:'amb'})}}
function secretRoom(sp,z){const c=ZMON[z].filter(t=>CARD[t]&&!MT[t].boss).sort((a,b)=>MT[b].lv-MT[a].lv)[0]||ZMON[z][0];P.auto=false;
 const m=addMon(c,sp,1.5,{tag:'rare',hpM:10,atkM:1.5});if(!m){digResult(sp,4);return}m.exp*=10;m.sc*=1.3;m.rare=1;G.secret={x:sp.x,y:sp.y,r:5,t:90,m};G.hs=Math.max(G.hs||0,.4);G.shake=Math.max(G.shake||0,.4);
 banner('ห้องลับใต้ดิน! '+MT[c].n+'หายาก',2.4);log('ห้องลับ: ล้ม'+MT[c].n+'หายากภายใน 90 วิ ได้การ์ดแน่นอน · ออโต้ล่าปิด')}
function upSecret(dt){const s=G.secret;if(!s)return;s.t-=dt;if(s.m.dead){G.secret=null;banner('เคลียร์ห้องลับ!',1.8);return}
 if(s.t<=0||P.dead){s.m.dead=true;s.m.temp=true;G.secret=null;log(P.dead?'ห้องลับปิดลงแล้ว':'สมบัติลับมุดดินหนีไปแล้ว…');return}
 if(Math.hypot(P.x-s.x,P.y-s.y)>s.r+4){s.m.dead=true;s.m.temp=true;G.secret=null;log('ออกจากห้องลับแล้ว');return}
 for(const e of [P,s.m]){const dx=e.x-s.x,dy=e.y-s.y,d=Math.hypot(dx,dy);if(d>s.r){e.x=s.x+dx/d*s.r;e.y=s.y+dy/d*s.r;if(e===P){P.dest=null;P.path=null}}}
 if((G.t*10|0)%2===0){const a=R()*6.283;G.fx.push({k:'p',x:ix(s.x+Math.cos(a)*s.r,s.y+Math.sin(a)*s.r),y:iy(s.x+Math.cos(a)*s.r,s.y+Math.sin(a)*s.r),vx:0,vy:-20,l:.5,col:'#ffd84a'})}}
/* ---------- pets ---------- */
function tryCatch(){if(!P||P.dead)return;const t=P.tg&&!P.tg.dead&&dist(P.tg,P)<4?P.tg:nearest(3,P,m=>!m.boss);if(!t){log('ต้องอยู่ใกล้มอนที่จะจับ');return}
 if(!PETB[t.t]||t.boss||t.leader){log(MT[t.t].n+' จับเป็นสัตว์เลี้ยงไม่ได้');return}if(t.hp>t.mhp*.4){log('ต้องตีให้เลือดเหลือต่ำกว่า 40% ก่อน');return}if(P.candy<1){log('ไม่มีขนม ซื้อได้ที่คุณหมี');return}
 P.candy--;if(R()<.35+(1-t.hp/t.mhp)*.5){t.dead=true;if(t.tag==='sw'&&G.swarm)G.swarm.left--;t.rt=12;if(P.tg===t)P.tg=null;burst(t,'#ffb3cf',18);const h=P.pets.find(p=>p.t===t.t);if(h){if(h.stg>=2){P.candy+=3;log(MT[t.t].n+' ร่างสุดท้ายแล้ว ได้ขนม 3 ชิ้นแทน')}else{h.aff=Math.min(300,h.aff+25);log(MT[t.t].n+' ตัวเดิมชอบเรามากขึ้น (+25)')}}else{P.pets.push({t:t.t,aff:0,evo:false,stg:0});if(P.petI<0)P.petI=P.pets.length-1;banner('จับ '+MT[t.t].n+' ได้แล้ว!',2);derive()}save()}
 else{txt(t,'หลุด!','#ffb3cf');t.st='chase'}}
