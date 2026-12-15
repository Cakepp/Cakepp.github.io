/* ---------- v4.46: job tier 3 skills, tier 4, skill page redesign, pal skills 2/3 ---------- */
const SKKN={a:'โจมตี',p:'พาสซีฟ',s:'บัฟตัวเอง',t:'บัฟทีม'};
function skActCard(k,bar){const s=SK[k],l=P.skl[k]||0,mx=skMax(k),i=bar.indexOf(k),dm=!NODMG.includes(s.k)&&s.m,mult=(s.shots||1)*(s.k==='dot'?s.ticks:s.k==='summon'?Math.round(s.dur/.8)*(s.cnt||1):1);
 const now=dm?Math.round(s.m*mult*skLvm(Math.max(1,l))*100):0,nx=dm?Math.round(s.m*mult*skLvm(l+1)*100):0;
 const eff=dm?`แรง <b>${now}%</b>${l&&l<mx?` <span class="sknx">→ ${nx}%</span>`:''}`:s.k==='heal'?`ฮีล ${Math.round(s.heal*100*skLvm(Math.max(1,l)))}% ของ HP`:s.k==='buff'?`บัฟนาน ${s.dur} วิ`:KIND[s.k];
 return`<div class="skc${l?'':' off'}">${SKI[k]?`<img class="sip" src="${SKI[k]}" alt="">`:`<div class="sip skph">${esc(s.n.slice(0,2))}</div>`}<div class="skb"><div><b>${esc(s.n)}</b> <span class="tag ta">${KIND[s.k]||'โจมตี'}</span>${s.big?' <span class="tag tbig">ท่าใหญ่</span>':''} ${i>=0?`<span class="tag tin">แถบช่อง ${i+1}</span>`:'<span class="tag tout">ไม่อยู่ในแถบ</span>'}</div>
  <div class="small">${pips(l,mx)} <b>Lv ${l}/${mx}</b> · ${eff}</div><div class="small">SP ${s.sp} · คูลดาวน์ ${s.cd} วิ${s.el&&EL[s.el]?' · ธาตุ'+EL[s.el].n:''}</div>
  ${l>=3?`<div class="mods">${s.mods.map((m,j)=>`<button data-a="mod:${k}:${j+1}" class="${P.mod[k]===j+1?'cur':''}" title="${esc(m.d)}">${P.mod[k]===j+1?'✓ ':''}${esc(m.n)}: ${esc(m.d)}</button>`).join('')}</div>`:`<div class="small skhint">ถึง Lv 3 เลือกแบบเสริมได้ 1 อย่าง</div>`}</div>
  <button class="skup" data-a="skup:${k}" ${P.spt<1||l>=mx?'disabled':''} aria-label="อัป ${esc(s.n)}">${l>=mx?'MAX':'+'}</button></div>`}
function skP2Card(r){const sel={s:p2Sel('s'),t:p2Sel('t')},L=p2List(),nB={s:L.filter(x=>x[3]==='s'&&P.skl[x[0]]).length,t:L.filter(x=>x[3]==='t'&&P.skl[x[0]]).length};
 const l=P.skl[r[0]]||0,mx=r[6],f=p2f(Math.min(5,Math.max(1,l))),d=r[3]==='p'?r[4](Math.max(1,l)):r[4](f),d2=l&&l<mx?(r[3]==='p'?r[4](l+1):r[4](p2f(Math.min(5,l+1)))):'',b=P.buffs.find(x=>x.k===r[0]&&x.t>0),cd=(P.bcd||{})[r[0]]>G.t?Math.ceil(P.bcd[r[0]]-G.t):0,on=r[3]!=='p'&&sel[r[3]]&&sel[r[3]][0]===r[0];
 const st=r[3]==='p'?'':l?(b?`<span class="ok">● ทำงาน ${Math.ceil(b.t)} วิ</span>`:!on?'ไม่ได้ใส่ช่องบัฟ':cd?`คูลดาวน์ ${cd} วิ`:'พร้อม · ร่ายเองตอนสู้'):'';
 const pick=r[3]!=='p'&&l&&nB[r[3]]>1?(on?' <span class="tag tin">ใส่ช่องบัฟอยู่</span>':` <button class="alt" data-a="bsel:${r[3]}:${r[0]}" style="min-height:28px;padding:2px 8px">ใช้บัฟนี้</button>`):'';
 return`<div class="skc${l?'':' off'}"><img class="sip sm" src="${P2I[r[1]]}" alt=""${r[7]?` style="filter:hue-rotate(${r[7]}deg)"`:''}><div class="skb"><div><b>${esc(r[2])}</b> <span class="tag t${r[3]}">${SKKN[r[3]]}</span></div><div class="small">${pips(l,mx)} <b>Lv ${l}/${mx}</b></div><div class="small">${esc(d)}${r[3]!=='p'?' · นาน '+P2DUR[r[3]]+' วิ':''}${d2&&d2!==d?`<div class="sknx">ขั้นถัดไป: ${esc(d2)}</div>`:''}</div>${st||pick?`<div class="small">${st}${pick}</div>`:''}</div><button class="skup" data-a="skup:${r[0]}" ${P.spt<1||l>=mx?'disabled':''} aria-label="อัป ${esc(r[2])}">${l>=mx?'MAX':'+'}</button></div>`}
