/* v5.00 Fashion tab (HANDOFF §5): sub-tabs หน้าตา · เสื้อผ้า · อาวุธ · ตู้เสื้อผ้า, swatches, hair thumbnails, wardrobe card grid with try-on.
 * Also wires Art batch27 FASHION3 + batch31 FASHION4 (aura / backfx / shimmer) into the wardrobe. */
{const D=ART_WR34;
 for(const k in D.F3){WRO[k]=Object.assign({g:'FASHION'},D.F3[k]);WR_PRICE[k]=k==='worldtarot'?300000:D.F3[k].aura?120000:30000}
 for(const k in D.F4){WRO[k]=Object.assign({g:'FASHION',leg:1},D.F4[k]);WR_PRICE[k]=500000}
 for(const k in D.AU){const im=new Image();im.src=D.AU[k];WRAUI[k]=im}}
const WRBFX={},WRSHM={};for(const k in ART_WR34.BF){const a=new Image();a.src=ART_WR34.BF[k];WRBFX[k]=a;const b=new Image();b.src=ART_WR34.SH[k];WRSHM[k]=b}
/* wear: legendary set also carries backfx + shimmer */
{const _wa=wrAct;wrAct=function(a,x,y){const r=_wa.apply(this,arguments);try{if(a==='wrset'&&wrOwn(x)&&P.look&&P.look.wr){const W=P.look.wr,o=WRO[x];if(o&&o.g==='FASHION'){if(o.backfx)W.bfx=o.backfx;else delete W.bfx;if(o.shimmer)W.shm=o.shimmer;else delete W.shm}}
 if(a==='wr'&&x==='aura'&&P.look&&P.look.wr){delete P.look.wr.bfx;delete P.look.wr.shm}}catch(e){}return r}}
{const _ad=wrAuraDraw;wrAuraDraw=function(e){_ad.apply(this,arguments);try{const w=e.look&&e.look.wr,im=w&&w.bfx&&WRBFX[w.bfx];if(!im||!im.complete||!im.naturalWidth)return;const sx=Math.round(SX(e.x,e.y)),sy=Math.round(SY(e.x,e.y)),f=(G.t*6|0)%4;cx.drawImage(im,f*48,0,48,48,sx-24,sy-47,48,48)}catch(err){}}}
{const _dh=drawHero;drawHero=function(e,fr,o){const r=_dh.apply(this,arguments);try{const w=e&&e.look&&e.look.wr,im=w&&w.shm&&WRSHM[w.shm];if(im&&im.complete&&im.naturalWidth&&r&&r.sx!=null){const o4=WRO[w.top]||{},hn=(o4.hat||[]).length,f=(G.t*6|0)%4;cx.drawImage(im,f*24,0,24,16,Math.round(r.sx-12),Math.round(r.sy+hn+5),24,16)}}catch(err){}return r}}

/* ---------- UI ---------- */
let FS={t:'face',f:'all',tr:null,rot:0};const FSIMG={};
function fsImg(L,job,cos,i){const k=JSON.stringify(L)+job+(cos||'')+'|'+(i|0);if(FSIMG[k])return FSIMG[k];let u='';try{const f=heroL(L,job,cos);u=(f[i%f.length]||f[0]).toDataURL()}catch(e){}const ks=Object.keys(FSIMG);if(ks.length>400)for(const x of ks.slice(0,200))delete FSIMG[x];return FSIMG[k]=u}
function fsTryW(W0,x){const W=Object.assign({},W0||{}),o=WRO[x];if(!o)return W;
 if(o.g==='ACC'||o.g==='COS'){const sl=typeof WRACC_SL==='function'?WRACC_SL(o):null;if(sl)W[sl]=x;return W}
 for(const s of['hat','top','legs','back'])if(o[s]&&(!(typeof o[s]==='object'&&!Array.isArray(o[s]))||Object.keys(o[s]).length))W[s]=x;else delete W[s];if(o.wpn)W.wpn=x;if(o.aura)W.aura=o.aura;if(o.backfx)W.bfx=o.backfx;else delete W.bfx;if(o.shimmer)W.shm=o.shimmer;else delete W.shm;return W}
