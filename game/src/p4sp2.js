/* ---------- v5.14: SP ฉบับ 2 — one SP pool per job tier (GD doc "แผนใช้ SP ที่เหลือ" ฉบับ 2) ----------
 * Tier t pool = levels in its band + job-change bonus (+ T4 mastery M1 +10). Levels 160+ go to a flex pool usable by any
 * unlocked tier until tier-5 jobs exist. Every skill caps at 10 (novice 5). Tree rows/actives are paid by their own tier.
 * T3 refine boosts the most-used T1 skill, T4 refine the most-used T2 skill: +4%/lv, Lv10 = evolved shape. */
const SP2V=3,SPBAND=[[1,9],[10,39],[40,69],[70,119],[120,159]],SPBON=[0,10,50,20,20],SPM1=10,SPFLEX_LV=160,SPTN=['มือใหม่','ขั้น 1','ขั้น 2','ขั้น 3','ขั้น 4'];
P2K.add('ps_nv');P2K.add('rf3');P2K.add('rf4');
const RFK={rf3:{t:3,src:1,n:'ขัดเกลาสกิลขั้น 1'},rf4:{t:4,src:2,n:'ขัดเกลาสกิลขั้น 2'}};
function spKeyT(k){if(RFK[k])return RFK[k].t;if(k==='ps_nv'||k==='bash')return 0;if(P2K.has(k)){for(const r of p2List())if(r[0]===k)return r[8]|0;for(const ln in P2D)if(P2D[ln].some(r=>r[0]===k))return 1;for(const j in P2X)if(P2X[j].some(r=>r[0]===k))return JOB[j].t|0;return 1}return SKT[k]!=null?SKT[k]:1}
function spEarnT(t,L,jt){const own=L==null;if(own){L=P.lv;jt=jobT()}const[a,b]=SPBAND[t];let n=Math.max(0,Math.min(L,b)-a+1);if(t>=1&&jt>=t)n+=SPBON[t];if(t===4&&jt>=4&&L>=SPFLEX_LV&&(!own||typeof mstRank!=='function'||mstRank()>=1))n+=SPM1;return n}
function spFlexE(L){return Math.max(0,(L!=null?L:P.lv)-SPFLEX_LV+1)}
function spCostK(k,l){return l<=0?0:(P2K.has(k)||RFK[k])?l:l-1}
function spSpentT(t){let n=0;for(const k in P.skl||{}){if(spKeyT(k)===t)n+=spCostK(k,P.skl[k]|0)}if(t>=2)for(const id in P.tr||{}){const r=P.tr[id]|0;if(r&&nodeTier(id)===t)n+=r}return n}
function spFlexLeft(){let over=0;for(let t=0;t<5;t++)over+=Math.max(0,spSpentT(t)-spEarnT(t));return spFlexE()-over}
function spOwnLeft(t){return spEarnT(t)-spSpentT(t)}
function spLeft(t){if(!P||t>jobT())return 0;return Math.max(0,spOwnLeft(t))+Math.max(0,spFlexLeft())}
let SPFX_OK=true;
function spAnyUp(){const ks=[...spAutoKeys('act'),...spAutoKeys('rf'),...spAutoKeys('p'),...spAutoKeys('s')];if(ks.some(spCanUp))return true;const pth=treePath();return!!(pth&&jobT()>=2&&[0,1,2].some(i=>brIds(pth,i).some(id=>canUp(id))))}
spRecalc=function(){if(!P||!P.skl)return;let n=0;for(let t=0;t<=Math.min(4,jobT());t++)n+=Math.max(0,spOwnLeft(t));const fx=Math.max(0,spFlexLeft());if(fx){P.spt=n+fx;try{SPFX_OK=spAnyUp()}catch(e){SPFX_OK=true}if(!SPFX_OK){P.spt=n;P.spFx=fx;return}}P.spFx=0;P.spt=n+fx};
spEarned=function(lv,job){if(lv!=null||job!=null||!P){const L=lv!=null?lv:(P?P.lv:1),jt=job&&JOB[job]?JOB[job].t|0:(P?jobT():0);let n=spFlexE(L);for(let t=0;t<=Math.min(4,jt);t++)n+=spEarnT(t,L,jt);return n}let n=spFlexE();for(let t=0;t<=Math.min(4,jobT());t++)n+=spEarnT(t);return n};
spSpent=function(){let n=0;for(let t=0;t<5;t++)n+=spSpentT(t);return n};
trLeft=function(){spRecalc();return P.spt};
/* caps: every skill 10, novice 5, P2 buffs keep their 5-step curve */
skMax=function(k){if(k==='bash'||k==='ps_nv'||SKT[k]===0)return 5;if(RFK[k])return 10;if(P2K.has(k))return p2Max(k);return 10};
function spKnown(k){if(k==='bash'||k==='ps_nv')return true;if(RFK[k])return jobT()>=RFK[k].t;if(P2K.has(k))return p2List().some(r=>r[0]===k);return coreSkills().includes(k)||jobPath(P.job).some(j=>JOB[j].t>=1&&(JOB[j].sk||[]).includes(k))}
function spCanUp(k){if(!P||!spKnown(k))return false;const t=spKeyT(k);if(t>jobT())return false;return(P.skl[k]||0)<skMax(k)&&spLeft(t)>=1}
function spUp(k){if(!spCanUp(k))return false;if(RFK[k]&&!(P.skl[k]>0))rfLock(k);P.skl[k]=(P.skl[k]||0)+1;derive();return true}
/* tree: per-tier pool, the old tree cap is gone */
canUp=function(id){const o=nodeOf(id);if(!o||!P)return false;const jt=jobT(),T=nodeTier(id);if(jt<2||jt<T)return false;if(!brIds(o.pth,o.i).includes(id))return false;if(trR(id)>=nodeMax(id)||spLeft(T)<1)return false;
 if(brSpent(o.pth,o.i)<nodeReq(id))return false;if(/c$/.test(id)&&capsHeld(o.pth)>=TR_CAPN)return false;if(trLock(id))return false;return true};
