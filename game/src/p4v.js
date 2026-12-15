/* ---------- Challenge arenas: tower / rift / boss EX get their own maps (v4.44) ---------- */
const ARTH={tower0:{n:'หอคอยปุย · ห้องหิน',f:['#8a7a6a','#7a6a5a','#a8987f'],p:['#c9a77a','#a8875a','#e0c49a'],v:'#2a2030',m:'#9a8a7a',ov:'rgba(40,20,10,.12)'},
 tower1:{n:'หอคอยปุย · ห้องคริสตัล',f:['#6a8aa8','#5a7a98','#a8d8ff'],p:['#c9e8ff','#9ac8ef','#ffffff'],v:'#141e3a',m:'#7aa8d8',ov:'rgba(20,40,90,.12)'},
 tower2:{n:'หอคอยปุย · ห้องเมฆ',f:['#e8e4ff','#d6d0f4','#ffffff'],p:['#ffd6e8','#f0b8d0','#ffffff'],v:'#8ab8e8',m:'#c9c0eb',ov:'rgba(255,255,255,0)'},
 tower3:{n:'หอคอยปุย · ยอดดาว',f:['#2e2458','#241c48','#ffe28a'],p:['#5a48a8','#46368a','#ffe28a'],v:'#0a0618',m:'#4a3a8a',ov:'rgba(10,0,30,.22)'},
 rift:{n:'รอยแยกมิติ',f:['#3a2a6a','#2e2058','#b69aff'],p:['#8a6aff','#6a4adf','#e0d0ff'],v:'#0e0820',m:'#6a4aa8',ov:'rgba(40,10,80,.22)'},
 bex:{n:'ลานประลองบอส EX',f:['#5a3434','#4a2a2a','#8a5a4a'],p:['#ff8a5c','#d0603a','#ffd08a'],v:'#1a0e10',m:'#7a4040',ov:'rgba(60,10,10,.16)'}};
const ANCH_AR={HOME:{x:40.5,y:46.5},BEAR:{x:-99,y:-99},BOARD:{x:-99,y:-99},FORT:{x:-99,y:-99},PQN:{x:-99,y:-99}},ARC={x:40.5,y:40.5},ARR=11;
let ARN_T=null,ARN_C=null,ARTKEY='',ARN_TC=['#888'];
function arTile(th,t,v){const c=document.createElement('canvas');c.width=32;c.height=16;const g=c.getContext('2d');let s=t*577+v*97+th.n.length*13+3;const r=()=>(s=s*16807%2147483647)/2147483647;
 for(let y=0;y<16;y++)for(let x=0;x<32;x++){const e=Math.abs(x-15.5)/16+Math.abs(y-7.5)/8;if(e>1.02)continue;const q=r();let col;
  if(t===6)col=q<.03?'#ffffff':q<.06?th.m:th.v;else if(t===2)col=e>.85?th.p[1]:q<.1?th.p[2]:th.p[0];else if(t===4)col=((x>>2)+(y>>1))%2?th.p[0]:th.f[0];else col=e>.9?th.f[1]:q<.05?th.f[2]:q<.25?th.f[1]:th.f[0];
  g.fillStyle=col;g.fillRect(x,y,1,1)}return c}
function arTheme(k){if(ARTKEY===k)return;ARTKEY=k;const th=ARTH[k];ARN_T={};for(const t of[0,2,4,6])ARN_T[t]=t===6?[arTile(th,6,0),arTile(th,6,1)]:[0,1,2].map(v=>arTile(th,t,v));
 const tint=b=>{if(!b||!b.width)return b;const c=document.createElement('canvas');c.width=b.width;c.height=b.height;const g=c.getContext('2d');g.drawImage(b,0,0);g.globalCompositeOperation='multiply';g.fillStyle=th.m;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='destination-in';g.drawImage(b,0,0);return c};ARN_C=[tint(I3IMG.cliff_L),tint(I3IMG.cliff_R)];ARN_TC=[th.f[0],th.f[0],th.p[0],th.f[0],th.p[1],th.f[0],th.v]}