function skCoreHTML(){const j=JOB[P.job],bar=barSkills(),L=p2List(),cs=coreSkills(),t=j.t|0,cap=5+(t>=3?5:0)+(t>=4?5:0);
 const canUp=k=>(P.skl[k]||0)<skMax(k);const anyUp=cs.some(canUp)||L.some(r=>canUp(r[0]));
 let h=`<div class="skhd"><div><b class="spbig">${P.spt}</b><span class="small">แต้มสกิล</span></div><div class="small">SP แต้มเดียว ใช้ทั้งสกิลและต้นสกิล · ได้ 1 แต้มต่อเลเวล + โบนัสเปลี่ยนอาชีพ · สกิลขั้นปัจจุบันอัปได้ถึง <b>5</b> สกิลขั้นก่อนหน้าปลดถึง <b>10</b><br>แถบสกิล <b>${BARN()} ช่อง</b> · แตะ + เพื่ออัป</div><div class="bt"><button data-a="autosk" ${P.spt<1||!anyUp?'disabled':''}>อัปอัตโนมัติ</button>${spResetBtn()}</div></div>`;
 h+=`<div class="sklg"><span class="tag ta">โจมตี</span> ใช้จากแถบสกิล <span class="tag tp">พาสซีฟ</span> ทำงานตลอด <span class="tag ts">บัฟ</span> ร่ายเองตอนสู้</div>`;
 if(!t){h+=`<div class="sktier"><div class="sksum"><b>มือใหม่</b></div>${skActCard('bash',bar)}</div><p class="small">💎 พาสซีฟและ ✨ บัฟ ปลดเมื่อเปลี่ยนอาชีพขั้น 1 (Lv ${JOBLV[0]})</p>`}
 const path=jobPath(P.job).filter(q=>JOB[q].t>=1).reverse();
 for(const q of path){const o=JOB[q],tt=o.t,rows=L.filter(r=>r[8]===tt||(tt===1&&r[8]===1)),acts=o.sk,todo=acts.filter(canUp).length+rows.filter(r=>canUp(r[0])).length,cur=q===P.job;
  h+=`<details class="sktier"${cur?' open':''}><summary><span class="rtag" style="background:${o.c};color:#fff;text-shadow:0 1px 0 #000">ขั้น ${tt}</span> <b>${esc(o.n)}</b>${cur?' <span class="tag tnew">ปัจจุบัน</span>':''} <span class="small">${acts.length} โจมตี${rows.length?' · '+rows.length+' พาสซีฟ/บัฟ':''} · ${todo?'<b>อัปได้ '+todo+'</b>':'ครบแล้ว ✓'}</span></summary>`
   +(acts.length?'<div class="skgrp">⚔️ สกิลโจมตี</div>'+acts.map(k=>skActCard(k,bar)).join(''):'')
   +(rows.some(r=>r[3]==='p')?'<div class="skgrp">💎 พาสซีฟ <span class="small">ทำงานตลอด ไม่ใช้ช่อง</span></div>'+rows.filter(r=>r[3]==='p').map(skP2Card).join(''):'')
   +(rows.some(r=>r[3]!=='p')?'<div class="skgrp">✨ บัฟ <span class="small">ใช้ได้ทีละ 1 บัฟตัวเอง + 1 บัฟทีม</span></div>'+rows.filter(r=>r[3]!=='p').map(skP2Card).join(''):'')+'</details>'}
 for(const n of (j.next||[])){const o=JOB[n];h+=`<div class="sklock">🔒 <b>ขั้น ${o.t} ${esc(o.n)}</b> ปลดที่ Lv ${JOBLV[o.t-1]}${j.next.length>1?'':''}<div class="small">สกิลใหม่: ${o.sk.map(s=>esc(SK[s].n)).join(' · ')}</div></div>`}
 return h}
