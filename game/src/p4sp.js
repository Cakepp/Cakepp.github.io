/* ---------- v4.51 Build 1: one SP pool (skills + tree), 5→10 caps, slots 6/7/8/9/10, shared respec, save migration ---------- */
const SPB=[5,15,15,25,35],SPV=2;
const SKT={};for(const j in JOB)for(const s of JOB[j].sk||[]){const t=JOB[j].t|0;if(SKT[s]==null||t<SKT[s])SKT[s]=t}
const jobT=()=>P&&JOB[P.job]?JOB[P.job].t|0:0;
function spEarned(lv,job){const t=job?(JOB[job]?JOB[job].t|0:0):jobT();let n=lv!=null?lv:P.lv;for(let i=1;i<=t;i++)n+=SPB[i-1]||0;return n}
function spSpent(){let n=0;for(const k in P.skl||{}){const l=P.skl[k]|0;if(l>0)n+=P2K.has(k)?l:l-1}for(const k in P.tr||{})n+=P.tr[k]|0;return n}
function spRecalc(){if(P&&P.skl)P.spt=spEarned()-spSpent()}
skMax=k=>{if(P2K.has(k))return p2Max(k);const st=SKT[k];if(st==null)return 5;return st>=jobT()?5:10};
trLeft=function(){spRecalc();return P.spt};
treePts=function(lv,job){return lv!=null?spEarned(lv,job):spEarned()};
const _derive0=derive;derive=function(){spRecalc();return _derive0.apply(this,arguments)};
const trCap=()=>{const t=jobT();return t>=4?999:t>=3?48:t>=2?24:0};const _canUp0=canUp;canUp=function(id){return trSpent()<trCap()&&_canUp0(id)};
const _trUp0=trUp;trUp=function(id){const r=_trUp0(id);spRecalc();return r};
function spFree(){return P.lv<TR_FREE||P.trFree===1}
respecCost=function(){return spFree()?0:P.lv*100};
function spResetBtn(){const c=respecCost(),used=spSpent()>0;return`<button class="alt" data-a="trreset" ${!used||P.gold<c?'disabled':''}>รีเซ็ต SP${c?' ('+fmt(c)+' ทอง)':P.lv>=TR_FREE?' (ฟรี 1 ครั้งจากการเปลี่ยนอาชีพ)':' (ฟรีถึง Lv '+TR_FREE+')'}</button>`}
function spClear(){for(const k in P.skl){if(P2K.has(k))P.skl[k]=0;else if(P.skl[k]>1)P.skl[k]=1}P.tr={};if(P.bar)P.bar=P.bar.map(k=>k&&TSK[k]?null:k)}
trReset=function(){const c=respecCost();if(P.gold<c){log('ทองไม่พอรีเซ็ต SP ต้องใช้ '+fmt(c));return}P.gold-=c;if(P.lv>=TR_FREE&&P.trFree)P.trFree=0;spClear();derive();buildSkills();log(c?'รีเซ็ต SP แล้ว (−'+fmt(c)+' ทอง) ได้แต้มคืน '+P.spt:'รีเซ็ต SP ฟรีแล้ว ได้แต้มคืน '+P.spt)};
/* AP respec: same rule, Lv×200 gold */
const apCost=()=>P.lv<TR_FREE||P.apFree===1?0:P.lv*200;
function apSpentOf(st){let n=0;for(let v=3;v<st;v++)n+=stCost(v);return n}
function apResetBtn(){const c=apCost(),used=STATS.some(k=>P.st[k]>3);return`<button class="alt" data-a="apreset" style="margin-left:4px" ${!used||P.gold<c?'disabled':''}>รีเซ็ตสเตตัส${c?' ('+fmt(c)+' ทอง)':P.lv>=TR_FREE?' (ฟรี 1 ครั้ง)':' (ฟรีถึง Lv '+TR_FREE+')'}</button>`}
function apReset(){const c=apCost();if(P.gold<c){log('ทองไม่พอรีเซ็ตสเตตัส ต้องใช้ '+fmt(c));return}let n=0;for(const k of STATS){if(P.st[k]>3){n+=apSpentOf(P.st[k]);P.st[k]=3}}if(!n)return;P.gold-=c;if(P.lv>=TR_FREE&&P.apFree)P.apFree=0;P.pts+=n;derive();log('รีเซ็ตสเตตัสแล้ว ได้แต้มคืน '+n+(c?' (−'+fmt(c)+' ทอง)':''))}
/* save migration: v<2 -> refund everything into the single pool, once, free */
function spMigrate(){if(!P||(P.spv|0)>=SPV)return;const had=spSpent()>0||trSpent()>0;spClear();P.spv=SPV;P.trFree=1;spRecalc();if(P.bar)P.bar=P.bar.slice(0,BARN());if(had)P.spMig=1}
const _initP0=initP;initP=function(d){const r=_initP0.apply(this,arguments);spMigrate();derive();if(P.spMig){P.spMig=0;later(2.5,()=>{banner('ระบบ SP ใหม่: คืนแต้มทั้งหมดแล้ว',3);log('SP รวมเป็นแต้มเดียว (สกิล + ต้นสกิล) · คืนแต้มให้ฟรี '+P.spt+' แต้ม · เปิดหน้าสกิลเพื่อลงใหม่ หรือกดอัปอัตโนมัติ')})}return r};
