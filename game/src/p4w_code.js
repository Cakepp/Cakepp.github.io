/* ---------- Region 6: ปราสาทหมอกเหล็ก Lv71–80 (v4.45, art batch 18, GD spec) ---------- */
let I6OK=0;const I6LV=70;{let need=0,got=0;const up=(im,k,s)=>{const c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,0,0,c.width,c.height);I3IMG[k]=c};
 for(const k in I6ART){const im=new Image();need++;im.onload=()=>{if(k.startsWith('m6_p_')){up(im,'mob_akp_'+k.slice(5),2)}else if(k==='m6_cmd'){for(const a of['hound6','armour6','archer6'])I3IMG['mob_'+a+'_leader_crown']=im}else if(k.startsWith('m6_'))up(im,k,2);else I3IMG[k]=im;if(++got===need)I6OK=1};im.src=I6ART[k]}}
Object.assign(MART,{hound6:{f:['idle','move'],w:48,h:48},armour6:{f:['idle','move'],w:48,h:48},archer6:{f:['idle','move'],w:48,h:48},armourking:{f:['idle','move'],w:64,h:64},akp_helm:{f:['idle'],w:48,h:48},akp_chest:{f:['idle'],w:48,h:48},akp_gauntlet:{f:['idle'],w:48,h:48},akp_greave:{f:['idle'],w:48,h:48}});
ZN.push('ลานประลอง · Lv 71–74','ห้องโถงชุดเกราะ · Lv 74–77','หอคอยราชัน · Lv 77–80');const Z6=ZN.length-3;
ZMON.push(['hound1','armour1','archer1'],['hound2','armour2','archer2'],['hound3','armour3','archer3']);ZTIER.push(5,5,5);
Object.assign(CARD,{hound2:{d:'ความเร็วเดิน +6%',e:{'move%':6}},armour2:{d:'ป้องกัน +8%',e:{'def%':8}},archer2:{d:'คริติคอล +5',e:{crit:5}},armourking:{d:'ป้องกัน +10% HP +5%',e:{'def%':10,'hp%':5}}});
Object.assign(BOOK,{hound1:[[30,{'hp%':2}],[150,{'atk%':2,'matk%':2}]],armour1:[[30,{'def%':2}],[150,{'hp%':3}]],archer1:[[30,{'critD%':2}],[150,{'atk%':2,'matk%':2}]]});
const ANCH_I6={HOME:{x:14.5,y:66.5},BEAR:{x:-99,y:-99},BOARD:{x:-99,y:-99},FORT:{x:-99,y:-99},PQN:{x:-99,y:-99}};let I6M=null,I6T=null,I6C=null;
const TC6=['#4a5262','#525a6c','#7a8494','#6a8a6a','#c8464f','#6a7282','#2e3644'],I6A={x:40.5,y:10.5};
function r6Zone(x,y){return y<25.5?Z6+2:y<49.5?Z6+1:Z6}
function r6TileC(t,v){const c=document.createElement('canvas');c.width=32;c.height=16;const g=c.getContext('2d');let s=t*911+v*173+11;const r=()=>(s=s*16807%2147483647)/2147483647;
 const P6={0:['#4a5262','#525a6c','#5a6274'],2:['#7a8494','#5a6478','#8a94a4'],3:['#4a5262','#6a8a6a','#7a9a7a'],4:['#c8464f','#9a343c','#e06068'],5:['#6a7282','#3a4252','#7a8292'],6:['#2e3644','#262c38','#c8d0dc']}[t];
 for(let y=0;y<16;y++)for(let x=0;x<32;x++){const e=Math.abs(x-15.5)/16+Math.abs(y-7.5)/8;if(e>1.02)continue;const q=r();let col=P6[0];
  if(t===5||t===2)col=((x+2*y)>>3)%2===((x-2*y+64)>>3)%2?P6[0]:P6[1];if(t===2&&e>.86)col=P6[1];if(t===4)col=e>.8?'#3a4252':q<.06?P6[2]:P6[0];if(t===6)col=q<.04?P6[2]:q<.3?P6[1]:P6[0];if(t===0||t===3)col=q<(t===3?.2:.04)?P6[2]:q<.28?P6[1]:P6[0];
  g.fillStyle=col;g.fillRect(x,y,1,1)}return c}
