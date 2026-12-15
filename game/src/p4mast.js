// GD: T4 mastery (stopgap until T5). M1 Lv160: T4 skills to Lv10, +25 SP, title. M2 Lv180: ascend 1 T4 skill (shape change). M3 Lv200: mastery aura + stat cap 130.
const MST_LV=[160,180,200],MST_SP=25,MST_TITLE='ปรมาจารย์ขั้น 4';
function mstRank(){if(!P||jobT()<4)return 0;let r=0;for(const l of MST_LV)if(P.lv>=l)r++;return r}
const ASC={su_ring:'expand',su_lance:'explode',su_fall:'onepoint',wr_rift:'fan',wr_wall:'pillarL',wr_split:'lance',ab_gate:'follow',ab_slave:'bigsum',ab_devour:'twice',
 gx_orbit:'explode',gx_const:'fork',gx_rain:'metline',ec_turret:'bigsum',ec_pierce:'fan',ec_eclipse:'palhalf',ty_storm:'expand',ty_pull:'follow',ty_typhoon:'onepoint',
 nm_scythe:'explode',nm_mark:'refund',nm_night:'reapheal',sw_net:'follow',sw_bounce:'fork',sw_veil:'metline',et_temple:'palhalf',et_angel:'shieldpal',et_light:'cleanse',
 an_tree:'healzone',an_root:'follow',an_wake:'bigsum'};
function ascOk(k){return mstRank()>=2&&P.asc===k&&ASC[k]&&(JOB[P.job].sk||[]).includes(k)}
{const _so=shapeOf;shapeOf=function(k){if(P&&ascOk(k))return{id:'asc_'+k,s:ASC[k],mi:-1,T:4,asc:1};return _so.apply(this,arguments)}}
// M1: T4 skills to Lv10
{const _sm=skMax;skMax=function(k){const r=_sm(k);if(r===5&&!P2K.has(k)&&SKT[k]===4&&mstRank()>=1)return 10;return r}}
// M1: +25 SP
{const _se=spEarned;spEarned=function(lv,job){const n=_se.apply(this,arguments);const L=lv!=null?lv:P.lv,t=job?(JOB[job]?JOB[job].t|0:0):jobT();return n+(t>=4&&L>=MST_LV[0]?MST_SP:0)}}
// M3: stat cap 130
{const _sc=stCap;stCap=function(){const r=_sc();return mstRank()>=3?Math.max(r,130):r}}
// rank-up notices + title
let _mstR=-1;function mstCheck(){const r=mstRank();if(_mstR<0){_mstR=r;return}if(r>_mstR){_mstR=r;spRecalc();
 if(r===1){if(!P.title)P.title=MST_TITLE;banner('ปรมาจารย์ขั้น 1: สกิลขั้น 4 อัปได้ถึง Lv10 · +'+MST_SP+' SP',3)}
 else if(r===2){banner('ปรมาจารย์ขั้น 2: เลือกสกิลขั้น 4 ที่จะตื่นรู้ได้ในหน้าต้นสกิล',3)}
 else if(r===3){banner('ปรมาจารย์ขั้น 3: ออร่าปรมาจารย์ · เพดานสเตตัส 130',3)}save()}}
{const _st=setTick;setTick=function(dt){_st.apply(this,arguments);try{if(P&&!P.dead)mstCheck()}catch(e){}}}
// M3 aura (cosmetic, respects "no aura")
{const _sd=setDraw;setDraw=function(){_sd.apply(this,arguments);try{if(!P||P.dead||mstRank()<3||P.aura==='none')return;const sx=SX(P.x,P.y),sy=SY(P.x,P.y);cx.fillStyle='#ffe27a';
 for(let i=0;i<10;i++){const a=G.t*1.6+i*.628;cx.globalAlpha=.55+.35*Math.sin(G.t*4+i);cx.fillRect(Math.round(sx+Math.cos(a)*12),Math.round(sy+Math.sin(a)*5),2,2)}cx.globalAlpha=1}catch(e){}}}
// M2 picker in the tree tab
function ascHTML(){if(mstRank()<2)return'';const sk=JOB[P.job].sk||[];return`<div class="li"><div><b>✦ ตื่นรู้สกิล (ปรมาจารย์ขั้น 2)</b> <span class="small">เลือก 1 สกิลขั้น 4 ให้เปลี่ยนรูปแบบ · เปลี่ยนได้ฟรีในเมือง</span></div></div><div class="mods">`+
 sk.map(k=>`<button data-a="asc:${k}" class="${P.asc===k?'cur':''}">${P.asc===k?'✓ ':''}${esc(SK[k].n)}<br><span class="small">${esc(TRSHT[ASC[k]]||'')}</span></button>`).join('')+`</div>`}
function ascPick(k){if(mstRank()<2||!(JOB[P.job].sk||[]).includes(k))return;if(P.asc&&P.asc!==k&&MAP!=='town'){log('เปลี่ยนสกิลตื่นรู้ได้ในเมืองเท่านั้น');return}P.asc=k;log('ตื่นรู้: '+SK[k].n);save()}
{const _th=treeHTML;treeHTML=function(){const h=_th.apply(this,arguments);try{return ascHTML()+h}catch(e){return h}}}
// QA/GD: ascended shapes ignore trF (full shape bonus), including deferred hits scheduled during the cast
{const _caA=cast;cast=function(k,s,t){if(!(P&&ascOk(k)))return _caA.apply(this,arguments);const _l=later;TRF1++;later=function(tm,f){return _l(tm,function(){TRF1++;try{return f.apply(this,arguments)}finally{TRF1--}})};try{return _caA.apply(this,arguments)}finally{later=_l;TRF1--}}}
