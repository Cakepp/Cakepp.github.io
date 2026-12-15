{
const $=id=>document.getElementById(id);
const cv=$('cv'),cx=cv.getContext('2d'),fr=$('frame');
let W=320,H=200,S=3,ZOOM=(()=>{try{return Math.min(1.75,Math.max(.6,+localStorage.getItem('puffpuff-zoom')||1))}catch(e){return 1}})();
function fit(){S=Math.max(1,(fr.clientWidth>=1000?3:2)*ZOOM);W=Math.max(160,Math.ceil(fr.clientWidth/S));H=Math.max(140,Math.ceil(fr.clientHeight/S));cv.width=W;cv.height=H;cx.imageSmoothingEnabled=false;if(typeof fitT==='function')fitT()}
function setZoom(z){ZOOM=Math.round(Math.min(1.75,Math.max(.6,z))*100)/100;try{localStorage.setItem('puffpuff-zoom',ZOOM)}catch(e){}fit();if(typeof G!=='undefined'&&G.cam&&typeof P!=='undefined'&&P){G.cam.x=ix(P.x,P.y)-W/2;G.cam.y=iy(P.x,P.y)-H/2-8}}
/* crisp text: every cx.fillText/strokeText is re-drawn on a full-resolution overlay with a Thai-friendly font */
const tcv=$('tcv'),tcx=tcv.getContext('2d');let TSX=1,TSY=1;
function fitT(){const d=Math.min(3,window.devicePixelRatio||1),w=Math.round(fr.clientWidth*d),h=Math.round(fr.clientHeight*d);if(tcv.width!==w)tcv.width=w;if(tcv.height!==h)tcv.height=h;TSX=w/W;TSY=h/H}
const TFONT=f=>String(f).replace(/"?Pixelify Sans"?\s*,\s*monospace|monospace/g,'Mitr,"Noto Sans Thai",sans-serif');
function tSync(){const t=cx.getTransform();tcx.setTransform(t.a*TSX,t.b*TSY,t.c*TSX,t.d*TSY,t.e*TSX,t.f*TSY);tcx.font=TFONT(cx.font);tcx.fillStyle=cx.fillStyle;tcx.strokeStyle=cx.strokeStyle;tcx.lineWidth=cx.lineWidth;tcx.lineJoin=cx.lineJoin;tcx.textAlign=cx.textAlign;tcx.textBaseline=cx.textBaseline;tcx.globalAlpha=cx.globalAlpha}
cx.fillText=function(s,x,y,m){tSync();s=tr(String(s));m!=null?tcx.fillText(s,x,y,m):tcx.fillText(s,x,y)};
cx.strokeText=function(s,x,y,m){tSync();s=tr(String(s));m!=null?tcx.strokeText(s,x,y,m):tcx.strokeText(s,x,y)};
cx.measureText=(m=>function(s){tSync();return tcx.measureText(tr(String(s)))})(cx.measureText);
function tClear(){tcx.setTransform(1,0,0,1,0,0);tcx.clearRect(0,0,tcv.width,tcv.height)}
const ro=new ResizeObserver(fit);ro.observe(fr);fit();
const R=Math.random,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),ix=(x,y)=>(x-y)*16,iy=(x,y)=>(x+y)*8,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ri=(a,b)=>a+Math.floor(R()*(b-a+1)),pickOne=a=>a[Math.floor(R()*a.length)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* ---------- pixel sprites ---------- */
const PAL={o:'#3a2230',k:'#2a1a22',w:'#ffffff',s:'#ffd9bd',p:'#ff9fb0',y:'#ffd84a',b:'#7a4b35',e:'#e6eef8',t:'#a8743f',C:'#7ad8ff',S:'#c9c0db',D:'#8c84a3',j:'#6fe0c8',m:'#ff7d95',r:'#ff6b6b',R:'#c8464f',g:'#8fd86b',G:'#56a85a',L:'#c6f59a',n:'#f5d2a0',a:'#fff3d6',W:'#e8e4ff',v:'#8a6bff',P:'#ff6fa5',h:'#7a4b35',c:'#ec5b6a'};
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),tohex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const shade=(c,f)=>tohex(hx(c).map(v=>f>0?v+(255-v)*f:v*(1+f)));
const mir=(rows,sw={})=>rows.map(r=>r+[...r].reverse().map(ch=>sw[ch]||ch).join(''));
function flashOf(c){const f=document.createElement('canvas');f.width=c.width;f.height=c.height;const g=f.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='#fff';g.fillRect(0,0,f.width,f.height);return f}
function spr(rows,pal={},ov={}){
 rows=rows.map((r,i)=>{if(!ov[i])return r;const a=[...r];[...ov[i]].forEach((ch,x)=>{if(ch!=='.')a[x]=ch});return Array.from(a,c=>c||'.').join('')});
 const w=Math.max(...rows.map(r=>r.length))+2,h=rows.length+2,g0=[];
 for(let y=0;y<h;y++){g0.push([]);for(let x=0;x<w;x++){const r=rows[y-1];g0[y].push(r&&r[x-1]&&r[x-1]!==' '?r[x-1]:'.')}}
 const col=ch=>pal[ch]||PAL[ch],isF=(x,y)=>{const ch=g0[y]&&g0[y][x];return ch&&ch!=='.'&&ch!=='o'&&ch!=='O'&&col(ch)},emp=(x,y)=>{const ch=g0[y]&&g0[y][x];return!ch||ch==='.'||ch==='o'||ch==='O'};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(g0[y][x]==='.'&&(isF(x-1,y)||isF(x+1,y)||isF(x,y-1)||isF(x,y+1)))g0[y][x]='O';
 const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const ch=g0[y][x];if(ch==='.')continue;let f;
  if(ch==='o'||ch==='O'){const n=[[0,-1],[-1,0],[1,0],[0,1]].find(([a,b])=>isF(x+a,y+b));f=n?shade(col(g0[y+n[1]][x+n[0]]),-.64):PAL.o}
  else{f=col(ch);if(!f)continue;if(ch!=='k'&&ch!=='w'){if(emp(x,y-1))f=shade(f,.28);else if(emp(x,y+1))f=shade(f,-.22);else if(emp(x-1,y))f=shade(f,.1);else if(emp(x+1,y)||emp(x+1,y+1))f=shade(f,-.12)}}
  g.fillStyle=f;g.fillRect(x,y,1,1)}
 c.fl=flashOf(c);return c}
