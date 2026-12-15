/* ---------- Region 5: เมืองโคมม่วง Lv61–70 (v4.40, art batch 17, GD spec) ---------- */
let I5OK=0;const I5LV=60,I5UP={};{let need=0,got=0;const up=(im,k)=>{const c=document.createElement('canvas');c.width=im.width*2;c.height=im.height*2;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,0,0,c.width,c.height);I3IMG[k]=c};
 for(const k in I5ART){const im=new Image();need++;im.onload=()=>{if(k.startsWith('m5_')&&k!=='m5_lady')up(im,k);else I3IMG[k]=im;if(k==='m5_lady')for(const a of['lantern5','cat5','kasa5'])I3IMG['mob_'+a+'_leader_crown']=im;if(k==='m5_lamp_lit'){const c=document.createElement('canvas');c.width=64;c.height=48;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,0,0,32,48);g.drawImage(im,32,0,32,48);I3IMG.mob_moonlamp=c}if(++got===need)I5OK=1};im.src=I5ART[k]}}
Object.assign(MART,{lantern5:{f:['idle','move'],w:48,h:48},cat5:{f:['idle','move'],w:48,h:48},kasa5:{f:['idle','move'],w:48,h:48},moonlantern:{f:['idle','move'],w:64,h:64},moonlamp:{f:['idle','move'],w:32,h:48}});
ZN.push('ตรอกโคมแดง · Lv 61–64','สะพานซากุระราตรี · Lv 64–67','ศาลเจ้าร้าง · Lv 67–70');
ZMON.push(['lan1','cat1','kasa1'],['lan2','cat2','kasa2'],['lan3','cat3','kasa3']);ZTIER.push(5,5,5);
Object.assign(CARD,{lan2:{d:'ดาเมจไฟ +6%',e:{'atk%':3,'matk%':3}},cat2:{d:'คริติคอล +5',e:{crit:5}},kasa2:{d:'HP +8%',e:{'hp%':8}},moonlantern:{d:'ATK/MATK +8%',e:{'atk%':8,'matk%':8}}});
Object.assign(BOOK,{lan1:[[30,{'hp%':2}],[150,{'atk%':2,'matk%':2}]],cat1:[[30,{'critD%':2}],[150,{'atk%':2,'matk%':2}]],kasa1:[[30,{'def%':2}],[150,{'hp%':3}]]});
const ANCH_I5={HOME:{x:14.5,y:64.5},BEAR:{x:-99,y:-99},BOARD:{x:-99,y:-99},FORT:{x:-99,y:-99},PQN:{x:-99,y:-99}};let I5M=null,I5T=null,I5C=null;
const TC5=['#3a2a4a','#46335a','#6e5a78','#46335a','#d07aa8','#5a3434','#3a4a8a'],I5A={x:40.5,y:11.5};
function r5Zone(x,y){return y<25.5?19:y<49.5?18:17}
function r5TileC(t,v){const c=document.createElement('canvas');c.width=32;c.height=16;const g=c.getContext('2d');let s=t*977+v*131+7;const r=()=>(s=s*16807%2147483647)/2147483647;
 const P5={0:['#3a2a4a','#46335a','#5a4470'],2:['#6e5a78','#4e3e5a','#857096'],3:['#46335a','#3a2a4a','#8a6aa8'],4:['#3e2c4e','#d07aa8','#ffb8d8'],5:['#5a3434','#3a2026','#6e4440'],6:['#3a4a8a','#2e3c74','#8a9ae0']}[t]||['#3a2a4a','#46335a','#5a4470'];
 for(let y=0;y<16;y++)for(let x=0;x<32;x++){if(Math.abs(x-15.5)/16+Math.abs(y-7.5)/8>1.02)continue;let col=P5[0];const q=r();
  if(t===5)col=((x+2*y)>>2)%3===0?P5[1]:q<.08?P5[2]:P5[0];else if(t===6)col=(y+x*.5+v*3)%6<1&&q<.5?P5[2]:q<.3?P5[1]:P5[0];else if(t===2)col=Math.abs(x-15.5)/16+Math.abs(y-7.5)/8>.85?P5[1]:q<.12?P5[2]:q<.3?P5[1]:P5[0];else col=q<.05?P5[2]:q<.28?P5[1]:P5[0];
  g.fillStyle=col;g.fillRect(x,y,1,1)}return c}
