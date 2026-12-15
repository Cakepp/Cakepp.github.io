/* ---------- input ---------- */
const KM={w:'up',arrowup:'up',s:'down',arrowdown:'down',a:'left',arrowleft:'left',d:'right',arrowright:'right'};
function target(){const m=nearest(9);if(m){P.tg=m;P.dest=null;P.path=null}else log('ไม่มีมอนสเตอร์ใกล้ ๆ')}
addEventListener('keydown',e=>{if(!run||e.target.closest('input,textarea'))return;const k=e.key.toLowerCase();if(KM[k]){K[KM[k]]=true;e.preventDefault();return}
 if(e.key==='Shift'||e.key===' '){roll();e.preventDefault();return}if(k==='v'&&!e.repeat){useUlt();return}if(e.key==='Tab'){target();e.preventDefault();return}if(k==='r'&&!e.repeat){if(P.lv<10)log('ขี่สัตว์ปลดที่ Lv 10');else{P.noRide=!P.noRide;log(P.noRide?'ปิดการขี่สัตว์':'เปิดการขี่สัตว์ (ขึ้นอัตโนมัติเมื่อไม่ได้สู้ 3 วิ)')}return}if(e.repeat&&!/^[1-6]$/.test(k))return;
 if(/^[1-9]$/.test(k))useSkill(+k-1,1);else if(k==='q')potion();else if(k===' '){target();e.preventDefault()}else if(k==='z'||k==='f'||k==='g')sysKey(k);
 else if(k==='c')openPanel('stats');else if(k==='k')openPanel('skills');else if(k==='i')openPanel('inv');else if(k==='b')openPanel('book');else if(k==='m')openPanel('warp');else if(k==='l')openPanel('look');else if(k==='p')openPanel('party');else if(k==='j')openPanel('quest');else if(k==='o')openPanel('goals');else if(k==='v')openPanel('act');else if(k==='y')openPanel('tarot');else if(k==='n')openPanel('cards');else if(k==='t')tarotSkill();else if(k==='escape')closePanel()});
addEventListener('keyup',e=>{if(/^[1-6]$/.test(e.key)&&P&&P.chg)chgRelease();const k=KM[e.key.toLowerCase()];if(k)K[k]=false});addEventListener('pointerup',()=>{if(P&&P.chg)chgRelease()});addEventListener('pointercancel',()=>{if(P&&P.chg)chgRelease()});addEventListener('blur',()=>{for(const k in K)K[k]=false});
function worldAt(e){const r=cv.getBoundingClientRect();return{wx:(e.clientX-r.left)/r.width*W+ox,wy:(e.clientY-r.top)/r.height*H+oy}}
function pick(wx,wy){let b=null,bd=1e9;for(const m of mons){if(m.dead)continue;const c=MSP[m.t][0],w=c.width*vsc(m),h=c.height*vsc(m)+4,sx=ix(m.x,m.y),sy=iy(m.x,m.y);if(wx>sx-w/2-4&&wx<sx+w/2+4&&wy>sy-h-4&&wy<sy+4){const d=Math.hypot(wx-sx,wy-sy+h/2);if(d<bd){bd=d;b=m}}}return b}
const near=(wx,wy,o,w,h)=>{const sx=ix(o.x,o.y),sy=iy(o.x,o.y);return wx>sx-w&&wx<sx+w&&wy>sy-h&&wy<sy+4};
const toWorld=(wx,wy)=>({x:clamp((wx/16+wy/8)/2,1,N-1),y:clamp((wy/8-wx/16)/2,1,N-1)});
cv.addEventListener('pointerdown',e=>{if(!run||P.dead)return;const{wx,wy}=worldAt(e);const m=pick(wx,wy);P.q=null;P.go=null;if(P.dig)digStop();
 if(m){P.tg=m;P.dest=null;P.path=null;return}P.tg=null;
 if(MAP!=='world'){const tn=mapNpcs().find(n=>near(wx,wy,n,9,18));if(tn){P.go={tn};goTo(tn.x+.6,tn.y+.6);return}}else{
 const npc=[[ALTAR,'altar',9,14],[BEAR,'shop',9,18],[PQN,'pq',9,18],[BOARD,'quest',9,18],[BELLK,'bell',12,30],[FORT,'fort',12,30]].find(([o,,w,h])=>near(wx,wy,o,w,h));if(npc){P.go=npc[1];goTo(npc[0].x+.6,npc[0].y+.6);return}}
 const sp=G.spots.find(s=>near(wx,wy,s,6,6));if(sp){P.go=sp;goTo(sp.x,sp.y);return}
 G.ptr=true;const p=toWorld(wx,wy);goTo(p.x,p.y)});
