/* ---------- v5.16: fight controls redesign (UI HANDOFF §10, boards 14–16) + Art batch 35 skill icons ----------
 * Round pink attack button, 4 skills per page on an arc, ⇄ pager, 70px ult with conic charge ring, 50px round
 * dodge/potion/tarot (F/G replace tarot only when something is near), cooldown sweep + seconds, SP-short tint,
 * ready glow, long-press detail card, floating joystick on the left half. Keyboard badges only on non-touch. */
const CTL={pg:0,cdW:{},rdy:{}};
const CTLT3={};try{for(const j in T3SK)CTLT3[T3SK[j][0]]=j}catch(e){}
function skIco(k){const B=SKICON.bleed,s=SK[k];if(!s)return SKICON.fallback.hit_none;if(B[k])return B[k];if(CTLT3[k]&&B['x_'+CTLT3[k]])return B['x_'+CTLT3[k]];return SKICON.fallback[s.k+'_'+(s.el||'none')]||SKICON.fallback['hit_'+(s.el||'none')]||SKICON.fallback.hit_none}
const ctlPages=()=>Math.max(1,Math.ceil(barSkills().length/4));
const ctlFine=()=>matchMedia('(hover:hover) and (pointer:fine)').matches;
const ctlWide=()=>innerHeight<=520||innerHeight<=560&&innerWidth>=640;
{const _bs=buildSkills;buildSkills=function(){_bs.apply(this,arguments);try{ctlBuild()}catch(e){console.error(e)}}}
function ctlBuild(){const box=$('skills');if(!box)return;box.classList.add('ctl2');box.classList.toggle('kb',ctlFine());const bar=barSkills();if(CTL.pg>=ctlPages())CTL.pg=0;
 bar.forEach((k,i)=>{const b=$('sk'+i);if(!b)return;let im=b.querySelector('img.si');if(!im){im=document.createElement('img');im.className='si';im.alt='';b.insertBefore(im,b.querySelector('.nm'))}im.src=skIco(k);
  if(!b.querySelector('b.cds')){const c=document.createElement('b');c.className='cds';b.appendChild(c)}const nm=b.querySelector('.nm');if(nm)nm.classList.remove('lbl')});
 const ub=$('syu');if(ub){const p=ultPath(),t3=JOB[P.job].t>=3,ik=SKICON.bleed[(t3?'ult3_':'ult_')+p]||SKICON.bleed['ult_'+p]||(JOB[p]&&JOB[p].sk&&skIco(JOB[p].sk[JOB[p].sk.length-1]));if(ik&&!ub.querySelector('img.si')){const im=document.createElement('img');im.className='si';im.src=ik;im.alt='';ub.insertBefore(im,ub.firstChild)}}
 for(let i=bar.length;i<ctlPages()*4;i++){const e=document.createElement('button');e.className='sk s pp emp';e.id='ske'+i;e.dataset.s='bar';e.setAttribute('aria-label','ช่องว่าง ใส่สกิล');e.innerHTML='<span class="nm">ช่องว่าง</span>';box.appendChild(e)}
 if(!$('sypg')){const pg=document.createElement('button');pg.className='sk pp';pg.id='sypg';pg.dataset.s='pg';pg.setAttribute('aria-label','สลับชุดสกิล');box.appendChild(pg)}
 ctlPgPaint();ctlShowPage();layoutCluster()}