/* summoner T2 passives/buffs (no P2 rows before → leftover SP); same builder as p4s P2X */
{const SJ={spritekeeper:[['ps_skp1','ภูตคล่อง','p',{'summon%':10}],['ps_skp2','สายใยภูต','p',{'matk%':6}],['sb_skp','ใจภูต','s',{matk:.12}],['pb_skp','เพลงฝูงภูต','t',{atk:.09,matk:.09,palDmg:.09}]],
 pactbinder:[['ps_pbp1','กายพันธะ','p',{'hp%':8,'def%':6}],['ps_pbp2','พันธะแน่น','p',{'summon%':10}],['sb_pbp','โล่พันธะ','s',{dmgRed:.1}],['pb_pbp','ปกป้องทีม','t',{defP:.11,palDR:.11}]]},HU={spritekeeper:190,pactbinder:30};
 for(const j in SJ){if(P2X[j]||!JOB[j])continue;const base=P2D[JOB[j].line],t=JOB[j].t;P2X[j]=SJ[j].map((d,i)=>{const[k,n,kd,v]=d,ic=base[i][1],mx=kd==='p'?10:5;P2K.add(k);
  if(kd==='p'){const per={};for(const q in v)per[q]=v[q]/5;return[k,ic,n,kd,l=>p2Txt(Object.fromEntries(Object.keys(per).map(q=>[q,per[q]*psEff(l)]))),per,mx,HU[j],t]}
  return[k,ic,n,kd,f=>p2Txt(Object.fromEntries(Object.keys(v).map(q=>[q,v[q]/1.1*f])),1),f=>Object.fromEntries(Object.keys(v).map(q=>[q,v[q]/1.1*f])),mx,HU[j],t,'']})}}
