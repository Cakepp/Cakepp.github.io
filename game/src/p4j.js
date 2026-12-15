/* ---------- tier-2 path mechanics + capstones (v3.64) ---------- */
function pmPath(){const j=P&&JOB[P.job];return j&&(j.t||0)>=2?jobPath(P.job)[2]:null}
const T3=()=>!!(P&&JOB[P.job]&&JOB[P.job].t>=3);
const cap=i=>{const p=pmPath();return!!p&&TREE[p]&&trR(TREE[p].px+i+'c')>0};
function pmReset(){P.lz=null;P.stars=[];P.traps=[];P.fz=0;P.fzT=0;P.mk=null;P.mkN=0;P.spir=[];P.chg=null;P.chgM=0;P.shd=null}
/* rogue finisher: highest-SP attack on the bar (twin: single-target only) */
function rgFin(){const p=pmPath();if(p!=='twin'&&p!=='thrower')return null;let best=null,bs=-1;for(const k of barSkills()){const s=SK[k];if(GG_NOATK.includes(s.k))continue;if(p==='twin'&&!['hit','dash','reap'].includes(s.k))continue;if(s.sp>bs){bs=s.sp;best=k}}return best}
/* gauge overrides for tier-2 paths. return multiplier, or null for the default tier-1 rule */
function pmGauge(l,k,s,t,atk){const p=pmPath();if(!p)return null;
 if(p==='lumen'){ggAdd(2);if(atk&&ggFull()){P.gg=0;lzPlace();txt(P,'เขตแสง!','#fff3a0')}return atk?GGB.sword:1}
 if(p==='brute'){ggAdd(2);if(atk&&ggFull()&&!P.chgM){P.gg=0;txt(P,'ชาร์จเต็ม!','#ff8a5c');return(cap(1)?3:2.5)*GGB.sword}return atk?GGB.sword:1}
 if(p==='twin'||p==='thrower'){if(!atk)return 1;const f=rgFin();if(k===f){const n=P.gg||0;P.gg=0;if(n>=5){txt(P,'ปิดท้าย x'+n+'!','#ffd84a');if(p==='twin')fzAdd()}if(p==='thrower'&&t)trapPlace(t.x,t.y);return(1+.3*n)*GGB.rogue}ggAdd(1);return p==='thrower'?.75:.6}
 if(p==='priest'){if(s.k==='heal'||s.k==='buff')ggAdd(10);if(ggFull())bellRing();return 1}
 if(p==='shaman'){if(s.k==='heal'||s.k==='buff')ggAdd(10);else if(atk)ggAdd(4);spFeed();return 1}
 return null}