function ctlPgPaint(){const b=$('sypg');if(!b)return;const n=ctlPages();b.hidden=n<2;b.innerHTML='⇄ สลับ <span class="pgd">'+Array.from({length:n},(_,i)=>`<i class="${i===CTL.pg?'on':''}"></i>`).join('')+'</span>'}
function ctlShowPage(){const bar=barSkills(),N=ctlPages()*4;for(let i=0;i<N;i++){const b=$(i<bar.length?'sk'+i:'ske'+i);if(b)b.classList.toggle('off4',Math.floor(i/4)!==CTL.pg)}}
function ctlPage(d){const n=ctlPages();if(n<2)return;CTL.pg=(CTL.pg+(d||1)+n)%n;ctlPgPaint();ctlShowPage();layoutCluster()}
{const _sk=sysKey;sysKey=function(s){if(s==='pg')return ctlPage(1);if(s==='bar')return openPanel('skills','bar');return _sk.apply(this,arguments)}}
/* layout: positions are offsets from the attack-button centre, +x right / +y up (board 14 at 390×844, board 16 landscape) */
layoutCluster=function(){const box=$('skills'),a=$('skA');if(!a||!box)return;const wide=ctlWide(),sc=wide?.96:1,aw=a.offsetWidth||100,AX=74,AY=82;
 a.style.right=(AX-aw/2)+'px';a.style.bottom=(AY-aw/2)+'px';
 const put=(el,dx,dy)=>{if(!el)return;const w=el.offsetWidth||50,h=el.offsetHeight||50;el.style.right=(AX-dx*sc-w/2)+'px';el.style.bottom=(AY+dy*sc-h/2)+'px'};
 const R=wide?118:138,ANG=wide?[190,152,114,76]:[181,145,109,74],bar=barSkills(),N=ctlPages()*4;
 for(let i=0;i<N;i++){const el=$(i<bar.length?'sk'+i:'ske'+i),a2=ANG[i%4]*Math.PI/180;put(el,R*Math.cos(a2),R*Math.sin(a2)+10)}
 const near=ctlNear();const SM=wide?{r:[-190,-12],q:[-250,-12],t:[-310,-12]}:{r:[42,214],q:[42,292],t:[42,370]};
 for(const s of['r','q','t','f','g']){const el=$('sy'+s);if(!el)continue;const show=s==='r'||s==='q'||(s===near||(s==='t'&&!near));el.classList.toggle('off4',!show);if(show)put(el,...SM[s==='f'||s==='g'?'t':s])}
 put($('syu'),wide?-215:-72,wide?92:238);if(!wide){put($('syz'),-252,150);put($('sypg'),-148,150)}fitKey='';fitCluster();if(wide)ctlWideChips()};
/* board 16: auto + pager sit just above the joystick (left 24, top ≈196 on 844×390) */
function ctlWideChips(){const a=$('skA'),F=$('frame'),z=$('syz'),pg=$('sypg');if(!a||!F||!z)return;const A=a.getBoundingClientRect(),R=F.getBoundingClientRect(),k=A.width/(a.offsetWidth||100)||1,cx=A.left+A.width/2,cy=A.top+A.height/2,jy=$('joy'),J=jy&&jy.offsetParent?jy.getBoundingClientRect():null;
 const top=J?J.top-R.top-z.offsetHeight*k-12:196,mb=$('menuB'),M=mb&&mb.offsetParent?mb.getBoundingClientRect():null,x0=M&&M.bottom-R.top>top-4&&M.top-R.top<top+z.offsetHeight*k+4?Math.round(M.right-R.left)+22:24;const place=(el,left)=>{if(!el)return;const w=el.offsetWidth,h=el.offsetHeight,px=R.left+left+w*k/2,py=R.top+top+h*k/2,dx=(px-cx)/k,dy=(cy-py)/k;el.style.right=(74-dx-w/2)+'px';el.style.bottom=(82+dy-h/2)+'px'};
 place(z,x0);place(pg,x0+z.offsetWidth*k+8)}
function ctlNear(){if(!P||P.dead)return null;try{if(townNpcNear&&townNpcNear())return'f';if(typeof I3MAP==='function'&&I3MAP())return'f';if(MAP==='world'&&[BEAR,PQN,ALTAR,FORT].some(o=>o&&dist(P,o)<3.2))return'f';if(G.spots&&G.spots.some(s=>dist(s,P)<2.2))return'f';
 const t=P.tg&&!P.tg.dead&&!P.tg.boss&&dist(P.tg,P)<4?P.tg:null;if(t&&t.hp<t.mhp*.3)return'g'}catch(e){}return null}
