/* ---------- pal growth: promotions, signature skills, bond 10, smarter AI (v4.02) ---------- */
const PAL_PROMO_LV=[40,70,120,160],PAL_JOBS={tank:['swordman','brute','ruin','riftlord'],heal:['acolyte','priest','oracle','eternal'],bow:['ranger','sharp','comet','eclipse'],mage:['magician','starmage','starfall','galaxy'],knife:['rogue','twin','reaper','nameless']};
const PALSK={tank:{n:'ตะโกนท้าทาย',cd:14},heal:{n:'ฮีลทั้งทีม',cd:12},bow:{n:'ฝนลูกศร',cd:12},mage:{n:'อุกกาบาต',cd:14},knife:{n:'ก้าวเงา',cd:8}};
const PALB5={tank:'กันดาเมจ +5%',heal:'ฮีลแรงขึ้น 10%',bow:'ลูกศรทะลุ +1 ตัว',mage:'โอกาสติดสถานะ +10%',knife:'คริ +5%'};
function palPromo(){let n=0;for(const l of PAL_PROMO_LV)if(P.lv>=l)n++;return Math.min(n,3)}
function palTier(k){const t=P.palPr&&P.palPr[k];return Math.min(t==null?palPromo():t,palPromo(),PAL_JOBS[k].length-1)}
function palJob(k){return PAL_JOBS[k][palTier(k)]}
function palCanUp(k){return palTier(k)<Math.min(palPromo(),PAL_JOBS[k].length-1)}
function palUp(k){if(!palCanUp(k))return;P.palPr=P.palPr||{};for(const q in PAL_JOBS)if(P.palPr[q]==null)P.palPr[q]=palTier(q);P.palPr[k]=palTier(k)+1;const j=palJob(k),a=allies.find(x=>x.pal===k);if(a){palStat(a);burst(a,'#ffe28a',26);ring(a.x,a.y,2.4,'#ffe28a');palSay(a,'ขอบคุณนะ! ตอนนี้เป็น '+JOB[j].n+' แล้ว')}banner(PALS[k].n+' เลื่อนขั้นเป็น '+JOB[j].n+'!',2.6);log(PALS[k].n+' เลื่อนขั้นเป็น '+JOB[j].n+' · ได้สกิลและพลังเพิ่ม');save()}
function palUpCheck(){if(!P.palPr)return;const ks=Object.keys(PAL_JOBS).filter(k=>palCanUp(k)&&(P.party||[]).includes(k));if(ks.length){later(3.6,()=>banner('🎓 เพื่อน AI เลื่อนขั้นได้แล้ว! เปิดเมนู ปาร์ตี้',3));log('เพื่อน AI เลื่อนขั้นได้: '+ks.map(k=>PALS[k].n).join(', ')+' · เมนู > ปาร์ตี้ > ปุ่มเลื่อนขั้น')}}
function palEl(a){const jl=ELS[JOB[a.job].line];return jl?jl[0]:null}
function palDmg(a,m,mul,col){if(m.dead)return;hurt(m,Math.max(1,Math.round(a.atk*mul*(.9+R()*.2)*(1-DR(m.def,P.lv)))),{src:a.name,col:col||'#ffe6a0'});const e=palEl(a);if(e&&!m.dead)applySt(m,e)}
function palSkCd(a){return PALSK[a.pal].cd*(bondOf(a.pal).lv>=10?.85:1)}
function palSkill(a,t){const pr=palTier(a.pal);if(!pr||a.down>0||a.out)return false;a.skc=(a.skc||0);if(a.skc>G.t)return false;const k=a.pal;
 if(k==='heal'){const L=[P,...allies.filter(b=>!b.down&&!b.out)];if(!L.some(e=>e.hp<e.mhp*.7&&dist(e,a)<8))return false;const f=(pr>=2?.12:.08)*(bondOf(k).lv>=5?1.1:1);if(!P.dead&&dist(P,a)<8)healP(f);for(const b of allies)if(b!==a&&!b.down&&dist(b,a)<8){const v=Math.round(b.mhp*f);b.hp=Math.min(b.mhp,b.hp+v);txt(b,'+'+v,'#8dff9a')}ring(a.x,a.y,3,'#8dff9a');palSay(a,PALSK.heal.n+'!')}
 else{if(!t||t.dead)return false;const d=dist(a,t);
  if(k==='tank'){const r=pr>=2?6:4,L=inR(a.x,a.y,r);if(!L.length)return false;for(const m of L){m.st='chase';m.tauntA=a;m.tauntT=G.t+3}a.shd=Math.round(a.mhp*(pr>=2?.25:.15));ring(a.x,a.y,r,'#ffb36b');txt(a,'โล่ '+a.shd,'#9fd8ff')}
  else if(k==='bow'){if(d>a.range+2)return false;const x=t.x,y=t.y,per=(pr>=2?4.5:3)/6;ring(x,y,2,'#9dff8a');for(let i=1;i<=6;i++)later(i*.5,()=>{for(const m of inR(x,y,2))palDmg(a,m,per,'#c8ffb0');rainFx(x,y,2)})}
  else if(k==='mage'){if(d>a.range+2)return false;const x=t.x,y=t.y;G.fx.push({k:'r',x,y,r:2,col:'#ff8a5c',l:.8,m:.8});later(.8,()=>{G.shake=Math.max(G.shake,.25);burst({x,y},'#ff8a5c',18);for(const m of inR(x,y,2)){palDmg(a,m,pr>=2?5:3.5,'#ffb36b');if(pr>=2&&!m.dead)applySt(m,'fire')}})}
  else if(k==='knife'){if(d>6)return false;const p=nearPt(t,.8);a.x=p.x;a.y=p.y;burst(a,'#c49bff',10);const w=t.dead;palDmg(a,t,pr>=2?3.5:2.5,'#ffe25a');txt(t,'คริ!','#ffe25a');if(pr>=2&&!w&&t.dead&&!a.skr){a.skr=1;a.skc=G.t+.3;return true}a.skr=0}
  else return false;palSay(a,PALSK[k].n+'!')}
 a.skc=G.t+palSkCd(a);anim(a,'cast',.2);return true}
