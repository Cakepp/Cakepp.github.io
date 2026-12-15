// Lv121+ difficulty framework (GD ladder §7): per-type telegraph moves, 2-step combos (161+), support mobs, 2-affix elites, roaming mini-bosses.
// MT[k].tm = {k:'circle'|'line'|'ring'|'leap'|'spray', r, len, w, wind(>=.6), mul, cd}; MT[k].sup = 'heal'|'shield'; MT[k].combo=1 (auto on for lv>=161)
const MOB2_LV=121,MOB2_COMBO=161,MOB2_WIN=.6;
function m2Wind(d,L){return Math.max(MOB2_WIN,(d.tm&&d.tm.wind)||.9)*(L?1.1:1)}
function m2Cast(m,f,d,step){const tm=d.tm,L=!!m.leader,w=m2Wind(d,L),mul=(tm.mul||2.2)*(L?1.3:1)*(f===P&&P.auto?.85:1),dmg=m.atk*mul,col=tm.col||'#ff7a8c';
 const a=Math.atan2(f.y-m.y,f.x-m.x);
 if(tm.k==='line'){const len=tm.len||5,x2=m.x+Math.cos(a)*len,y2=m.y+Math.sin(a)*len;G.tele.push({k:'l',x:m.x,y:m.y,x2,y2,w:tm.w||1.2,t:w,m:w,dmg,hos:1,ms:1,col})}
 else if(tm.k==='ring'){const r=tm.r||3;G.tele.push({k:'a',x:m.x,y:m.y,r0:r*.45,r,ga:a,gw:0,t:w,m:w,dmg,hos:1,ms:1,col})}
 else if(tm.k==='leap'){const tx=f.x,ty=f.y,r=tm.r||1.6;tele(tx,ty,r,w,dmg,{hos:1,ms:1,col,cb:()=>{if(!m.dead&&!blocked(tx,ty)){m.x=tx;m.y=ty;burst(m,col,10)}}})}
 else if(tm.k==='spray'){const n=tm.n||3;for(let i=0;i<n;i++){const ox=(R()-.5)*3,oy=(R()-.5)*3;tele(f.x+ox,f.y+oy,tm.r||1.1,w+i*.12,dmg*.7,{hos:1,ms:1,col})}}
 else tele(m.x,m.y,(tm.r||1.8)+(m.sc-1)*.6,w,dmg,{hos:1,ms:1,col});
 m.busy=w+.3;m.atkA=w;faceTo(m,f);
 if(step===0&&(d.combo||d.lv>=MOB2_COMBO)&&tm.k2!=='none'){const t2=tm.k2||(tm.k==='line'?'circle':'line');later(w+.25,()=>{if(m.dead||!m.foe||m.foe.dead||m.foe.down)return;m2Cast(m,m.foe,{...d,tm:{...tm,k:t2,mul:(tm.mul||2.2)*.8}},1)})}}
{const _ms=mobSpec;mobSpec=function(m,f,d,dt){if(!d.tm)return _ms.apply(this,arguments);if(m.spc==null)m.spc=2+R()*4;m.spc-=dt;
 const reach=d.tm.k==='line'?(d.tm.len||5)*.8:d.tm.k==='leap'?6:d.tm.k==='spray'?7:2.6;if(m.spc>0||dist(f,m)>reach)return;
 if(G.tele.filter(t=>t.ms).length>=4){m.spc=.3+R()*.5;return}m.spc=(d.tm.cd||7)*(m.leader?.85:1)+R()*2;m2Cast(m,f,d,0)}}
// support mobs: stay behind, heal or shield nearby non-boss mobs every 4 s (ring shown = readable)
function m2Support(m,dt){const d=MT[m.t];if(!d.sup||m.dead||m.st!=='chase')return;m.supT=(m.supT||R()*2)-dt;
 const f=m.foe;if(f&&dist(f,m)<3.5){step(m,m.x-f.x,m.y-f.y,d.spd,dt);m.walk=1}
 if(m.supT>0)return;m.supT=4;const near=mons.filter(q=>!q.dead&&!q.boss&&q!==m&&dist(q,m)<4.5);if(!near.length)return;
 if(d.sup==='heal'){for(const q of near)if(q.hp<q.mhp){const h=Math.round(q.mhp*.06);q.hp=Math.min(q.mhp,q.hp+h);txt(q,'+'+h,'#7dff9a')}ring(m.x,m.y,4.5,'#7dff9a')}
 else{for(const q of near){q.shd=Math.min(Math.round(q.mhp*.3),(q.shd||0)+Math.round(q.mhp*.08));q.shdM=Math.max(q.shdM||0,q.shd)}ring(m.x,m.y,4.5,'#9fd8ff')}txt(m,d.sup==='heal'?'ฮีลฝูง!':'โล่ฝูง!',d.sup==='heal'?'#7dff9a':'#9fd8ff')}
{const _up=upM;upM=function(m,dt){const r=_up.apply(this,arguments);try{if(!m.dead&&MT[m.t]&&MT[m.t].sup)m2Support(m,dt)}catch(e){console.error(e)}return r}}
// elites at Lv121+: 2 affixes
{const _mk=mkMon;mkMon=function(t,x,y,o={}){const d=MT[t];if(o.leader&&d&&!d.boss&&d.lv>=MOB2_LV&&o.afxN==null)o={...o,afxN:2};return _mk.call(this,t,x,y,o)}}
// roaming mini-boss: a big elite with 3 affixes that wanders between waypoints; call m2Roamer(type, [{x,y},...])
function m2Roamer(t,pts,o={}){const p=pts[0],m=mkMon(t,p.x,p.y,{leader:1,afxN:3,hpM:o.hpM||3,atkM:o.atkM||1.2});m.sc*=1.25;m.exp=Math.round(m.exp*3);m.roam={pts,i:0};m.temp=false;m.name2=o.name||null;mons.push(m);return m}
{const _up2=upM;upM=function(m,dt){if(m.roam&&!m.dead&&m.st==='idle'){const q=m.roam.pts[m.roam.i];if(Math.hypot(q.x-m.x,q.y-m.y)<1){m.roam.i=(m.roam.i+1)%m.roam.pts.length}else{m.hx=q.x;m.hy=q.y;m.wx=q.x;m.wy=q.y;m.wt=1}}return _up2.apply(this,arguments)}}