/* GD v5.15: tree actives cap 5 */
{const _nm=nodeMax;nodeMax=function(id){return TSK[id]?5:_nm(id)}}
function spClampTr(){for(const id in P.tr||{})if(TSK[id]&&P.tr[id]>5)P.tr[id]=5}
/* novice passive */
{const _pa=psAdd;psAdd=function(B){const r=_pa.apply(this,arguments);const l=P&&P.skl&&P.skl.ps_nv|0;if(l)B['hp%']=(B['hp%']||0)+2*l;return r}}
/* ---------- refine (ขัดเกลา) ---------- */
{const _ca=cast;cast=function(k){try{if(P&&k&&SK[k]&&!TSK[k]){P.cu=P.cu||{};P.cu[k]=(P.cu[k]||0)+1}}catch(e){}return _ca.apply(this,arguments)}}
function rfPool(k){const src=RFK[k].src;return coreSkills().filter(s=>SKT[s]===src&&!NODMG.includes(SK[s].k)||SKT[s]===src&&SK[s].k==='heal')}
function rfPow(k){const s=SK[k];return(s.m||s.heal||0)*(s.cnt||1)*(s.k==='dot'?(s.ticks||1):1)/Math.max(1,s.cd||1)}
function rfPick(k){const L=rfPool(k);if(!L.length)return null;const cu=P.cu||{},bar=barSkills();return L.slice().sort((a,b)=>(cu[b]||0)-(cu[a]||0)||(bar.includes(b)?1:0)-(bar.includes(a)?1:0)||rfPow(b)-rfPow(a))[0]}
function rfCasts(k){const cu=P.cu||{};return rfPool(k).reduce((a,s)=>a+(cu[s]||0),0)}
function rfLock(k){P.rft=P.rft||{};if(rfCasts(k)>=30)P.rft[k]=rfPick(k);else delete P.rft[k]}
function rfTarget(k){const t=P.rft&&P.rft[k];if(t&&rfPool(k).includes(t))return t;if(!(P.skl&&P.skl[k]>0))return null;const p=rfPick(k);if(p&&rfCasts(k)>=30){P.rft=P.rft||{};P.rft[k]=p}return p}
function rfOf(sk){if(!P||!P.skl)return null;for(const k in RFK){const l=P.skl[k]|0;if(l&&jobT()>=RFK[k].t&&rfTarget(k)===sk)return{k,l}}return null}
const RF_STEP=.025;
{const _tp=trPost;trPost=function(n,k,s,t,mul){if(n&&n.rf&&n.s==='twice'){const a=[...arguments];a[4]=mul*.5;return _tp.apply(this,a)}return _tp.apply(this,arguments)}}
const RFAOE=new Set(['aoeSelf','aoeTarget','dot','meteor','cone']);
function rfShape(sk){const s=SK[sk];return s.k==='heal'?'healzone':RFAOE.has(s.k)?'twice':'splash'}
{const _sd=skData;skData=function(k){const s=_sd.apply(this,arguments);try{const r=rfOf(k);if(r){if(s.mul!=null)s.mul*=1+rfStep()*r.l;if(s.heal)s.heal*=1+rfStep()*r.l}}catch(e){}return s}}
{const _so=shapeOf;shapeOf=function(k){const n=_so.apply(this,arguments);if(n)return n;const r=rfOf(k);if(r&&r.l>=10)return{id:'rf_'+k,s:rfShape(k),mi:-1,T:RFK[r.k].t,rf:1};return null}}
/* ---------- per-tier reset (Lv×30 gold, free under Lv40) ---------- */
const spTierCost=()=>P.lv<TR_FREE?0:P.lv*30;
function spClearT(t){for(const k in P.skl){if(spKeyT(k)!==t)continue;if(P2K.has(k)||RFK[k])P.skl[k]=0;else if(P.skl[k]>1)P.skl[k]=1}if(t>=2)for(const id in P.tr||{})if(nodeTier(id)===t)delete P.tr[id];if(RFK['rf'+t]&&P.rft)delete P.rft['rf'+t];if(P.bar)P.bar=P.bar.map(k=>k&&TSK[k]&&!(trR(k)>0)?null:k)}
function spResetT(t){const c=spTierCost();if(spSpentT(t)<1)return;if(P.gold<c){log('ทองไม่พอรีเซ็ต ต้องใช้ '+fmt(c));return}P.gold-=c;spClearT(t);derive();buildSkills();log('รีเซ็ต SP '+SPTN[t]+(c?' (−'+fmt(c)+' ทอง)':' ฟรี')+' · คืน '+Math.max(0,spOwnLeft(t))+' แต้ม');save()}
spClear=function(){for(let t=0;t<5;t++)spClearT(t);P.tr={}};
/* ---------- auto spend: actives → tree → refine → passives → buffs ---------- */
function spAutoKeys(kind){if(kind==='act'){const seen=new Set(),o=[];for(const k of barSkills().concat(coreSkills(),jobPath(P.job).filter(j=>JOB[j].t>=1).flatMap(j=>JOB[j].sk||[])))if(k&&!TSK[k]&&!seen.has(k)){seen.add(k);o.push(k)}o.push('bash');return o}
 if(kind==='rf')return Object.keys(RFK);const L=p2List();if(kind==='p')return['ps_nv',...L.filter(r=>r[3]==='p').map(r=>r[0])];return L.filter(r=>r[3]!=='p').map(r=>r[0])}