let mvT=0;cv.addEventListener('pointermove',e=>{if(G.ptr&&run&&!P.tg&&G.t-mvT>.15){mvT=G.t;const{wx,wy}=worldAt(e);const p=toWorld(wx,wy);goTo(p.x,p.y)}});addEventListener('pointerup',()=>G.ptr=false);
/* ---------- character slots ---------- */
let delArm=-1,CR=null;
function drawCreator(){$('slots').innerHTML=`<div class="creator"><h3 style="margin:0">สร้างตัวละคร · ช่อง ${CR.i+1}</h3><label class="small" for="crn">ชื่อ</label><input id="crn" maxlength="12" value="${esc(CR.name)}">${lookView(CR.look,'novice')}${lookEditor(CR.look,'novice')}<div class="row crgo"><button data-a="lkr">สุ่มหน้าตา</button><button class="ghost" data-cr="back">ยกเลิก</button><button data-cr="go">เริ่มผจญภัย</button></div><p class="small" style="margin:0">แก้ได้ทุกเมื่อในเกมที่ปุ่ม แต่งตัว (L) · ภาพชิ้นส่วนตอนนี้เป็นภาพชั่วคราว</p></div>`}
/* ---------- save export / import (text code) ---------- */
let IO=null;
function hash8(t){let h=2166136261>>>0;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(16).padStart(8,'0')}
function b64eSafe(t){const u=new TextEncoder().encode(t);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)}
function b64d(t){const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new TextDecoder().decode(u)}
function exportCode(o){const j=JSON.stringify(o);return 'PUFF1.'+b64eSafe(j)+'.'+hash8(j)}
function importCode(code){if(String(code||'').length>300000)return{err:'โค้ดยาวเกินไป ไม่ใช่เซฟตัวละครปกติ'};const m=String(code||'').replace(/\s+/g,'').match(/^PUFF1\.([A-Za-z0-9+/=]+)\.([0-9a-f]{8})$/);if(!m)return{err:'โค้ดไม่ถูกต้อง ต้องขึ้นต้นด้วย PUFF1.'};let j;try{j=b64d(m[1])}catch(e){return{err:'โค้ดเสีย ถอดรหัสไม่ได้'}}if(hash8(j)!==m[2])return{err:'โค้ดไม่ครบหรือถูกแก้ไข (ตรวจสอบไม่ผ่าน)'};let o;try{o=JSON.parse(j)}catch(e){return{err:'ข้อมูลในโค้ดเสีย'}}
 if(!o||typeof o!=='object'||!o.st||typeof o.st!=='object')return{err:'ไม่ใช่เซฟตัวละครของเกมนี้'};o=fixSlot(o);if(!o)return{err:'ข้อมูลตัวละครไม่ครบ'};if(o.look&&(o.look.rv||0)<3){o.look.art=1;o.look.rv=3}if(o.look&&(o.look.rv||0)<5){o.look.art=1;o.look.rv=5}return{o}}