/* ---------- ground variety (v4.47): hashed tile variants, mirroring, soft tint patches, scatter decals ---------- */
function thash(i,j){let h=(i*374761393+j*668265263+(MAP.length*977))|0;h=Math.imul(h^(h>>>13),1274126177);return(h^(h>>>16))>>>0}
function tvn(x,y){const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,r=(a,b)=>(thash(a+911,b+577)&1023)/1023,s=t=>t*t*(3-2*t),a=r(xi,yi),b=r(xi+1,yi),c=r(xi,yi+1),d=r(xi+1,yi+1),u=s(fx),v=s(fy);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function tnoise(i,j){return tvn(i/5.3,j/5.3)*.65+tvn(i/2.1+40,j/2.1+40)*.35}
const TSHD=[0,1].map(k=>{const c=document.createElement('canvas');c.width=32;c.height=16;const g=c.getContext('2d');g.fillStyle=k?'rgba(0,0,0,.07)':'rgba(255,255,255,.07)';for(let y=0;y<16;y++)for(let x=0;x<32;x++)if(inD(x,y))g.fillRect(x,y,1,1);return c});
const TMIR=new WeakMap();function tvar(c,m){if(!m||!c||!c.width||c.height>16)return c;let o=TMIR.get(c);if(!o){o=document.createElement('canvas');o.width=c.width;o.height=c.height;const g=o.getContext('2d');g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0);TMIR.set(c,o)}return o}
const TM16=new WeakMap();function tvar16(c,m){if(!m)return c;let o=TM16.get(c);if(!o){o=document.createElement('canvas');o.width=c.width;o.height=c.height;const g=o.getContext('2d');g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0);TM16.set(c,o)}return o}
const TBASE=new WeakMap();function tbase(c){let b=TBASE.get(c);if(b)return b;b='#7a8a6a';try{const d=c.getContext('2d').getImageData(16,8,1,1).data;b='#'+[d[0],d[1],d[2]].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){}TBASE.set(c,b);return b}
const TDEC={};function tdecal(t0,k,sx,sy,o){const GL=GDEC[MAP];if(GL&&GL.length){const im=GL[(k+o)%GL.length];if(im&&im.width){const f=tvar16(im,o&1);cx.drawImage(f,sx-8+(o%6)*2-5,sy-4+(o>>3))}return}if(!t0||!t0.getContext)return;const b=tbase(t0),key=b+k;let c=TDEC[key];if(!c){c=document.createElement('canvas');c.width=12;c.height=8;const g=c.getContext('2d'),p=(x,y,col)=>{g.fillStyle=col;g.fillRect(x,y,1,1)},dk=shade(b,-.28),lt=shade(b,.3),dd=shade(b,-.45);
  if(k<3){p(5,6,dk);p(4,5,dk);p(6,5,dk);p(5,4,lt);p(8,6,dk);p(8,5,lt)}            // tuft
  else if(k<5){p(4,5,dd);p(5,5,dk);p(6,5,dk);p(5,4,lt);p(4,4,lt);p(7,6,dd)}          // pebble
  else if(k===5){p(3,5,dk);p(4,4,dk);p(5,4,dk);p(6,5,dk);p(7,5,dk);p(8,4,dk)}          // crack / ripple
  else{p(5,5,lt);p(4,5,dk);p(6,5,dk);p(5,4,dk);p(5,6,dk);p(9,6,lt)}                   // tiny bloom
  TDEC[key]=c}cx.drawImage(c,sx-16+6+(o%8)*2,sy+1+(o>>3)*3)}
