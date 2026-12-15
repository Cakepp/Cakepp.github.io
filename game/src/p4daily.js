/* ---------- v4.54 endgame 2: daily / weekly quests + weekly rotating boss ---------- */
const DQ_LV=30,WB_LV=100;
const DQP=[{k:'kill',n:'ล้มมอนเลเวลใกล้ตัว (±10)',need:500},{k:'fboss',n:'ล้มบอสพื้นที่',need:2},{k:'pq',n:'ทำเควสต์ปาร์ตี้ให้จบ',need:2},{k:'refine',n:'ตีบวกอุปกรณ์',need:3},{k:'ch',n:'ล้มบอส EX หรือบอสหอคอย',need:2},{k:'dung',n:'ล้มบอสดันเจี้ยน',need:2}];
const WQP=[{k:'kill',n:'ล้มมอนเลเวลใกล้ตัว (±10)',need:1500},{k:'pq',n:'ทำเควสต์ปาร์ตี้ให้จบ',need:5},{k:'fboss',n:'ล้มบอสพื้นที่',need:7},{k:'refine',n:'ตีบวกอุปกรณ์',need:10},{k:'wboss',n:'ล้มบอสประจำสัปดาห์',need:1}];
const WTRAIT=[{k:'armor',n:'เกราะหนา',d:'ดาเมจกายภาพ −30% (สายเวทได้เปรียบ)'},{k:'mres',n:'ต้านเวท',d:'ดาเมจเวท −30% (สายกายภาพได้เปรียบ)'},{k:'agile',n:'ว่องไว',d:'หลบการโจมตีระยะไกล 20%'},{k:'fly',n:'บินได้',d:'หลบการโจมตีระยะประชิด 30%'}];
const WBOSS=['brumble','kiteking','cloudcat','gardener'];
function resetBase(){return new Date(Date.now()-5*3600e3)}/* day starts 05:00 local */
function dayKey(){const d=resetBase();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function weekIdx(){const d=resetBase();const mon=new Date(d.getFullYear(),d.getMonth(),d.getDate()-((d.getDay()+6)%7));return Math.round(mon.getTime()/864e5/7)}
function weekKey(){return 'w'+weekIdx()}
function wbNow(){const i=weekIdx();return{b:WBOSS[((i%WBOSS.length)+WBOSS.length)%WBOSS.length],tr:WTRAIT[(((i*3+1)%WTRAIT.length)+WTRAIT.length)%WTRAIT.length]}}
function pick3(pool,n){const a=pool.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n).map(q=>({k:q.k,n:q.n,need:q.need,got:0}))}
function dqEnsure(){if(!P)return;const dk=dayKey(),wk=weekKey();if(!P.dq||P.dq.d!==dk)P.dq={d:dk,q:pick3(DQP,4),c:0};if(!P.wq||P.wq.w!==wk)P.wq={w:wk,q:WQP.map(q=>({k:q.k,n:q.n,need:q.need,got:0})),c:0,wb:0}}
function dqProg(k,n=1){if(!P||P.lv<DQ_LV)return;dqEnsure();let done=false;for(const set of[P.dq,P.wq])for(const q of set.q)if(q.k===k&&q.got<q.need){q.got=Math.min(q.need,q.got+n);if(q.got>=q.need){done=true;txt(P,'ภารกิจสำเร็จ: '+q.n,'#9dff8a')}}if(done){log('ภารกิจสำเร็จ! ไปรับรางวัลที่ กิจกรรม (V)');save()}}
const dqAll=s=>s&&s.q.every(q=>q.got>=q.need);
function dqClaim(w){dqEnsure();const s=w==='w'?P.wq:P.dq;if(!dqAll(s)||s.c)return;s.c=1;const L=P.lv;
 if(w==='w'){const g=L*1500;P.gold+=g;P.mstone+=5;P.ore+=50;P.star=(P.star||0)+5;const it=arcRoll(makeGear(gTier(L),3),.1);if(P.inv.length<40){P.inv.push(it);gearGot(it)}else dropAt(P,'gear',0,it);bpAdd(10,'กล่องประจำสัปดาห์');banner('เปิดกล่องประจำสัปดาห์!',2.4);log('รางวัลรายสัปดาห์: '+fmt(g)+' ทอง · หินเวท 5 · แร่ 50 · '+it.n)}
 else{const g=L*200;P.gold+=g;P.ore+=10;bpAdd(5,'ภารกิจรายวัน');banner('ภารกิจรายวันครบ!',2);log('รางวัลรายวัน: '+fmt(g)+' ทอง · แร่ 10 · แต้มบอส 5')}
 burst(P,'#ffd84a',16);save()}