function ioBox(){if(!IO)return'';if(IO.mode==='ex'){const s=SAVE.slots[IO.i];if(!s){IO=null;return''}return`<div class="iobox"><b>โค้ดเซฟของ ${esc(s.name)} (Lv ${s.lv})</b><p class="small">คัดลอกเก็บไว้ หรือส่งไปเครื่องอื่น แล้วกด "นำเข้าเซฟ" ในช่องว่าง</p><textarea id="iot" readonly rows="4">${esc(exportCode(s))}</textarea><div class="row"><button data-io="copy">คัดลอก</button><button class="ghost" data-io="close">ปิด</button></div>${IO.msg?`<p class="small">${esc(IO.msg)}</p>`:''}</div>`}
 return`<div class="iobox"><b>นำเข้าเซฟลงช่อง ${IO.i+1}</b><p class="small">วางโค้ดที่ขึ้นต้นด้วย PUFF1.</p><textarea id="iot" rows="4" placeholder="PUFF1....">${esc(IO.text||'')}</textarea><div class="row"><button data-io="do">นำเข้า</button><button class="ghost" data-io="close">ยกเลิก</button></div>${IO.msg?`<p class="small ioerr">${esc(IO.msg)}</p>`:''}</div>`}
function ioClick(b){const t=$('iot');if(b.dataset.x!=null){IO={mode:'ex',i:+b.dataset.x};drawSlots();const x=$('iot');if(x){x.focus();x.select()}return true}
 if(b.dataset.im!=null){IO={mode:'im',i:+b.dataset.im,text:''};drawSlots();const x=$('iot');if(x)x.focus();return true}
 const a=b.dataset.io;if(!a)return false;if(a==='close'){IO=null;drawSlots();return true}
 if(a==='copy'&&t){t.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}if(navigator.clipboard)navigator.clipboard.writeText(t.value).then(()=>{IO.msg='คัดลอกแล้ว';drawSlots()},()=>{});IO.msg=ok?'คัดลอกแล้ว':'กดค้างที่ช่องข้อความแล้วเลือกคัดลอก';drawSlots();return true}
 if(a==='do'&&t){IO.text=t.value;const r=importCode(t.value);if(r.err){IO.msg=r.err;drawSlots();return true}if(SAVE.slots[IO.i]){IO.msg='ช่องนี้มีตัวละครอยู่แล้ว';drawSlots();return true}SAVE.slots[IO.i]=r.o;if(!persist()){SAVE.slots[IO.i]=null;IO.msg='บันทึกไม่สำเร็จ (เซฟใหญ่เกินหรือพื้นที่เต็ม) ยังไม่ได้นำเข้า';drawSlots();return true}const nm=r.o.name;IO=null;SAVEMSG='นำเข้า '+nm+' เรียบร้อย';drawSlots();return true}
 return false}
function slotImg(s){try{return heroOf(s.job,s.eq&&s.eq.costume,s.look)[0].toDataURL()}catch(e){try{return heroOf('novice',null,null)[0].toDataURL()}catch(e2){return ''}}}
function drawSlots(){$('slots').innerHTML=(SAVEMSG?`<p class="savemsg">${esc(SAVEMSG)}</p>`:'')+(cloudLine()?`<p class="savemsg cl">${esc(cloudLine())}</p>`:'')+SAVE.slots.map((s,i)=>s?`<div class="slot"><img alt="" src="${slotImg(s)}"><b>${esc(s.name)}</b><span class="small">${esc((JOB[s.job]||JOB.novice).n)} · Lv ${s.lv}</span><button data-p="${i}">เล่น</button><button class="ghost" data-x="${i}">ส่งออกเซฟ</button><button class="del" data-d="${i}">${delArm===i?'กดอีกครั้งเพื่อลบถาวร':'ลบตัวละคร'}</button></div>`
 :`<div class="slot"><img alt="" src="${heroOf('novice')[0].toDataURL()}"><label class="small" for="nm${i}">ช่องว่าง ${i+1}</label><input id="nm${i}" maxlength="12" placeholder="ตั้งชื่อตัวละคร" value="${['ปุยฝ้าย','มาร์ชเมลโล','ขนมปัง'][i]}"><button data-n="${i}">สร้างตัวละคร</button><button class="ghost" data-im="${i}">นำเข้าเซฟ</button><select id="tj${i}" class="tsel">${T4JOBS().map(k=>`<option value="${k}">${esc(JOB[k].n)}</option>`).join('')}</select><button class="ghost" data-tc="${i}">ตัวทดสอบ Lv 130</button></div>`).join('')+ioBox()}