/* --- lumen: zone of light --- */
function lzPlace(){P.lz={x:P.x,y:P.y,t:G.t+(T3()?9:6),r:T3()?3:2.4,bt:0}}
function lzIn(e){const z=P.lz;return z&&z.t>G.t&&Math.hypot(e.x-z.x,e.y-z.y)<=z.r}
/* --- brute: hold to charge --- */
function chgStart(i,k){P.chg={i,k,t0:G.t};if(!cap(2)&&!T3())addBuff('chg',{move:-.7},3);txt(P,'ชาร์จ...','#ff8a5c')}
function chgFrac(){return P.chg?Math.min(1,(G.t-P.chg.t0)/(2*(1-((P.B&&P.B['chgT%'])||0)/100))):0}
function chgRelease(){const c=P.chg;if(!c)return;const f=chgFrac();P.chg=null;P.buffs=P.buffs.filter(b=>b.k!=='chg');derive();P.chgM=1+f*(cap(1)||T3()?2:1.5);const t=P.tg;useSkill(c.i);if(P.chgM&&f>=.5){if(cap(2)){aoe(P.x,P.y,2,.6*P.chgM,{el:'fire'});ring(P.x,P.y,2,'#ff8a5c')}if(cap(3)&&t&&!t.dead)G.zones.push({x:t.x,y:t.y,r:1.4,n:7,iv:.43,tt:0,mul:.25,o:{el:'fire',noSt:1},col:'#ff6a3c'})}P.chgM=0}
/* --- warlock: spreading curse --- */
function csAdd(m,n){if(!m||m.dead)return;const mx=cap(2)||T3()?8:5;m.cs=Math.min(mx,(m.cs||0)+n*(p2On('sb_wl')?2:1));m.csT=G.t+8}
/* --- starmage: orbiting stars --- */
function starAdd(n,el){const mx=cap(2)?3:cap(1)||T3()?9:6;P.stars=P.stars||[];for(let i=0;i<n;i++){if(P.stars.length>=mx)P.stars.shift();P.stars.push({el:el||'fire',n:4,tt:.3+i*.2})}}
/* --- twin: frenzy --- */
function fzAdd(){const mx=T3()?15:10;P.fz=G.t-(P.fzT||0)<3?Math.min(mx,(P.fz||0)+1):Math.max(1,P.fz||0);P.fzT=G.t;addBuff('fz',{aspd:.02*P.fz},3.2);const at=cap(2)?6:T3()?8:10;if(P.fz>=at){P.fz=0;fzWarp()}}
function fzWarp(){const m=mons.filter(q=>!q.dead&&dist(q,P)<6&&losOk(P,q)).sort((a,b)=>dist(a,P)-dist(b,P))[0];if(!m)return;const ox=P.x,oy=P.y,nx=m.x-.5,ny=m.y-.5;if(!blocked(nx,ny)){P.x=nx;P.y=ny}G.fx.push({k:'ln',x:ox,y:oy,x2:P.x,y2:P.y,l:.2,col:'#c49bff'});pDmg(m,2,{crit:.3,fz:1});txt(P,'วาร์ปฟัน!','#c49bff')}
/* --- thrower: star traps --- */
function trapPlace(x,y){P.traps=P.traps||[];const mx=cap(1)||T3()?6:4;if(P.traps.length>=mx){const o=P.traps.shift();trapBoom(o)}P.traps.push({x,y,t:G.t+20});ring(x,y,.6,'#d0b0ff')}
function trapBoom(o){if(cap(2)){aoe(o.x,o.y,1.8,1.2,{el:'dark'});G.shake=Math.max(G.shake,.15)}}
/* --- priest: holy bell --- */
function bellRing(){P.gg=0;const c1=cap(1),hv=T3()?.4:.3;healP(hv);for(const a of allies){if(a.down){a.down=0;a.hp=a.mhp*.3}else a.hp=Math.min(a.mhp,a.hp+a.mhp*hv)}P.shd={v:P.mhp*.15*(c1?1.5:1),t:G.t+(c1?8:5)};if(cap(2))addBuff('bellh',{aspd:.15},6);ring(P.x,P.y,3,'#fff3a0');G.fx.push({k:'pil',x:ix(P.x,P.y),y:iy(P.x,P.y),l:1});txt(P,'ระฆังศักดิ์สิทธิ์!','#fff3a0')}
/* --- shaman: spirits --- */
const SPEL=['holy','water','wind'];
function spFeed(){P.spir=P.spir||[];const big=cap(2),mx=big?1:cap(1)?5:T3()?4:3;while((P.gg||0)>=34&&P.spir.length<mx){P.gg-=34;P.spir.push({el:SPEL[(P.spN=(P.spN||0)+1)%3],t:G.t+25,tt:.5,big});txt(P,'วิญญาณมาแล้ว','#9dffb0')}}
/* damage hooks from pDmg */
/* yard tuning (QA owns): path-wide factor, then a factor per active capstone */
let SHMK=[2,2.7],SHAOE=1.15;const PMF={twin:1.05,thrower:1.1,sharp:.85,gale:1.06,starmage:.76,warlock:.88,shaman:.85},PMC={sharp:[.96,1,.9],starmage:[.92,.82,1],gale:[1,1,.85],warlock:[1,.93,1],shaman:[1,.9,1]};
function pmPre(t,o){const r={m:i3Mul(t,o),cr:false,cx:0};const p=pmPath();if(!p)return r;r.m*=PMF[p]||1;const c=PMC[p];if(c)for(let i=0;i<3;i++)if(c[i]!==1&&cap(i+1))r.m*=c[i];
 if(p==='sharp'&&P.mk===t&&!o.magic&&!o.pm&&cap(1)&&P.mkC>0){P.mkC--;r.cr=true;r.cx=Math.max(SHMK[1],P.critD*1.35)}else if(p==='sharp'&&P.mk===t&&!o.magic&&!o.pm){P.mkN=(P.mkN||0)+1;if(P.mkN>=(cap(3)?3:T3()?4:5)-((P.bf&&P.bf.mkN)||0)){P.mkN=0;r.cr=true;r.cx=cap(1)?Math.max(SHMK[1],P.critD*1.35):SHMK[0];P.mkP=1}}
 if(p==='sharp'&&o.sk==='a_rain')r.m*=SHAOE;
 return r}