function palRevive(){if(P.dead)return false;const h=allies.find(a=>a.pal==='heal'&&!a.down&&!a.out);if(!h||palTier('heal')<1||(P.revT||0)>G.t||dist(h,P)>14)return false;P.revT=G.t+(palTier('heal')>=2?150:180);P.hp=Math.round(P.mhp*.3);P.fl=0;burst(P,'#8dff9a',22);ring(P.x,P.y,2,'#8dff9a');banner(h.name+' ชุบชีวิตคุณ!',2);return true}
function palAI(a,dt){if(!a.pal||a.down>0||a.out)return false;
 for(const w of G.tele){if(!w.hos||!w.dmg||!teleIn(w,a))continue;let dx=a.x-w.x,dy=a.y-w.y;if(w.k==='l'){dx=-(w.y2-w.y);dy=w.x2-w.x;if((a.x-w.x)*dx+(a.y-w.y)*dy<0){dx=-dx;dy=-dy}}if(!dx&&!dy)dx=1;step(a,dx,dy,4.2,dt);return true}
 if(a.pal==='bow'||a.pal==='mage'){const m=nearest(1.6,a,m=>m.foe===a&&m.st==='chase');if(m){step(a,a.x-m.x,a.y-m.y,3.4,dt);return true}}
 if(a.pal==='tank'&&!P.dead&&P.hp<P.mhp*.4&&!(a.pullT>G.t)){const L=mons.filter(m=>!m.dead&&m.foe===P&&dist(m,a)<5);if(L.length){a.pullT=G.t+6;for(const m of L){m.foe=a;m.tauntA=a;m.tauntT=G.t+3}palSay(a,'มาทางนี้!');ring(a.x,a.y,2,'#ffb36b')}}
 return false}
