/* ---------- v4.53 endgame 1: boss points + crafter, test character ---------- */
const BPV={field:3,dungeon:3,world:3,pq:3,hard:6,bex:8,tower:8,weekly:20};
function bpAdd(n,why){if(!P||!n)return;P.bp=(P.bp||0)+n;txt(P,'+'+n+' แต้มบอส','#ffb35c');if(why)log('แต้มบอส +'+n+' ('+why+') · มี '+P.bp)}
const _kill1=kill;kill=function(m){const was=m.dead,ch=G.ch;const r=_kill1.apply(this,arguments);try{if(!was&&m.boss&&!m.pqb&&m.boss!=='pq'&&m.boss!=='trial'){if(m.hard)bpAdd(m.hhalf?Math.round(BPV.hard/2):BPV.hard,'โหมดยาก');else if(ch){const k=ch.bk?'bex':'tower';bpAdd(BPV[k],k==='bex'?'บอส EX':'บอสหอคอย')}else if(m.boss==='world'){if(m.cont&&m.cont.__me>0)bpAdd(BPV.world,'บอสโลก')}else if(BPV[m.boss])bpAdd(BPV[m.boss],'บอส')}}catch(e){}return r};
const _pqWin1=pqWin;pqWin=function(m){const q=G.pq,st=q&&q.stage,ri=q&&q.ri;const r=_pqWin1.apply(this,arguments);if(G.pq&&G.pq.stage===4&&st!==4)bpAdd(BPV.pq,'เควสต์ปาร์ตี้');return r};
/* crafter */
const CRAFT=[
 {k:'ore',n:'แร่ ×30',ic:'⛏️',c:6,f:()=>{P.ore+=30}},
 {k:'ms',n:'หินเวท ×3',ic:'💎',c:8,f:()=>{P.mstone+=3}},
 {k:'scroll',n:'คัมภีร์กันพัง ×1',ic:'📜',c:10,f:()=>{P.scroll+=1}},
 {k:'evst',n:'หินวิวัฒน์ ×1',ic:'🥚',c:15,f:()=>{P.evst=(P.evst||0)+1}},
 {k:'star',n:'แร่ดาว ×1 (ตีบวก +11 ขึ้นไป)',ic:'⭐',c:20,f:()=>{P.star=(P.star||0)+1}}];
const SETCOST=60,CARDBOX=300;
const bossCards=()=>Object.keys(CARD).filter(k=>MT[k]&&MT[k].boss);
function craftPanel(){const bp=P.bp||0;let h=H3('ช่างคราฟต์ · แลกแต้มบอส')+`<div class="cdsum"><b style="font-size:18px">${bp}</b> แต้มบอส<div class="small">ได้จากล้มบอส: บอสพื้นที่/ดันเจี้ยน/บอสโลก/เควสต์ปาร์ตี้ +3 · บอส EX และหอคอย +8 · โหมดยาก +6 · บอสประจำสัปดาห์ +20 · แต้มไม่หมดอายุ</div></div>`;
 h+='<h4 class="skh">🛡️ ชิ้นเซตบอส (เลือกชิ้นได้) · '+SETCOST+' แต้ม · ชุดโหมดยาก '+SETCOST*2+' แต้ม</h4><div class="cdgrid">'+Object.entries(SETS).filter(([s,S])=>P.lv>=S.lv-5).map(([s,S])=>{const own=setOwned(s);return`<div class="cdc"><div class="cdp" style="background:${S.col}33"><span style="color:${S.col}">★</span></div><div class="cdb"><b>${esc(S.n)}</b> <span class="small">บอส ${esc(S.boss)} · Lv ${S.lv}</span><div class="small">2 ชิ้น: ${esc(S.d2)} · 4 ชิ้น: ${esc(S.d4)}</div><div class="bt">${SETP.map(k=>`<button data-a="cft:set:${s}.${k}" ${bp<setCost(s)?'disabled':''}>${own.has(k)?'✓ ':''}${SETPN[k]}</button>`).join('')}</div></div></div>`}).join('')+'</div>';
 h+='<h4 class="skh">📦 วัสดุ</h4><div class="cdgrid">'+CRAFT.map(o=>`<div class="cdc"><div class="cdp"><span>${o.ic}</span></div><div class="cdb"><b>${o.n}</b><div class="small">${o.c} แต้ม</div><div class="bt"><button data-a="cft:mat:${o.k}" ${bp<o.c?'disabled':''}>แลก</button></div></div></div>`).join('')+`<div class="cdc off"><div class="cdp"><span>⭐</span></div><div class="cdb"><b>แร่ดาว</b><div class="small">มาพร้อมตีบวก +15 (เร็วๆ นี้)</div></div></div></div>`;
 h+='<h4 class="skh">🃏 กล่องเลือกการ์ดบอส · '+CARDBOX+' แต้ม</h4><div class="cdgrid">'+bossCards().map(k=>`<div class="cdc cdboss"><div class="cdp">${cardPic(k)?`<img src="${cardPic(k)}" alt="">`:'<span>?</span>'}</div><div class="cdb"><b>การ์ด${esc(MT[k].n)}</b><div class="cde">${esc(CARD[k].d)}</div><div class="bt"><button data-a="cft:card:${k}" ${bp<CARDBOX?'disabled':''}>เลือกใบนี้</button></div></div></div>`).join('')+'</div>';
 return h}