function pmHit(t,x,o,el,magic){if(I3MAP()&&el==='fire')i3Burn(t.x,t.y);const p=pmPath();if(!p||o.pm)return;
 if(p==='sharp'&&P.mkP){P.mkP=0;let b=null,bd=3;for(const m of mons)if(!m.dead&&m!==t){const d=Math.hypot(m.x-t.x,m.y-t.y);if(d<bd){bd=d;b=m}}if(b){G.fx.push({k:'ln',x:t.x,y:t.y,x2:b.x,y2:b.y,l:.2,col:'#d8ff9a'});hurt(b,x,{src:'__me'})}}
 if(p==='lumen'&&lzIn(t)){applySt(t,'holy');if(cap(3)&&G.t>(P.lz.bt||0)){P.lz.bt=G.t+1;later(.05,()=>{aoe(t.x,t.y,1.2,.6,{el:'holy',pm:1,noSt:1})})}}
 else if(p==='warlock'){if(o.sk&&el==='dark')csAdd(t,SK[o.sk]&&SK[o.sk].curse||1)}
 else if(p==='gale'&&o.basic&&o.last){if(G.t-(P.mvT||0)<.4){const n=cap(1)||T3()?2:1;mons.filter(m=>!m.dead&&m!==t&&dist(m,t)<3.5).slice(0,n).forEach(m=>{G.fx.push({k:'ln',x:t.x,y:t.y,x2:m.x,y2:m.y,l:.15,col:'#bfffe8'});pDmg(m,.4,{pm:1,noSt:1})})}if(cap(3))later(.35,()=>{if(!t.dead)pDmg(t,.4,{pm:1,noSt:1})})}
 else if(p==='sharp'&&cap(2)&&o.sk&&SK[o.sk]&&SK[o.sk].k==='hit'){const a=Math.atan2(t.y-P.y,t.x-P.x),x2=t.x+Math.cos(a)*6,y2=t.y+Math.sin(a)*6;G.fx.push({k:'ln',x:t.x,y:t.y,x2,y2,l:.2,col:'#d8ff9a'});for(const m of mons)if(!m.dead&&m!==t&&segD(m.x,m.y,t.x,t.y,x2,y2)<.6)hurt(m,Math.round(x*.5),{src:'__me'})}
 else if(p==='twin'){if(cap(1)&&P.fz)P.hp=Math.min(P.mhp,P.hp+x*.005*P.fz);if(cap(3)){t.psn={v:x*.2/6,n:6,tt:.5}}}
 else if(p==='thrower'&&cap(3)&&o.basic&&o.last){let cur=t;const hit=new Set([t]);for(let i=0;i<3;i++){const nx=mons.filter(m=>!m.dead&&!hit.has(m)&&dist(m,cur)<3.5).sort((a,b)=>dist(a,cur)-dist(b,cur))[0];if(!nx)break;hit.add(nx);const c=cur;G.fx.push({k:'ln',x:c.x,y:c.y,x2:nx.x,y2:nx.y,l:.15,col:'#d0b0ff'});pDmg(nx,.4,{pm:1,noSt:1});cur=nx}}
 else if(p==='priest'&&cap(3)&&el==='holy'&&!o.basic)ggAdd(3)}
function pmKill(m){const p=pmPath();if(!p)return;
 if(p==='twin')fzAdd();
 else if(p==='warlock'&&m.cs){const n=m.cs;m.cs=0;mons.filter(q=>!q.dead&&q!==m&&dist(q,m)<4).sort((a,b)=>dist(a,m)-dist(b,m)).slice(0,cap(1)||T3()?2:1).forEach(q=>{G.fx.push({k:'ln',x:m.x,y:m.y,x2:q.x,y2:q.y,l:.25,col:'#b07aff'});csAdd(q,n)})}
 if(P.mk===m)P.mk=null}
