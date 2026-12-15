/* ---------- v5.29: 7-rarity ladder (plan "แผนอุปกรณ์และความหายาก 7 ระดับ", GD-approved 9 Dec) ----------
 * 0 เทา · 1 ฟ้า · 2 ม่วง · 3 ส้ม · 4 แดง (upgrade from orange +15 only) · 5 ชมพู (boss Lv140+ / 120 bp) · 6 รุ้ง (Lv200 bosses only)
 * Old 8 tiers migrate once: ธรรมดา→เทา, หายาก→ฟ้า, มหากาพย์→ม่วง, ตำนาน/มรกต/ทับทิม→ส้ม, ซากุระ/อาร์คานา→ชมพู (arcana keeps its 4th card slot). */
RARN.splice(0,RARN.length,'เทา','ฟ้า','ม่วง','ส้ม','แดง','ชมพู','รุ้ง');
RARC.splice(0,RARC.length,'#e8e4dc','#7ab8ff','#c79bff','#ffb04a','#ff5a5a','#ff8fd0','#ffe27a');
RSLOT.splice(0,RSLOT.length,0,1,1,2,3,3,4);RAROPT.splice(0,RAROPT.length,0,1,2,3,4,4,5);OPTM.splice(0,OPTM.length,1,1,1,1.1,1.2,1.3,1.4);
RAR_LV.splice(0,RAR_LV.length,0,0,20,40,120,140,200);
if(typeof RBOR!=='undefined')RBOR.splice(0,RBOR.length,'#8a7a6a','#3f8fff','#a55bff','#ff9a1f','#e02a2a','#ff5fb8','#ffc83a');
const RBASE=[1,1.04,1.08,1.12,1.2,1.24,1.32],RAR_RED=4,RAR_PINK=5,RAR_RAIN=6;
{const st=document.createElement('style');st.textContent=`.r0{color:#6a5a4a!important}.r1{color:#2f7fe0!important}.r2{color:#9a4fe0!important}.r3{color:#e07a00!important}.r4{color:#e02a2a!important}.r5{color:#ff4fb0!important}
.r6{background:linear-gradient(90deg,#ff5a5a,#ffb04a,#e8d020,#3fc060,#3f8fff,#9a4fe0,#ff4fb0);-webkit-background-clip:text;background-clip:text;color:transparent!important}`;document.head.appendChild(st)}
/* ladder caps */
rarCap=function(lv){let c=3;for(let r=4;r<RAR_LV.length;r++)if(lv>=RAR_LV[r])c=r;return Math.min(c,RAR_RAIN)};
{const _s=setRar;setRar=function(it,r,msg){if(r>=7){r=RAR_PINK;if(it)it.arcS=1}if(r>RAR_RAIN)r=RAR_RAIN;const o=_s.call(this,it,r,msg);if(o&&o.arcS)o.slots=Math.max(o.slots||0,4);return o}}
arcRoll=function(it){return it};
{const _r=rollRar;rollRar=function(b){let r=_r.apply(this,arguments);const lv=P?P.lv:1;if(r>=3&&lv<40)r=2;if(r>=2&&lv<20)r=1;return r}}
/* pink / rainbow drops with pity (realm: guards 1/30 pity 45, kings·hard·weekly 1/20 pity 30; rainbow Lv200 1/50 pity 80) */
rarUp=function(it,m,lv){if(!m||!m.boss)return it;RARLV=lv;try{const t=m.t||'',king=/^rb_king/.test(t)||m.boss==='world'||m.hard||m.weekly,guard=/^rb_guard/.test(t);
 if(lv>=200&&(t==='rb_king10'||m.boss==='world'||m.weekly)&&rlPity('rar6',1/50,80))return setRar(it,RAR_RAIN,'🌈 ได้ของระดับรุ้ง!');
 if(lv>=140&&(king||guard)&&rlPity(king?'rar5k':'rar5g',king?1/20:1/30,king?30:45))return setRar(it,RAR_PINK,'🌸 ได้ของระดับชมพู!');
 return it}finally{RARLV=null}};
/* migration (once per character) */
const RMIG=[0,1,2,3,3,3,5,5];
function rar7Item(it){if(!it||typeof it!=='object'||it.rar==null||!it.k)return;const o=it.rar|0,n=RMIG[o]!=null?RMIG[o]:Math.min(o,RAR_RAIN);if(o===7||(o===4&&it.slots===4)){it.arcS=1}it.rar=n;
 it.slots=Math.max(RSLOT[n],it.arcS?4:0,(it.cards||[]).length);}
function rar7Mig(){if(!P||P.rv7)return;const seen=new Set(),walk=v=>{if(!v||typeof v!=='object'||seen.has(v))return;seen.add(v);if(Array.isArray(v)){for(const x of v)walk(x);return}if(v.rar!=null&&v.k&&v.tier!=null){rar7Item(v);return}for(const k in v)if(k!=='pets')walk(v[k])};
 walk(P.inv);walk(P.eq);for(const k of['bank','stash','store','wh','mail','box'])if(P[k])walk(P[k]);P.rv7=1}
{const _d=derive;derive=function(){try{rar7Mig()}catch(e){console.error(e)}return _d.apply(this,arguments)}}
if(!PK.includes('rv7'))PK.push('rv7','ustone');
/* red upgrade: orange +15 → red +10, 20 แร่ดาว + 1 หินยกระดับ (or 40 boss points) */
function rarRedOk(it){return it&&it.rar===3&&(it.ref|0)>=15&&P.lv>=120}
function rarRedUp(it){if(!rarRedOk(it))return;const st=P.star||0,us=P.ustone||0,bp=P.bp||0;if(st<20){log('ต้องใช้แร่ดาว 20 ก้อน (มี '+st+')');return}if(us<1&&bp<40){log('ต้องใช้หินยกระดับ 1 ก้อน หรือ 40 แต้มบอส');return}
 P.star-=20;if(us>=1)P.ustone--;else P.bp-=40;const ops=it.opts.slice();it.rar=RAR_RED;it.slots=Math.max(it.slots||0,RSLOT[RAR_RED]);
 if(ops.length<RAROPT[RAR_RED]){const keep=ops;rollOpts(it);it.opts=keep.concat(it.opts.filter(o=>!keep.some(k=>k.k===o.k))).slice(0,RAROPT[RAR_RED])}
 it.lockN=1;banner('🔥 ยกระดับเป็นสีแดง!',2.4);burst(P,'#ff5a5a',24);derive();save();drawPanel()}
{const _ir=itemRow;itemRow=function(it,btns){if(rarRedOk(it)&&typeof btns==='string'&&btns.includes('ตีบวกสูงสุด'))btns+=` <button data-a="rarred:${it.id}" style="background:#e02a2a;color:#fff">🔥 ยกระดับเป็นสีแดง (แร่ดาว 20 + หินยกระดับ/40 แต้มบอส)</button>`;return _ir.call(this,it,btns)}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a^="rarred:"]');if(!b)return;e.stopImmediatePropagation();e.preventDefault();const id=+b.dataset.a.split(':')[1];const it=Object.values(P.eq).find(x=>x&&x.id===id)||P.inv.find(x=>x.id===id);rarRedUp(it)},true);