function fsWorn(x){const W=P.look&&P.look.wr;if(!W)return false;for(const s in W)if(W[s]===x)return true;return false}
function fsList(){return Object.keys(WRO).filter(k=>{const o=WRO[k];if(!o||o.hide)return false;if(FS.f==='own')return wrOwn(k);if(FS.f==='shop')return!!WR_PRICE[k]&&!wrOwn(k);if(FS.f==='boss')return o.g==='BOSS';return true})}
const fsK=n=>n>=1e6?(n/1e6).toFixed(n%1e6?1:0)+'M':n>=1000?Math.round(n/1000)+'k':String(n);
function fsSub(){return'<div class="fsub" role="tablist">'+[['face','หน้าตา'],['cloth','เสื้อผ้า'],['wpn','อาวุธ'],['wr','ตู้เสื้อผ้า']].map(([k,n])=>`<button role="tab" data-a="fst:${k}" class="${FS.t===k?'on':''}" aria-selected="${FS.t===k}">${n}</button>`).join('')+'</div>'}
function fsStage(L,cos,cap,sub,nav){const u=fsImg(L,P.job,cos,FS.rot);return`<div class="fstage${nav?' wide':''}">${nav?'<button class="fsnav" data-a="fsp:-1" aria-label="ชุดก่อนหน้า">◀</button>':''}<div class="fsfig"><img alt="ตัวอย่างตัวละคร" src="${u}">${cap?`<b>${esc(cap)}</b>`:''}${sub?`<span>${esc(sub)}</span>`:''}${nav?'':`<div class="fsrot"><button data-a="fsr:0" class="${FS.rot===0?'on':''}">หน้า</button><button data-a="fsr:1" class="${FS.rot===1?'on':''}">หลัง</button></div>`}</div>${nav?'<button class="fsnav" data-a="fsp:1" aria-label="ชุดถัดไป">▶</button>':''}</div>`}
function fsSw(k){const d=LOOK[k],L=P.look,v=L[k],j=JOB[P.job]||JOB.novice;const sw=(d.job?[[-1,k==='hc'?j.h:j.c]]:[]).concat(d.c.map((c,i)=>[i,c]));
 return`<div class="fsg"><b>${d.n}</b><div class="fssw">${sw.map(([i,c])=>`<button class="${v===i?'on':''}" data-a="lkc:${k}:${i}" aria-label="${d.n} ${i<0?'ตามอาชีพ':i+1}"><i style="background:${c||'#ccc'}">${i<0?'อ':''}</i></button>`).join('')}</div></div>`}
function fsSeg(k,n){const d=LOOK[k],v=P.look[k]|0,o=d.o.slice(0,n||d.o.length);return`<div class="fsg"><b>${d.n}</b><div class="fsseg c${Math.min(o.length,4)}">${o.map((t,i)=>`<button class="${v===i?'on':''}" data-a="lkc:${k}:${i}"${d.c&&d.c[i]?` style="--chip:${d.c[i]}"`:''}>${d.c&&d.c[i]?'<i></i>':''}${esc(t)}</button>`).join('')}</div></div>`}
function fsHair(){const L=P.look,d=LOOK.hair,cur=(L.hair|0)%6;return`<div class="fsg"><b>${d.n}</b><div class="fshair">${d.o.slice(0,6).map((t,i)=>{const L2=Object.assign({},L,{hair:i,hat:1,wr:L.wr?Object.assign({},L.wr,{hat:undefined,hair:undefined}):undefined});return`<button class="${cur===i?'on':''}" data-a="lkc:hair:${i}"><img alt="" src="${fsImg(L2,P.job,null,0)}"><span>${esc(t)}</span></button>`}).join('')}</div></div>`}
function fsMix(sls){const W=(P.look&&P.look.wr)||{};let h='';for(const[s,n]of WRSL){if(!sls.includes(s))continue;const op=wrOpts(s).filter(o=>o[2]);if(!op.length)continue;
 h+=`<div class="fsg"><b>${n} <small>จากตู้เสื้อผ้า</small></b><div class="fschip"><button data-a="wr:${s}:" class="${!W[s]?'on':''}">ค่าเริ่มต้น</button>`+op.map(([id,nm])=>`<button data-a="wr:${s}:${id}" class="${W[s]===id?'on':''}">${esc(s==='hair'?(typeof WRHN!=='undefined'&&WRHN[id])||id:nm)}</button>`).join('')+'</div></div>'}return h}