function craftBuy(kind,v){const bp=P.bp||0;
 if(kind==='set'){const[s,k]=String(v).split('.');if(!SETS[s]||!SETP.includes(k)||bp<setCost(s))return;if(P.inv.length>=40){log('กระเป๋าเต็ม');return}P.bp-=setCost(s);const it=mkSetPiece(s,k);P.inv.push(it);gearGot(it);banner('คราฟต์ '+it.n,2);log('แลก '+it.n+' (−'+setCost(s)+' แต้มบอส)')}
 else if(kind==='mat'){const o=CRAFT.find(x=>x.k===v);if(!o||bp<o.c)return;P.bp-=o.c;o.f();log('แลก '+o.n+' (−'+o.c+' แต้มบอส)')}
 else if(kind==='card'){if(!bossCards().includes(v)||bp<CARDBOX)return;P.bp-=CARDBOX;P.cards.push(v);banner('ได้การ์ด'+MT[v].n+'!',2);log('แลกการ์ด'+MT[v].n+' (−'+CARDBOX+' แต้มบอส)')}
 burst(P,'#ffb35c',10);save()}
/* test character (Lv130, T4, full gear) */
const T4JOBS=()=>Object.keys(JOB).filter(k=>JOB[k].t===4);
function testChar(name,job){const o=newChar(name||'ทดสอบ130');o.lv=130;o.job=JOB[job]&&JOB[job].t===4?job:T4JOBS()[0];o.gold=5e6;o.ore=500;o.mstone=60;o.scroll=20;o.bp=900;o.pts=(o.pts||0)+5*129;o.gates=GATES.map(g=>g.k);o.tour=9;o.spv=SPV;o.testKit=1;o.skl={};for(const j of jobPath(o.job))for(const s of JOB[j].sk||[])o.skl[s]=1;return o}
function testKitApply(){if(!P||!P.testKit)return;delete P.testKit;const tier=gTier(P.lv);for(const k of GSL){if(k==='costume')continue;const it=makeGear(tier,3,k);it.ref=7;P.eq[k]=it}try{autoStat()}catch(e){}try{autoSkill()}catch(e){}try{trAuto()}catch(e){}const t=TR();t.on=true;t.fool=Math.max(t.fool,5);derive();P.hp=P.mhp;P.sp=P.msp;save();log('ตัวทดสอบ: Lv 130 · อุปกรณ์ทั้งชุด +7 · ทอง 5M · แต้มบอส 900')}
const _initP2=initP;initP=function(d){const r=_initP2.apply(this,arguments);testKitApply();return r};