function spAutoKind(kind){let n=0;for(const k of spAutoKeys(kind))while(spCanUp(k)){if(RFK[k]&&!(P.skl[k]>0))rfLock(k);P.skl[k]=(P.skl[k]||0)+1;n++;if(n>999)break}return n}
function spAuto(){let n=spAutoKind('act');if(treePath()&&jobT()>=2){const _tr=trAuto();n+=_tr|0}n+=spAutoKind('rf')+spAutoKind('p')+spAutoKind('s');derive();return n}
autoSkill=function(){const n=spAuto();save();log(n?'อัปสกิลอัตโนมัติ +'+n:'ไม่มีสกิลให้อัปแล้ว');if(G.panel)drawPanel()};
skAutoMain=function(){const n=spAutoKind('act');derive();return n};
/* ---------- save migration v3: refund once (free), then auto-spend so nobody drops in power ---------- */
function sp2Migrate(pre){if(!P||(P.spv|0)>=SP2V)return;spClear();P.spv=SP2V;P.trFree=1;spRecalc();if(pre){spAuto();P.spMig2=1}}
function sp2Had(d){if(!d||(d.spv|0)>=SP2V)return false;const sk=d.skl||{};return Object.keys(sk).some(k=>(sk[k]|0)>1||(P2K.has(k)&&(sk[k]|0)>0))||Object.values(d.tr||{}).some(v=>(v|0)>0)}
{const _ip=initP;initP=function(d){const pre=sp2Had(d);const r=_ip.apply(this,arguments);try{spClampTr();sp2Migrate(pre);derive();if(P.spMig2){P.spMig2=0;later(2.5,()=>{banner('SP แยกตามขั้นอาชีพแล้ว',3);log('ระบบ SP ใหม่: แต่ละขั้นอาชีพมีแต้มของตัวเอง · ลงแต้มให้อัตโนมัติแล้ว · รีเซ็ตฟรี 1 ครั้งที่หน้าสกิล')})}}catch(e){console.error(e)}return r}}
if(!PK.includes('cu'))PK.push('cu','rft');
/* ---------- skill page ---------- */
function spPoolChips(){const jt=Math.min(4,jobT()),fx=spFlexE();let h='<div class="sppool">';for(let t=0;t<=4;t++){const lock=t>jt,own=spOwnLeft(t);h+=`<span class="spc${lock?' lk':''}${!lock&&own>0?' has':''}" title="${lock?'ปลดเมื่อเปลี่ยนอาชีพ':''}"><small>${SPTN[t]}</small><b>${lock?'🔒':Math.max(0,own)}</b><small>${spSpentT(t)}/${spEarnT(t)}</small></span>`}
 if(fx)h+=`<span class="spc fx${spFlexLeft()>0&&SPFX_OK?' has':''}"><small>อิสระ Lv160+</small><b>${Math.max(0,spFlexLeft())}</b><small>${spFlexLeft()>0&&!SPFX_OK?'เก็บไว้ขั้นถัดไป':'ใช้ได้ทุกขั้น'}</small></span>`;return h+'</div>'}
