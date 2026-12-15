/* Starter wardrobe items for job spec §10 (unified wardrobe). Same shape as ART_WR entries: {name, pal, <layer>}.
 * FACE[k].face  = {headRow: 16-char patch}, headRow 0..5 = the 6 HEAD rows (FACE[0..5]); paste non-"." chars over the head rows
 *   BEFORE sprite build (so the auto outline wraps it). Drawn over the head, under the hat (hat rows sit above head rows). Same for f0/f1.
 * BACK[k].back  = same as ART_WR outfit .back: {FACE-row offset: 16-char row}, drawn behind the body, offset by hat rows (hn). Same for f0/f1.
 * pal letters are new (G W F k N Y B R Q V Z P) and merge over PAL like outfit pal. */
const ART_WR_FB={"FACE": {"glasses_round": {"name": "แว่นกลมนักอ่าน", "pal": {"G": "#d89a3a"}, "face": {"1": "....G..GG..G....", "2": "....G..GG..G....", "3": ".....GG..GG....."}}, "mask_fox": {"name": "หน้ากากจิ้งจอกครึ่งหน้า", "pal": {"W": "#fff8ee", "F": "#e8483a"}, "face": {"0": "...WFWWWWWWFW...", "1": "...WWkWWWWkWW...", "2": "...FWkkWWkkWF...", "3": "....WFWWWWFW...."}}, "eyepatch_star": {"name": "ผ้าปิดตาดาว", "pal": {"N": "#2a2a5a", "Y": "#ffe27a"}, "face": {"0": ".........NN.....", "1": "...NNYNNN..N....", "2": "...NYYYN....N...", "3": "...NNYNN.....N.."}}}, "BACK": {"wings_cloud": {"name": "ปีกเมฆน้อย", "pal": {"W": "#ffffff", "B": "#cfe8ff"}, "back": {"2": ".W............W.", "3": "WWW..........WWW", "4": "WWWW........WWWW", "5": "BWWW........WWWB", "6": "BBWW........WWBB", "7": ".BB..........BB."}}, "cape_royal": {"name": "ผ้าคลุมหรูหรา", "pal": {"R": "#b8304a", "Q": "#8a2038", "Y": "#ffd24a", "V": "#5a3a8a"}, "back": {"5": "..VVVVVVVVVVVV..", "6": ".YRRRRRRRRRRRRY.", "7": ".YRRRRRRRRRRRRY.", "8": ".YQRRRRRRRRRRQY.", "9": ".YQRRRRRRRRRRQY.", "10": ".YQQRRRRRRRRQQY.", "11": "..YQRRRRRRRRQY..", "12": "...YYYYYYYYYY..."}}, "backpack_star": {"name": "เป้ดาวจิ๋ว", "pal": {"Y": "#ffe27a", "Z": "#f0b030", "P": "#ff9fc8"}, "back": {"2": "............Y...", "3": "...........YYY..", "4": ".........YYYYYYY", "5": "..........YYYZZ.", "6": "..........YZPPZ.", "7": "............PPP.", "8": "............PPP."}}}};

/* ---------- v4.76 job spec §10: unified wardrobe — face slot, standalone back items, old COS hats folded in ---------- */
WRSL.splice(WRSL.findIndex(s=>s[0]==='hair')+1,0,['face','หน้า']);
const WR_ACCP=20000;
for(const k in ART_WR_FB.FACE){const o=ART_WR_FB.FACE[k];WRO['fc_'+k]={g:'ACC',name:o.name,pal:o.pal,face:o.face};WR_PRICE['fc_'+k]=WR_ACCP}
for(const k in ART_WR_FB.BACK){const o=ART_WR_FB.BACK[k];WRO['bk_'+k]={g:'ACC',name:o.name,pal:o.pal,back:o.back};WR_PRICE['bk_'+k]=WR_ACCP}
for(const c in COS){const hk=COS[c].hat;if(HATS[hk])WRO['cos_'+c]={g:'COS',name:COS[c].n,hat:HATS[hk]}}
const WRACC_SL=o=>o.face?'face':o.back?'back':o.hat?'hat':null;
const _wrOwnF=wrOwn;wrOwn=function(id){const o=WRO[id];if(o&&o.g==='COS')return!!P&&(P.cos||[]).includes(id.slice(4));return _wrOwnF.apply(this,arguments)};
const _wrLockF=wrLockTxt;wrLockTxt=function(id){const o=WRO[id];if(o&&o.g==='COS')return'หาได้จากการขุด';return _wrLockF.apply(this,arguments)};
const _wrActF=wrAct;wrAct=function(a,x,y){const o=WRO[x];if(a==='wrset'&&o&&(o.g==='ACC'||o.g==='COS')){if(!wrOwn(x))return;P.look=P.look||defLook();const W=P.look.wr=P.look.wr||{},sl=WRACC_SL(o);if(sl)W[sl]=x;if(o.g==='COS')P.eq.costume=x.slice(4);save();return}
 if(a==='wr'&&x==='hat'&&P&&P.eq){if(y&&y.startsWith('cos_'))P.eq.costume=y.slice(4);else if(P.eq.costume&&WRO['cos_'+P.eq.costume])P.eq.costume=null}return _wrActF.apply(this,arguments)};
/* old costume tab: same hats now live in the wardrobe hat slot */
const _cosSync=()=>{try{if(P&&P.eq&&P.eq.costume&&WRO['cos_'+P.eq.costume]&&P.look&&P.look.wr&&P.look.wr.hat&&P.look.wr.hat.startsWith('cos_')&&P.look.wr.hat!=='cos_'+P.eq.costume)P.look.wr.hat='cos_'+P.eq.costume}catch(e){}};