function r6Tiles(){if(I6T)return I6T;I6T={};for(const t of[0,2,3,4,5,6])I6T[t]=t===6?[r6TileC(6,0),r6TileC(6,1)]:[0,1,2].map(v=>r6TileC(t,v));
 const tint=b=>{if(!b||!b.width)return b;const c=document.createElement('canvas');c.width=b.width;c.height=b.height;const g=c.getContext('2d');g.drawImage(b,0,0);g.globalCompositeOperation='multiply';g.fillStyle='#8a94a8';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='destination-in';g.drawImage(b,0,0);return c};I6C=[tint(I3IMG.cliff_L),tint(I3IMG.cliff_R)];return I6T}
function genIsle6(){const T2=new Uint8Array(N*N).fill(6),B2=new Uint8Array(N*N),D2=[];let s=97531;const r=()=>(s=s*16807%2147483647)/2147483647;const at=(i,j)=>j*N+i;
 const land=(i,j)=>i>5&&i<75&&j>3&&j<76&&!(i<12&&j<20)&&!(i>68&&j<20);
 for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(land(i,j))T2[at(i,j)]=j<26?2:j<50?5:0;
 const BR=[[25,[[38,42]]],[49,[[26,29],[51,54]]]];
 for(const[jj,brs]of BR)for(let i=0;i<N;i++)for(const j of[jj,jj+1]){if(!land(i,j))continue;T2[at(i,j)]=brs.some(([a,b])=>i>=a&&i<=b)?5:6}
 for(let j=51;j<75;j++)for(let i=8;i<74;i++)if(T2[at(i,j)]===0&&(Math.abs(i-40)<2||Math.abs(j-62)<1))T2[at(i,j)]=2;
 for(let j=27;j<49;j++)for(let i=7;i<74;i++)if(T2[at(i,j)]===5&&(Math.abs(i-27)<1||Math.abs(i-52)<1||Math.abs(j-38)<1))T2[at(i,j)]=4;
 for(let j=4;j<25;j++)for(let i=12;i<69;i++)if(T2[at(i,j)]===2&&r()<.12)T2[at(i,j)]=3;
 for(let j=5;j<17;j++)for(let i=33;i<48;i++)if(Math.hypot(i+.5-I6A.x,j+.5-I6A.y)<6.5)T2[at(i,j)]=4;
 for(let j=60;j<73;j++)for(let i=8;i<22;i++)T2[at(i,j)]=5;
 const put=(x,y,k,o={})=>{D2.push(Object.assign({x:Math.floor(x)+.5,y:Math.floor(y)+.5,c:I3IMG[k]},o))};const blk=(x,y)=>{B2[at(Math.floor(x),Math.floor(y))]=1};
 const free=(i,j)=>T2[at(i,j)]!==6&&T2[at(i,j)]!==2&&T2[at(i,j)]!==4&&!B2[at(i,j)]&&Math.hypot(i+.5-I6A.x,j+.5-I6A.y)>8&&!(i>6&&i<24&&j>58&&j<74);
 put(10,62,'prop_stall_blue');blk(10,62);put(19,70,'prop_stall_pink');blk(19,70);
 for(let i=9;i<74;i+=6)for(const j of[51,74]){if(free(i,j)){put(i,j,'m6_torch',{lamp:1});blk(i,j)}}
 for(let k=0;k<30;k++){const i=Math.floor(8+r()*65),j=Math.floor(52+r()*22);if(free(i,j)){put(i,j,r()<.5?'m6_weapon_rack':'m6_broken_pillar');blk(i,j)}}
 for(let k=0;k<40;k++){const i=Math.floor(8+r()*65),j=Math.floor(28+r()*20);if(free(i,j)){put(i,j,r()<.6?'m6_armor_stand':'m6_banner');blk(i,j)}}
 for(let i=10;i<72;i+=5)for(const j of[27,48])if(free(i,j)){put(i,j,'m6_torch',{lamp:1});blk(i,j)}
 for(let k=0;k<26;k++){const i=Math.floor(13+r()*55),j=Math.floor(5+r()*19);if(free(i,j)){put(i,j,r()<.35?'m6_tower':r()<.5?'m6_broken_pillar':'m6_banner');blk(i,j)}}
 for(let k=0;k<30;k++){const i=Math.floor(8+r()*65),j=Math.floor(5+r()*70);if(T2[at(i,j)]!==6&&!B2[at(i,j)])put(i,j,'m6_fog_puff',{fog:1})}
 put(40,24,'m6_gate');put(27,49,'m6_gate');put(52,49,'m6_gate');
 for(const[a,b]of[[35,5],[46,5],[34,15],[47,15]]){put(a,b,'m6_torch',{lamp:1});blk(a,b)}
 return{T:T2,TB:B2,deco:D2}}
