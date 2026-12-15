/* ---------- v4.65 job/item Build 2a: AP 7/lv from Lv100 + stat caps, refine +11..+15 with star ore, refine transfer, card removal ---------- */
function stCap(){const t=(JOB[P.job]||{}).t||0;return t>=5?130:t>=4?120:99}
function apMigrate(){if(!P||(P.apv||0)>=1)return;const x=2*Math.max(0,P.lv-99);P.apv=1;if(x>0){P.pts+=x;log('แต้มสเตตัสย้อนหลัง +'+x+' (Lv 100+ ได้ 7 แต้มต่อเลเวล)')}}
const _gainB2=gain;gain=function(e){const l0=P.lv;const r=_gainB2.apply(this,arguments);for(let l=l0+1;l<=P.lv;l++)if(l>=100)P.pts+=2;return r};
const _initPB2=initP;initP=function(){const r=_initPB2.apply(this,arguments);try{apMigrate()}catch(e){}return r};
/* star ore from Lv120+ mobs */
const _killB2=kill;kill=function(m){const was=m.dead;const r=_killB2.apply(this,arguments);try{if(!was&&P&&!m.temp&&!m.boss&&MT[m.t]&&MT[m.t].lv>=120&&R()<.003){P.star=(P.star||0)+1;txt(m,'⭐ แร่ดาว','#ffe27a')}}catch(e){}return r};
/* refine transfer */
function xferCost(src,dst){let g=0;const t={...dst};for(let r=0;r<src.ref;r++){t.ref=r;g+=refCost(t).g}return Math.round(g*.2)}
function xferOK(src,dst){return src&&dst&&src!==dst&&src.k===dst.k&&(src.ref>dst.ref||src.cards.length)}
function refXfer(sid,did){const all=[...P.inv,...GSL.map(s=>P.eq[s]).filter(Boolean)],src=all.find(i=>i.id===sid),dst=all.find(i=>i.id===did);if(!xferOK(src,dst))return;const c=xferCost(src,dst);if(P.gold<c){log('ทองไม่พอ ต้องใช้ '+fmt(c));return}
 P.gold-=c;dst.ref=Math.max(dst.ref,src.ref);let back=0;for(const ck of src.cards){if(dst.cards.length<dst.slots)dst.cards.push(ck);else{P.cards.push(ck);back++}}
 const i=P.inv.indexOf(src);if(i>=0)P.inv.splice(i,1);else for(const s of GSL)if(P.eq[s]===src)P.eq[s]=null;
 banner('โอนสำเร็จ! '+dst.n+' +'+dst.ref,2);log('โอนค่าตีบวกและการ์ดจาก '+src.n+' (ของเก่าหายไป)'+(back?' · การ์ดที่ใส่ไม่พอ '+back+' ใบกลับเข้ากระเป๋า':'')+' · −'+fmt(c)+'G');burst(P,'#ffd84a',20);derive();save()}
function transferHTML(){let h='<p class="small" style="margin:0">ย้ายค่าตีบวกและการ์ดจากของเก่าไปของใหม่ช่องเดียวกัน (อาวุธ→อาวุธ, ชุดช่องเดียวกัน) สำเร็จเสมอ ของเก่าจะหายไป · ค่าทอง 20% ของค่าตีบวกทั้งหมดตามระดับของใหม่</p>';
 const eq=GSL.map(s=>P.eq[s]).filter(Boolean);let any=0;
 for(const d of eq){const src=P.inv.filter(s=>xferOK(s,d));if(!src.length)continue;any=1;h+=itemRow(d,'<span class="small">ของที่สวมอยู่</span>')+src.map(s=>{const c=xferCost(s,d);return`<div class="li"><div class="small">↳ จาก <b>${esc(s.n)}</b> +${s.ref}${s.cards.length?' · การ์ด '+s.cards.length:''}</div><div class="bt"><button data-a="xfer:${s.id}:${d.id}" ${P.gold<c?'disabled':''}>โอน ${fmt(c)}G</button></div></div>`}).join('')}
 return h+(any?'':'<p class="small">ยังไม่มีของในกระเป๋าที่ตีบวกหรือใส่การ์ดไว้มากกว่าของที่สวมอยู่</p>')}
/* card removal at the card granny */
const cardRmCost=it=>2000*(it.tier+1);
function cardRm(slot,i){const it=P.eq[slot];if(!it||!it.cards[i])return;const c=cardRmCost(it);if(P.gold<c){log('ทองไม่พอ ต้องใช้ '+fmt(c));return}P.gold-=c;const ck=it.cards.splice(i,1)[0];P.cards.push(ck);log('ถอดการ์ด'+MT[ck].n+' ออกจาก '+it.n+' · −'+fmt(c)+'G');derive();save()}
function cardRmHTML(){const eq=GSL.map(s=>P.eq[s]).filter(it=>it&&it.cards.length);let h='<h4 class="skh">🃏 ถอดการ์ด <span class="small">(การ์ดกลับเข้ากระเป๋า ของยังอยู่ · ค่าทอง 2000 × (ระดับของ+1))</span></h4>';
 if(!eq.length)return h+'<p class="small">ยังไม่มีอุปกรณ์ที่ใส่การ์ด</p>';
 return h+eq.map(it=>{const c=cardRmCost(it);return itemRow(it,it.cards.map((ck,i)=>`<button data-a="crm:${it.k}:${i}" ${P.gold<c?'disabled':''}>ถอด${esc(MT[ck].n)} ${fmt(c)}G</button>`).join(''))}).join('')}