const FACE=["..ohhsss","..osskws","..osskks","..ospsss","...ossms","....oooo","...occcc","..oscccc","..osccyy","...occcc","...occo.","...obbo.","...oooo."];
const HATS={
 novice:mir(["........","........","....hhhh","...hhhhh","..hhhhhh","..hhhhhh"]),
 helm:mir([".......r","......rr",".....eee","....eeee","...eeeee","..eeyeee"]),
 wiz:["..........v.....",".........vv.....","........vvv.....","......vvvvv.....",".....vvvyvvv....",".vvvvvvvvvvvvvv."],
 hood:[".........L......","........gL......"].concat(mir(["......gg","....gggg","...ggggg","..gghhhh"])),
 band:mir(["........","........","....hhhh","...hhhhh","..rrrrrr","..rrrrrr"]),
 mitre:mir(["........",".......w","......ww","....wwyw","...wwwww","..wwwwww"]),
 cat:mir(["........","..k.....","..kp....","..hhhhhh","..hhhhhh","..hhhhhh"]),
 cloud:mir(["........","..W.....","..WP....","..WWWWWW","..WWWWWW","..hhhhhh"]),
 flower:mir(["........","........","....hhhh","...hhhhh","..phyhph","..hhhhhh"]),
 mushhat:mir(["....rrrr","..rrwwrr",".rrrrrwr",".rrwrrrr","RRRRRRRR","..hhhhhh"]),
 crown:mir(["........","...y...y","...yy.yy","...yyyyy","..yCyyyy","..hhhhhh"])
};
const T14=(ch,from,to)=>{const o={};for(let i=from;i<=to;i++)o[i]='..............'+ch;return o};
const WOV={fist:{},
 sword:{6:'..............e',7:'..............e',8:'..............e',9:'..............e',10:'..............e',11:'..............e',12:'..............e',13:'.............yyy',14:'..............t'},
 lsword:{5:'..............C',6:'..............C',7:'..............C',8:'..............C',9:'..............C',10:'..............C',11:'..............C',12:'..............C',13:'.............yyy',14:'..............t'},
 great:{3:'..............ee',4:'..............ee',5:'..............ee',6:'..............ee',7:'..............ee',8:'..............ee',9:'..............ee',10:'..............ee',11:'..............ee',12:'..............ee',13:'.............yyyy',14:'..............tt'},
 staff:Object.assign(T14('t',7,17),{4:'..............y',5:'.............yCy',6:'..............y'}),
 wstaff:Object.assign(T14('t',7,17),{4:'.............vvv',5:'.............vWv',6:'.............vvv'}),
 sstaff:Object.assign(T14('t',8,17),{3:'..............y',4:'.............yyy',5:'............yyWyy',6:'.............yyy',7:'.............y.y'}),
 bow:{8:'..............t',9:'..............et',10:'..............e.t',11:'..............e.t',12:'..............e.t',13:'..............e.t',14:'..............et',15:'..............t'},
 dag:{11:'.e............e',12:'.e............e',13:'.t............t'},
 shur:{12:'..............S',13:'.............SyS',14:'..............S'},
 mace:Object.assign(T14('t',10,16),{7:'.............yyy',8:'.............yCy',9:'.............yyy'}),
 totem:Object.assign(T14('t',8,17),{5:'.............gLg',6:'.............ggg',7:'.............ptp'})
};
const HEROC={};
function heroF(hat,weap,c,h){const k=hat+weap+c+h;if(!HEROC[k]){const mk=f2=>{let r=mir(FACE);if(f2)r=r.slice(0,10).concat(["...occo..occo...","...oooo..obbo...",".........oooo..."]);return spr(HATS[hat].concat(r),{c,h})};HEROC[k]=[mk(0),mk(1)];HEROC[k].wpn=wpnSpr(WOV[weap]||{},{});HEROC[k].hr=13}return HEROC[k]}
function wpnSpr(ov,pal){if(!Object.keys(ov).length)return null;const rows=[];for(let i=0;i<19;i++)rows.push('.'.repeat(16));const c=spr(rows,pal,ov);return c}
/* ---------- character look (placeholder paper-doll; swap for Art Studio PNG layers later) ---------- */
const LOOK={
 skin:{n:'สีผิว',c:['#ffd9bd','#ffe6d2','#f2c29b','#d99a6c','#a86b45','#7a4a2e','#cfe8ff','#d8f5c8']},
 art:{n:'ลายเส้น',o:['พิกเซลแยกชิ้น','พิกเซลจิ๋วเดิม','ตามภาพอ้างอิง']},
 hair:{n:'ทรงผม',o:['ชี้ฟู','ลอนสวย','ยาว','แกละคู่','หางม้า','บ๊อบ','เปียข้าง','ฟูหยิก']},
 hc:{n:'สีผม',job:1,c:['#7a4b35','#2a1a22','#ffd84a','#ff9ad5','#6fa8ff','#8fd86b','#f4f1ff','#ec5b6a','#a77bff']},
 eye:{n:'ดวงตา',o:['กลมแป๋ว','ยิ้มตาหยี','ง่วงงุน','ตาโต','ตาแมว']},
 ec:{n:'สีตา',c:['#2a1a22','#3b6fd8','#3a9a4a','#c8464f','#8a6bff','#b07a2a']},
 mouth:{n:'ปาก',o:['ยิ้มเล็ก','ยิ้มกว้าง','เฉย ๆ','ปากแมว']},
 blush:{n:'แก้มแดง',o:['มี','ไม่มี']},
 body:{n:'ร่าง',o:['ชาย','หญิง']},
 top:{n:'แบบเสื้อ',o:['เรียบ','ลายทาง','ผ้าพันคอ','เอี๊ยม']},
 tc:{n:'สีเสื้อ',job:1,c:['#ec5b6a','#6fa8ff','#4fc06a','#ffd84a','#ff9ad5','#5a5370','#f4f1ff','#ff9a4a']},
 pants:{n:'กางเกง',o:['ขายาว','ขาสั้น','กระโปรง']},
 pc:{n:'สีกางเกง',job:1,c:['#4a5a8a','#7a4b35','#2a1a22','#f4f1ff','#8fd86b','#ff9ad5','#5a5370']},
 sc:{n:'สีรองเท้า',c:['#7a4b35','#2a1a22','#ec5b6a','#f4f1ff','#6fa8ff']},
 wc:{n:'สีอาวุธ',o:['ปกติ','ทอง','ทับทิม','มรกต','เงามืด','น้ำแข็ง'],c:[null,'#ffd84a','#ff5d6e','#5fe08a','#6a5a8a','#a8f0ff']},
 hat:{n:'หมวกอาชีพ',o:['ใส่','ถอด (โชว์ผม)']}
};
const CHB={"img":"","L":{"acc_bow":[[44,83,10,7,21,9],[44,83,10,7,21,9],[44,83,10,7,21,9],[44,83,10,7,21,9],[44,83,10,7,21,9]],"acc_bow_center":[[143,91,2,2,25,12],[143,91,2,2,25,12],[143,91,2,2,25,12],[143,91,2,2,25,12],[143,91,2,2,25,12]],"acc_clip":[[0,91,7,4,22,16],[0,91,7,4,22,16],[0,91,7,4,22,16],[0,91,7,4,22,16],[0,91,7,4,22,16]],"acc_clip_center":[[196,91,1,1,25,17],[196,91,1,1,25,17],[196,91,1,1,25,17],[196,91,1,1,25,17],[196,91,1,1,25,17]],"acc_flower":[[228,68,8,9,10,10],[228,68,8,9,10,10],[228,68,8,9,10,10],[228,68,8,9,10,10],[228,68,8,9,10,10]],"acc_flower_center":[[145,91,2,2,13,13],[145,91,2,2,13,13],[145,91,2,2,13,13],[145,91,2,2,13,13],[145,91,2,2,13,13]],"blush":[[197,91,18,1,11,24],[197,91,18,1,11,24],[197,91,18,1,11,24],[197,91,18,1,11,24],[197,91,18,1,11,24]],"body_normal":[[113,0,19,22,11,27],[132,0,19,22,11,27],[151,0,19,22,11,27],[113,0,19,22,11,27],[113,0,19,22,11,27]],"body_short":[[220,0,19,20,11,29],[0,29,19,20,11,29],[19,29,19,20,11,29],[220,0,19,20,11,29],[220,0,19,20,11,29]],"class_acolyte_hat":[[26,68,18,14,11,5],[26,68,18,14,11,5],[26,68,18,14,11,5],[26,68,18,14,11,5],[26,68,18,14,11,5]],"class_acolyte_over":[[38,29,18,20,11,29],[38,29,18,20,11,29],[38,29,18,20,11,29],[38,29,18,20,11,29],[38,29,18,20,11,29]],"class_magician_hat":[[104,49,30,17,5,2],[104,49,30,17,5,2],[104,49,30,17,5,2],[104,49,30,17,5,2],[104,49,30,17,5,2]],"class_magician_over":[[56,29,18,20,11,29],[56,29,18,20,11,29],[56,29,18,20,11,29],[56,29,18,20,11,29],[56,29,18,20,11,29]],"class_ranger_back":[[199,29,7,19,25,21],[199,29,7,19,25,21],[199,29,7,19,25,21],[199,29,7,19,25,21],[199,29,7,19,25,21]],"class_ranger_hat":[[194,0,26,21,7,8],[194,0,26,21,7,8],[194,0,26,21,7,8],[194,0,26,21,7,8],[194,0,26,21,7,8]],"class_ranger_over":[[104,68,14,12,13,29],[104,68,14,12,13,29],[104,68,14,12,13,29],[104,68,14,12,13,29],[104,68,14,12,13,29]],"class_rogue_back":[[78,83,11,6,21,28],[78,83,11,6,21,28],[78,83,11,6,21,28],[78,83,11,6,21,28],[78,83,11,6,21,28]],"class_rogue_hat":[[44,68,28,14,8,9],[44,68,28,14,8,9],[44,68,28,14,8,9],[44,68,28,14,8,9],[44,68,28,14,8,9]],"class_rogue_over":[[72,68,14,14,13,27],[72,68,14,14,13,27],[72,68,14,14,13,27],[72,68,14,14,13,27],[72,68,14,14,13,27]],"class_swordman_back":[[30,49,22,18,9,28],[30,49,22,18,9,28],[30,49,22,18,9,28],[30,49,22,18,9,28],[30,49,22,18,9,28]],"class_swordman_hat":[[0,68,26,15,7,5],[0,68,26,15,7,5],[0,68,26,15,7,5],[0,68,26,15,7,5],[0,68,26,15,7,5]],"class_swordman_over":[[118,68,22,12,9,29],[118,68,22,12,9,29],[118,68,22,12,9,29],[118,68,22,12,9,29],[118,68,22,12,9,29]],"ears_bunny":[[86,68,18,14,11,0],[86,68,18,14,11,0],[86,68,18,14,11,0],[86,68,18,14,11,0],[86,68,18,14,11,0]],"ears_bunny_inner":[[0,83,14,8,13,3],[0,83,14,8,13,3],[0,83,14,8,13,3],[0,83,14,8,13,3],[0,83,14,8,13,3]],"ears_cat":[[140,68,24,12,8,5],[140,68,24,12,8,5],[140,68,24,12,8,5],[140,68,24,12,8,5],[140,68,24,12,8,5]],"ears_cat_inner":[[155,83,16,5,12,8],[155,83,16,5,12,8],[155,83,16,5,12,8],[155,83,16,5,12,8],[155,83,16,5,12,8]],"ears_elf":[[14,83,30,8,5,16],[14,83,30,8,5,16],[14,83,30,8,5,16],[14,83,30,8,5,16],[14,83,30,8,5,16]],"eyes_anime":[[171,83,16,5,12,18],[171,83,16,5,12,18],[171,83,16,5,12,18],[171,83,16,5,12,18],[171,83,16,5,12,18]],"eyes_anime_iris":[[187,83,14,5,13,19],[187,83,14,5,13,19],[187,83,14,5,13,19],[187,83,14,5,13,19],[187,83,14,5,13,19]],"eyes_bean":[[7,91,15,4,13,20],[7,91,15,4,13,20],[7,91,15,4,13,20],[7,91,15,4,13,20],[7,91,15,4,13,20]],"eyes_bean_iris":[[147,91,12,2,15,22],[147,91,12,2,15,22],[147,91,12,2,15,22],[147,91,12,2,15,22],[147,91,12,2,15,22]],"eyes_cat":[[201,83,14,5,13,19],[201,83,14,5,13,19],[201,83,14,5,13,19],[201,83,14,5,13,19],[201,83,14,5,13,19]],"eyes_cat_iris":[[22,91,14,4,13,20],[22,91,14,4,13,20],[22,91,14,4,13,20],[22,91,14,4,13,20],[22,91,14,4,13,20]],"eyes_dot":[[159,91,12,2,14,21],[159,91,12,2,14,21],[159,91,12,2,14,21],[159,91,12,2,14,21],[159,91,12,2,14,21]],"eyes_dot_iris":[null,null,null,null,null],"eyes_mochi":[[113,91,16,3,12,19],[113,91,16,3,12,19],[113,91,16,3,12,19],[113,91,16,3,12,19],[113,91,16,3,12,19]],"eyes_mochi_iris":[[129,91,14,3,13,21],[129,91,14,3,13,21],[129,91,14,3,13,21],[129,91,14,3,13,21],[129,91,14,3,13,21]],"eyes_sleepy":[[171,91,16,2,12,21],[171,91,16,2,12,21],[171,91,16,2,12,21],[171,91,16,2,12,21],[171,91,16,2,12,21]],"eyes_sleepy_iris":[[215,91,14,1,13,23],[215,91,14,1,13,23],[215,91,14,1,13,23],[215,91,14,1,13,23],[215,91,14,1,13,23]],"eyes_sparkle":[[36,91,14,4,13,19],[36,91,14,4,13,19],[36,91,14,4,13,19],[36,91,14,4,13,19],[36,91,14,4,13,19]],"eyes_sparkle_iris":[[50,91,14,4,13,20],[50,91,14,4,13,20],[50,91,14,4,13,20],[50,91,14,4,13,20],[50,91,14,4,13,20]],"eyes_wink":[[64,91,14,4,13,19],[64,91,14,4,13,19],[64,91,14,4,13,19],[64,91,14,4,13,19],[64,91,14,4,13,19]],"eyes_wink_iris":[[78,91,3,4,13,20],[78,91,3,4,13,20],[78,91,3,4,13,20],[78,91,3,4,13,20],[78,91,3,4,13,20]],"hair_bob_back":[[202,68,26,11,7,19],[202,68,26,11,7,19],[202,68,26,11,7,19],[202,68,26,11,7,19],[202,68,26,11,7,19]],"hair_bob_front":[[74,29,24,20,8,9],[74,29,24,20,8,9],[74,29,24,20,8,9],[74,29,24,20,8,9],[74,29,24,20,8,9]],"hair_bun_back":[[236,68,10,9,15,5],[236,68,10,9,15,5],[236,68,10,9,15,5],[236,68,10,9,15,5],[236,68,10,9,15,5]],"hair_bun_front":[[134,49,24,17,8,9],[134,49,24,17,8,9],[134,49,24,17,8,9],[134,49,24,17,8,9],[134,49,24,17,8,9]],"hair_curly_back":[[52,49,28,18,6,12],[52,49,28,18,6,12],[52,49,28,18,6,12],[52,49,28,18,6,12],[52,49,28,18,6,12]],"hair_curly_front":[[98,29,28,20,6,7],[98,29,28,20,6,7],[98,29,28,20,6,7],[98,29,28,20,6,7],[98,29,28,20,6,7]],"hair_hime_back":[[34,0,27,27,7,17],[34,0,27,27,7,17],[34,0,27,27,7,17],[34,0,27,27,7,17],[34,0,27,27,7,17]],"hair_hime_front":[[170,0,24,22,8,9],[170,0,24,22,8,9],[170,0,24,22,8,9],[170,0,24,22,8,9],[170,0,24,22,8,9]],"hair_long_back":[[61,0,28,27,6,17],[61,0,28,27,6,17],[61,0,28,27,6,17],[61,0,28,27,6,17],[61,0,28,27,6,17]],"hair_long_front":[[206,29,24,19,8,9],[206,29,24,19,8,9],[206,29,24,19,8,9],[206,29,24,19,8,9],[206,29,24,19,8,9]],"hair_odango_back":[[54,83,24,7,8,7],[54,83,24,7,8,7],[54,83,24,7,8,7],[54,83,24,7,8,7],[54,83,24,7,8,7]],"hair_odango_front":[[158,49,24,17,8,9],[158,49,24,17,8,9],[158,49,24,17,8,9],[158,49,24,17,8,9],[158,49,24,17,8,9]],"hair_pony_back":[[89,0,17,27,18,7],[89,0,17,27,18,7],[89,0,17,27,18,7],[89,0,17,27,18,7],[89,0,17,27,18,7]],"hair_pony_front":[[182,49,24,17,8,9],[182,49,24,17,8,9],[182,49,24,17,8,9],[182,49,24,17,8,9],[182,49,24,17,8,9]],"hair_short_back":[null,null,null,null,null],"hair_short_front":[[230,49,24,16,8,9],[230,49,24,16,8,9],[230,49,24,16,8,9],[230,49,24,16,8,9],[230,49,24,16,8,9]],"hair_side_back":[[106,0,7,24,6,18],[106,0,7,24,6,18],[106,0,7,24,6,18],[106,0,7,24,6,18],[106,0,7,24,6,18]],"hair_side_front":[[80,49,24,18,8,9],[80,49,24,18,8,9],[80,49,24,18,8,9],[80,49,24,18,8,9],[80,49,24,18,8,9]],"hair_spiky_back":[null,null,null,null,null],"hair_spiky_front":[[126,29,27,20,7,5],[126,29,27,20,7,5],[126,29,27,20,7,5],[126,29,27,20,7,5],[126,29,27,20,7,5]],"hair_twin_back":[[0,0,34,29,3,13],[0,0,34,29,3,13],[0,0,34,29,3,13],[0,0,34,29,3,13],[0,0,34,29,3,13]],"hair_twin_front":[[206,49,24,17,8,9],[206,49,24,17,8,9],[206,49,24,17,8,9],[206,49,24,17,8,9],[206,49,24,17,8,9]],"hair_wavy_back":[[0,49,30,19,5,19],[0,49,30,19,5,19],[0,49,30,19,5,19],[0,49,30,19,5,19],[0,49,30,19,5,19]],"hair_wavy_front":[[153,29,24,20,8,9],[153,29,24,20,8,9],[153,29,24,20,8,9],[153,29,24,20,8,9],[153,29,24,20,8,9]],"head":[[177,29,22,20,9,10],[177,29,22,20,9,10],[177,29,22,20,9,10],[177,29,22,20,9,10],[177,29,22,20,9,10]],"mouth_0":[[229,91,2,1,19,25],[229,91,2,1,19,25],[229,91,2,1,19,25],[229,91,2,1,19,25],[229,91,2,1,19,25]],"mouth_1":[[187,91,4,2,18,25],[187,91,4,2,18,25],[187,91,4,2,18,25],[187,91,4,2,18,25],[187,91,4,2,18,25]],"mouth_2":[[191,91,2,2,19,25],[191,91,2,2,19,25],[191,91,2,2,19,25],[191,91,2,2,19,25],[191,91,2,2,19,25]],"mouth_3":[[193,91,3,2,19,25],[193,91,3,2,19,25],[193,91,3,2,19,25],[193,91,3,2,19,25],[193,91,3,2,19,25]],"pants_normal":[[215,83,14,5,13,39],[215,83,14,5,13,39],[215,83,14,5,13,39],[215,83,14,5,13,39],[215,83,14,5,13,39]],"pants_short":[[81,91,14,4,13,41],[81,91,14,4,13,41],[81,91,14,4,13,41],[81,91,14,4,13,41],[81,91,14,4,13,41]],"shoes_normal":[[229,83,12,5,14,47],[89,83,12,6,14,46],[101,83,12,6,14,46],[229,83,12,5,14,47],[229,83,12,5,14,47]],"shoes_short":[[241,83,12,5,14,47],[113,83,12,6,14,46],[125,83,12,6,14,46],[241,83,12,5,14,47],[241,83,12,5,14,47]],"skirt_normal":[[137,83,18,6,11,39],[137,83,18,6,11,39],[137,83,18,6,11,39],[137,83,18,6,11,39],[137,83,18,6,11,39]],"skirt_short":[[95,91,18,4,11,41],[95,91,18,4,11,41],[95,91,18,4,11,41],[95,91,18,4,11,41],[95,91,18,4,11,41]],"top_normal":[[164,68,19,12,11,29],[164,68,19,12,11,29],[164,68,19,12,11,29],[164,68,19,12,11,29],[164,68,19,12,11,29]],"top_short":[[183,68,19,12,11,31],[183,68,19,12,11,31],[183,68,19,12,11,31],[183,68,19,12,11,31],[183,68,19,12,11,31]]},"rig":{"W":40,"H":54,"foot":[20,50],"hr":29,"hand":[27,38.5],"short":2,"cut":16},"M":{"hair":{"bob":"บ็อบ","long":"ยาว","spiky":"ชี้ฟู","twin":"แกละ","pony":"หางม้า","curly":"หยิกฟู","side":"เปียข้าง","bun":"จุก","short":"สั้น","wavy":"ลอน","hime":"ฮิเมะ","odango":"ดังโงะ"},"eyes":{"mochi":"กลมโต","anime":"อนิเมะ","bean":"ถั่วดำ","sleepy":"ง่วง","sparkle":"วิบวับ","cat":"ตาแมว","dot":"จุด","wink":"ขยิบ"},"mouth":{"0":"เฉย","1":"ยิ้ม","2":"อ้า","3":"เหมียว"},"ears":{"none":"ไม่มี","cat":"หูแมว","bunny":"หูกระต่าย","elf":"หูเอลฟ์"},"acc":{"none":"ไม่มี","bow":"โบว์","flower":"ดอกไม้","clip":"กิ๊บ"},"height":{"normal":"ปกติ","short":"ตัวเตี้ย"},"bottom":{"pants":"กางเกง","skirt":"กระโปรง"},"palettes":{"skin":["#ffe4cf","#ffd9bd","#f2c39a","#c98a63","#8d5a3c","#cfe8ff"],"hair":["#7a4b35","#3a2a40","#ffd45a","#ffb3d1","#7a6bff","#ff8a4a","#e8e4ff","#6fdcb4","#c8464f","#5bb8ff","#2a2438","#f5d2a0"],"eye":["#5a7bd8","#3fae88","#d85aa0","#9a5ad8","#e2475a","#a8743f","#2a2438","#ffb84a"],"cloth":["#ff8fa8","#6fa8ff","#8fd86b","#ffd45a","#fff3d6","#c8464f","#4a4060","#9a7bff","#6fdcb4","#ff8a4a"],"acc":["#ff5d8f","#ffffff","#ffd45a","#7cc8ff","#9a7bff"]},"classes":{"swordman":"class_swordman_*","magician":"class_magician_*","ranger":"class_ranger_*","rogue":"class_rogue_*","acolyte":"class_acolyte_*"}}};
{const M=CHB.M,P=M.palettes,o=k=>Object.values(M[k]);
 Object.assign(LOOK,{skin3:{n:'สีผิว',c:P.skin},ht:{n:'ความสูง',o:['ปกติ','ตัวเตี้ย']},hair3:{n:'ทรงผม',o:o('hair')},hc3:{n:'สีผม',c:P.hair},eye3:{n:'ดวงตา',o:o('eyes')},ec3:{n:'สีตา',c:P.eye},
  mouth3:{n:'ปาก',o:o('mouth')},ear:{n:'หู',o:o('ears')},acc:{n:'ที่ติดผม',o:o('acc')},acl:{n:'สีที่ติดผม',c:P.acc},bot:{n:'ท่อนล่าง',o:o('bottom')},
  tc3:{n:'สีเสื้อ',c:P.cloth},bc3:{n:'สีท่อนล่าง',c:P.cloth},sc3:{n:'สีรองเท้า',c:['#8a5a3a','#3a2a40'].concat(P.cloth)}});
 LOOK.art.o=LOOK.art.o.concat(['จิบิ (ทดลอง)'])}