/* per-frame states: cooldown seconds, SP-short tint, ready glow, ult charge ring, near-node swap */
let CTLNK='';
{const _h=hud;hud=function(){_h.apply(this,arguments);try{ctlTick()}catch(e){}}}
function ctlTick(){if(!P||!$('skills')||!$('skills').classList.contains('ctl2'))return;const bar=barSkills(),now=performance.now();
 bar.forEach((k,i)=>{const el=$('sk'+i);if(!el)return;const l=skLv(k),cd=P.scd[k]||0,c=el.querySelector('b.cds'),s=SK[k];const txt=cd>0?(cd>=10?Math.ceil(cd):cd.toFixed(1)):'';if(c&&c.textContent!==txt)c.textContent=txt;{const cv2=el.querySelector('.cdv');if(cv2){const pc=cd>0?Math.min(100,cd/skData(k).cd*100):0,bg=pc>0?`conic-gradient(rgba(30,18,38,.72) ${pc.toFixed(1)}%,rgba(30,18,38,.18) 0)`:'none';if(cv2.style.background!==bg)cv2.style.background=bg}}
  el.classList.toggle('nosp',!!l&&cd<=0&&P.sp<s.sp);el.classList.toggle('unl',!l);if(CTL.cdW[k]&&cd<=0)CTL.rdy[k]=now+600;CTL.cdW[k]=cd>0;el.classList.toggle('rdy',(CTL.rdy[k]||0)>now)});
 const ub=$('syu');if(ub){const c=P.ultCd||0,mx=JOB[P.job].t>=3?75:ULT_CD,pct=c>0?Math.round((1-c/mx)*100):100;ub.style.setProperty('--uc',pct*3.6+'deg');const lb=$('sytu'),t=c>0?pct+'%':'พร้อม!';if(lb&&lb.textContent!==t)lb.textContent=t}
 const nk=ctlNear()||'';if(nk!==CTLNK){CTLNK=nk;layoutCluster()}}
/* long-press 0.35 s = detail card; drag out + release = cancel; tap fires on release */
{let lp=null;const card=()=>{let c=$('skTip');if(!c){c=document.createElement('div');c.id='skTip';c.className='sktip';$('hud').appendChild(c)}return c};
 const hideC=()=>{const c=$('skTip');if(c)c.hidden=true};
 const show=(b)=>{const k=barSkills()[+b.dataset.k];if(!k)return;const s=skData(k),l=skLv(k),dm=!NODMG.includes(s.k)&&s.m;const c=card();
  c.innerHTML=`<div><b>${esc(SK[k].n)}</b><span class="lv">Lv ${l}</span></div><div class="small">${esc(SK[k].d||KIND[s.k]||'')}${dm?' · แรง '+Math.round((s.mul||s.m)*100)+'%':''}</div><div class="small sub">SP ${s.sp} · คูล ${s.cd} วิ · ปล่อยนิ้วนอกปุ่มเพื่อยกเลิก</div>`;c.hidden=false;const r=b.getBoundingClientRect(),H=$('hud').getBoundingClientRect();c.style.right=Math.max(8,H.right-r.left+8)+'px';c.style.bottom=Math.max(8,H.bottom-r.top-c.offsetHeight/2-r.height/2)+'px'};
 const box=()=>$('skills');
 document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('#skills.ctl2 button[data-k]');if(!b)return;e.stopImmediatePropagation();e.preventDefault();b.classList.add('down');
  lp={b,id:e.pointerId,long:false,out:false,t:setTimeout(()=>{if(lp&&lp.b===b){lp.long=true;show(b)}},350)};try{b.setPointerCapture(e.pointerId)}catch(_){} },true);
 document.addEventListener('pointermove',e=>{if(!lp||e.pointerId!==lp.id)return;const r=lp.b.getBoundingClientRect();lp.out=e.clientX<r.left-12||e.clientX>r.right+12||e.clientY<r.top-12||e.clientY>r.bottom+12;lp.b.classList.toggle('cxl',lp.out)},true);
 const up=e=>{if(!lp||e.pointerId!==lp.id)return;clearTimeout(lp.t);const{b,long,out}=lp;lp=null;b.classList.remove('down','cxl');hideC();CTL.tapT=performance.now();if(e.type==='pointerup'&&!long&&!out)useSkill(+b.dataset.k,1)};
 document.addEventListener('pointerup',up,true);document.addEventListener('pointercancel',up,true);
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#skills.ctl2 button[data-k]');if(b&&e.detail>0&&performance.now()-(CTL.tapT||0)<900){e.stopImmediatePropagation();e.preventDefault()}},true);
 // swipe up/down on the skill arc flips the page
 let sw=null;document.addEventListener('touchstart',e=>{const t=e.touches[0];if(t&&e.target.closest&&e.target.closest('#skills.ctl2'))sw={y:t.clientY,x:t.clientX};else sw=null},{capture:true,passive:true});
 document.addEventListener('touchend',e=>{if(!sw)return;const t=e.changedTouches[0],dy=t.clientY-sw.y;if(Math.abs(dy)>48&&Math.abs(dy)>Math.abs(t.clientX-sw.x)*1.5)ctlPage(dy<0?1:-1);sw=null},{capture:true,passive:true})}
