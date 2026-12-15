/* ---------- v4.50: card book — every card, what it gives, where it drops, where it's socketed ---------- */
const CARDOF={};for(const f of ['lan','cat','kasa','hound','armour','archer','gull','bjelly','sturtle'])for(const n of [1,3])CARDOF[f+n]=f+'2';
Object.assign(CARD,{gardener:{d:'ดาเมจใส่บอส +8%',e:{'vsBoss%':8}},thornqueen:{d:'ดาเมจสกิล +6%',e:{'skill%':6}}});
const cardK=t=>CARDOF[t]||t;
const CARDSRC=k=>Object.keys(MT).filter(t=>cardK(t)===k&&!MT[t].akp);
const cardImg={};function cardPic(k){if(cardImg[k]!=null)return cardImg[k];let u='';try{const c=MSP[k]&&MSP[k][0];if(c)u=c.toDataURL()}catch(e){}return cardImg[k]=u}
(function(){const c=document.createElement('canvas');c.width=c.height=14;const g=c.getContext('2d');const px=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};px(3,1,9,12,'#3a2230');px(4,2,7,10,'#fff8e8');px(5,3,5,4,'#ff8ab0');px(5,8,5,1,'#c9a0b0');px(5,10,4,1,'#c9a0b0');px(6,4,1,1,'#fff');const u=c.toDataURL();const im=document.querySelector('img[data-ico="card"]');if(im)im.src=u})();
function cardFmt(e){return Object.entries(e).map(([a,v])=>(OPTN[a]||a)+' +'+v+(a.endsWith('%')||a==='crit'?'%':'')).join(' · ')}
function cardsPanel(){const tb=pTab.cards||'all',cnt={};(P.cards||[]).forEach(c=>cnt[c]=(cnt[c]||0)+1);
 const sock={};for(const s of GSL){const it=P.eq[s];if(it)for(const c of it.cards||[])(sock[c]=sock[c]||[]).push(it)}
 const tot={};for(const c in sock)for(const it of sock[c])for(const [a,v] of Object.entries(CARD[c]?CARD[c].e:{}))tot[a]=(tot[a]||0)+v;
 const keys=Object.keys(CARD).filter(k=>MT[k]).sort((a,b)=>MT[a].lv-MT[b].lv);const have=keys.filter(k=>cnt[k]||sock[k]).length;
 const gear=GSL.map(s=>P.eq[s]).filter(it=>it&&it.cards.length<it.slots);
 let h=H3('สมุดการ์ด')+`<p class="small" style="margin:0 0 6px">การ์ดได้จากการล้มมอน (หัวหน้าฝูงและบอสดรอปง่ายกว่า) หรือขุดเจอ · ใส่ลงช่องของอุปกรณ์ที่สวมอยู่เพื่อรับโบนัส · มอนตัวเลขต่างกันในตระกูลเดียวกันดรอปการ์ดใบเดียวกัน</p>`;
 h+=`<div class="cdsum"><div><b>สะสมแล้ว ${have}/${keys.length}</b> ใบ</div><div class="small">โบนัสจากการ์ดที่ใส่อยู่: ${Object.keys(tot).length?'<b>'+esc(cardFmt(tot))+'</b>':'ยังไม่มี'}</div><div class="cdslots">${GSL.filter(s=>P.eq[s]).map(s=>{const it=P.eq[s];return`<span class="cdsl" title="${esc(it.n)}">${GSLN[s]} ${Array.from({length:it.slots},(_,i)=>it.cards[i]?`<i class="on">${esc(MT[it.cards[i]].n.slice(0,6))}</i>`:'<i>ว่าง</i>').join('')||'<i class="no">ไม่มีช่อง</i>'}</span>`}).join('')}</div></div>`;
 h+=tabs('cards',[['all','ทั้งหมด'],['bag','ในกระเป๋า ('+Object.values(cnt).reduce((a,b)=>a+b,0)+')'],['on','ใส่อยู่']]);
 const show=keys.filter(k=>tb==='all'||(tb==='bag'?cnt[k]:sock[k]));
 h+=show.length?'<div class="cdgrid">'+show.map(k=>{const n=cnt[k]||0,s=sock[k]||[],own=n||s.length,pic=own?cardPic(k):'',src=CARDSRC(k),pv=Math.min(99,Math.round(((P.pity||{})[k]||0)/(MT[k].boss?1.5:2)*100));
  return`<div class="cdc${own?'':' off'}${MT[k].boss?' cdboss':''}"><div class="cdp">${pic?`<img src="${pic}" alt="">`:'<span>?</span>'}</div><div class="cdb"><b>${own?'การ์ด'+esc(MT[k].n):'การ์ด ???'}</b>${n?` <span class="tag tin">x${n}</span>`:''}${s.length?` <span class="tag tnew">ใส่อยู่ ${s.length}</span>`:''}<div class="cde">${esc(CARD[k].d)}</div><div class="small">ดรอปจาก: ${src.map(t=>(P.book&&P.book[t]?esc(MT[t].n):'???')+' Lv '+MT[t].lv).join(', ')}${MT[k].boss?' (บอส)':''} · การันตี ${pv}%</div>${n&&gear.length?`<div class="bt">${gear.map(it=>`<button data-a="sock:${it.id}:${k}">ใส่ ${esc(GSLN[it.k]||it.n)}</button>`).join('')}</div>`:''}</div></div>`}).join('')+'</div>':'<p class="small">ยังไม่มีการ์ดในหมวดนี้</p>';
 return h}
/* B45: labels for every bonus key + raw-key fallback */
{const L={'def%':'ป้องกัน','critD%':'คริติคอลแรง','resAll%':'ต้านทานทุกธาตุ','healRcv%':'ฮีลที่ได้รับ','skill%':'ดาเมจสกิล','sp%':'SP สูงสุด','spReg%':'ฟื้น SP','hp%':'HP สูงสุด','atk%':'ATK','matk%':'MATK','move%':'ความเร็วเดิน','gold%':'เหรียญ','exp%':'EXP','drop%':'ดรอป','vsBoss%':'ดาเมจใส่บอส','crit':'คริติคอล'};for(const k in L)if(!OPTN[k])OPTN[k]=L[k];
 const seen=new Set();const add=e=>{if(e&&typeof e==='object')for(const k in e)seen.add(k)};for(const c in CARD)add(CARD[c].e);for(const m in BOOK)for(const r of BOOK[m])add(r[1]);if(typeof LINKB!=='undefined')for(const l in LINKB)add(LINKB[l].e);for(const s in (typeof MINOR!=='undefined'?MINOR:{})){add(MINOR[s].e);add(MINOR[s].set)}for(const k of seen)if(!OPTN[k])OPTN[k]=k.replace(/%$/,'')}