const CHK=['art','skin3','ht','hair3','hc3','eye3','ec3','mouth3','blush','ear','acc','acl','bot','tc3','bc3','sc3','wc','hat'];
const OLDK=['skin','hair','hc','eye','ec','mouth','blush','body','top','tc','pants','pc','sc','wc','hat'];
const LOOKK=Object.keys(LOOK);
const defLook=()=>({art:1,rv:5,skin3:1,ht:0,hair3:0,hc3:0,eye3:0,ec3:0,mouth3:1,ear:0,acc:0,acl:0,bot:0,tc3:0,bc3:1,sc3:0,skin:0,hair:0,hc:-1,eye:0,ec:0,mouth:0,blush:0,body:0,top:0,tc:-1,pants:0,pc:-1,sc:0,wc:0,hat:0});
const lookN=k=>LOOK[k].o?LOOK[k].o.length:LOOK[k].c.length;
function randLook(){const L=defLook();for(const k of LOOKK)if(k!=='hat'&&k!=='art')L[k]=Math.floor(R()*lookN(k));return L}
const HAIRT=[HATS.novice,mir(["........","........","....hhhh","...hhhhh","..hhhhhh","..hhhhhh"]),HATS.novice,mir(["........","...h....","...hh.hh","..hhhhhh","..hhhhhh","..hhhhhh"]),mir(["..hh....",".hhhh...",".hhhhhhh","..hhhhhh","..hhhhhh","..hhhhhh"]),["........hhh.....",".......hhhh.....",".....hhhhhhh....","...hhhhhhhhhhh..","..hhhhhhhhhhhhh.","..hhhhhhhhhhhhhh"]];
function lookRows(L,f2){let r=FACE.slice();const set=(i,s)=>r[i]=s;
 set(0,L.hair===1?"..ohhhhs":"..ohhsss");
 const EY=[["..osskws","..osskks"],["..ossEEs","..osEssE"],["..osssss","..osEEEs"],["..osEEws","..osEEEs"],["..ossEws","..ossEEs"]][L.eye]||[];
 if(L.eye===0){set(1,"..ossEws");set(2,"..ossEEs")}else{set(1,EY[0]);set(2,EY[1])}
 set(3,L.blush?"..osssss":"..ospsss");
 set(4,["...ossms","...osmmm","...osssk","...ossmk"][L.mouth]||r[4]);
 const T=L.top,b=L.body===1;
 set(6,(b?"..occccc":"...occcc"));set(7,b?"..sccccc":"..oscccc");set(8,b?".osccccy":"..osccyy");set(9,b?"..occccc":"...occcc");
 if(T===1){r[7]=r[7].replace(/c(?=c$)/,'W');r[9]=r[9].replace(/c$/,'W')}
 if(T===2){r[6]=r[6].replace(/cccc$/,'yyyy');r[7]=r[7].slice(0,-1)+'y'}
 if(T===3){r[8]=r[8].slice(0,-3)+'qqq';r[9]=r[9].slice(0,-2)+'qq';r[7]=r[7].slice(0,-1)+'q'}
 const P2=L.pants;
 if(P2===2){set(9,b?".oqqqqqq":"..oqqqqq");r[10]="...osso.";}else{r[9]=r[9].replace(/c/g,m=>T===3?'q':'c');r[10]=P2===1?"...osso.":"...oqqo."}
 if(L.hair===2)for(let i=0;i<=7;i++)r[i]='hh'+r[i].slice(2).replace(/^o/,'o');
 r=mir(r);
 if(L.hair===5)for(let i=0;i<=5;i++)r[i]=r[i].slice(0,14)+'h'+(i<5?'h':'')+r[i].slice(16);
 if(f2)r=r.slice(0,10).concat([P2===2?"...osso..osso...":P2===1?"...osso..osso...":"...oqqo..oqqo...","...oooo..obbo...",".........oooo..."]);
 return r}