function pmCast(k,s,t){const p=pmPath();if(!p)return;if(p==='starmage'&&!GG_NOATK.includes(s.k))starAdd(1,s.el);if(p==='starmage'&&s.stars)starAdd(s.stars,'wind')}
function pmTaken(){let m=1-((P.bf&&P.bf.dmgRed)||0);if(P.tf&&P.tf.t>G.t)m*=P.tf.inv?0:.85;if(pmPath()==='lumen'&&lzIn(P))m*=cap(1)?.7:.8;return m}
function pmAbsorb(d){const s=P.shd;if(!s||s.t<G.t||s.v<=0)return d;const a=Math.min(s.v,d);s.v-=a;if(s.v<=0)P.shd=null;if(a>0)txt(P,'โล่ −'+Math.round(a),'#fff3a0');return d-a}
function pathTick(dt){const p=pmPath();if(!p){if(P.stars&&P.stars.length||P.traps&&P.traps.length||P.lz)pmReset();return}
 if(Math.hypot(P.x-(P.pmX??P.x),P.y-(P.pmY??P.y))>.02)P.mvT=G.t;P.pmX=P.x;P.pmY=P.y;
 if(p==='lumen'&&P.lz){const z=P.lz;if(z.t<G.t)P.lz=null;else{if(cap(2)){z.x=P.x;z.y=P.y}z.ht=(z.ht||0)-dt;if(z.ht<=0){z.ht=1;if(lzIn(P))healP(cap(2)?.02:.01);for(const a of allies)if(!a.down&&lzIn(a))a.hp=Math.min(a.mhp,a.hp+a.mhp*(cap(2)?.02:.01));if(cap(1))for(const m of mons)if(!m.dead&&!m.boss&&lzIn(m))pullTo(m,z.x,z.y,.3)}}}
 else if(p==='priest'&&ggFull())bellRing();
 else if(p==='shaman'&&(P.gg||0)>=34)spFeed();
 else if(p==='brute'&&P.chg&&G.t-P.chg.t0>=(cap(1)?2.6:2.2))chgRelease();
 else if(p==='warlock'){P.csTT=(P.csTT||0)-dt;if(P.csTT<=0){P.csTT=1;for(const m of mons)if(m.cs&&!m.dead){if(m.csT<G.t){m.cs=0;continue}const x=pDmg(m,.05*m.cs*(cap(2)?1.25:1),{magic:1,el:'dark',noSt:1,pm:1});if(cap(3)&&x)P.hp=Math.min(P.mhp,P.hp+x*.1)}}}
 else if(p==='starmage'&&P.stars){for(const s of P.stars){s.tt-=dt;if(s.tt<=0){s.tt=1.4;const m=nearest(5);if(m){s.n--;G.fx.push({k:'ln',x:P.x,y:P.y,x2:m.x,y2:m.y,l:.15,col:EL[s.el]?EL[s.el].c:'#ffe27a'});pDmg(m,.22*(cap(2)?3:1),{magic:1,el:s.el,noSt:!cap(3),pm:1})}}}P.stars=P.stars.filter(s=>s.n>0)}
 else if(p==='sharp'){if(P.mk&&P.mk.dead)P.mk=null;if(!P.mk&&(P.gg||0)>=5&&P.tg&&!P.tg.dead){P.mk=P.tg;P.mkN=0;P.mkC=cap(1)?3:0;P.ggA=0;P.gg=0;txt(P.tg,'ล็อกเป้า!','#d8ff9a',1)}}
 else if(p==='twin'){if(P.fz&&G.t-P.fzT>3)P.fz=0;for(const m of mons)if(m.psn&&!m.dead){m.psn.tt-=dt;if(m.psn.tt<=0){m.psn.tt=.5;m.psn.n--;hurt(m,Math.max(1,Math.round(m.psn.v)),{src:'__me',col:'#7dff9a'});if(m.psn.n<=0)m.psn=null}}}
 else if(p==='thrower'&&P.traps&&P.traps.length){P.trTT=(P.trTT||0)-dt;const ex=P.traps.filter(o=>o.t<G.t);if(ex.length){ex.forEach(trapBoom);P.traps=P.traps.filter(o=>o.t>=G.t)}if(P.trTT<=0&&P.traps.length>1){P.trTT=.5;const L=P.traps,n=L.length;for(let i=0;i<(n>2?n:1);i++){const a=L[i],b=L[(i+1)%n];for(const m of mons)if(!m.dead&&segD(m.x,m.y,a.x,a.y,b.x,b.y)<.5)pDmg(m,.25,{noSt:1,pm:1})}}}
 else if(p==='shaman'&&P.spir&&P.spir.length){P.spir=P.spir.filter(s=>s.t>G.t);P.spir.forEach((s,i)=>{s.tt-=dt;if(s.tt<=0){s.tt=1.2;const m=nearest(5);if(m){if(cap(3))s.el=SPEL[(SPEL.indexOf(s.el)+1)%3];const a=G.t*2+i*2.1,sx=P.x+Math.cos(a)*.9,sy=P.y+Math.sin(a)*.9;G.fx.push({k:'ln',x:sx,y:sy,x2:m.x,y2:m.y,l:.18,col:EL[s.el].c});pDmg(m,.3*(s.big?3:1),{magic:1,el:s.el,pm:1})}}})}}