/* jobFan: also list new passives/buffs; stay longer */
{const _jf=jobFan;jobFan=function(k){_jf(k);const f=$('jfan');if(!f)return;const o=JOB[k],rows=(P2X[k]||[]),c=f.querySelector('.c');if(c&&(rows.length||o.t>=3)){const d=document.createElement('div');d.className='small';d.style.marginTop='6px';d.innerHTML=(rows.length?'<b>พาสซีฟ/บัฟใหม่:</b> '+rows.map(r=>esc(r[2])).join(' · '):'')+(o.t>=3?`<div>สกิลอัปได้ถึง Lv ${o.t>=4?15:10} · แถบสกิล ${BARN()} ช่อง</div>`:'')+'<div>ดูทั้งหมดที่ เมนู &gt; สกิล</div>';const last=c.lastElementChild;c.insertBefore(d,last)}
 setTimeout(()=>{if(f.isConnected)f.remove()},9000)}}
{const _op=openPanel;openPanel=function(k,tab){const f=$('jfan');if(f)f.remove();return _op(k,tab)}}
/* ---------- pal skill 2 (tier 2 = third job) and ultimate (tier 3 = fourth job) ---------- */
const PALSK2={tank:'ผ่าแผ่นดิน',heal:'ระฆังวิหาร',bow:'ศรดาวหาง',mage:'ดาวตกพร่างพรู',knife:'เกี่ยวเงา'};
const PALSK3={tank:'ผ่าพิภพ',heal:'แสงนิรันดร์',bow:'สุริยคราส',mage:'ฝนดาราจักร',knife:'ราตรีไร้นาม'};
function palSkTxt(k){const pr=palTier(k);return`สกิล: ${PALSK[k].n}${pr?'':' (ปลดขั้น 2)'} · ${PALSK2[k]}${pr>=2?'':' (ปลดขั้น 3)'} · ไม้ตาย ${PALSK3[k]}${pr>=3?'':' (ปลดขั้น 4)'}`}
function palLine(a,x2,y2,w,mul,col,kn){G.fx.push({k:'beam',x:a.x,y:a.y,x2,y2,w,l:.3,col});let n=0;for(const m of mons)if(!m.dead&&segD(m.x,m.y,a.x,a.y,x2,y2)<=w/2+m.sc*.3){palDmg(a,m,mul,col);if(kn&&!m.dead)knock(m,a.x,a.y);n++}return n}
function palSkX(a,t){const pr=palTier(a.pal);if(pr<2||a.down>0||a.out||!t||t.dead)return false;const k=a.pal,d=dist(a,t),bo=pr>=3?1.3:1;
 if(pr>=3&&!((a.sk3c||0)>G.t)&&d<8){const L=inR(a.x,a.y,7);if(L.length>=2||t.boss||MT[t.t]&&MT[t.t].boss){a.sk3c=G.t+22;G.shake=Math.max(G.shake,.35);
   if(k==='tank'){for(const m of L){palDmg(a,m,7,'#ff9a6b');if(!m.dead)knock(m,a.x,a.y)}a.shd=Math.round(a.mhp*.35);ring(a.x,a.y,6,'#ff9a6b')}
   else if(k==='heal'){P.moonT=Math.max(P.moonT||0,G.t+3);healP(.4);for(const b of allies)if(!b.down)b.hp=Math.min(b.mhp,b.hp+b.mhp*.4);for(const m of L)palDmg(a,m,4,'#fff3a0');G.fx.push({k:'pil',x:ix(a.x,a.y),y:iy(a.x,a.y),l:1.2})}
   else if(k==='bow'){L.sort((p,q)=>dist(p,a)-dist(q,a)).slice(0,8).forEach((m,i)=>later(i*.08,()=>{if(!m.dead){G.fx.push({k:'ln',x:a.x,y:a.y,x2:m.x,y2:m.y,l:.2,col:'#ffe27a'});palDmg(a,m,5,'#ffe27a')}}))}
   else if(k==='mage'){for(let i=0;i<12;i++)later(i*.12,()=>{const g=pickOne(inR(t.x,t.y,6))||t,x=g.x+(R()-.5)*1.4,y=g.y+(R()-.5)*1.4;G.fx.push({k:'met',x,y,l:.35,m:.35});later(.3,()=>{for(const m of inR(x,y,1.8))palDmg(a,m,3,'#ff8a5c')})})}
   else if(k==='knife'){L.slice(0,8).forEach((m,i)=>later(i*.1,()=>{if(m.dead)return;G.fx.push({k:'ln',x:a.x,y:a.y,x2:m.x,y2:m.y,l:.2,col:'#c49bff'});a.x=m.x-.4;a.y=m.y-.4;palDmg(a,m,4.5,'#e0c0ff')}))}
   banner(a.name+': '+PALSK3[k]+'!',1.6);palSay(a,PALSK3[k]+'!');anim(a,'cast',.3);return true}}
 if((a.sk2c||0)>G.t)return false;let ok=false;const an=Math.atan2(t.y-a.y,t.x-a.x);
 if(k==='tank'&&d<4){ok=palLine(a,a.x+Math.cos(an)*7,a.y+Math.sin(an)*7,1.6,4*bo,'#ffb36b',1)>0}
 else if(k==='heal'&&d<a.range+3){const L=inR(t.x,t.y,2.6);if(L.length){for(const m of L)palDmg(a,m,3*bo,'#fff3a0');if(!P.dead&&dist(P,a)<8)healP(.06);for(const b of allies)if(!b.down&&dist(b,a)<8)b.hp=Math.min(b.mhp,b.hp+b.mhp*.06);ring(t.x,t.y,2.6,'#fff3a0');ok=true}}
 else if(k==='bow'&&d<a.range+3){ok=palLine(a,a.x+Math.cos(an)*10,a.y+Math.sin(an)*10,1.2,4.5*bo,'#ffe27a')>0}
 else if(k==='mage'&&d<a.range+3){for(let i=0;i<5;i++)later(i*.15,()=>{const x=t.x+(R()-.5)*3,y=t.y+(R()-.5)*3;G.fx.push({k:'met',x,y,l:.35,m:.35});later(.3,()=>{for(const m of inR(x,y,1.6))palDmg(a,m,2.4*bo,'#ff8a5c')})});ok=true}
 else if(k==='knife'&&d<6){const L=inR(a.x,a.y,5).sort((p,q)=>p.hp/p.mhp-q.hp/q.mhp).slice(0,4);L.forEach((m,i)=>later(i*.12,()=>{if(!m.dead)palDmg(a,m,3*bo*(m.hp<m.mhp*.3?2:1),'#e0c0ff')}));ok=L.length>0}
 if(!ok)return false;a.sk2c=G.t+9*(bondOf(k).lv>=10?.85:1);palSay(a,PALSK2[k]+'!');anim(a,'cast',.2);return true}
{const _ps=palSkill;palSkill=function(a,t){if(t&&palSkX(a,t))return true;return _ps(a,t)}}
/* ---------- v4.48: art-keyed mobs/bosses use MOBG char grids (first-map line style) ---------- */
{const mk=(e,hue)=>e.f.map(r=>{const c=sprG(r,e.pal||{});return hue?i3Hue(c,hue):c});
 const LEAD={lantern5:'lantern_lady',cat5:'lantern_lady',kasa5:'lantern_lady',hound6:'commander6',armour6:'commander6',archer6:'commander6'};
 for(const k in MT){const d=MT[k];if(!d.art)continue;const e=MOBG[d.art]||(d.base&&MOBG[d.base]);if(!e)continue;const hue=MOBG[d.art]?0:(d.hue||0);
  try{MSP[k]=mk(e,hue);const x={};if(MOBG[(d.base||d.art)+'_hide']||MOBG[d.art+'_hide'])x.hide=mk(MOBG[d.art+'_hide']||MOBG[(d.base||d.art)+'_hide'],hue);if(MOBG[(d.base||d.art)+'_slide']||MOBG[d.art+'_slide'])x.slide=mk(MOBG[d.art+'_slide']||MOBG[(d.base||d.art)+'_slide'],hue);if(x.hide||x.slide)MSPX[k]=x;
   const L=LEAD[d.art]||LEAD[d.base];if(L&&MOBG[L])MSPL[k]=mk(MOBG[L],0);d.artOld=d.art;delete d.art}catch(err){}}}