function r5Tiles(){if(I5T)return I5T;I5T={};for(const t of[0,2,3,4,5,6])I5T[t]=t===6?[r5TileC(6,0),r5TileC(6,1)]:[0,1,2].map(v=>r5TileC(t,v));
 const tint=b=>{if(!b||!b.width)return b;const c=document.createElement('canvas');c.width=b.width;c.height=b.height;const g=c.getContext('2d');g.drawImage(b,0,0);g.globalCompositeOperation='multiply';g.fillStyle='#6a4f86';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='destination-in';g.drawImage(b,0,0);return c};I5C=[tint(I3IMG.cliff_L),tint(I3IMG.cliff_R)];return I5T}
function genIsle5(){const T2=new Uint8Array(N*N).fill(6),B2=new Uint8Array(N*N),D2=[];let s=13579;const r=()=>(s=s*16807%2147483647)/2147483647;const at=(i,j)=>j*N+i;
 const land=(i,j)=>{const dx=(i+.5-40)/35,dy=(j+.5-41)/36;return dx*dx+dy*dy<1+.05*Math.sin(i*.7)+.05*Math.cos(j*.6)};
 for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(land(i,j))T2[at(i,j)]=j<26?3:j<50?4:0;
 const BR=[[25,[[38,41]]],[49,[[30,33],[54,57]]],[37,[[22,25],[44,47],[60,62]]]];
 for(const[jj,brs]of BR)for(let i=0;i<N;i++)for(const j of[jj,jj+1]){if(!land(i,j))continue;T2[at(i,j)]=brs.some(([a,b])=>i>=a&&i<=b)?5:6}
 const path=(x0,y0,x1,y1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let k=0;k<=n;k++){const i=Math.round(x0+(x1-x0)*k/n),j=Math.round(y0+(y1-y0)*k/n);for(const[a,b]of[[0,0],[1,0],[0,1]]){const q=at(i+a,j+b);if(T2[q]!==6&&T2[q]!==5)T2[q]=2}}};
 for(const j of[56,64,72])path(8,j,72,j);for(const i of[24,36,48,60])path(i,51,i,76);path(31,48,31,30);path(55,48,55,30);path(31,30,39,27);path(55,30,40,27);path(39,24,40,13);
 for(let j=58;j<70;j++)for(let i=8;i<22;i++)if(land(i,j)&&T2[at(i,j)]!==6)T2[at(i,j)]=5;
 for(let j=6;j<18;j++)for(let i=34;i<47;i++)if(land(i,j)&&Math.hypot(i+.5-I5A.x,j+.5-I5A.y)<6)T2[at(i,j)]=2;
 const put=(x,y,k,o={})=>{D2.push(Object.assign({x:Math.floor(x)+.5,y:Math.floor(y)+.5,c:I3IMG[k]},o))};const blk=(x,y)=>{B2[at(Math.floor(x),Math.floor(y))]=1};
 const free=(i,j,t)=>i>2&&j>2&&i<N-3&&j<N-3&&T2[at(i,j)]===t&&!B2[at(i,j)]&&Math.hypot(i+.5-I5A.x,j+.5-I5A.y)>7&&!(i>6&&i<24&&j>55&&j<72);
 put(10,60,'prop_stall_pink');blk(10,60);put(19,67,'prop_stall_blue');blk(19,67);put(17,59,'m5_bench');
 for(const j of[56,64,72])for(let i=12;i<70;i+=7){const y=j-1;if(T2[at(i,y)]===0&&!B2[at(i,y)]){put(i,y,'m5_lantern_hang',{lamp:1});blk(i,y)}}
 for(let k=0;k<26;k++){const i=Math.floor(8+r()*64),j=Math.floor(52+r()*24);if(!free(i,j,0))continue;const len=2+Math.floor(r()*3),h=r()<.5;for(let q=0;q<len;q++){const a=h?i+q:i,b=h?j:j+q;if(free(a,b,0)){put(a,b,'m5_fence');blk(a,b)}}}
 for(let k=0;k<14;k++){const i=Math.floor(8+r()*64),j=Math.floor(52+r()*24);if(free(i,j,0)){put(i,j,r()<.5?'prop_stall_pink':'prop_stall_blue');blk(i,j)}}
 for(let k=0;k<46;k++){const i=Math.floor(6+r()*68),j=Math.floor(28+r()*20);if(!free(i,j,4))continue;if(r()<.55){put(i,j,'m5_sakura_tree',{sak:1});blk(i,j)}else{put(i,j,'m5_sakura_bush');blk(i,j)}}
 for(let k=0;k<50;k++){const i=Math.floor(6+r()*68),j=Math.floor(28+r()*20);if(free(i,j,4))put(i,j,'m5_petal_pile')}
 for(const[a,b]of[[22,36],[26,39],[44,36],[48,39]])if(T2[at(a,b)]!==6){put(a,b,'m5_lantern_hang',{lamp:1});blk(a,b)}
 for(let k=0;k<40;k++){const i=Math.floor(6+r()*68),j=Math.floor(4+r()*20);if(!free(i,j,3))continue;put(i,j,r()<.4?'m5_stone_lantern':r()<.5?'m5_fence':'m5_sakura_bush',r()<.4?{lamp:1}:{});blk(i,j)}
 for(const y of[22,18])put(40,y,'m5_gate');put(39,27,'m5_gate');
 for(const[a,b]of[[35,7],[46,7],[35,16],[46,16]]){put(a,b,'m5_stone_lantern',{lamp:1});blk(a,b)}
 return{T:T2,TB:B2,deco:D2}}
