/* ---------- guide (คู่มือ) tabs inside the book panel ---------- */
const GDT=[['mon','สมุดมอน'],['ctl','วิธีเล่น'],['el','ธาตุ'],['pet','สัตว์เลี้ยง'],['job','อาชีพ']];
function guideTabs(){const c=pTab.book||'mon';return`<div class="tabs">${GDT.map(([k,n])=>`<button data-a="tab:book:${k}" class="${c===k?'cur':''}">${n}</button>`).join('')}</div>`}
function guideHTML(t){const li=(a,b)=>`<div class="li"><div><b>${a}</b> <span class="small">${b}</span></div></div>`,en=k=>`<b style="background:${EL[k].c};color:#3b2418;padding:0 6px;border-radius:6px">${EL[k].n}</b>`;
 if(t==='ctl')return H3('วิธีเล่น')+li('ต่อสู้','คลิกหรือแตะมอนเพื่อตีอัตโนมัติ · 1–6 ใช้สกิล · Space/Shift หรือปุ่มกลิ้ง = กลิ้งหลบวงแดง · Tab หาเป้า · Z ออโต้ล่า · Q ดื่มยา')
  +li('เมนู','C สเตตัส · K สกิล · I กระเป๋า/แต่งตัว/สัตว์เลี้ยง · B คู่มือ · M วาร์ป · P เพื่อน AI · J เควสต์และเส้นทาง · V กิจกรรม · Y ไพ่ทาโรต์')
  +li('ในหมู่บ้าน','คุณหมี: ร้านค้า ตีบวก สุ่มออปชัน · บอร์ดเควสต์ข้างหมู่บ้าน · ประตูม่วง: ปาร์ตี้เควสต์ (Lv 8+)')
  +li('ทั่วแผนที่','จุดวิบวับบนพื้นกด F เพื่อขุด · F คุยกับ NPC · G จับสัตว์ · บอสโลกเกิดที่ลานเมฆตามเวลา')
  +li('วงแดง','มอนจะขึ้นวงแดงก่อนใช้ท่า หลบทันตอนวงใกล้ระเบิด = เฉียด! ATK +30%');
 if(t==='el'){const w=['fire','wind','earth','water'];const cmb=(goalList().find(g=>g.lv===12&&/คอมโบ/.test(g.n))||{}).d||'';
  return H3('ธาตุ แพ้ทางชนะทาง')+`<p class="small" style="margin:0 0 6px">ตีธาตุที่ชนะทาง ดาเมจ ×1.5 · ตีธาตุที่แพ้ทาง ×0.75 · ธาตุเดียวกัน ×0.5 · ไร้ธาตุ ×1</p>`
  +w.map(k=>li('',en(k)+' ชนะ '+en(BEAT[k])+' · แพ้ '+en(w.find(x=>BEAT[x]===k)))).join('')
  +li('',en('holy')+' กับ '+en('dark')+' ตีกันแรง ×1.75 ทั้งสองฝั่ง')
  +(cmb?`<p class="small" style="margin:8px 0 0"><b>คอมโบธาตุ (Lv 12+)</b> ${esc(cmb)}</p>`:'')}
 if(t==='pet'){const r0=petReq({stg:0,t:'jelly'}),r1=petReq({stg:1,t:'jelly'});
  return H3('สัตว์เลี้ยง')+`<p class="small" style="margin:0 0 6px">ตีมอนให้เลือดน้อย แล้วกด G โยนขนมจับ (ยิ่งเลือดน้อยยิ่งติดง่าย) · พาออกล่าและป้อนอาหารให้ผูกพันขึ้น · เรียกออกมาที่ I › สัตว์เลี้ยง</p>`
  +li('วิวัฒนาการขั้น 1','Lv '+r0.lv+' · ผูกพัน '+r0.aff+' · ขนม '+r0.candy+' · ทอง '+r0.g+'+')
  +li('วิวัฒนาการขั้น 2','Lv '+r1.lv+' · ผูกพัน '+r1.aff+' · ขนม '+r1.candy+' · หินวิวัฒน์ '+r1.ev+' (ดรอปจากหัวโจกและบอสดันเจี้ยน) · ทอง '+r1.g+'+ · ปลดสกิลพิเศษ')
  +Object.keys(PETB).map(k=>li(esc(MT[k].n),Object.entries(PETB[k]).map(([a,v])=>OPTN[a]+' +'+v+(a.endsWith('%')||a==='crit'?'%':'')).join(' · ')+(PETSK[k]?' · สกิลร่างสุดท้าย: '+esc(PETSK[k][1]):''))).join('')}
 if(t==='job')return H3('อาชีพ')+li('เปลี่ยนอาชีพ','ขั้น 1 ที่ Lv '+JOBLV[0]+' · ขั้น 2 ที่ Lv '+JOBLV[1]+' (ปราบราชินีหนามก่อน) · ขั้น 3 ที่ Lv '+JOBLV[2]+' (บททดสอบเงา)')
  +li('5 สาย','นักดาบ (แท็งก์ ตีใกล้) · นักเวท (เวทธาตุ ตีไกล) · นักธนู (ตีไกล คริ) · นักย่อง (เร็ว คริแรง) · ผู้ศรัทธา (ฮีล บัฟ แสง)')
  +li('สเตตัส','STR ตีกายภาพ · AGI ความเร็วตี/หลบ · VIT เลือด/ป้องกัน · INT เวท/SP · DEX แม่นยำ/ร่าย · LUK คริ/ดรอป');
 return''}