$('slots').addEventListener('input',e=>{if(CR&&e.target.id==='crn')CR.name=e.target.value;if(IO&&IO.mode==='im'&&e.target.id==='iot')IO.text=e.target.value});
$('slots').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(CR){if(b.dataset.a){applyLook(CR.look,b.dataset.a);drawCreator();const f=document.querySelector(`[data-a="${b.dataset.a}"]`);if(f)f.focus();return}if(b.dataset.cr==='back'){CR=null;drawSlots();return}if(b.dataset.cr==='go'){const nm=(CR.name||'').trim().slice(0,12)||'ปุยปุย',i=CR.i;SAVE.slots[i]=newChar(nm,CR.look);CR=null;persist();drawSlots();start(i)}return}
 if(ioClick(b))return;if(b.dataset.tc!=null){const i=+b.dataset.tc;SAVE.slots[i]=testChar('ทดสอบ130',$('tj'+i).value);persist();drawSlots();start(i);return}if(b.dataset.p!=null)start(+b.dataset.p);
 else if(b.dataset.n!=null){const i=+b.dataset.n,nm=($('nm'+i).value||'').trim().slice(0,12)||'ปุยปุย';CR={i,name:nm,look:randLook()};drawCreator()}
 else if(b.dataset.d!=null){const i=+b.dataset.d;if(delArm===i){SAVE.slots[i]=null;persist();delArm=-1}else delArm=i;drawSlots()}});
function start(i){if(CS.wait){CS.after=()=>start(i);return}if(typeof MAP!=='undefined'&&MAP!=='world'&&P)swapMap('world');slot=i;goalSeen=-1;try{$('frame').scrollIntoView({block:'nearest'})}catch(e){}initP(SAVE.slots[i]);if(P.map==='town'){P.map=undefined;swapMap('town');P.x=40.5;P.y=45.5}else if(P.map==='isle3'){P.map=undefined;swapMap('isle3');P.x=17.5;P.y=61.5}else if(P.map==='isle4'){P.map=undefined;swapMap('isle4');P.x=14.5;P.y=64.5}else if(P.map==='isle5'){P.map=undefined;swapMap('isle5');P.x=14.5;P.y=64.5}else if(P.map==='isle6'){P.map=undefined;swapMap('isle6');P.x=14.5;P.y=66.5}else if(P.map==='isle7'){P.map=undefined;swapMap('isle7');P.x=ANCH_I7.HOME.x;P.y=ANCH_I7.HOME.y}if(P.refNote){const[g,o]=P.refNote;delete P.refNote;setTimeout(()=>log(`ตีบวกสูงสุดตอนนี้คือ +${REFMAX} ของที่เกินถูกปรับเป็น +${REFMAX} และคืนเหรียญ ${g}G แร่ ${o}`),1200)}if(P.armNote){delete P.armNote;setTimeout(()=>{banner('ชุดเกราะแยกเป็น 3 ชิ้นแล้ว!',3);log('ชุดเกราะเดิมกลายเป็น เสื้อ และได้ หมวก + กางเกง ฟรี · ตีบวกได้ทุกชิ้น');save()},800)}$('pick').hidden=true;$('hud').hidden=false;buildSkills();run=true;closePanel();G.cam.x=ix(P.x,P.y)-W/2;G.cam.y=iy(P.x,P.y)-H/2;
 for(const m of mons)if(m.temp)m.dead=true;G.dung=null;G.pq=null;G.ch=null;G.secret=null;G.cardFx=null;G.swarm=null;allies=[];G.cry=null;spawnPals();
 banner('ยินดีต้อนรับ '+P.name,2);tips([TOUCH?'แตะมอนเพื่อตีอัตโนมัติ · ปุ่มออโต้ล่า · ปุ่มกลิ้งหลบวงแดง':'คลิกมอนเพื่อตีอัตโนมัติ · Z ออโต้ล่า · Space กลิ้งหลบวงแดง'].concat(P.lv===1?['คุณหมีขายยาอยู่ข้าง ๆ · จุดวิบวับกด F ขุดได้']:[]))}