function genArena(k){const T2=new Uint8Array(N*N).fill(6),B2=new Uint8Array(N*N),D2=[];const at=(i,j)=>j*N+i;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const d=Math.hypot(i+.5-ARC.x,j+.5-ARC.y);if(d<ARR)T2[at(i,j)]=d<2.5?4:Math.abs(d-6.5)<.6?2:0}
 const put=(x,y,key,o={})=>{if(!I3IMG[key])return;D2.push(Object.assign({x:Math.floor(x)+.5,y:Math.floor(y)+.5,c:I3IMG[key]},o))};
 for(let a=0;a<8;a++){const an=a/8*6.283+.39,x=ARC.x+Math.cos(an)*(ARR-1.6),y=ARC.y+Math.sin(an)*(ARR-1.6);const key=k==='rift'?'m4_prop_crystalpillar':k==='bex'?'m5_stone_lantern':k==='tower2'?'prop_hedge_arch':k==='tower1'?'m4_prop_crystalpillar':'m4_prop_rockwall';put(x,y,key,{lamp:k!=='tower2'?1:0});B2[at(Math.floor(x),Math.floor(y))]=1}
 if(k==='rift')for(let a=0;a<10;a++){const an=a*.63,r=3+(a%3)*2.2;put(ARC.x+Math.cos(an)*r,ARC.y+Math.sin(an)*r,'m4_prop_crystal_cluster_'+(a&1),{cry:1})}
 if(k==='bex')put(ARC.x,ARC.y-ARR+2,'m5_gate');
 return{T:T2,TB:B2,deco:D2}}
function arTh(c){return c.k==='tower'?'tower'+Math.min(3,Math.floor(((c.f||1)-1)/10)):c.k}
function arEnter(c){c.ret={map:MAP==='castle'?'isle3':MAP,x:P.x,y:P.y};const k=arTh(c);arTheme(k);c.th=k;G.arM=genArena(k);swapMap('arena');P.x=ANCH_AR.HOME.x;P.y=ANCH_AR.HOME.y;for(const a of allies){a.x=P.x-1+R()*2;a.y=P.y+1;a.path=null}camSnap();c.x=ARC.x;c.y=ARC.y;c.r=99;banner(ARTH[k].n,1.6)}
function arRetheme(c){const k=arTh(c);if(k===c.th)return;c.th=k;arTheme(k);const M=genArena(k);T.set(M.T);TB.set(M.TB);deco.length=0;deco.push(...M.deco);rebuildMini();burst(P,'#ffe28a',20);banner(ARTH[k].n,1.6)}
function arLeave(c){if(MAP!=='arena')return;const r=c&&c.ret||{map:'world'};if(r.map==='world'||!r.map){swapMap('world');P.x=r.x;P.y=r.y}else{swapMap('world');swapMap(r.map);const A={isle3:ANCH_I3,isle4:ANCH_I4,isle5:ANCH_I5,isle6:ANCH_I6,isle7:ANCH_I7}[r.map];if(A){P.x=A.HOME.x;P.y=A.HOME.y}}if(blocked(P.x,P.y)){P.x=HOME.x;P.y=HOME.y}for(const a of allies){a.x=P.x-1+R()*2;a.y=P.y+1;a.path=null}camSnap()}
function arDraw(){if(MAP!=='arena'||!ARTKEY)return;const th=ARTH[ARTKEY];cx.fillStyle=th.ov;cx.fillRect(0,0,W,H);cx.globalCompositeOperation='lighter';for(const t of deco)if(t.lamp&&Math.abs(t.x-P.x)<18&&Math.abs(t.y-P.y)<18)glow(SX(t.x,t.y),SY(t.x,t.y)-18,12,.35);cx.globalCompositeOperation='source-over'}
ZN.push('สนามท้าทาย');ZMON.push([]);ZTIER.push(5);const ARZ=ZN.length-1;