const R6PACKS=[[0,'hound1',5],[0,'armour1',3],[0,'archer1',2],[1,'hound2',3],[1,'armour2',4],[1,'archer2',3],[2,'hound3',2],[2,'armour3',3],[2,'archer3',5]];
function r6Enter(){let pid=0;for(const[zz,t,n]of R6PACKS){const z=Z6+zz;for(let i=0;i<n;i++){let c;for(let k=0;k<40;k++){c=randPt(z);if(G.packs.every(p=>Math.hypot(p.x-c.x,p.y-c.y)>5)&&Math.hypot(c.x-I6A.x,c.y-I6A.y)>8)break}const pk={id:pid++,z,t,x:c.x,y:c.y};G.packs.push(pk);const cnt=t[0]==='h'?4:ri(5,7);for(let j=0;j<cnt;j++){const p=nearPt(c,2.5,z);const m=mkMon(t,p.x,p.y,{pack:pk.id});m.atk*=1.15;m.rally=1;mons.push(m)}const p=nearPt(c,1,z);mons.push(mkMon(t,p.x,p.y,{pack:pk.id,leader:1}))}}G.r6b=null;G.r6bT=0}
function r6Go(){if(P.lv<I6LV){log('ปราสาทหมอกเหล็กเปิดที่ Lv '+I6LV);return}if(G.pq||G.dung||G.swarm||G.secret||G.ch){log('วาร์ปไม่ได้ตอนนี้');return}swapMap('isle6');P.x=ANCH_I6.HOME.x;P.y=ANCH_I6.HOME.y;for(const a of allies){a.x=P.x-1+R()*2;a.y=P.y+1;a.path=null}camSnap();burst(P,'#c8d0dc',18);banner('ปราสาทหมอกเหล็ก',1.6);if(typeof closePanel==='function')closePanel();log('ปราสาทหมอกเหล็ก: สุนัขมาเป็นฝูง · ชุดเกราะมีโล่ด้านหน้า (อ้อมไปตีข้างหลัง) · นักธนูยิงห่าศร (ดูแนวเตือน) · อัศวินผู้บัญชาการทำให้ลูกน้องแรงขึ้น ล้มเขาก่อน · บอสราชาหุ่นเกราะ: ปิดออโต้แล้วเดินเข้ากลางลานหอคอยทางเหนือเพื่อเรียก')}
const I6NPC=[
 {n:'คนเฝ้าสะพานหมอก',j:'gale',x:12.5,y:64.5,ic:'⛵',d:'เรือข้ามฟาก',act:()=>{ASKQ.push({t:'เรือข้ามฟาก',d:'จะไปไหนดี',b:[['กลับหมู่บ้าน',()=>leaveTown(WARPS[0])],['เมืองโคมเมฆ',()=>{swapMap('world');enterTown()}],['เมืองโคมม่วง',()=>r5Go()],['อยู่ต่อ',()=>{}]]});askShow()}},
 {n:'ร้านช่างเหล็ก',j:'bear',x:16.5,y:63.5,ic:'⚒️',d:'ยา ขนม แร่',act:()=>openPanel('shop','buy')}];