/* Art Studio batch 1: tier-1 class outfits for the tiny hero. Same char-grid format as HATS/FACE/WOV.
 * HATS: replaces HATS[j.hat]. TORSO.f0/f1: replace FACE rows 6..12 (stand / step). BACK: rows drawn BEHIND the body,
 * keyed by FACE row index (negative = hat rows). WGRID: weapon drawn as its own sprite, pivot = grip px incl. 1px border. */
const ART_T1={"HATS": {"swordman": ["........rr......", ".......rRr......", ".....eeeRee.....", "....eeeeeeee....", "...eSSeeeeeee...", "..eSeeeeeeeeee..", "..yyyyyyyyyyyy.."], "magician": ["..........vv....", ".........vvv....", "........vvvv....", ".......vvyvv....", "......vvvvvv....", ".....vvvvvvvv...", "vvvvvvvvvvvvvvvv", "..hhhhhhhhhhhh.."], "ranger": ["................", ".....GGGGGG.....", "...GGGGGGGGGG...", "..GGGGGGGGGGGG..", "..GGhhhhhhhhGLG.", "..Ghhhhhhhhhhhg."], "rogue": ["................", "....DDDDDDDD....", "...DDDDDDDDDD...", "..DDDDDDDDDDDDD.", "..mmmmmmmmmmmmmm", "..hhhhhhhhhhhh.m"], "acolyte": [".......ww.......", "......wwww......", ".....wwyyww.....", "....wwwyywww....", "...wwwwwwwwww...", "..yyyyyyyyyyyy..", "..hhhhhhhhhhhh.."]}, "TORSO": {"swordman": {"f0": ["..eeccccccccee..", "..oscceeeeccso..", "..osyyyyyyyyso..", "...occcccccco...", "...oqqo..oqqo...", "...oeeo..oeeo...", "...oooo..oooo..."], "f1": ["...oqqo..oqqo...", "...oooo..oeeo...", ".........oooo..."]}, "magician": {"f0": ["...oyccccccyo...", "..osccccccccso..", "..osccyyyyccso..", "..occcccccccco..", "..occcccccccco..", "..oqqqqqqqqqqo..", "...obbo..obbo..."], "f1": ["..occcccccccco..", "..oqqqqqqqqqqo..", "..obbo....obbo.."]}, "ranger": {"f0": ["...oGGGGGGGGo...", "..osccccccccso..", "..osttttttttso..", "...occcccccco...", "...otto..otto...", "...obbo..obbo...", "...oooo..oooo..."], "f1": ["...otto..otto...", "...oooo..obbo...", ".........oooo..."]}, "rogue": {"f0": ["...ommmmmmmmo...", "..osccccccccso..", "..oskkykkkkkso..", "...occcccccco...", "...oDDo..oDDo...", "...okko..okko...", "...oooo..oooo..."], "f1": ["...oDDo..oDDo...", "...oooo..okko...", ".........oooo..."]}, "acolyte": {"f0": ["...owyccccywo...", "..oswyccccywso..", "..oswyccccywso..", "..occwccccwcco..", "..occwccccwcco..", "..oyyyyyyyyyyo..", "...obbo..obbo..."], "f1": ["..occwccccwcco..", "..oyyyyyyyyyyo..", "..obbo....obbo.."]}}, "BACK": {"swordman": {"6": ".RRRRRRRRRRRRRR.", "7": ".RRRRRRRRRRRRRR.", "8": ".RRRRRRRRRRRRRR.", "9": ".RRRRRRRRRRRRRR.", "10": ".RRRRRRRRRRRRRR.", "11": "..RRRRRRRRRRRR.."}, "ranger": {"-3": "..............w.", "-2": ".............rwr", "-1": ".............tt.", "0": ".............tt.", "1": ".............tt.", "2": ".............tt.", "3": ".............tt.", "4": ".............tt."}, "rogue": {"6": "..............mm", "7": "...............m"}}, "PAL": {"swordman": {"c": "#ec5b6a", "q": "#8c3a4a", "h": "#ffcf5a", "R": "#a8323f"}, "magician": {"c": "#6fa8ff", "q": "#3f5fae", "h": "#ff9ad5", "v": "#6b4fd8"}, "ranger": {"c": "#4fc06a", "q": "#2f7f45", "h": "#8a5a3a", "G": "#2f8a4a", "g": "#5fb86a"}, "rogue": {"c": "#4a4060", "q": "#2a2438", "h": "#3a2a40", "D": "#5a5070", "m": "#e2475a"}, "acolyte": {"c": "#fff3d6", "q": "#d9c7a0", "h": "#c98a4a", "w": "#ffffff"}}, "WEAP": {"swordman": "sword", "magician": "staff", "ranger": "bow", "rogue": "dagger", "acolyte": "mace"}, "WGRID": {"sword": {"rows": ["..e..", ".eeS.", ".eeS.", ".eeS.", ".eeS.", ".eeS.", ".eeS.", ".eeS.", "yyyyy", "..t..", "..t..", "..y.."], "pivot": [3, 10]}, "staff": {"rows": ["..y..", ".yCy.", "yCWCy", ".yCy.", "..y..", "..t..", "..t..", "..t..", "..t..", "..t..", "..t..", "..t..", "..t..", "..t..", "..t..", "..t..", "..t..", "..y.."], "pivot": [3, 12]}, "bow": {"rows": ["t....", "wt...", "wt...", "w.t..", "w..t.", "w..t.", "w..t.", "w..y.", "w..t.", "w..t.", "w..t.", "w.t..", "wt...", "wt...", "t...."], "pivot": [4, 8]}, "dagger": {"rows": ["..e..", ".eS..", ".eS..", ".eS..", ".eS..", "yyyy.", ".t...", ".t...", ".y..."], "pivot": [2, 7]}, "mace": {"rows": [".y.y.", "yCyCy", ".yWy.", "yCyCy", ".y.y.", "..t..", "..t..", "..t..", "..t..", "..t..", "..t..", "..t..", "..t..", "..t..", "..y.."], "pivot": [3, 12]}}};
function t1Frames(job,L){const A=ART_T1,cls=job;if(!A.HATS[cls])return null;const j=JOB[job],hat=A.HATS[cls],hn=hat.length,pc=A.PAL[cls]||{};
 const pal={s:LOOK.skin.c[L.skin],E:LOOK.ec.c[L.ec],W:'#fff6ea',b:LOOK.sc.c[L.sc],...pc};if(L.hc>=0)pal.h=LOOK.hc.c[L.hc];if(L.tc>=0){pal.c=LOOK.tc.c[L.tc];pal.q=shade(pal.c,-.25)}
 const head=lookRows(L,0).slice(0,6),T=A.TORSO[cls];
 const mk=f2=>{const tor=f2?T.f0.slice(0,4).concat(T.f1):T.f0;const rows=hat.concat(head,tor);const body=spr(rows,pal);const bk=A.BACK[cls];
  if(!bk)return body;const br=rows.map(()=>'.'.repeat(16));for(const k in bk){const i=hn+(+k);if(i>=0&&i<br.length)br[i]=bk[k]}const back=spr(br,pal);
  const c=document.createElement('canvas');c.width=Math.max(body.width,back.width);c.height=body.height;const g=c.getContext('2d');g.drawImage(back,0,0);g.drawImage(body,0,0);c.fl=flashOf(c);return c};
 const fr=[mk(0),mk(1)];const wn=A.WEAP[cls],wg=wn&&A.WGRID[wn];if(wg){const wpal={...pal};if(L.wc)wpal.e=wpal.C=LOOK.wc.c[L.wc];fr.wpn=spr(wg.rows,wpal);fr.piv=wg.pivot;fr.hand=[14.5,hn+8.5]}fr.hr=hn+7;fr.act={swordman:'atk',magician:'cast',acolyte:'cast',ranger:'shoot',rogue:'stab'}[cls];return fr}