/* ---------- v4.48: one warp menu for every island: island card + its zone chips ---------- */
const ISLEZ={isle3:[10,9,11,13],isle4:[14,15,16],isle5:[17,18,19],isle6:[Z6,Z6+1,Z6+2],isle7:[Z7,Z7+1,Z7+2]};
const ZPT={};function zonePt(map,z){const k=map+':'+z;if(ZPT[k])return ZPT[k];let sx=0,sy=0;const L=[];for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i+.5,y=j+.5;if(zoneAt(x,y)!==z||blocked(x,y))continue;sx+=x;sy+=y;L.push([x,y])}if(!L.length)return null;const c0=sx/L.length,c1=sy/L.length;let b=L[0],bd=1e9;for(const p of L){const d=(p[0]-c0)**2+(p[1]-c1)**2;if(d<bd){bd=d;b=p}}return ZPT[k]={x:b[0],y:b[1]}}
function zoneWarp(map,z){const d=DESTS.find(q=>q.map===map);if(!d)return;if(P.lv<d.lv()){log('ปลดที่ Lv '+d.lv());return}if(G.pq||G.dung||G.swarm||G.secret||G.ch){log('วาร์ปไม่ได้ตอนนี้');return}closePanel();if(MAP!==map){d.go();if(MAP!==map)return}const p=zonePt(map,z);if(!p)return;P.x=p.x;P.y=p.y;P.tg=null;P.dest=null;P.path=null;for(const a of allies){a.x=P.x-1+R()*2;a.y=P.y+1;a.path=null}camSnap();burst(P,'#a77bff',14);banner(ZN[z].split(' · ')[0],1.4)}
function warpHTML(){if(G.pq)return'<p>วาร์ปไม่ได้ระหว่างเควสต์ปาร์ตี้</p>';const here=MAP==='castle'?'isle3':MAP,zh=zoneAt(P.x,P.y);
 const card=(ic,n,d,lv,on,act,col)=>{const lock=P.lv<lv;return`<button class="wcard${on?' here':''}${lock?' lock':''}" ${lock?'disabled':''} data-a="${act}" style="--wc:${col||'#ffe7b0'}"><span class="wic">${lock?'🔒':ic}</span><span class="wtx"><b>${esc(n)}</b><span class="small">${on?'📍 คุณอยู่เกาะนี้ · ':''}${lock?'ปลดที่ Lv '+lv:esc(d)}</span></span></button>`};
 const chip=(lab,sub,act,lock,on)=>`<button class="ghost${on?' here':''}" ${lock?'disabled':''} data-a="${act}">${lock?'🔒 ':on?'📍 ':''}${esc(lab)}${sub?` <small>${esc(sub)}</small>`:''}</button>`;
 let h='<p class="small" style="margin:0 0 6px">แตะชื่อเกาะเพื่อไปทางเข้า หรือแตะโซนเพื่อวาร์ปตรงไปที่โซนนั้น</p>';
 h+=`<div class="wisle">${card('🌥️','เกาะปุยฝ้าย','เกาะแรก · Lv 1–30',1,here==='world','warp:0','#c8f0a0')}<div class="wzones">${WARPS.map((w,i)=>{const nm=w.n.replace(/\s*\(.*\)/,''),z=ZN.find(q=>q.startsWith(nm));return chip((WARPIC[i]||'')+' '+nm,z?z.split(' · ')[1]||'':'','warp:'+i,P.lv<(WARPLV[i]||1),here==='world'&&Math.hypot(P.x-w.x,P.y-w.y)<6)}).join('')}</div></div>`;
 for(const d of DESTS){const lock=P.lv<d.lv(),zs=ISLEZ[d.map]||[];h+=`<div class="wisle">${card(d.ic,d.n,d.d,d.lv(),here===d.map,'wgo:'+d.id,d.col)}${zs.length?`<div class="wzones">${zs.map(z=>{const [a,b]=(ZN[z]||'').split(' · ');return chip(a,b||'','wz:'+d.map+':'+z,lock,here===d.map&&zh===z)}).join('')}</div>`:''}</div>`}
 return h}
