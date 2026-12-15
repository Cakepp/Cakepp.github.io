/* v5.08 QA: auto-kite for ranged jobs vs bosses (auto hunt or challenge auto-targeting, no manual input).
 * Boss within 2 tiles and kite ready -> step ~2.75 tiles straight away (45°/90° if walled), CD 2.5s, never mid-attack. */
const KITE={near:3,step:2.75,cd:2.5};
function kiteTick(){if(!P||P.dead||!(P.range>=4)||!(P.auto||G.ch))return;if((typeof JOY!=='undefined'&&JOY.on)||K.up||K.down||K.left||K.right)return;
 const b=P.tg;if(!b||b.dead||!b.boss||(P.kiteT||0)>G.t||P.atkA>0)return;const d=Math.hypot(P.x-b.x,P.y-b.y);if(d>KITE.near)return;
 const a0=Math.atan2(P.y-b.y,P.x-b.x);for(const da of[0,.785,-.785,1.571,-1.571]){const a=a0+da,x=P.x+Math.cos(a)*KITE.step,y=P.y+Math.sin(a)*KITE.step;let ok=true;for(let i=1;i<=6;i++)if(blocked(P.x+Math.cos(a)*KITE.step*i/6,P.y+Math.sin(a)*KITE.step*i/6)){ok=false;break}
  if(ok){P.dest={x,y};P.path=[{x,y}];P.kiteT=G.t+KITE.cd;return}}P.kiteT=G.t+.5}
{const _stK=setTick;setTick=function(dt){_stK.apply(this,arguments);try{kiteTick()}catch(e){}}}
/* GD v5.09: ranged jobs take x.85 from boss hits (realm boss telegraphs scale in rlBossAI) */
{const _mh=mhit;mhit=function(m,mult=1,raw){if(m&&m.boss&&P&&P.range>=4)mult*=.85;return _mh.call(this,m,mult,raw)}}
/* GD v5.09: eclipse turret = 2.5s boss decoy */
{const _ca=cast;cast=function(k,s,t){const n0=(G.totems||[]).length;const r=_ca.apply(this,arguments);try{if(k==='ec_turret'){const tt=G.totems&&G.totems[G.totems.length-1];const x=tt&&G.totems.length>n0?tt.x:P.x,y=tt&&G.totems.length>n0?tt.y:P.y;G.ecDecoy={x,y,t:G.t+2.5,hp:1e9,mhp:1e9,def:0,decoy:1,n:'ป้อมเล็ง'};for(const m of mons)if(m.boss&&!m.dead&&Math.hypot(m.x-x,m.y-y)<20){m.tauntA=G.ecDecoy;m.tauntT=G.t+2.5;if(m.foe===P)m.foe=G.ecDecoy}}}catch(e){}return r}}
{const _pf=pickFoe;pickFoe=function(m){const d=G.ecDecoy;if(m&&m.boss&&d&&d.t>G.t&&Math.hypot(d.x-m.x,d.y-m.y)<20)return d;return _pf.apply(this,arguments)}}