const R5PACKS=[[17,'lan1',5],[17,'cat1',3],[17,'kasa1',2],[18,'lan2',3],[18,'cat2',4],[18,'kasa2',3],[19,'lan3',2],[19,'cat3',3],[19,'kasa3',4]];
function r5Enter(){let pid=0;for(const[z,t,n]of R5PACKS)for(let i=0;i<n;i++){let c;for(let k=0;k<40;k++){c=randPt(z);if(G.packs.every(p=>Math.hypot(p.x-c.x,p.y-c.y)>5)&&Math.hypot(c.x-I5A.x,c.y-I5A.y)>8)break}const pk={id:pid++,z,t,x:c.x,y:c.y};G.packs.push(pk);const cnt=t[0]==='l'?ri(7,9):ri(5,7);for(let j=0;j<cnt;j++){const p=nearPt(c,2.5,z);mons.push(mkMon(t,p.x,p.y,{pack:pk.id}))}const p=nearPt(c,1,z);mons.push(mkMon(t,p.x,p.y,{pack:pk.id,leader:1}))}G.r5b=null;G.r5bT=0}
function r5Go(){if(P.lv<I5LV){log('เมืองโคมม่วงเปิดที่ Lv '+I5LV);return}if(G.pq||G.dung||G.swarm||G.secret){log('วาร์ปไม่ได้ตอนนี้');return}swapMap('isle5');P.x=ANCH_I5.HOME.x;P.y=ANCH_I5.HOME.y;for(const a of allies){a.x=P.x-1+R()*2;a.y=P.y+1;a.path=null}camSnap();burst(P,'#ff8ad8',18);banner('เมืองโคมม่วง',1.6);if(typeof closePanel==='function')closePanel();log('เมืองโคมม่วง: โคมผีน้อยระเบิดตอนตาย · แมวเก้าหางพุ่ง · ร่มกระดาษกระโดดทุบ (ดูวงเตือนแล้วหลบ) · หัวโจกนางโคมเงาทำให้มืด · บอสเจ้าแม่โคมจันทร์อยู่ศาลเจ้าทางเหนือ')}
const I5NPC=[
 {n:'คนพายเรือโคม',j:'gale',x:12.5,y:62.5,ic:'⛵',d:'เรือข้ามฟาก',act:()=>{ASKQ.push({t:'เรือข้ามฟาก',d:'จะไปไหนดี',b:[['กลับหมู่บ้าน',()=>leaveTown(WARPS[0])],['เมืองโคมเมฆ',()=>{swapMap('world');enterTown()}],['เหมืองคริสตัลหิมะ',()=>r4Go()],['อยู่ต่อ',()=>{}]]});askShow()}},
 {n:'ร้านโคมม่วง',j:'bear',x:16.5,y:61.5,ic:'🏮',d:'ยา ขนม แร่',act:()=>openPanel('shop','buy')}];
