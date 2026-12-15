/* ---------- boss sets, auras, activity hub (v4.01) ---------- */
const SETS={brumble:{n:'ชุดพุ่มป่า',boss:'บรัมเบิ้ล',lv:10,tier:1,col:'#8dff9a',b2:{'hp%':6},d2:'HP +6%',d4:'นอกการต่อสู้ฟื้น HP 1%/วิ',aura:'ใบไม้ลอย'},
 thornqueen:{n:'ชุดกุหลาบหนาม',boss:'ราชินีหนาม',lv:40,tier:3,col:'#ff6f9a',b2:{reflP:5},d2:'สะท้อนดาเมจ 5%',d4:'ตีโดนมีโอกาส 25% ติดหนาม (ดาเมจเพิ่ม 30% ใน 2 วิ)',aura:'กลีบกุหลาบ'}};
const SETP=['hat','top','bot','cloak'],SETPN={hat:'หมวก',top:'เสื้อ',bot:'กางเกง',cloak:'ผ้าคลุม'},SET_RATE=1/20,SET_PITY=40;
function setCnt(s){if(!P||!P.eq)return 0;let n=0;for(const k of SETP){const it=P.eq[k];if(it&&it.set===s)n++}return n}
function setB(B){for(const s in SETS)if(setCnt(s)>=2)addE(B,SETS[s].b2)}
function setTxt(it){const S=SETS[it.set];if(!S)return'';const n=P?setCnt(it.set):0;return` · ${S.n} (${n}/4) · 2 ชิ้น: ${S.d2} · 4 ชิ้น: ${S.d4}`}
function mkSetPiece(s,k){const S=SETS[s],it=makeGear(S.tier,2,k);it.set=s;it.n=SETPN[k]+S.n.replace('ชุด','');return arcRoll(it,.0025)}
function setOwned(s){const o=new Set();if(!P||!P.eq)return o;for(const it of[...P.inv,...SETP.map(k=>P.eq[k])])if(it&&it.set===s)o.add(it.k);return o}
function setDrop(s){if(!SETS[s])return;P.setPity=P.setPity||{};const n=(P.setPity[s]||0)+1;P.setPity[s]=n;let k=null;for(const q of SETP)if(!k&&R()<SET_RATE)k=q;
 const own=setOwned(s);if(n>=SET_PITY&&(!k||own.has(k))){const miss=SETP.filter(q=>!own.has(q));k=pickOne(miss.length?miss:SETP)}if(!k)return;if(!own.has(k)||n>=SET_PITY)P.setPity[s]=0;const it=mkSetPiece(s,k);
 if(P.inv.length<40){P.inv.push(it);gearGot(it)}else dropAt(P,'gear',0,it);banner('ได้ชิ้นส่วน'+SETS[s].n+'! '+it.n,2.6);log('ชิ้นส่วนเซต: '+it.n+' ('+setOwned(s).size+'/4 ชิ้นที่มี)');burst(P,SETS[s].col,24)}
function auraNow(){if(!P)return null;if(P.aura==='none')return null;if(P.aura&&(P.auras||[]).includes(P.aura))return P.aura;for(const s in SETS)if(setCnt(s)>=4)return s;return null}
function setTick(dt){if(!P||P.dead||!P.eq)return;P.auras=P.auras||[];for(const s in SETS)if(setCnt(s)>=4&&!P.auras.includes(s)){P.auras.push(s);banner('ปลดออร่า '+SETS[s].aura+'!',2.4);log('ออร่า '+SETS[s].aura+' เลือกใส่ได้ตลอดในกระเป๋า > แต่งตัว');save()}
 if(setCnt('brumble')>=4&&G.t-(P.lastCombat||0)>3&&P.hp<P.mhp)P.hp=Math.min(P.mhp,P.hp+P.mhp*.01*dt);
 for(const m of mons){const t=m.thornD;if(!t||m.dead)continue;t.t-=dt;t.a+=dt;if(t.a>=.5){t.a-=.5;hurt(m,Math.max(1,Math.round(t.d/4)),{thorn:1});txt(m,'หนาม','#ff6f9a')}if(t.t<=0)m.thornD=null}}
const THORN_F=.3;function setOnHit(m,x,o){if((o.src&&o.src!=='__me')||o.thorn||m.dead||setCnt('thornqueen')<4||R()>=.25)return;const q=m.thornD;m.thornD={d:x*THORN_F+(q?q.d*q.t/2:0),t:2,a:q?q.a:0}}
const AURAP=[];function setDraw(){const a=auraNow();if(!a||P.dead)return;const S=SETS[a];if(AURAP.length<14&&R()<.4)AURAP.push({x:(R()-.5)*1.6,y:(R()-.5)*1.6,h:0,v:.5+R()*.6,l:1.6});
 const sx=SX(P.x,P.y),sy=SY(P.x,P.y);cx.fillStyle=S.col;for(let i=AURAP.length-1;i>=0;i--){const p=AURAP[i];p.l-=1/60;p.h+=p.v;if(p.l<=0){AURAP.splice(i,1);continue}cx.globalAlpha=Math.min(1,p.l);const px=Math.round(sx+(p.x-p.y)*12+Math.sin(G.t*2+i)*3),py=Math.round(sy+(p.x+p.y)*5-8-p.h*(a==='brumble'?.6:-.3)-(a==='brumble'?0:24));cx.fillRect(px,py,a==='brumble'?3:2,2)}cx.globalAlpha=1}
function auraHTML(){const u=P.auras||[];return`<div class="li"><div><b>ออร่า</b> <span class="small">ปลดจากชุดเซตบอสครบ 4 ชิ้น ใส่ได้ตลอดแม้ถอดชุด ไม่มีสเตตัส</span></div></div><div class="mods">`+[['','อัตโนมัติ (ตามชุดที่ใส่)'],['none','ไม่ใส่'],...u.map(s=>[s,SETS[s].aura])].map(([v,n])=>`<button data-a="aura:${v||'auto'}" class="${(P.aura||'')===v?'cur':''}">${(P.aura||'')===v?'✓ ':''}${esc(n)}</button>`).join('')+`</div>`+(u.length?'':'<p class="small">ยังไม่มีออร่า</p>')}
function actHTML(){const card=(ic,n,d,lv,soon)=>`<div class="li"><div><b>${ic} ${n}</b> <span class="small">${d}</span></div><div class="bt"><button disabled>${P.lv<lv?'ปลด Lv '+lv:soon?'เร็ว ๆ นี้':'เปิดแล้ว'}</button></div></div>`;
 const sets=Object.entries(SETS).map(([s,S])=>{const o=setOwned(s).size,pt=(P.setPity||{})[s]||0;return`<div class="li"><div><b>👑 ${S.boss} · ${S.n}</b> <span class="small">Lv ${S.lv} · มีแล้ว ${o}/4 ชิ้น · การันตีอีก ${SET_PITY-pt} รอบ<br>2 ชิ้น: ${S.d2} · 4 ชิ้น: ${S.d4} + ออร่า${S.aura}</span></div></div>`}).join('');
 return H3('กิจกรรม')+'<p class="small" style="margin:0 0 6px">โหมดท้าทาย เริ่มได้ทุกที่นอกเมือง · วาร์ปเข้าด่านของตัวเอง จบแล้วกลับที่เดิม</p>'+chHubHTML()+'<h4 style="margin:10px 0 4px">ชุดเซตบอส (ดรอป 1/20 ต่อชิ้น การันตีทุก 40 รอบ)</h4>'+sets}