function r6Mul(t,o){if(!t)return 1;let m=1;const d=MT[t.t];
 if(d.shield&&!t.dead&&t.fdir){const dx=P.x-t.x,dy=P.y-t.y,l=Math.hypot(dx,dy)||1;if((dx*t.fdir.x+dy*t.fdir.y)/l>.5){m*=.5;if(!(t.shT>G.t)){t.shT=G.t+2;txt(t,'โล่เหล็ก!','#9aa8bc')}}}
 if(t.t==='armourking'&&t.akS)m*=1-.15*t.akS;return m}
function r6Kill(m){if(m.leader&&m.pack>=0)for(const o of mons)if(!o.dead&&o.pack===m.pack&&o.rally){o.rally=0;o.atk/=1.15}
 if(m.t==='armourking'){G.r6bT=G.t+180;for(const o of mons)if(o.akp)o.dead=true;dropAt(P,'chest',84);if(P.i6b!==1){P.i6b=1;const e=Math.round(need(P.lv)*.5);gain(e);P.gold+=18000;banner('ปราบราชาหุ่นเกราะครั้งแรก!',2.4);log('โบนัสครั้งแรก: '+e+' EXP · 18000 ทอง');save()}}
 if(m.akp)txt(m,'แตก!','#ffe28a')}
function r6Boss(){if(MAP!=='isle6')return;const g=G.r6b;if(g&&!g.dead)return;if(G.t<(G.r6bT||0)||P.auto||Math.hypot(P.x-I6A.x,P.y-I6A.y)>3.5)return;const m=mkMon('armourking',I6A.x,I6A.y,{temp:1});m.akT=G.t+12;mons.push(m);G.r6b=m;banner('ราชาหุ่นเกราะตื่นขึ้น!',2);log('เมื่อชิ้นเกราะบินออก ตีให้แตกก่อนบินกลับ ชิ้นที่กลับได้ทำให้ราชาลดดาเมจ 15% ต่อชิ้น')}
function r6Launch(m){m.akS=0;m.busy=1.2;txt(m,'แยกเกราะ!','#ffe28a');G.shake=.4;['akp_helm','akp_chest','akp_gauntlet','akp_greave'].forEach((t,i)=>{const a=i/4*6.283+R()*.4,p=mkMon(t,m.x,m.y,{temp:1});p.akp=1;p.akb=m;p.ax=m.x+Math.cos(a)*5;p.ay=m.y+Math.sin(a)*5;p.akT0=G.t;mons.push(p)});m.akT=G.t+18}
function r6BossAI(m,dt,f){if(G.t>m.akT)r6Launch(m);if(m.ai>0)return;m.alt=(m.alt||0)+1;const enr=m.hp<m.mhp*.5;
 if(m.alt%2){m.ai=enr?2.6:3.4;m.busy=.8;for(const q of foes())tele(q.x,q.y,1.7,1,m.atk*1.5,{col:'#9aa8bc'});txt(m,'ทุบ!','#9aa8bc')}
 else{m.ai=enr?3:3.8;m.busy=1;const a=Math.atan2(f.y-m.y,f.x-m.x);for(const o of enr?[-.4,0,.4]:[0])teleL(m.x,m.y,m.x+Math.cos(a+o)*7,m.y+Math.sin(a+o)*7,1.2,1,m.atk*1.7,{col:'#c8464f'});txt(m,'ฟันดาบ!','#c8464f')}}