function spTierBar(t){const c=spTierCost(),used=spSpentT(t)>0;return`<div class="sptb"><span class="small">SP ${SPTN[t]} เหลือ <b>${Math.max(0,spOwnLeft(t))}</b>${spFlexLeft()>0?' + อิสระ '+spFlexLeft():''}</span><button class="alt" data-a="sprt:${t}" ${!used||P.gold<c?'disabled':''}>รีเซ็ตขั้นนี้${c?' ('+fmt(c)+')':' (ฟรี)'}</button></div>`}
function rfCard(k){const R=RFK[k],l=P.skl[k]|0,tg=rfTarget(k)||rfPick(k),s=tg&&SK[tg],can=spCanUp(k);
 const d=s?`เสริม <b>${esc(s.n)}</b> +${(rfStep()*100*Math.max(1,l)).toFixed(1)}%${l&&l<10?` <span class="sknx">→ +${(rfStep()*100*(l+1)).toFixed(1)}%</span>`:''} · Lv10 ได้ร่างวิวัฒน์: ${esc(TRSHT[rfShape(tg)]||'')}`:'ยังไม่มีสกิลให้ขัดเกลา';
 return`<div class="skc${l?'':' off'}"><div class="sip skph">✦</div><div class="skb"><div><b>${esc(R.n)}</b> <span class="tag tp">ขัดเกลา</span>${l>=10?' <span class="tag tnew">วิวัฒน์</span>':''}</div><div class="small">${pips(l,10)} <b>Lv ${l}/10</b></div><div class="small">${d}${l?'':' · เลือกสกิลที่ใช้บ่อยสุดตอนลงแต้มแรก'}</div></div><button class="skup" data-a="skup:${k}" ${can?'':'disabled'} aria-label="อัป ${esc(R.n)}">${l>=10?'MAX':'+'}</button></div>`}