function r5Kill(m){const d=MT[m.t];if(d.boom5){tele(m.x,m.y,1.1,.6,m.atk*1.3,{col:'#ff8ad8'})}
 if(m.t==='moonlamp'){deco.push({x:m.x,y:m.y,c:I3IMG.m5_lamp_out,r5out:1});const b=G.r5b;if(b&&!b.dead&&mons.every(o=>o.dead||o.t!=='moonlamp')){b.stun=G.t+4;b.busy=4;b.ai=4.2;txt(b,'มึน!','#ffe28a');banner('โคมดับหมด! เจ้าแม่โคมจันทร์มึน 4 วิ',2);G.shake=.4}}
 if(m.t==='moonlantern'){G.r5bT=G.t+180;for(const o of mons)if(o.t==='moonlamp')o.dead=true;r5Out();dropAt(P,'chest',74);if(P.i5b!==1){P.i5b=1;const e=Math.round(need(P.lv)*.5);gain(e);P.gold+=15000;banner('ปราบเจ้าแม่โคมจันทร์ครั้งแรก!',2.4);log('โบนัสครั้งแรก: '+e+' EXP · 15000 ทอง');save()}}}
function r5Out(){for(let i=deco.length-1;i>=0;i--)if(deco[i].r5out)deco.splice(i,1)}
function r5Lamps(){r5Out();for(const o of mons)if(o.t==='moonlamp'&&!o.dead)o.dead=true;for(const[a,b]of[[0,-4.5],[4.5,0],[0,4.5],[-4.5,0]]){const m=mkMon('moonlamp',I5A.x+a,I5A.y+b,{temp:1});m.lamp5=1;mons.push(m)}}
function r5Boss(){if(MAP!=='isle5')return;const g=G.r5b;if(g&&!g.dead)return;if(G.t<(G.r5bT||0)||Math.hypot(P.x-I5A.x,P.y-I5A.y)>16)return;const m=mkMon('moonlantern',I5A.x,I5A.y,{temp:1});mons.push(m);G.r5b=m;r5Lamps();banner('เจ้าแม่โคมจันทร์ปรากฏ!',2);log('ตีโคมจันทร์ 4 ดวงให้ดับ เธอจะวาร์ปไม่ได้และมึน 4 วิ')}
function r5BossAI(m,dt,f){if(m.stun>G.t)return;if(m.stun&&m.stun<=G.t){m.stun=0;r5Lamps();txt(m,'จุดโคมใหม่!','#ff8ad8')}if(m.ai>0)return;m.alt=(m.alt||0)+1;const enr=m.hp<m.mhp*.5;
 const lit=mons.filter(o=>!o.dead&&o.t==='moonlamp');
 if(m.alt%3===0&&lit.length){const L=lit[Math.floor(R()*lit.length)],tx=L.x+(R()-.5),ty=L.y+(R()-.5);m.ai=enr?3:3.8;m.busy=.9;tele(tx,ty,2.2,.9,m.atk*1.6,{col:'#ff8ad8'});txt(m,'วาร์ป!','#ff8ad8');later(.8,()=>{if(m.dead||m.stun>G.t)return;burst(m,'#c49bff',12);m.x=tx;m.y=ty;burst(m,'#ff8ad8',16)})}
 else{m.ai=enr?2.4:3.2;m.busy=.7;const n=enr?4:3;for(let i=0;i<n;i++){const a=R()*6.283,r=i?R()*2.5:0;tele(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r,1.3,.9+i*.2,m.atk*1.4,{col:'#ffbe5a'})}txt(m,'โคมไฟร่วง!','#ffbe5a')}}