/* floating joystick: drag anywhere on the left half of the map (a plain tap still walks there) */
{const j=$('joy');if(j){const kn=j.firstElementChild;if(kn&&!j.querySelector('.ar'))j.insertAdjacentHTML('beforeend','<b class="ar u"></b><b class="ar d"></b><b class="ar l"></b><b class="ar r"></b>');
 let fj=null;const home=()=>{j.style.left='';j.style.top='';j.style.bottom='';j.classList.remove('fl')};
 cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'||!run||G.panel)return;const F=$('frame').getBoundingClientRect();if(e.clientX-F.left>F.width/2)return;fj={id:e.pointerId,x:e.clientX,y:e.clientY,on:false}},true);
 cv.addEventListener('pointermove',e=>{if(!fj||e.pointerId!==fj.id)return;const F=$('frame').getBoundingClientRect(),dx0=e.clientX-fj.x,dy0=e.clientY-fj.y;
  if(!fj.on){if(Math.hypot(dx0,dy0)<14)return;fj.on=true;const w=j.offsetWidth||124;j.classList.add('fl','on');j.style.left=(fj.x-F.left-w/2)+'px';j.style.top=(fj.y-F.top-w/2)+'px';j.style.bottom='auto';JOY.on=true;JOY.id=e.pointerId;G.ptr=false;if(P){P.dest=null;P.path=null;if(P.dig)digStop()}}
  const R0=(j.offsetWidth||124)/2,mx=R0*.7;let dx=dx0,dy=dy0;const d=Math.hypot(dx,dy);if(d>mx){dx*=mx/d;dy*=mx/d}kn.style.transform=`translate(${dx}px,${dy}px)`;const m=Math.hypot(dx,dy)/mx;JOY.x=m<.18?0:dx/mx;JOY.y=m<.18?0:dy/mx;e.stopImmediatePropagation()},true);
 const end=e=>{if(!fj||e.pointerId!==fj.id)return;const was=fj.on;fj=null;if(!was)return;JOY.on=false;JOY.x=JOY.y=0;JOY.id=null;kn.style.transform='';j.classList.remove('on');home();e.stopImmediatePropagation()};
 cv.addEventListener('pointerup',end,true);cv.addEventListener('pointercancel',end,true)}}