function nvCard(){const l=P.skl.ps_nv|0;return`<div class="skc${l?'':' off'}"><div class="sip skph">💪</div><div class="skb"><div><b>ใจสู้</b> <span class="tag tp">พาสซีฟ</span></div><div class="small">${pips(l,5)} <b>Lv ${l}/5</b></div><div class="small">HP +${2*Math.max(1,l)}%${l&&l<5?` <span class="sknx">→ +${2*(l+1)}%</span>`:''}</div></div><button class="skup" data-a="skup:ps_nv" ${spCanUp('ps_nv')?'':'disabled'}>${l>=5?'MAX':'+'}</button></div>`}
{const _sh=skCoreHTML;skCoreHTML=function(){spRecalc();let h=_sh.apply(this,arguments);try{
 h=h.replace(/<div class="skhd">[\s\S]*?<div class="bt">([\s\S]*?)<\/div><\/div>/,(m,bt)=>`<div class="skhd"><div><b class="spbig">${P.spt}</b><span class="small">SP ที่ใช้ได้</span></div><div class="small">แต่ละขั้นอาชีพมี SP ของตัวเอง ใช้กับสกิล พาสซีฟ บัฟ และแถวต้นสกิลของขั้นนั้น · ทุกสกิลเต็ม 10 · แถบสกิล <b>${BARN()} ช่อง</b></div><div class="bt">${bt}</div></div>`+spPoolChips());
 h=h.replace(/data-a="skup:([^"]+)" [^>]*?(disabled)?( aria-label|>)/g,(m,k,_d,tail)=>`data-a="skup:${k}" ${spCanUp(k)?'':'disabled'}${tail}`);
 const parts=h.split('<details class="sktier"');h=parts[0]+parts.slice(1).map(p=>{const m=p.match(/>ขั้น (\d)<\/span>/),t=m?+m[1]:0;let q=p.replace('</summary>',`</summary>${spTierBar(t)}`);if(t>=3&&RFK['rf'+t])q=q.replace(/<\/details>/,`<div class="skgrp">✦ ขัดเกลา <span class="small">เสริมสกิลขั้นก่อนที่ใช้บ่อยสุด</span></div>${rfCard('rf'+t)}</details>`);return'<details class="sktier"'+q}).join('');
 const nv=`<details class="sktier"${jobT()?'':' open'}><summary><span class="rtag" style="background:#8a7a64;color:#fff">มือใหม่</span> <b>มือใหม่</b> <span class="small">ตี 1 · พาสซีฟ 1</span></summary>${spTierBar(0)}${skActCard('bash',barSkills())}${nvCard()}</details>`;
 h=h.replace(/<div class="sktier"><div class="sksum"><b>มือใหม่<\/b><\/div>[\s\S]*?<\/div><p class="small">[\s\S]*?<\/p>/,'');
 const i=h.indexOf('<div class="sklock">');h=i>=0?h.slice(0,i)+nv+h.slice(i):h+nv}catch(e){console.error(e)}return h}}
TR_ROWCAP=999;
{const _th=treeHTML;treeHTML=function(){let h=_th.apply(this,arguments);try{h=h.replace(/<p class="small" style="margin:0 0 4px">แต้มต้นสกิล [\s\S]*?<\/p>/,'').replace(/แต้ม SP เหลือ <b>\d+<\/b> \(ใช้ร่วมกับหน้าสกิล\) · ต้นสกิลลงได้ [^·]*·/,`SP ที่ใช้ได้: ${[2,3,4].filter(t=>t<=jobT()).map(t=>SPTN[t]+' <b>'+Math.max(0,spOwnLeft(t))+'</b>').join(' · ')}${spFlexLeft()>0?' · อิสระ <b>'+spFlexLeft()+'</b>':''} · แถวแต่ละขั้นจ่ายจาก SP ขั้นนั้น ·`).replace(/data-a="trauto:(boss|farm)" disabled/g,'data-a="trauto:$1"')}catch(e){}return h}}
/* actions: skill up / per-tier reset (capture phase, before the central handler) */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a;
 if(a.startsWith('skup:')){e.stopPropagation();e.preventDefault();const k=a.slice(5);if(spUp(k)){save();drawPanel();if(typeof hud==='function')hud()}else{const t=spKeyT(k);log(t>jobT()?'ยังไม่ถึงขั้นนี้':'SP '+SPTN[t]+' หมดแล้ว')}}
 else if(a.startsWith('sprt:')){e.stopPropagation();e.preventDefault();spResetT(+a.slice(5));drawPanel()}},true);

/* QA v5.15 part 2: path DPS trims after SP v2 */
Object.assign(JDMF,{galaxy:1.12,typhoon:1.12,nameless:.81});
/* QA v5.17: support refine step, path trims, ascended shapes use max(trF,.6) instead of 1 */
const RF_STEP_ACO=.02;function rfStep(){return P&&JOB[P.job]&&JOB[P.job].line==='aco'?RF_STEP_ACO:RF_STEP}
Object.assign(JDMF,{eternal:.90,eclipse:.92});
trF=function(){const p=treePath(),f=p&&TRF[p]||1;return TRF1>0?Math.max(f,.6):f};