function r5Tick(dt){if(!P||P.dead)return;G.r5bc=(G.r5bc||0)-dt;if(G.r5bc<=0){G.r5bc=1;r5Boss()}let dk=0;
 for(const m of mons){if(m.dead)continue;const d=MT[m.t];if(m.leader&&dist(m,P)<7)dk=1;if(m.st!=='chase'||m.busy>0)continue;const dd=dist(m,P);
  if(d.dash5&&!(m.dCd>G.t)&&dd>2.5&&dd<6){m.dCd=G.t+6;const ux=(P.x-m.x)/dd,uy=(P.y-m.y)/dd;teleL(m.x,m.y,m.x+ux*4,m.y+uy*4,1,.7,m.atk*1.8,{col:'#c49bff'});m.root=Math.max(m.root||0,.7);m.busy=.8;txt(m,'พุ่ง!','#c49bff');later(.7,()=>{if(!m.dead)r4Push(m,ux,uy,4)})}
  if(d.slam5&&!(m.sCd>G.t)&&dd<2.4){m.sCd=G.t+7;tele(m.x,m.y,2,.9,m.atk*1.8,{col:'#ff8ad8'});m.root=Math.max(m.root||0,.9);m.busy=1;txt(m,'กระโดดทุบ!','#ff8ad8')}}
 G.r5dk+=((dk?1:0)-(G.r5dk||0))*Math.min(1,dt*3)}
function r5Draw(){if(MAP!=='isle5')return;cx.fillStyle='rgba(24,10,48,.28)';cx.fillRect(0,0,W,H);cx.globalCompositeOperation='lighter';for(const t of deco)if(t.lamp&&vis(t.x,t.y))glow(SX(t.x,t.y),SY(t.x,t.y)-14,14,.45);for(const m of mons)if(!m.dead&&(m.t==='moonlamp'||MT[m.t].boom5)&&vis(m.x,m.y))glow(SX(m.x,m.y),SY(m.x,m.y)-18,12,.35);cx.globalCompositeOperation='source-over';
 const k=G.r5dk||0;if(k>.03){const sx=SX(P.x,P.y),sy=SY(P.x,P.y)-10,g=cx.createRadialGradient(sx,sy,40,sx,sy,110);g.addColorStop(0,'rgba(8,2,20,0)');g.addColorStop(1,`rgba(8,2,20,${(.88*k).toFixed(3)})`);cx.fillStyle=g;cx.fillRect(0,0,W,H)}
 const b=G.r5b;if(b&&!b.dead&&b.stun>G.t&&vis(b.x,b.y)){cx.fillStyle='#ffe28a';cx.font='bold 12px sans-serif';cx.textAlign='center';cx.fillText('★ มึน ★',SX(b.x,b.y),SY(b.x,b.y)-96)}}
DESTS.push({id:'isle5',ic:'🏮',n:'เมืองโคมม่วง',d:'Lv 61–70 · ตรอกโคมแดง · สะพานซากุระ · ศาลเจ้าร้าง',lv:()=>I5LV,map:'isle5',go:()=>r5Go(),col:'#d58cff'});
