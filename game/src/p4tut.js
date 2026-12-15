/* ---------- v4.52: first-session tour + level-gated menu buttons ---------- */
const GATES=[
 {k:'party',lv:5,n:'ปาร์ตี้',d:'ชวนเพื่อน AI มาช่วยสู้ จัดทีม และดูสกิลของเพื่อน'},
 {k:'act',lv:8,n:'กิจกรรม',d:'เควสต์ปาร์ตี้ ท้าทายบอส และกิจกรรมพิเศษ รวมไว้ที่นี่'},
 {k:'cards',lv:12,n:'สมุดการ์ด',d:'ดูการ์ดทุกใบว่าบวกอะไร ดรอปจากไหน และใส่ลงอุปกรณ์'},
 {k:'book',lv:12,n:'คู่มือ · สมุดมอน',d:'ล้มมอนแต่ละแบบให้ครบจำนวนแล้วได้โบนัสถาวร'},
 {k:'tarot',lv:20,n:'ไพ่ทาโรต์',d:'ไปหาหมอดูปุยในหมู่บ้านเพื่อรับสำรับไพ่ ได้ค่าพลังและท่าพิเศษ'}];
function gateInit(){if(!Array.isArray(P.gates))P.gates=GATES.filter(g=>P.lv>=g.lv).map(g=>g.k);if(P.tour==null)P.tour=P.lv<=1&&!P.exp?0:9}
function gateBtns(){for(const g of GATES){const b=document.querySelector('#hud .side [data-k="'+g.k+'"]');if(b)b.style.display=P.lv>=g.lv?'':'none'}}
function gateTick(){if(!P||!Array.isArray(P.gates))return;gateBtns();for(const g of GATES)if(P.lv>=g.lv&&!P.gates.includes(g.k)){P.gates.push(g.k);if(typeof ASKQ!=='undefined')ASKQ.push({t:'ปลดล็อกใหม่: '+g.n,d:g.d,b:[['เปิดเลย',()=>openPanel(g.k)],['ทีหลัง',()=>{}]]});log('ปลดล็อก '+g.n+' ในเมนูแล้ว');save()}}
/* tour */
const TOUR=[
 {t:'เดินไปหาเยลลี่ที่มีวงเหลือง',hint:'แตะพื้นหรือใช้จอย/WASD เพื่อเดิน'},
 {t:'ตีเยลลี่ให้ล้ม 1 ตัว',hint:'แตะที่มอน หรือกดปุ่มดาบ'},
 {t:'เลเวลอัปแล้ว! เลือกอัปสเตตัส',hint:'กด "อัปอัตโนมัติ" ในการ์ดเลเวลอัป หรือเปิดสเตตัส (C) แล้วกด +'},
 {t:'เปิดหน้าสกิล แล้วกด + 1 ครั้ง',hint:'ปุ่มสกิลอยู่ในเมนู หรือกด K'}];
let tourSp0=null,tourJ=null,tourK0=0,tourT=0;
function tourEl(){let e=$('tour');if(!e){e=document.createElement('div');e.id='tour';const h=$('hud');if(h)h.appendChild(e);e.onclick=ev=>{if(ev.target.dataset.tskip!=null){P.tour=9;e.hidden=true;document.querySelectorAll('.tourhl').forEach(x=>x.classList.remove('tourhl'));save()}}}return e}
function tourTick(dt){if(!P||P.tour==null||P.tour>=9){const e=$('tour');if(e)e.hidden=true;return}const e=tourEl();const s=P.tour;tourT+=dt;
 if(s===0){if(!tourJ||tourJ.dead)tourJ=nearest(25,P,m=>!m.dead&&!m.leader&&(m.t==='jelly'||m.t==='pjelly'));if(tourJ&&dist(P,tourJ)<2.6){P.tour=1;tourK0=(P.book&&P.book[tourJ.t])||0}}
 else if(s===1){const k=tourJ?tourJ.t:'jelly';if(((P.book&&P.book[k])||0)>tourK0||(tourJ&&tourJ.dead)){P.tour=P.lv>=2?2:1.5}}
 else if(s===1.5){if(P.lv>=2)P.tour=2;else{tourJ=null;P.tour=0}}
 else if(s===2){if(P.pts<5||tourT>40){P.tour=3;tourT=0}}
 else if(s===3){if(tourSp0==null)tourSp0=spSpent();if((spSpent()>tourSp0&&tourT>=3)||(G.panel==='skills'&&P.spt<1&&tourT>=4)||tourT>90){P.tour=9;banner('พร้อมลุยแล้ว!',2);log('ระบบใหม่จะปลดล็อกในเมนูตามเลเวล');save()}}
 if(P.tour!==s){tourT=0;tourSp0=null;save()}
 const cur=TOUR[Math.floor(Math.min(3,P.tour))];const ak=$('ask');if(!cur||P.tour>=9||(ak&&!ak.hidden)){e.hidden=true;return}e.hidden=false;
 const html=`<b>${Math.floor(P.tour)+1}/4 · ${cur.t}</b><div class="small">${cur.hint}</div><button class="ghost" data-tskip>ข้าม</button>`;if(e._h!==html){e._h=html;e.innerHTML=html}
 document.querySelectorAll('.tourhl').forEach(x=>x.classList.remove('tourhl'));if(P.tour===3){const mb=$('menuB'),sb=$('btnSkills');if(sb)sb.classList.add('tourhl');if(mb&&getComputedStyle(mb).display!=='none'&&!$('hud').classList.contains('mopen'))mb.classList.add('tourhl')}}
function tourDraw(){if(!P||!(P.tour<2)||!tourJ||tourJ.dead||MAP!=='world')return;const x=SX(tourJ.x,tourJ.y),y=SY(tourJ.x,tourJ.y),p=1+Math.sin(G.t*6)*.12;cx.strokeStyle='#ffd84a';cx.lineWidth=3;cx.beginPath();cx.ellipse(x,y,18*p,9*p,0,0,7);cx.stroke();cx.fillStyle='#ffd84a';cx.beginPath();const ty=y-38+Math.sin(G.t*5)*4;cx.moveTo(x-7,ty-10);cx.lineTo(x+7,ty-10);cx.lineTo(x,ty);cx.fill()}
const _initP1=initP;initP=function(d){const r=_initP1.apply(this,arguments);gateInit();gateBtns();return r};
setInterval(()=>{try{gateTick();tourTick(.5)}catch(e){}},500);