/* ---------- boot ---------- */
loadSave();spawnPacks();upSpots();drawSlots();cloudInit();
let last=performance.now(),saveT=0;
function loop(now){const raw=Math.max(0,Math.min(.05,(now-last)/1000));last=now;
 if(run){let dt=raw;if(G.hs>0){G.hs-=raw;dt=raw*.15}else if(G.slowT>0){G.slowT-=raw;dt=raw*.35}update(dt);render(raw);hudT-=raw;if(hudT<=0){hudT=.08;hud()}saveT+=raw;if(saveT>10){saveT=0;save()}}
 else{if(!P)P={x:14,y:14,dead:true,walk:0,face:1,sc:1};G.t+=raw;P.x=16+Math.sin(G.t*.1)*5;P.y=16+Math.cos(G.t*.1)*5;render(raw)}
 requestAnimationFrame(loop)}
requestAnimationFrame(loop);
/* ---------- virtual joystick ---------- */
const JOY={on:false,x:0,y:0,id:null};
(()=>{const j=$('joy');if(!j)return;const kn=j.firstElementChild;
 const upd=e=>{const r=j.getBoundingClientRect(),R0=r.width/2;let dx=e.clientX-r.left-R0,dy=e.clientY-r.top-R0;const d=Math.hypot(dx,dy),mx=R0*.7;if(d>mx){dx*=mx/d;dy*=mx/d}kn.style.transform=`translate(${dx}px,${dy}px)`;const m=Math.hypot(dx,dy)/mx;JOY.x=m<.18?0:dx/mx;JOY.y=m<.18?0:dy/mx};
 const end=e=>{if(e.pointerId!==JOY.id)return;JOY.on=false;JOY.x=JOY.y=0;JOY.id=null;kn.style.transform='';j.classList.remove('on')};
 j.addEventListener('pointerdown',e=>{if(!run)return;e.preventDefault();e.stopPropagation();JOY.on=true;JOY.id=e.pointerId;j.setPointerCapture(e.pointerId);j.classList.add('on');if(P.dig)digStop();upd(e)});
 j.addEventListener('pointermove',e=>{if(e.pointerId===JOY.id)upd(e)});j.addEventListener('pointerup',end);j.addEventListener('pointercancel',end);
 addEventListener('blur',()=>{JOY.on=false;JOY.x=JOY.y=0;kn.style.transform='';j.classList.remove('on')})})();

{const zb=(id,d)=>{const b=$(id);if(b)b.addEventListener('click',e=>{e.stopPropagation();setZoom(ZOOM+d)})};zb('zIn',.25);zb('zOut',-.25);
cv.addEventListener('wheel',e=>{if(!run)return;e.preventDefault();setZoom(ZOOM*(e.deltaY<0?1.1:1/1.1))},{passive:false});
const pts=new Map();let pd0=0,pz0=1;cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const[a,b]=[...pts.values()];pd0=Math.hypot(a[0]-b[0],a[1]-b[1]);pz0=ZOOM;G.ptr=false;P&&(P.dest=null)}},true);
cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2&&pd0>20){const[a,b]=[...pts.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);setZoom(pz0*d/pd0)}});
const pu=e=>{pts.delete(e.pointerId);if(pts.size<2)pd0=0};cv.addEventListener('pointerup',pu);cv.addEventListener('pointercancel',pu);addEventListener('keydown',e=>{if(!run||e.target.closest&&e.target.closest('input,textarea'))return;if(e.key==='='||e.key==='+')setZoom(ZOOM+.25);else if(e.key==='-')setZoom(ZOOM-.25)})}
{const a=$('lgTH'),b=$('lgEN');if(a&&b){(LANG==='en'?b:a).classList.add('on');a.onclick=()=>{if(LANG!=='th')setLang('th')};b.onclick=()=>{if(LANG!=='en')setLang('en')}}}
addEventListener('beforeunload',()=>{if(run)save()});
}