// buff icons under CP chips
const BFN={pdodge:['💨','หลบสวน'],chg:['⏳','ชาร์จ'],fz:['🔥','คลั่ง'],bellh:['🔔','ระฆัง'],rooted:['🌿','ติดราก'],tf:['✨','ร่างแปลง'],t_str:['💪','พลังกล้า']};
let BFK='';function bufHUD(){const el=$('hBuf');if(!el||typeof P==='undefined'||!P||!P.buffs)return;const L=P.buffs.filter(f=>f.t>0&&f.t<3600&&f.k);const key=L.map(f=>f.k).join();if(key!==BFK){BFK=key;const hd=$('hud');if(hd)hd.classList.toggle('hasbuf',L.length>0);el.innerHTML=L.map(f=>{const s=SK[f.k],ic=SKI[f.k],nm=s?s.n:(BFN[f.k]||['✨',f.k])[1],neg=f.b&&(f.b.neg||f.b.move<0);return`<span class="bf${neg?' neg':''}" title="${esc(nm)}">${ic?`<img src="${ic}" alt="">`:`<i>${(BFN[f.k]||['✨'])[0]}</i>`}<b data-bk="${f.k}"></b></span>`}).join('')}for(const f of L){const b=el.querySelector(`[data-bk="${f.k}"]`);if(b)b.textContent=f.t>=60?Math.floor(f.t/60)+':'+String(Math.floor(f.t%60)).padStart(2,'0'):Math.ceil(f.t)+''}}
setInterval(bufHUD,250);