function fsBar(){return'<div class="fsbar"><button data-a="lkr">สุ่ม</button><button class="gr" data-a="lkd">คืนค่า</button><button class="mint" data-a="fssave">บันทึกลุค</button></div>'}
function fsLookTab(){const L=P.look,cos=P.eq.costume;
 if(FS.t==='face')return`<div class="fstop">${fsStage(L,cos)}<div class="fsr">${fsSw('skin')}${fsSw('hc')}${fsSw('ec')}</div></div>`+fsHair()+fsSeg('eye')+fsSeg('mouth')+`<div class="fs2">${fsSeg('blush')}${fsSeg('body')}</div>`+fsMix(['hair','face'])+fsBar();
 if(FS.t==='cloth')return`<div class="fstop">${fsStage(L,cos)}<div class="fsr">${fsSw('tc')}${fsSw('pc')}${fsSw('sc')}</div></div>`+fsSeg('top')+`<div class="fs2">${fsSeg('pants')}${fsSeg('hat')}</div>`+fsMix(['hat','top','legs','back'])+fsBar();
 return`<div class="fstop">${fsStage(L,cos)}<div class="fsr"><p class="small">สีอาวุธและลายอาวุธเป็นการแต่งสวยอย่างเดียว ไม่มีผลกับค่าพลัง</p></div></div>`+fsSeg('wc')+fsMix(['wpn'])+fsBar()}
function fsWrTab(){const L=P.look,W=L.wr||{},all=Object.keys(WRO).filter(k=>!WRO[k].hide),own=all.filter(wrOwn).length,ls=fsList();if(FS.tr&&!WRO[FS.tr])FS.tr=null;
 const x=FS.tr,o=x&&WRO[x],tw=x?fsTryW(W,x):W,L2=Object.assign({},L,{wr:tw}),cos=o&&o.g==='COS'?x.slice(4):P.eq.costume;
 const sub=o?(o.leg?'แฟชั่นตำนาน':o.g==='BOSS'?'ชุดบอส':o.g==='LEVEL'?'ชุดตามเลเวล':o.g==='ACC'?'เครื่องประดับ':o.g==='COS'?'หมวกคอสตูม':'แฟชั่น')+(o.aura?' มีออร่า':'')+(fsWorn(x)?' · ใส่อยู่':' · ลองใส่อยู่'):'ชุดที่ใส่อยู่ตอนนี้ · แตะการ์ดเพื่อลองใส่';
 let h=fsStage(L2,cos,o?o.name:'ลุคของฉัน',sub,1);
 h+=`<div class="fsfl">${[['all','ทั้งหมด '+all.length],['own','มีแล้ว '+own],['shop','ร้าน'],['boss','บอส']].map(([k,n])=>`<button data-a="fsf:${k}" class="${FS.f===k?'on':''}">${n}</button>`).join('')}<span class="small">ไม่มีผลกับค่าพลัง</span></div>`;
 h+='<div class="fsgrid">'+ls.map(k=>{const q=WRO[k],ow=wrOwn(k),wn=fsWorn(k),pr=WR_PRICE[k],lk=!ow&&!pr;const st=wn?['wn','ใส่อยู่']:ow?['ow','มีแล้ว']:pr?['pr',fsK(pr)]:['lk',q.g==='BOSS'?'บอส':wrLockTxt(k)];
  const u=fsImg(Object.assign({},L,{wr:fsTryW(W,k)}),P.job,q.g==='COS'?k.slice(4):P.eq.costume,0);
  return`<button class="fscard${FS.tr===k?' sel':''}${lk?' lk':''}${q.leg?' leg':''}" data-a="fsy:${k}" title="${esc(q.name)}"><img alt="" src="${u}"><span class="nm">${esc(q.name)}</span><span class="st ${st[0]}">${esc(st[1])}</span></button>`}).join('')+(ls.length?'':'<p class="small">ยังไม่มีชุดในหมวดนี้</p>')+'</div>';
 h+=fsMix(['aura']);
 let main='';if(!x)main='<button class="gold" disabled>แตะการ์ดเพื่อลองใส่</button>';else if(fsWorn(x))main='<button class="gold" disabled>ใส่อยู่</button>';else if(wrOwn(x))main=`<button class="mint" data-a="wrset:${x}">ใส่ชุดนี้</button>`;else if(WR_PRICE[x])main=`<button class="gold" data-a="wrbuy:${x}" ${P.gold<WR_PRICE[x]?'disabled':''}>ซื้อและใส่ ${WR_PRICE[x].toLocaleString()}G</button>`;else main=`<button class="gold" disabled>🔒 ${esc(wrLockTxt(x))}</button>`;
 h+=`<div class="fsbar wr"><button class="gr" data-a="fsoff">ถอดชุด</button>${main}</div>`;return h}