/* bulk salvage filter: rarity × material tier */
const SALVF={r:[1,0,0,0,0,0,0,0],t:Array(21).fill(1)};
const salvPick=it=>SALVF.r[it.rar]&&SALVF.t[it.tier]&&!it.ref&&!it.set&&!(it.cards&&it.cards.length);
function salvBulkHTML(){const RC=['#e8dcc8','#7ab8ff','#d7a8ff','#ffb84a','#5ee08a','#ff5a5a','#ff8fd0','#ff7ad9'],n=P.inv.filter(salvPick).length,hi=0;
 const chip=(g,i,lab,col)=>`<button data-a="salvf:${g}:${i}" class="${SALVF[g][i]?'cur':''}" style="min-height:30px;padding:3px 9px;${col?'border-left:6px solid '+col:''}">${SALVF[g][i]?'✓ ':''}${lab}</button>`;
 return`<div class="li" style="display:block"><div class="small">ย่อยของได้แร่ (ใช้ตีบวก) และของหายากขึ้นไปได้หินเวท (ใช้สุ่มออปชัน) · มีแร่ ${P.ore} · หินเวท ${P.mstone}</div>
 <div class="small" style="margin-top:4px">เลือกระดับความหายากที่จะย่อย:</div><div class="mods">${RARN.map((r,i)=>i<4||P.inv.some(x=>x.rar===i)?chip('r',i,r,RC[i]):'').join('')}</div>
 <div class="small" style="margin-top:4px">เลือกวัสดุ:</div><div class="mods">${TIERN.map((r,i)=>i<4||P.inv.some(x=>x.tier===i)?chip('t',i,r):'').join('')}</div>
 <div class="small" style="margin-top:4px">ของที่ตีบวก ใส่การ์ด หรือเป็นชิ้นเซ็ต จะไม่ถูกย่อย</div>
 <div class="bt" style="margin-top:4px"><button data-a="salvc" ${n?'':'disabled'}>${salvArm==='bulk'?'กดอีกครั้งเพื่อยืนยัน ('+n+' ชิ้น)':'ย่อยที่เลือก ('+n+' ชิ้น)'}</button></div></div>`}

/* ---------- warp destinations: data-driven registry (new islands just push here) ---------- */
const DESTS=[
 {id:'town',ic:'⛲',n:'เมืองโคมเมฆ',d:'เมืองหลัก รวมทุกบริการ',lv:()=>TOWN_LV,map:'town',go:()=>enterTown(),col:'#ffcf7a'},
 {id:'isle3',ic:'🌹',n:'เกาะกุหลาบหลับ',d:'Lv 31–45 · วงกต · ปราสาทราชินีหนาม',lv:()=>I3LV,map:'isle3',go:()=>i3Go(),col:'#ff9fbf'},
 {id:'isle4',ic:'❄️',n:'เหมืองคริสตัลหิมะ',d:'Lv 46–60 · หมู่บ้านนักขุด · ยอดเขาลมหนาว',lv:()=>I4LV,map:'isle4',go:()=>r4Go(),col:'#9fdcff'}];
const WARPLV=[1,1,7,13,20,19,12,26],WARPIC=['🏡','☁️','🍄','🌼','👑','💎','🕯️','🔔'];
function warpHTMLOld(){if(G.pq)return'<p>วาร์ปไม่ได้ระหว่างเควสต์ปาร์ตี้</p>';const here=MAP==='castle'?'isle3':MAP;
 const card=(ic,n,d,lv,on,act,col,extra)=>{const lock=P.lv<lv;return`<button class="wcard${on?' here':''}${lock?' lock':''}" ${lock||on?'disabled':''} data-a="${act}" style="--wc:${col||'#ffe7b0'}"><span class="wic">${lock?'🔒':ic}</span><span class="wtx"><b>${esc(n)}</b><span class="small">${on?'📍 คุณอยู่ที่นี่':lock?'ปลดที่ Lv '+lv:esc(d)}</span>${extra||''}</span></button>`};
 let h='<h4 class="skh">🏝️ เกาะและเมือง</h4><div class="wgrid">'+card('🌥️','เกาะปุยฝ้าย','เกาะแรก · ทุ่งฟาร์ม Lv 1–30',1,here==='world',MAP==='world'?'':'warp:0','#c8f0a0')+DESTS.map(d=>card(d.ic,d.n,d.d,d.lv(),here===d.map,'wgo:'+d.id,d.col)).join('')+'</div>';
 h+='<h4 class="skh">🗺️ จุดวาร์ปบนเกาะปุยฝ้าย</h4><div class="wgrid">'+WARPS.map((w,i)=>card(WARPIC[i]||'📍',w.n.replace(/\s*\(.*\)/,''),(ZN.find(z=>z.startsWith(w.n.replace(/\s*\(.*\)/,'')))||w.n).split(' · ')[1]||w.n,1,false,'warp:'+i,null,i===4&&G.wb.boss?'<span class="small" style="color:#e0306a">👑 บอสโลกอยู่ตอนนี้!</span>':'')).join('')+'</div>';
 return h}
function destUnlockCheck(){palUpCheck();if(G.panel==='warp'&&typeof drawPanel==='function')later(.1,()=>{if(G.panel==='warp')drawPanel()});for(const d of DESTS)if(P.lv===d.lv()){later(2.2,()=>banner(d.ic+' ปลดล็อก '+d.n+'!',3));log('ไปได้แล้ว: '+d.n+' · เปิดเมนู > วาร์ป');if(typeof chime==='function')chime()}}