function r6Tick(dt){if(!P||P.dead)return;G.r6bc=(G.r6bc||0)-dt;if(G.r6bc<=0){G.r6bc=1;r6Boss()}
 {const b=G.r6b;if(b&&!b.dead&&Math.hypot(b.x-I6A.x,b.y-I6A.y)>10){b.x=I6A.x;b.y=I6A.y;b.st='idle';b.foe=null;b.hp=Math.min(b.mhp,b.hp+b.mhp*.1);txt(b,'กลับหอคอย','#c8d0dc')}}
 for(const m of mons){if(m.dead)continue;const d=MT[m.t];
  if(m.akp){const b=m.akb,e=G.t-m.akT0;if(!b||b.dead){m.dead=true;continue}if(e<1){m.x+=(m.ax-m.x)*Math.min(1,dt*4);m.y+=(m.ay-m.y)*Math.min(1,dt*4)}else if(e>7){m.x+=(b.x-m.x)*Math.min(1,dt*3);m.y+=(b.y-m.y)*Math.min(1,dt*3);if(dist(m,b)<.8){m.dead=true;b.akS=Math.min(4,(b.akS||0)+1);txt(b,'เกราะกลับมา! ลดดาเมจ '+b.akS*15+'%','#ff9a9a')}}continue}
  if(d.shield&&m.st==='chase'){const fo=m.foe||P,ta=Math.atan2(fo.y-m.y,fo.x-m.x);if(m.fa==null)m.fa=ta;let da=ta-m.fa;da=Math.atan2(Math.sin(da),Math.cos(da));m.fa+=Math.max(-1.571*dt,Math.min(1.571*dt,da));m.fdir={x:Math.cos(m.fa),y:Math.sin(m.fa)}}
  if(d.volley6&&m.st==='chase'&&!(m.vCd>G.t)&&!(m.busy>0)){const dd=dist(m,P);if(dd>2.5&&dd<7){m.vCd=G.t+7;const ux=(P.x-m.x)/dd,uy=(P.y-m.y)/dd;teleL(m.x,m.y,m.x+ux*8,m.y+uy*8,1,.8,m.atk*1.6,{col:'#ffbe5a'});m.root=Math.max(m.root||0,.8);m.busy=.9;txt(m,'ห่าศร!','#ffbe5a')}}}}
const v6=(x,y)=>Math.abs(x-P.x)<18&&Math.abs(y-P.y)<18;
function r6Draw(){if(MAP!=='isle6')return;cx.fillStyle='rgba(200,208,220,.10)';cx.fillRect(0,0,W,H);cx.globalCompositeOperation='lighter';for(const t of deco)if(t.lamp&&v6(t.x,t.y))glow(SX(t.x,t.y),SY(t.x,t.y)-20,12,.4);cx.globalCompositeOperation='source-over';
 const b=G.r6b;if(b&&!b.dead&&b.akS&&v6(b.x,b.y)){cx.fillStyle='#ff9a9a';cx.font='bold 12px sans-serif';cx.textAlign='center';cx.fillText('🛡 −'+b.akS*15+'%',SX(b.x,b.y),SY(b.x,b.y)-100)}
 for(const m of mons)if(!m.dead&&m.akp&&v6(m.x,m.y)){const e=G.t-m.akT0;if(e>5&&e<7){cx.fillStyle='#ffe28a';cx.font='bold 11px sans-serif';cx.textAlign='center';cx.fillText('!',SX(m.x,m.y),SY(m.x,m.y)-40)}}}
DESTS.push({id:'isle6',ic:'🏰',n:'ปราสาทหมอกเหล็ก',d:'Lv 71–80 · ลานประลอง · ห้องโถงชุดเกราะ · หอคอยราชัน',lv:()=>I6LV,map:'isle6',go:()=>r6Go(),col:'#9aa8bc'});