function untilTxt(ms){const h=Math.floor(ms/3600e3),m=Math.floor(ms%3600e3/60e3);return h>=24?Math.floor(h/24)+' วัน '+(h%24)+' ชม.':h+' ชม. '+m+' นาที'}
function nextReset(week){const d=resetBase();const n=new Date(d.getFullYear(),d.getMonth(),d.getDate()+(week?7-((d.getDay()+6)%7):1));return n.getTime()-d.getTime()}
function dailyHTML(){if(P.lv<DQ_LV)return`<div class="cdsum small">ภารกิจรายวัน/รายสัปดาห์ ปลดที่ Lv ${DQ_LV}</div>`;dqEnsure();
 const row=q=>`<div class="dqr${q.got>=q.need?' ok':''}"><span>${q.got>=q.need?'✓':'○'} ${esc(q.n)}</span><b>${fmt(q.got)}/${fmt(q.need)}</b></div>`;
 const box=(t,s,w,rw)=>`<div class="dqbox"><div class="dqh"><b>${t}</b><span class="small">รีเซ็ตใน ${untilTxt(nextReset(w==='w'))}</span></div>${s.q.map(row).join('')}<div class="dqf"><span class="small">${rw}</span><button data-a="dqc:${w}" ${dqAll(s)&&!s.c?'':'disabled'}>${s.c?'รับแล้ว':'รับรางวัล'}</button></div></div>`;
 const wb=wbNow(),won=P.wq.wb===1;
 return`<div class="dqwrap">${box('📅 ภารกิจรายวัน',P.dq,'d','ครบ 4 ได้ ทอง · แร่ · แต้มบอส 5')}${box('🗓️ ภารกิจรายสัปดาห์',P.wq,'w','ครบ 5 ได้กล่อง: ทอง · หินเวท · แร่ · อุปกรณ์ (มีโอกาสอาร์คานา) · แต้มบอส 10')}</div>`+
  `<div class="chcard wkb${P.lv<WB_LV?' lock':''}"><div class="chic">👑</div><div class="chtx"><b>บอสประจำสัปดาห์: ${esc(MT[wb.b].n)}</b><div class="small">คุณสมบัติสัปดาห์นี้: <b>${wb.tr.n}</b> · ${wb.tr.d} · ปรับเลเวลตามเรา</div><div class="small">${won?'✓ รับกล่องใหญ่สัปดาห์นี้แล้ว (ตีซ้ำได้รางวัลแบบบอส EX)':'ชนะครั้งแรกของสัปดาห์: กล่องใหญ่ + 20 แต้มบอส'}</div></div><button data-a="wkb" ${P.lv<WB_LV?'disabled':''}>${P.lv<WB_LV?'Lv '+WB_LV:'ท้าสู้'}</button></div>`}
const _chHub1=chHubHTML;chHubHTML=function(){return dailyHTML()+_chHub1.apply(this,arguments)};
const WB_HP={brumble:.9,kiteking:.6,cloudcat:.6,gardener:.8};function chWeek(){if(P.lv<WB_LV){log('บอสประจำสัปดาห์ปลดที่ Lv '+WB_LV);return}if(!chOK())return;const wb=wbNow(),b=wb.b;closePanel();P.auto=false;G.ch={k:'bex',x:P.x,y:P.y,r:10,t:0,lim:300,kill:0,goal:1,bk:b,hell:0,wk:1};arEnter(G.ch);
 const m=chSpawn(b,{r:3,hpX:1.3*(b==='cloudcat'?.6:1)*({gardener:.75,kiteking:.69,brumble:1.2,cloudcat:1.2}[b]||1)*(WB_HP[b]||1),atX:(b==='cloudcat'?.65:b==='brumble'?.95:1.05)*.75});if(!m){arLeave(G.ch);G.ch=null;return}{const n=allies.filter(a=>a.pal&&!a.out).length;if(n)m.mhp=m.hp=Math.round(m.mhp*(1+.3*n))}G.ch.b=m;m.ex=1;m.wtrait=wb.tr.k;banner('👑 บอสประจำสัปดาห์: '+MT[b].n+' · '+wb.tr.n,2.6);log('คุณสมบัติ '+wb.tr.n+': '+wb.tr.d);G.shake=.6}
const _pDmg1=pDmg;pDmg=function(t,mult,o={}){if(t&&t.wtrait){const tr=t.wtrait,rng=(P.range||1)>=3;if(tr==='armor'&&!o.magic)mult*=.7;else if(tr==='mres'&&o.magic)mult*=.7;else if((tr==='agile'&&rng&&!(o.magic||(o.basic&&(JOB[P.job].magic||JOB[P.job].line==='aco')))&&R()<.2)||(tr==='fly'&&!rng&&R()<.3)){txt(t,'MISS','#a8e8ff');return 0}}return _pDmg1.call(this,t,mult,o)};
/* progress hooks */
const _kill2=kill;kill=function(m){const was=m.dead,chW=G.ch,wk=G.ch&&G.ch.wk&&m===G.ch.b;const r=_kill2.apply(this,arguments);try{if(!was){if(wk){dqProg('wboss');if(P.wq&&P.wq.wb!==1){P.wq.wb=1;bpAdd(BPV.weekly-BPV.bex,'บอสประจำสัปดาห์ครั้งแรก');const it=arcRoll(makeGear(gTier(P.lv),3),.15);if(P.inv.length<40){P.inv.push(it);gearGot(it)}else dropAt(P,'gear',0,it);P.mstone+=3;dropAt(P,'chest',P.lv+10);banner('กล่องใหญ่ประจำสัปดาห์!',2.4)}}
 if(m.boss){if(chW&&m===chW.b)dqProg('ch');else if(m.boss==='field')dqProg('fboss');else if(m.boss==='dungeon')dqProg('dung')}else if(!m.akp&&Math.abs(MT[m.t].lv-P.lv)<=10)dqProg('kill')}}catch(e){}return r};
const _pqWin2=pqWin;pqWin=function(m){const st=G.pq&&G.pq.stage;const r=_pqWin2.apply(this,arguments);if(G.pq&&G.pq.stage===4&&st!==4)dqProg('pq');return r};
const _refine1=refine;refine=function(it,s){const g=P.gold;const r=_refine1.apply(this,arguments);if(P.gold<g)dqProg('refine');return r};