function fashHTML(){P.look=P.look||defLook();return'<div class="fash">'+fsSub()+(FS.t==='wr'?fsWrTab():fsLookTab())+'</div>'}
{const _dp=drawPanel;drawPanel=function(){_dp.apply(this,arguments);try{if(G.panel==='inv'&&pTab.inv==='look'&&P){const pn=$('panel');if(!pn)return;const sc=pn.querySelector('.fash')?pn.scrollTop:0;
 pn.innerHTML=H3('กระเป๋า')+tabs('inv',[['eq','อุปกรณ์'],['card','การ์ด'],['cos','คอสตูม'],['look','แต่งตัว'],['pet','สัตว์เลี้ยง']])+fashHTML();pn.scrollTop=sc}}catch(e){console.warn('fash',e)}}}
function fsRemove(){const W=P.look&&P.look.wr;if(!W)return;for(const s of['hat','top','legs','back','aura','bfx','shm','face'])delete W[s];if(P.eq&&P.eq.costume&&WRO['cos_'+P.eq.costume])P.eq.costume=null;if(!wrOn(W))delete P.look.wr;save()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#panel [data-a^="fs"]');if(!b||!P)return;const[a,x]=b.dataset.a.split(':');if(!/^fs(t|f|y|p|r|off|save)$/.test(a))return;e.stopPropagation();e.preventDefault();
 if(a==='fst'){FS.t=x;FS.rot=0}else if(a==='fsf'){FS.f=x}else if(a==='fsy'){FS.tr=FS.tr===x?null:x}else if(a==='fsr'){FS.rot=+x}
 else if(a==='fsp'){const ls=fsList();if(ls.length){const i=ls.indexOf(FS.tr);FS.tr=ls[((i<0?(+x>0?-1:0):i)+ +x+ls.length)%ls.length]}}
 else if(a==='fsoff'){fsRemove();FS.tr=null}else if(a==='fssave'){save();log('บันทึกลุคแล้ว')}
 drawPanel()},true);
/* GD v5.00: FASHION4 split — 4 in shop (500k), 4 as endgame chase drops; worldtarot = World tarot trial first-clear reward */
const F4DROP={phoenix:['ล้างคำสาปครบทั้ง 11 ภูมิ',0],chrono:['ราชาภูมิสาป 10 (รางวัลเต็ม)',1],skydragon:['บอสประจำสัปดาห์ (Lv200)',1],seraph:['เสียงสะท้อนของซีนอน (เร็ว ๆ นี้)',1]};
for(const k in F4DROP)delete WR_PRICE[k];delete WR_PRICE.worldtarot;
{const _lt=wrLockTxt;wrLockTxt=function(id){if(F4DROP[id])return F4DROP[id][0];if(id==='worldtarot')return'ผ่านด่านผนึก The World';return _lt.apply(this,arguments)}}
if(typeof PK!=='undefined'){for(const k of['rlm','f4p'])if(!PK.includes(k))PK.push(k)}
function fsGrant(id){if(!P||wrOwn(id)||!WRO[id])return;P.wrOwn=(P.wrOwn||[]).concat(id);banner('ได้ชุด '+WRO[id].name+'!',3);log('ได้ชุดแฟชั่น '+WRO[id].name+' · ดูได้ที่ กระเป๋า → แต่งตัว → ตู้เสื้อผ้า');if(typeof chime==='function')chime();save()}
function f4Roll(id){if(wrOwn(id))return;P.f4p=P.f4p||{};P.f4p[id]=(P.f4p[id]||0)+1;if(R()<1/40||P.f4p[id]>=60){P.f4p[id]=0;fsGrant(id)}}
function fsAutoGrant(){try{if(!P)return;if(P.triC&&P.triC.world)fsGrant('worldtarot');const fc=P.rlm&&P.rlm.fc;if(fc&&RLM.every((_,i)=>fc[i]>0))fsGrant('phoenix')}catch(e){}}
{const _rr=rlReward;rlReward=function(c,king){const r=_rr.apply(this,arguments);try{if(king&&c&&c.n===10&&c.full)f4Roll('chrono');fsAutoGrant()}catch(e){}return r}}
{const _ce=chEnd;chEnd=function(){const r=_ce.apply(this,arguments);fsAutoGrant();return r}}
{const _kf=kill;kill=function(m){const wk=G.ch&&G.ch.wk&&m===G.ch.b&&!m.dead;const r=_kf.apply(this,arguments);try{if(wk&&P.lv>=200)f4Roll('skydragon')}catch(e){}return r}}
{const _fh=fashHTML;fashHTML=function(){fsAutoGrant();return _fh.apply(this,arguments)}}