/* gale: moving builds focus (handled in ggTick via galeInv); cap 2 roll tweaks */
const galeInv=()=>pmPath()==='gale';
{const _roll=roll;roll=function(...a){const c=P&&P.rollCd;_roll.apply(this,a);if(P&&pmPath()==='gale'&&cap(2)&&P.rollCd>0&&!(c>0)){P.rollCd*=.6;P.ggA=Math.min(5,(P.ggA||0)+2)}}}
function pmMoveB(B){if(pmPath()==='gale'&&cap(2))B['move%']=(B['move%']||0)+10}
function pmLabel(){const p=pmPath();if(!p)return'';
 if(p==='twin')return P.fz?' · คลั่ง '+P.fz:'';if(p==='starmage')return' · ดาว '+((P.stars||[]).length);if(p==='thrower')return' · กับดัก '+((P.traps||[]).length);if(p==='shaman')return' · วิญญาณ '+((P.spir||[]).length);if(p==='sharp')return P.mk?' · ล็อกเป้า '+(P.mkN||0)+'/'+(cap(3)?3:5):'';if(p==='lumen')return P.lz&&P.lz.t>G.t?' · เขตแสง '+Math.ceil(P.lz.t-G.t):'';if(p==='priest')return P.shd&&P.shd.t>G.t?' · โล่ '+Math.round(P.shd.v):'';if(p==='brute')return P.chg?' · ชาร์จ '+Math.round(chgFrac()*100)+'%':'';return''}
function pmDraw(){const p=pmPath();if(!p)return;if(P.tf&&P.tf.t>G.t){cx.globalAlpha=.25+.12*Math.sin(G.t*6);ell(P.x,P.y,1.1,P.tf.col);cx.globalAlpha=.9;ell(P.x,P.y,1.1+.15*Math.sin(G.t*8),null,P.tf.col);cx.globalAlpha=1}
 if(P.lz&&P.lz.t>G.t){const z=P.lz;cx.globalAlpha=.18+.06*Math.sin(G.t*4);ell(z.x,z.y,z.r,'#fff3a0');cx.globalAlpha=.9;ell(z.x,z.y,z.r,null,'#fff3a0');cx.globalAlpha=1}
 if(P.chg){cx.globalAlpha=.8;ell(P.x,P.y,.6+chgFrac()*1.2,null,'#ff8a5c');cx.globalAlpha=1}
 if(P.stars)P.stars.forEach((s,i,a)=>{const an=G.t*2.2+i*6.283/a.length;ell(P.x+Math.cos(an)*.9,P.y+Math.sin(an)*.9,.13,EL[s.el]?EL[s.el].c:'#ffe27a')});
 if(P.spir)P.spir.forEach((s,i)=>{const an=G.t*2+i*2.1;ell(P.x+Math.cos(an)*.9,P.y+Math.sin(an)*.9,s.big?.3:.17,EL[s.el].c,'#ffffff')});
 if(P.traps&&P.traps.length){const L=P.traps,n=L.length;cx.strokeStyle='#d0b0ff';cx.lineWidth=1.5;cx.globalAlpha=.7;if(n>1){cx.beginPath();cx.moveTo(SX(L[0].x,L[0].y),SY(L[0].x,L[0].y));for(let i=1;i<n;i++)cx.lineTo(SX(L[i].x,L[i].y),SY(L[i].x,L[i].y));if(n>2)cx.closePath();cx.stroke()}cx.globalAlpha=1;for(const o of L)ell(o.x,o.y,.22,'#d0b0ff','#ffffff')}
 if(P.mk&&!P.mk.dead){cx.globalAlpha=.9;ell(P.mk.x,P.mk.y,.55,null,'#d8ff9a');cx.globalAlpha=1}
 if(P.shd&&P.shd.t>G.t){cx.globalAlpha=.25;ell(P.x,P.y,.7,'#fff3a0');cx.globalAlpha=1}}