function heroL(L,job,cos){L=Object.assign(defLook(),L||{});L.art=1;L=Object.assign({},L,{hair:L.hair%6});const j=JOB[job],key=JSON.stringify(L)+job+(cos||'');if(HEROC[key])return HEROC[key];if(L.wr&&typeof wrOn==='function'&&wrOn(L.wr))return HEROC[key]=wrFrames(L,job);if(!cos&&!L.hat&&ART_T1.HATS[job]){const t=t1Frames(job,L);if(t)return HEROC[key]=t}
 const hat=cos&&COS[cos]?COS[cos].hat:(L.hat?null:j.hat),hairTop=HAIRT[L.hair]||HATS.novice;
 const top=hat&&hat!=='novice'?HATS[hat]:hairTop,wc=LOOK.wc.c[L.wc];
 const wov={};for(const[i,s]of Object.entries(WOV[j.weap]||{}))wov[i]=wc?s.replace(/[eC]/g,'X'):s;
 const pal={s:LOOK.skin.c[L.skin],h:L.hc<0?j.h:LOOK.hc.c[L.hc],E:LOOK.ec.c[L.ec],c:L.tc<0?j.c:LOOK.tc.c[L.tc],q:L.pc<0?shade(L.tc<0?j.c:LOOK.tc.c[L.tc],-.25):LOOK.pc.c[L.pc],b:LOOK.sc.c[L.sc],W:'#fff6ea',X:wc||'#e6eef8'};
 const mk=f2=>spr(top.concat(lookRows(L,f2)),pal);
 const fr=HEROC[key]=[mk(0),mk(1)];fr.wpn=wpnSpr(wov,pal);fr.hr=13;return fr}
const ART_SC=0.5,ART_IMG="";
const WGRIP={"back_quiver":[1,18],"shield_kite_star":[5,6],"shield_round_star":[6,4],"shield_round_wood":[6,4],"wpn_bow_leaf":[1,16],"wpn_bow_prism":[1,18],"wpn_bow_wood":[1,18],"wpn_dagger":[1,8],"wpn_dagger_twin_a":[1,9],"wpn_dagger_twin_b":[1,9],"wpn_mace_star":[1,18],"wpn_sickle_crescent":[1,18],"wpn_staff_bell":[1,18],"wpn_staff_comet":[1,16],"wpn_staff_orb":[1,17],"wpn_staff_wood":[1,18],"wpn_sword_broad":[1,16],"wpn_sword_short":[1,17],"wpn_sword_star":[1,16],"wpn_sword_wood":[1,16],"wpn_wand_candycane":[1,16]};
const WANG={sword:{idle_0:35,walk_0:40,walk_1:30,attack_1:120,hit_0:10},dagger:{idle_0:150,walk_0:150,walk_1:150,attack_1:200,hit_0:120},staff:{idle_0:10,walk_0:14,walk_1:6,attack_1:40,hit_0:-10},bow:{},mace:{}},HANDA={idle_0:[42,43],walk_0:[42.5,42.5],walk_1:[41.5,43],attack_1:[37,45],hit_0:[37,42]};
const wcls=n=>/sword/.test(n)?'sword':/dagger|sickle/.test(n)?'dagger':/staff|wand/.test(n)?'staff':/bow/.test(n)?'bow':'mace';
/* ---------- Art Studio paper-doll renderer (px64, nearest) ---------- */
function recol(c,fn,mask){const g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height),a=d.data;const md=mask?mask.getContext('2d').getImageData(0,0,c.width,c.height).data:null;for(let i=0;i<a.length;i+=4)if(a[i+3]&&(!md||md[i+3]))fn(a,i);g.putImageData(d,0,0);return c}
const ARTK=['art','skin','body','hair','hc'];
function lookEditor(L,job){const j=JOB[job],na=L.art!==1;const ARTK2=L.art===3?CHK:L.art===2?['art','body']:ARTK;return`<div class="lked">`+(L.art===3?CHK:LOOKK.filter(k=>na?ARTK2.includes(k):OLDK.includes(k))).map(k=>{const d=LOOK[k],v=L[k];
 if(d.o)return`<div class="lkr"><b>${d.n}</b><span><button data-a="lk:${k}:-1" aria-label="${d.n} ก่อนหน้า">◀</button><em>${esc(d.o[v]||d.o[0])}</em><button data-a="lk:${k}:1" aria-label="${d.n} ถัดไป">▶</button></span></div>`;
 const sw=(d.job?[[-1,k==='hc'?j.h:j.c]]:[]).concat(d.c.map((c,i)=>[i,c]));
 return`<div class="lkr"><b>${d.n}</b><span>${sw.map(([i,c])=>`<button class="sw${v===i?' cur':''}" data-a="lkc:${k}:${i}" style="background:${c}" aria-label="${d.n} ${i<0?'ตามอาชีพ':i+1}" title="${i<0?'ตามอาชีพ':''}">${i<0?'อ':''}</button>`).join('')}</span></div>`}).join('')+`</div>`}
function lookView(L,job,cos){const f=heroL(L,job,cos);return`<div class="lkp"><img alt="ตัวอย่างตัวละคร" src="${f[0].toDataURL()}"><img alt="" src="${f[1].toDataURL()}"></div>`}
function applyLook(L,act){const[a,k,v]=act.split(':');if(a==='lkr'){Object.assign(L,randLook());return true}if(a==='lkd'){Object.assign(L,defLook());return true}
 if(!LOOK[k])return false;if(a==='lk'){const n=lookN(k);L[k]=((L[k]||0)+ +v+n)%n;return true}if(a==='lkc'){L[k]=+v;return true}return false}
const TREEH=[".......ggg",".....ggggL","....gggLLL","...ggLLggg","..gggLgggg",".ggggggggg",".gggggGggg","gggGgggggg","gggGGggggG",".ggGGGgggG",".gGGGGGGGG","..GGGGGGGG","...GGGGGtt","........tt","........tt",".......ttt","......tttt"];
const BLOSSOM_OV={1:'.........P',3:'....P.......P',5:'..P.....P.......P',6:'.............P',7:'......P..........P',8:'...P.......P',9:'..............P',10:'.....P......P'};
const GFIX={'#8fdc78':'#40915c','#7ccb69':'#378655','#a8ec8e':'#4e9c65','#f2d29b':'#ebbb79','#e1bd84':'#daa560','#5ab0ee':'#3590d1','#4a2a22':'#351c16'};
function GR(c){if(typeof c!=='string'||c[0]!=='#')return c;if(c.length===4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];c=c.toLowerCase();if(GFIX[c])return GFIX[c];let[r,g,b]=hx(c).map(v=>v/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0,s=mx?d/mx:0,v=mx;if(d){h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}
 if(v<.38){v*=.72;s=Math.min(1,s*1.1)}else if(h>=70&&h<=160&&s>.2){h+=34;s=Math.min(1,s*1.05+.08);v*=.66}else if(h>=25&&h<50&&s>.15&&v>.8){h-=3;s=Math.min(1,s*1.35);v=Math.min(1,v*.97)}else if(h>=190&&h<=220&&s>.3){s=Math.min(1,s*1.2);v*=.88}else if(s>.25){s=Math.min(1,s*1.18);v=Math.min(1,v*1.03)}
 h=((h%360)+360)%360;const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return tohex([f(5),f(3),f(1)].map(x=>x*255))}
const sprG=(rows,pal={},ov={})=>{const p=Object.assign({},PAL,pal);for(const k in p)p[k]=GR(p[k]);return spr(rows,p,ov)};
const BASES={
 jelly:p=>[spr(mir(["........","........",".....jjj","...jjjjj","..jwwjjj",".jwwjjjj",".jjkwjjj","jjjkkjjj","jjpjjjjm","jjjjjjjj",".jjjjjjj","..jjjjjj"],{w:'j'}),p,{0:'........gL',1:'.........g'})],
 mush:p=>[0,1].map(f=>spr(mir([".....rrr","...rrwwr","..rrwwwr",".rrrwwrr",".rwrrrrr","rwwrrrrw","rrrrrrrr",".RRRRRRR","....aaaa","....akwa","....akka","....apam","....aaaa",".....aaa",f?".....bb.":"....bb.."],{w:'w'}),p)),
 bee:p=>[0,1].map(f=>spr(mir((f?["........",".WWW....","WWWWW...",".WWW...."]:["...WW...","..WWWW..","..WWWW..","...WW..."]).concat([".....yyy","....yyyy","...yykwy","...yykky","...kkkkk","...yypyy","...kkkkk","....yyyy",".....kkk",".......k"])),Object.assign({W:'#dff6ff'},p),{2:'.....k........k',3:'......k......k'})),
 boss:p=>[spr(mir(["......y....y","......yy..yy","......yyyyyy","......yryyyC","......yyyyyy",".....ppppppp","...ppppppppp","..ppwwpppppp",".ppwwppppppp",".pppkkpppppp",".ppppkkppppp","pppppkwkpppp","pppppkkkpppp","pppPPppppppp","pppPPppkkkkk","ppppppkwmmmm",".pppppkkkkkk",".ppppppppppp","..pppppppppp","....pppppppp"],{w:'p'}),Object.assign({p:'#ff8fc8',P:'#ff5d9e'},p))],
 ghost:p=>[0,1].map(f=>spr(mir(["........",".....WWW","...WWWWW","..WWWWWW",".WWWkwWW",".WWWkkWW","WWpWWWWm","WWWWWWWW","WWWWWWWW",f?"WW.WW.WW":".WW.WW.W"],{w:'W'}),p)),
 golem:p=>[0,1].map(f=>spr(mir(["......CC",".....CWC","...SSSSS","..SSSSSS",".SSSCCSS",".SSSSSSS","SSSSDDSS","SS.SSSSS","SS.SSSSS",f?"....SS.S":"...SS.SS",f?"....DD.D":"...DD.DD"],{W:'C'}),p)),
 lamb:p=>[0,1].map(f=>spr(mir(["........","....WWWW","..WWWWWW",".WWWWWWW",".WWWnnnn","WWWnnkwn","WWWnnkkn","WWWWnnpn",".WWWWnnn",".WWWWWWW","..WWWWWW",f?"...b..b.":"..b...b."],{w:'w'}),Object.assign({W:'#ffffff',n:'#ffe6d2'},p))),
 bird:p=>[0,1].map(f=>spr(mir((f?["........","..CC....",".CCCC..."]:["........","........","..CCC..."]).concat(["....CCCC","...CCCCC","..CCCkwC","..CCCkkC","..CCCCCC","...CCCCy","....CCyy",".....yYy","......y."])),Object.assign({C:'#8fd0ff',Y:'#b8862b'},p))),
 kite:p=>[0,1].map(f=>spr(mir(["........",".......r","......rr",".....rrr","....rrWr","...rrWWr","..rrrkwr",".rrrrkkr","rrrrrrrr",".rrrrppr","..rrrrrr","...rrrrr","....rrrr",".....rrr","......rr",".......r",f?"......y.":".......y",f?".......y":"......y.",f?"......y.":".......y"],{w:'r'}),Object.assign({r:'#7ec8ff',W:'#ffffff'},p))),
 cat:p=>[spr(mir(["..WW........","..WpW.......","..WppW......","..WWWWWWWWWW",".WWWWWWWWWWW",".WWWWWWWWWWW","WWWWkkWWWWWW","WWWkwkWWWWWW","WWWWkkWWWWWW","WWPPWWWWWWWk","WWWWWWWWWkWW",".WWWWWWWWWWW",".WWWWWWWWWWW","..WWWWWWWWWW","...WWW..WWWW"],{w:'W'}),Object.assign({W:'#f4f1ff',p:'#ffb3cf',P:'#ffb3cf'},p))]
};
const SP={
 bear:spr(["..oo....oo..",".obbo..obbo.",".obbbbbbbbo.","obbbbbbbbbbo","obbkbbbbkbbo","obbbbnnbbbbo",".obbnkknbbo.","..oobbbboo..",".owwwwwwwwo.","obwwyywwwwbo","obwwwwwwwwbo",".owwwwwwwwo.","..obbo.obbo.","..ooo..ooo.."],{b:'#c08a5a',w:'#fff6e0'}),
 altar:sprG(mir(["......",".....C","....CC","....CW",".....C","..SSSS",".SSDDD",".SSSSS","SSSSSS","DDDDDD"],{W:'C'})),
 tree:sprG(mir(TREEH,{L:'g'})),blossom:sprG(mir(TREEH,{L:'g'}),{g:'#9ee07e',G:'#62b062',L:'#d6f7a8',P:'#ff9cc4'},BLOSSOM_OV),
 crys:sprG(mir([".....C","....CW","....CC","...CCC","...CWC","..CCCC","..CCCC",".SSSSS","SSSSSS"],{W:'C'}),{C:'#b9a8ff'}),
 bigcrys:sprG(mir(["......C",".....CW","....CCC","....CWC","...CCCC","...CCWC","..CCCCC","..CCCCC",".CCCCCC",".SSSSSS","SSSSSSS"],{W:'C'}),{C:'#7ad8ff'}),
 stone:sprG(mir(["...y","..yC","..SS","..SS",".SSS",".SDS","SSSS","DDDD"])),
 board:sprG(mir(["........","..tttttt",".taaaaaa",".taPaaaa",".taaaayy",".taaaaaa",".tayyaaa",".taaaaaa","..tttttt","......tt","......tt",".....ttt"]),{a:'#fff3d6'}),
 chimep:sprG(mir(["......y",".....yy","....yyy","....yty","......t","......t","......t","......t","......t","......t",".....tt","....ttt"])),frag:sprG(mir(["..yy",".yyy",".yWy","yyyy","..t."]),{W:'#ffffff'}),
 portal:sprG(mir(["...vvv","..vvWv",".vvWvv",".vWvvv",".vvvvv",".vvWvv",".vvvvv","SSSSSS"],{W:'v'}),{v:'#a77bff'}),
 coin:sprG([".yyy.","yywyy","yywyy","yyyyy",".yyy."]),pot:sprG([".tt.",".ee.","eCCe","CCWC","CCCC",".CC."],{C:'#ff6b7a'}),
 chest:sprG([".bbbbbbbb.","bbbbbbbbbb","yyyyyyyyyy","bbbbybbbbb","bbbbbbbbbb"]),
 card:sprG(["wwwww","wPPPw","wPyPw","wPPPw","wwwww"]),ore:sprG([".CC.","CWCC","CCCC",".CC."],{C:'#b9a8ff'}),
 key:sprG(["yy.","yyy","yy.",".y.",".yy",".y.",".yy"]),
 totem:sprG(mir(["..gg","..LL",".tkt",".ttt",".tpt",".ttt","..tt","..tt"]))
};
const MSP={};
/* ---------- tiles ---------- */
function inD(x,y){return Math.abs(x-15.5)/16+Math.abs(y-7.5)/8<=1.04}
function tile(base,v,seed,deco){const c=document.createElement('canvas');c.width=32;c.height=16;const g=c.getContext('2d');let r=seed;const rnd=()=>(r=r*16807%2147483647)/2147483647;
 for(let y=0;y<16;y++)for(let x=0;x<32;x++){if(!inD(x,y))continue;const q=rnd();let f=q<.12?v[0]:q>.92?v[1]:base;g.fillStyle=f;g.fillRect(x,y,1,1)}
 if(deco)deco(g,rnd);return c}
const pt=(g,x,y,c)=>{if(inD(x,y)){g.fillStyle=c;g.fillRect(x,y,1,1)}};
function flowers(cols,n){return(g,rnd)=>{for(let k=0;k<n;k++){const x=5+Math.floor(rnd()*22),y=4+Math.floor(rnd()*8),c=cols[k%cols.length];pt(g,x,y+2,'#266646');pt(g,x,y+1,'#266646');pt(g,x-1,y,c);pt(g,x+1,y,c);pt(g,x,y-1,c);pt(g,x,y+1,shade(c,-.25));pt(g,x,y,'#f7b80a')}}}
function tufts(c,n,also){return(g,rnd)=>{for(let k=0;k<n;k++){const x=4+Math.floor(rnd()*24),y=4+Math.floor(rnd()*9);pt(g,x,y,c);pt(g,x-1,y-1,c);pt(g,x+1,y-1,c);pt(g,x,y-1,shade(c,.35))}if(also)also(g,rnd)}}
function pebbles(g,rnd){for(let k=0;k<4;k++){const x=5+Math.floor(rnd()*22),y=4+Math.floor(rnd()*8);pt(g,x,y,'#cfa067');pt(g,x+1,y,'#cfa067');pt(g,x,y-1,'#f7e2ba')}}
function bricks(g){for(let y=0;y<16;y++)for(let x=0;x<32;x++){const d=Math.abs(x-15.5)/16+Math.abs(y-7.5)/8;if(Math.abs(d-.5)<.045)pt(g,x,y,'#ada2c2')}}
function shards(g,rnd){for(let k=0;k<3;k++){const x=5+Math.floor(rnd()*22),y=4+Math.floor(rnd()*8);pt(g,x,y,'#d9ccff');pt(g,x,y-1,'#ffffff');pt(g,x+1,y,'#9882d7')}}
const TL=[
 [tile('#40915c',['#378655','#4e9c65'],11,tufts('#2f7e4f',3)),tile('#40915c',['#378655','#4e9c65'],29,tufts('#2f7e4f',2)),tile('#40915c',['#378655','#4e9c65'],53)],
 [tile('#40915c',['#378655','#4e9c65'],5,flowers(['#ffffff','#ffa5c6'],3)),tile('#40915c',['#378655','#4e9c65'],77,flowers(['#ffa5c6','#bfabff'],2))],
 [tile('#ebbb79',['#daa560','#f3d19e'],3,pebbles),tile('#ebbb79',['#daa560','#f3d19e'],19)],
 [tile('#3a7f7a',['#2f736e','#498b83'],9,tufts('#296964',4)),tile('#3a7f7a',['#2f736e','#498b83'],41,tufts('#296964',2,flowers(['#ff7777'],1)))],
 [tile('#f7c75e',['#eeaf35','#f7e09a'],13,tufts('#e19419',3)),tile('#f7c75e',['#eeaf35','#f7e09a'],17,flowers(['#f76d01','#ffffff'],3))],
 [tile('#d4cbe2',['#c4b9d6','#e8e2f2'],21,bricks),tile('#d4cbe2',['#c4b9d6','#e8e2f2'],23,bricks)],
 [tile('#48a4e0',['#3c9ad9','#6ab5e0'],31),tile('#48a4e0',['#3c9ad9','#6ab5e0'],59)],
 [tile('#b7a9cf',['#a597c0','#cbbfe0'],37,shards),tile('#b7a9cf',['#a597c0','#cbbfe0'],43)],
 [tile('#e6f2ff',['#d3e6fb','#ffffff'],47,bricks),tile('#e6f2ff',['#d3e6fb','#ffffff'],51)],
 [tile('#62948c',['#578b83','#c2f0cf'],61,tufts('#47807e',4)),tile('#62948c',['#578b83','#c2f0cf'],67,tufts('#47807e',2))],
 [tile('#62948c',['#578b83','#c2f0cf'],71,flowers(['#ffffff','#b3e4ff'],3)),tile('#62948c',['#578b83','#c2f0cf'],73,flowers(['#fff18f','#ffffff'],2))]
];
function cliff(side){const c=document.createElement('canvas');c.width=32;c.height=26;const g=c.getContext('2d');
 for(let x=side?16:0;x<(side?32:16);x++){const top=Math.round(side?16-(x-16)*.5:8+x*.5);for(let y=0;y<8;y++){let f=y===0?'#296f49':y<2?'#205b46':((x+y*2)%7===0?'#bf703e':'#d58954');if(y>=6)f='#ad6235';if(side)f=shade(f,-.15);g.fillStyle=f;g.fillRect(x,top+y,1,1)}}return c}
const CLF=[cliff(0),cliff(1)];
/* ---------- map ---------- */
const N=80,T=new Uint8Array(N*N),TB=new Uint8Array(N*N),deco=[];let ms=24681357;const MR=()=>(ms=ms*16807%2147483647)/2147483647;
const HOME={x:8.5,y:12.5},BEAR={x:6.5,y:8.5},PQN={x:12.5,y:8.5},ALTAR={x:56.5,y:56.5},PLAZA={x:18.5,y:42.5},ISLE={x:57.5,y:8.5},BOARD={x:4.5,y:12.5},BELLK={x:13.5,y:68.5};
const inIsle=(x,y)=>x>=53&&x<62&&y>=2&&y<14;
let MAP='world';function zoneAt(x,y){if(MAP==='town')return 8;if(MAP==='isle3')return i3Zone(x,y);if(MAP==='castle')return 12;if(MAP==='isle4')return r4Zone(x,y);if(MAP==='isle5')return r5Zone(x,y);if(MAP==='isle6')return r6Zone(x,y);if(MAP==='isle7')return r7Zone(x,y);if(MAP==='arena')return ARZ;x=Math.floor(x);y=Math.floor(y);if(y>=66)return 7;if(x>=50&&y<17)return 6;if(x>=48&&y>=48)return 5;if(Math.hypot(x+.5-PLAZA.x,y+.5-PLAZA.y)<6)return 4;if(x>=40&&y>=26)return 3;if(x>=24&&y<26)return 1;if(y>=26)return 2;return 0}
const ZN=['ทุ่งปุยฝ้าย · Lv 1–6','ป่าเห็ดพองลม · Lv 7–12','ทุ่งดอกน้ำผึ้ง · Lv 13–18','ซากคริสตัล · Lv 19–26','ลานเมฆ · บอสโลก','ลานพิธีเยลลี่ · ดันเจี้ยน','เกาะภารกิจ','ทุ่งระฆังลม · Lv 26–30','เมืองโคมเมฆ · เมืองหลัก','ลานกุหลาบหลับ · Lv 31–35','ท่าเรือกุหลาบ','สวนวงกตไม้พุ่ม · Lv 36–40','ปราสาทกุหลาบหลับ · Lv 40','บึงกุหลาบน้ำค้าง · Lv 41–45'];
const WARPS=[{n:'หมู่บ้าน',x:8.5,y:12.5},{n:'ทุ่งปุยฝ้าย',x:16.5,y:18.5},{n:'ป่าเห็ดพองลม',x:32.5,y:12.5},{n:'ทุ่งดอกน้ำผึ้ง',x:24.5,y:32.5},{n:'ลานเมฆ (บอสโลก)',x:14.5,y:42.5},{n:'ซากคริสตัล',x:47.5,y:32.5},{n:'ลานพิธี (ดันเจี้ยน Lv 12+)',x:56.5,y:49.5},{n:'ทุ่งระฆังลม (Lv 26+)',x:11.5,y:70.5}];
for(let j=0;j<N;j++)for(let i=0;i<N;i++){const z=zoneAt(i,j);let t;
 if(i<2||j<2||i>N-3||j>N-3)t=6;else if(j===64||j===65)t=(i>=9&&i<=12)?2:6;else if(z===7)t=MR()<.14?10:9;else if(z===6)t=inIsle(i,j)?(MR()<.1?1:0):6;else if(z===0)t=MR()<.12?1:0;else if(z===1)t=3;else if(z===2)t=4;else if(z===3)t=7;else if(z===4)t=8;else t=Math.hypot(i+.5-ALTAR.x,j+.5-ALTAR.y)<=6.5?5:3;T[j*N+i]=t}
function seg(x0,y0,x1,y1){for(let x=Math.min(x0,x1);x<=Math.max(x0,x1)+1;x++)for(let y=Math.min(y0,y1);y<=Math.max(y0,y1)+1;y++){const t=T[y*N+x];if(t!==5&&t!==6&&t!==8)T[y*N+x]=2}}
seg(4,10,46,10);seg(10,10,10,44);seg(10,30,56,30);seg(46,10,46,30);seg(56,30,56,50);seg(10,42,13,42);seg(10,42,10,70);seg(10,70,74,70);seg(40,66,40,76);
const KEEP=[HOME,BEAR,PQN,BOARD,BELLK,ALTAR,PLAZA,ISLE,...WARPS];
for(let j=2;j<N-2;j++)for(let i=2;i<N-2;i++){const t=T[j*N+i];if(t===2||t===5||t===6||t===8)continue;let nearP=false;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(T[(j+a)*N+i+b]===2)nearP=true;
 if(nearP||KEEP.some(k=>Math.hypot(i+.5-k.x,j+.5-k.y)<3))continue;const z=zoneAt(i,j);if(MR()<[.05,.2,.04,.06,0,.5,.04,.035][z]){TB[j*N+i]=1;deco.push({x:i+.5,y:j+.5,c:z===7?SP.chimep:z===3?SP.crys:z===0||z===6||(z===2&&MR()<.5)?SP.blossom:SP.tree})}}
function blocked(x,y){const i=Math.floor(x),j=Math.floor(y);if(i<0||j<0||i>=N||j>=N)return true;return T[j*N+i]===6||TB[j*N+i]===1}
function nearPt(c,r,z,rnd=R){for(let k=0;k<60;k++){const x=c.x+(rnd()-.5)*2*r,y=c.y+(rnd()-.5)*2*r;if(!blocked(x,y)&&(z==null||zoneAt(x,y)===z))return{x,y}}return{x:c.x,y:c.y}}
function randPt(z,rnd=R){for(let k=0;k<2000;k++){const x=2+rnd()*(N-4),y=2+rnd()*(N-4);if(zoneAt(x,y)===z&&!blocked(x,y)&&T[Math.floor(y)*N+Math.floor(x)]!==2&&Math.hypot(x-HOME.x,y-HOME.y)>8)return{x,y}}return{x:HOME.x+4,y:HOME.y+4}}

