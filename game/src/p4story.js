/* ---------- v4.57 story chapters 1–6: lead quest, dialogue, arcana shard, card aura, signature weapons, refine fx ---------- */
const ARCL={swordman:'sword',ranger:'ranger',mage:'mage',rogue:'rogue',aco:'aco'};
const CHS=[
 {k:'fool',maj:'magician',b:'kiteking',lv:30,map:'world',area:'เกาะปุยฝ้าย',bn:'ราชาว่าวปุย',cn:'คนโง่',
  pre:['ลมบนเกาะปุยฝ้ายพัดวนไม่หยุดมาสามวันแล้ว','ว่าวทุกตัวลอยไปรวมกันที่เดียว... มีเศษไพ่ส่องแสงติดอยู่ที่หางว่าวยักษ์','"ใครจะมาแย่งของเล่นชิ้นใหม่ของข้า!"'],
  post:['ราชาว่าวปุยร่อนลงมาอย่างหมดแรง ลมสงบลงแล้ว','เศษไพ่ใบแรกกลับมาอยู่ในมือคุณ มีรูปคนเดินยิ้มอยู่บนหน้าผา','หมอดูปุยบอกว่าสำรับนี้ไม่ได้แตกเอง... มีคนตั้งใจทำ']},
 {k:'empress',maj:'empress',b:'thornqueen',lv:40,map:'isle3',area:'สวนกุหลาบ',bn:'ราชินีหนาม',cn:'จักรพรรดินี',
  pre:['กุหลาบในสวนบานทั้งที่ไม่ใช่ฤดู แล้วเถาหนามก็ล้อมปราสาทไว้','"สวนนี้เป็นของข้าคนเดียว ไม่มีใครต้องออกไปอีกแล้ว"'],
  post:['เถาหนามคลายตัว ชาวสวนเดินออกมาได้อีกครั้ง','เศษไพ่ใบที่สองหอมกลิ่นกุหลาบอ่อน ๆ','ในกลีบดอกไม้มีรอยเท้าคนแปลกหน้าที่เดินมาก่อนคุณ']},
 {k:'tower',maj:'tower',b:'gardener',lv:55,map:'isle4',area:'เหมืองคริสตัล',bn:'ยักษ์คริสตัล',cn:'หอคอย',hue:175,dk:.95,
  pre:['ในเหมืองลึกมีเสียงคริสตัลแตกดังเป็นจังหวะ','ยักษ์ที่ทำจากคริสตัลทั้งตัวยืนเฝ้าเศษไพ่ที่ส่องแสงฟ้าผ่า','"อย่าแตะ... ทุกอย่างที่ข้าสร้างจะพังลงมา"'],
  post:['ยักษ์คริสตัลแตกเป็นก้อนเล็ก ๆ แล้วนิ่งไป','เศษไพ่ใบที่สามมีรูปหอคอยกลางพายุ','คนงานเหมืองเห็นคนสวมผ้าคลุมเทาเดินออกจากเหมืองเมื่อคืน']},
 {k:'moon',maj:'moon',b:'moonlantern',lv:70,map:'isle5',area:'เมืองโคมไฟ',bn:'เจ้าแม่โคมจันทร์',cn:'ดวงจันทร์',
  pre:['คืนนี้โคมทุกดวงในเมืองดับพร้อมกัน เหลือแต่แสงจันทร์สีฟ้า','"นอนหลับเถอะ ฝันในแสงจันทร์ไม่มีวันจบ"'],
  post:['โคมไฟในเมืองติดขึ้นทีละดวง ชาวเมืองตื่นจากฝัน','เศษไพ่ใบที่สี่มีฟองแสงลอยอยู่ข้างใน','เจ้าแม่โคมจันทร์กระซิบว่า "ผ้าคลุมเทา... เขาไปทางปราสาทเหล็ก"']},
 {k:'chariot',maj:'chariot',b:'armourking',lv:80,map:'isle6',area:'ปราสาทเหล็ก',bn:'ราชาหุ่นเกราะ',cn:'รถศึก',
  pre:['เสียงล้อเหล็กดังก้องทั้งปราสาท หุ่นเกราะเดินแถวไม่หยุด','"เดินหน้า! ไม่มีใครขวางกองทัพของข้าได้"'],
  post:['ราชาหุ่นเกราะหยุดนิ่ง วงล้อทองบนหลังค่อย ๆ หมุนช้าลง','เศษไพ่ใบที่ห้ามีรอยไหม้เป็นรูปมือ','คนที่ทำลายสำรับมาที่นี่ก่อนคุณ และเขารีบไปที่ทะเล']},
 {k:'star',maj:'star',b:'conchqueen',lv:90,map:'isle7',area:'หาดพาสเทล',bn:'ราชินีหอยสังข์',cn:'ดวงดาว',
  pre:['คลื่นที่หาดพาสเทลส่องประกายเหมือนมีดาวจมอยู่ใต้น้ำ','"ดาวทุกดวงตกลงมาที่ทะเลของข้า มันเป็นของข้าทั้งหมด"'],
  post:['ราชินีหอยสังข์ปล่อยดาวกลับขึ้นฟ้าทีละดวง','เศษไพ่ใบที่หกเรืองแสงสีฟ้าน้ำทะเล','ไกลออกไปทางหาดราตรี มีเงาผ้าคลุมเทายืนมองคุณอยู่... (ต่อบทที่ 7)']}];
const STYM={fool:[1,1.9],empress:[1,1.8],tower:[.675,2.24],moon:[.6,.8],chariot:[.6,1.4],star:[.55,1.2]};const STYC=Object.fromEntries(CHS.map(c=>[c.k,c])),STY_CLUE=5,SIG_RATE=.08,SIG_PITY=15,SIG_CB=.15,SIG_CM=.4;
function styAR(){if(!P.arc)P.arc={cur:null,s:0,n:0,done:{},w:{},sp:0};return P.arc}
function chOpen(c){const i=CHS.indexOf(c);return P.lv>=c.lv&&(i===0||styAR().done[CHS[i-1].k])}
/* wardrobe: card auras + signature weapon looks */
const ARCAI={};for(const c of CHS){const im=new Image();im.src=ARCI.aura[c.k];WRAUI['arc_'+c.k]=im;const W=ARCW[c.k];
 WRO['arcA_'+c.k]={g:'STORY',name:'ออร่าไพ่'+c.cn,aura:'arc_'+c.k};WRO['arcW_'+c.k]={g:'STORY',name:W.name,wpn:{rows:W.rows,pivot:W.pivot},pal:W.pal}}
const HITI={};for(const k in ARCI.hit){const im=new Image();im.src=ARCI.hit[k];HITI[k]=im}
const _wrOwnS=wrOwn;wrOwn=function(id){const o=WRO[id];if(o&&o.g==='STORY'&&P){const k=id.slice(5);return id.startsWith('arcA_')?!!styAR().done[k]:!!styAR().w[k]}return _wrOwnS.apply(this,arguments)};
const _wrLockS=wrLockTxt;wrLockTxt=function(id){const o=WRO[id];if(o&&o.g==='STORY'){const c=STYC[id.slice(5)];return id.startsWith('arcA_')?'ชนะบท '+(CHS.indexOf(c)+1)+' ครั้งแรก':'ได้อาวุธลายเซ็นจาก'+c.bn}return _wrLockS.apply(this,arguments)};
/* signature weapons */
function mkSig(k,L){const c=STYC[k],W=ARCW[k],ln=ARCL[W.line]||'sword',wt=WTOK[ln][0],tier=gTier(Math.max(L||P.lv,c.lv));const it=makeGear(tier,2,'weapon');it.wt=wt;it.base={};for(const s in WB[wt])it.base[s]=s==='crit'?WB[wt][s]:Math.round(WB[wt][s]*TMUL[tier]);delete it.el;setRar(it,3);it.sig=k;it.n=W.name;return it}
function sigGive(k){const it=mkSig(k);styAR().w[k]=1;styAR().sp=0;if(P.inv.length<40){P.inv.push(it);gearGot(it)}else dropAt(P,'gear',0,it);banner('⚔️ อาวุธลายเซ็น: '+it.n+'!',2.8);log('ได้อาวุธลายเซ็น '+it.n+' · ตีมีโอกาส 15% เกิดเอฟเฟกต์ '+'ดาเมจเพิ่ม 40%');burst(P,ARCW[k].glow,30);return it}
const SIGD={fool:'ริบบิ้นว่าว',empress:'กลีบกุหลาบ',tower:'เศษคริสตัล',moon:'ฟองจันทร์',chariot:'ประกายวงล้อ',star:'ประกายดาว'};
const SGFX=[];
const _pDmgS=pDmg;pDmg=function(t,mult,o={}){const r=_pDmgS.call(this,t,mult,o);try{const w=P&&P.eq&&P.eq.weapon;if(r>0&&w&&w.sig&&!o.sigP&&t&&!t.dead&&R()<SIG_CB){hurt(t,Math.max(1,Math.round(r*SIG_CM)),{src:'__me',sigP:1});if(!P.fxLow)SGFX.push({x:t.x,y:t.y,k:w.sig,t:0})}}catch(e){}return r};
/* sig weapon look follows the equipped weapon unless the player picked a wardrobe weapon */
function sigLook(){const w=P.eq&&P.eq.weapon,a=styAR();P.look=P.look||defLook();const W=P.look.wr=P.look.wr||{};const want=w&&w.sig&&wrOwn('arcW_'+w.sig)?'arcW_'+w.sig:null;
 if(want&&(!W.wpn||a.autoW)&&W.wpn!==want){W.wpn=want;a.autoW=1}else if(!want&&a.autoW){if(W.wpn&&W.wpn.startsWith('arcW_'))delete W.wpn;a.autoW=0}}
const _deriveS=derive;derive=function(){const r=_deriveS.apply(this,arguments);try{if(P&&P.eq)sigLook()}catch(e){}return r};
/* quest flow */
function styTake(k){const c=STYC[k];if(!c||!chOpen(c))return;const a=styAR();if(a.cur&&a.cur!==k&&a.s>0){log('ทำบท '+STYC[a.cur].cn+' ให้จบก่อน');return}a.cur=k;a.s=1;a.n=0;banner('📜 บท '+(CHS.indexOf(c)+1)+': '+c.cn,2.4);log('เควสต์นำ: ไปที่ '+c.area);save();drawPanel()}
function styTick(){const a=P&&P.arc;if(!a||!a.cur||P.dead)return;const c=STYC[a.cur];if(a.s===1&&MAP===c.map){a.s=2;a.n=0;banner('🔎 ช่วยชาวบ้านเก็บเบาะแส '+STY_CLUE+' ชิ้น',2.4);log('ล้มมอนใน'+c.area+' เพื่อหาเบาะแส');save()}}
function styClue(m){const a=P&&P.arc;if(!a||!a.cur||a.s!==2||m.boss||m.temp)return;const c=STYC[a.cur];if(MAP!==c.map||R()>=.3)return;a.n++;txt(m,'🔎 เบาะแส '+a.n+'/'+STY_CLUE,'#ffe27a');if(a.n>=STY_CLUE){a.s=3;banner('🚪 ประตูบอสเปิดแล้ว! เปิดหน้ากิจกรรมเพื่อเริ่มสู้',2.8);log('เบาะแสครบ · เริ่มสู้'+c.bn+'ได้ที่หน้ากิจกรรม > บทเนื้อเรื่อง');sfxCh&&sfxCh()}save()}
function sfxCh(){try{chime()}catch(e){}}
function dlg(c,lines,after){let i=0;const nx=()=>{if(i>=lines.length){if(after)after();return}const L=lines[i++];ASKQ.push({t:'📜 '+c.cn+' · '+c.bn,d:L,b:[[i<lines.length?'ต่อ ▶':'ตกลง',nx]]});askShow()};nx()}
function styGo(k,rep){const c=STYC[k],a=styAR();if(!c)return;if(!rep&&!(a.cur===k&&a.s===3))return;if(rep&&!a.done[k])return;if(P.lv<c.lv){log('ปลดที่ Lv '+c.lv);return}const ck='s_'+k;if((G.chCd||{})[ck]>G.t){log('พักอยู่อีก '+Math.ceil(G.chCd[ck]-G.t)+' วิ');return}if(!chOK())return;closePanel();
 const go=()=>{if(G.ch)return;P.auto=false;G.ch={k:'story',x:P.x,y:P.y,r:10,t:0,lim:300,kill:0,goal:1,sk:k};arEnter(G.ch);
  const m=chSpawn(c.b,{r:3,L:Math.max(P.lv,c.lv),hpX:(HBX[c.b]||1)*1.3*(c.b==='cloudcat'?.5:1)*STYM[k][0],atX:STYM[k][1]});if(!m){arLeave(G.ch);G.ch=null;return}
  {const n=allies.filter(x=>x.pal&&!x.out).length;if(n)m.mhp=m.hp=Math.round(m.mhp*(1+.3*n))}G.ch.b=m;m.ex=1;m.story=k;m.dn=c.bn;m.dl=Math.max(P.lv,c.lv);m.sc=(m.sc||MT[c.b].sc||1)*1.1;banner('📜 '+c.bn+' · บทที่ '+(CHS.indexOf(c)+1),2.4);G.shake=.6};
 if(rep)go();else dlg(c,c.pre,go)}
function styWin(m){const c=STYC[G.ch.sk],a=styAR(),first=!a.done[c.k];G.chCd={...(G.chCd||{}),['s_'+c.k]:G.t+120};chReward(.25,1);
 a.sp=(a.sp||0)+1;const sig=R()<SIG_RATE||a.sp>=SIG_PITY;const ck=cardK(m.t);if(CARD[ck]&&R()<1/8)cardDrop(m,ck);
 if(first){a.done[c.k]=1;a.cur=null;a.s=0;a.n=0;const t=TR();gainMajor(c.maj);P.look=P.look||defLook();P.look.wr=P.look.wr||{};if(!P.look.wr.aura)P.look.wr.aura='arc_'+c.k;
  chEnd(1,'✨ ได้เศษไพ่ '+c.cn+' + ออร่าไพ่!');log('เศษไพ่เปิดไพ่ '+MAJ[c.maj].n+' ในหมอดูปุย · ออร่าไพ่'+c.cn+' ใส่ได้ในตู้เสื้อผ้า');if(sig)sigGive(c.k);dlg(c,c.post)}
 else{chEnd(1,'📜 ปราบ'+c.bn+'อีกครั้ง!');if(sig)sigGive(c.k)}save()}
const _killS=kill;kill=function(m){const was=m.dead,c=G.ch,sw=c&&c.k==='story'&&m===c.b;const r=_killS.apply(this,arguments);try{if(!was){if(sw&&G.ch===c)styWin(m);else styClue(m)}}catch(e){console.error(e)}return r};
const _arThS=arTh;arTh=function(c){return c&&c.k==='story'?'bex':_arThS.apply(this,arguments)};
/* crystal giant recolor for chapter 3 */
const STREC={};const _drawMonS=drawMon;drawMon=function(m){const c=m.story&&STYC[m.story];if(!c||!c.hue||!MSP[m.t])return _drawMonS.apply(this,arguments);const o=MSP[m.t];
 if(!STREC[c.k]){const cp=s=>{const q=document.createElement('canvas');q.width=s.width;q.height=s.height;q.getContext('2d').drawImage(s,0,0);recol(q,(a,i)=>hueRot(a,i,c.hue,c.dk));q.fl=flashOf(q);return q};try{STREC[c.k]=Array.isArray(o)?o.map(cp):cp(o)}catch(e){STREC[c.k]=o}}
 MSP[m.t]=STREC[c.k];try{return _drawMonS.apply(this,arguments)}finally{MSP[m.t]=o}};
/* refine glow tiers + hit fx */
const RFT=[[15,.7,2,3,1],[10,.5,1,2,0],[7,.32,1,0,0]],RTRAIL=[];
function sigCol(w){if(w.sig)return ARCW[w.sig].glow;return w.el&&EL[w.el]&&EL[w.el].c||'#ffe27a'}
function styDraw(){if(!P||!P.eq)return;for(let i=SGFX.length-1;i>=0;i--){const f=SGFX[i];f.t+=1/60;const fr=f.t*12|0;if(fr>=4){SGFX.splice(i,1);continue}const im=HITI[f.k];if(im&&im.complete)cx.drawImage(im,fr*16,0,16,16,Math.round(SX(f.x,f.y))-8,Math.round(SY(f.x,f.y))-22,16,16)}
 const w=P.eq.weapon;if(!w||P.dead||MAP==='town'&&false)return;const T=RFT.find(t=>(w.ref||0)>=t[0]);if(!T)return;const col=sigCol(w),face=P.face<0?-1:1,sx=Math.round(SX(P.x,P.y))+face*8,sy=Math.round(SY(P.x,P.y))-14;
 const pu=.75+.25*Math.sin(G.t*4);cx.globalAlpha=T[1]*.45*pu;cx.fillStyle=col;cx.beginPath();cx.arc(sx,sy,3+T[2],0,7);cx.fill();cx.globalAlpha=T[1]*pu;cx.strokeStyle=col;cx.lineWidth=T[2];cx.beginPath();cx.arc(sx,sy,4+T[2]*1.5,0,7);cx.stroke();cx.globalAlpha=1;
 if(P.fxLow)return;cx.fillStyle='#fff';for(let i=0;i<T[3];i++){const k=(G.t*.8+i/T[3])%1;cx.globalAlpha=1-k;cx.fillRect(Math.round(sx+Math.sin(i*2.4+G.t)*6),Math.round(sy+4-k*16),1+(k<.3?1:0),1+(k<.3?1:0))}cx.globalAlpha=1;
 if(T[4]){const mv=P.dest||P.roll||(P.vx||P.vy);if(mv&&R()<.6)RTRAIL.push({x:P.x,y:P.y,l:.35});cx.fillStyle=col;for(let i=RTRAIL.length-1;i>=0;i--){const q=RTRAIL[i];q.l-=1/60;if(q.l<=0){RTRAIL.splice(i,1);continue}cx.globalAlpha=q.l*1.6;cx.fillRect(Math.round(SX(q.x,q.y))-1,Math.round(SY(q.x,q.y))-10,3,3)}cx.globalAlpha=1}}
const _setDrawS=setDraw;setDraw=function(){_setDrawS.apply(this,arguments);try{styDraw()}catch(e){}};
const _setTickS=setTick;setTick=function(dt){_setTickS.apply(this,arguments);try{styTick()}catch(e){}};
/* hub */
function storyHTML(){const a=styAR();let h='<h4 class="skh">📜 บทเนื้อเรื่อง: ไพ่ที่แตกกระจาย <span class="small">(ชนะครั้งแรกได้เศษไพ่ + ออร่าไพ่ · อาวุธลายเซ็น 8%/รอบ)</span> <button class="tsel" data-a="fxlow">'+(P.fxLow?'✨ เอฟเฟกต์: ประหยัด':'✨ เอฟเฟกต์: เต็ม')+'</button></h4><div class="chgrid">';
 CHS.forEach((c,i)=>{const op=chOpen(c),done=a.done[c.k],cur=a.cur===c.k,cd=(G.chCd||{})['s_'+c.k]>G.t;let st,btn;
  if(!op){st=P.lv<c.lv?'ปลดที่ Lv '+c.lv:'จบบทที่ '+i+' ก่อน';btn=`<button disabled>${P.lv<c.lv?'Lv '+c.lv:'ล็อก'}</button>`}
  else if(cur&&a.s===1){st='① ไปที่ '+c.area;btn='<button disabled>กำลังทำ</button>'}
  else if(cur&&a.s===2){st='② เก็บเบาะแสใน'+c.area+' '+a.n+'/'+STY_CLUE;btn='<button disabled>กำลังทำ</button>'}
  else if(cur&&a.s===3){st='③ ประตูบอสเปิดแล้ว!';btn=`<button ${cd?'disabled':''} data-a="sty:go:${c.k}">สู้!</button>`}
  else if(done){st='✓ จบแล้ว'+(a.w[c.k]?' · มีอาวุธลายเซ็น':' · อาวุธลายเซ็น 8%')+(cd?' · พัก '+Math.ceil(G.chCd['s_'+c.k]-G.t)+' วิ':'');btn=`<button ${cd?'disabled':''} data-a="sty:rep:${c.k}">สู้ซ้ำ</button>`}
  else{st='เควสต์นำ 3 ขั้น → '+c.bn;btn=`<button data-a="sty:take:${c.k}">รับเควสต์</button>`}
  h+=`<div class="chcard${op?'':' lock'}"><div class="chic"><img src="${ARCI.wpn[c.k]}" style="image-rendering:pixelated;height:34px" alt=""></div><div class="chtx"><b>บท ${i+1} · ${esc(c.cn)}</b><div class="small">${esc(c.bn)} · ${esc(ARCW[c.k].name)} (${esc(SIGD[c.k])})</div><div class="small">${st}</div></div>${btn}</div>`});
 return h+'</div>'}
const _chHubS=chHubHTML;chHubHTML=function(){const h=_chHubS.apply(this,arguments);return storyHTML()+h};
/* story-boss 4-piece sets (v4.58) — ch2 keeps the existing thornqueen set */
Object.assign(SETS,{
 sfool:{n:'ชุดว่าวปุย',boss:'ราชาว่าวปุย',lv:30,tier:gTier(30),col:'#7ad8ff',b2:{'move%':5},d2:'ความเร็วเดิน +5%',d4:'คูลดาวน์กลิ้งหลบ −0.2 วิ',aura:'ริบบิ้นว่าว'},
 stower:{n:'ชุดหอคอยคริสตัล',boss:'ยักษ์คริสตัล',lv:55,tier:gTier(55),col:'#9fe0ff',b2:{'skill%':5},d2:'ดาเมจสกิล +5%',d4:'ใช้สกิลโดนมีโอกาส 10% ฟ้าผ่าซ้ำ 50%',aura:'เศษคริสตัล'},
 smoon:{n:'ชุดโคมจันทร์',boss:'เจ้าแม่โคมจันทร์',lv:70,tier:gTier(70),col:'#a8e0ff',b2:{crit:4},d2:'คริติคอล +4',d4:'กลิ้งหลบแล้ว ตีครั้งถัดไปคริแน่นอน',aura:'ฟองจันทร์'},
 schariot:{n:'ชุดรถศึกเหล็ก',boss:'ราชาหุ่นเกราะ',lv:80,tier:gTier(80),col:'#ffd45a',b2:{'def%':8},d2:'ป้องกัน +8%',d4:'ไม่ถูกผลัก',aura:'ประกายวงล้อ'},
 sstar:{n:'ชุดดาราหอยสังข์',boss:'ราชินีหอยสังข์',lv:90,tier:gTier(90),col:'#8fe0c8',b2:{'healRcv%':8},d2:'ฟื้นฟูที่ได้รับ +8%',d4:'ฆ่ามอนฟื้น HP 1%',aura:'ประกายดาว'}});
const STSET={fool:'sfool',empress:'thornqueen',tower:'stower',moon:'smoon',chariot:'schariot',star:'sstar'};
function stySetDrop(k){const s=STSET[k];if(!SETS[s])return;for(const q of SETP)if(R()<.15){const it=mkSetPiece(s,q);if(P.inv.length<40){P.inv.push(it);gearGot(it)}else dropAt(P,'gear',0,it);log('ชิ้นส่วนเซต: '+it.n+' ('+setOwned(s).size+'/4)');burst(P,SETS[s].col,16)}}
const _setBS=setB;setB=function(B){_setBS.apply(this,arguments);if(setCnt('schariot')>=4)addE(B,{noKnock:1});if(setCnt('sstar')>=4)addE(B,{killHeal:1})};
const _rollS=roll;roll=function(){const was=P&&P.roll;const r=_rollS.apply(this,arguments);if(P&&P.roll&&!was){if(setCnt('sfool')>=4)P.rollCd=Math.max(.3,P.rollCd-.2);if(setCnt('smoon')>=4)P.fcrit=1}return r};
const _pDmgS2=pDmg;pDmg=function(t,mult,o={}){const r=_pDmgS2.call(this,t,mult,o);try{if(r>0&&o.sk&&o.sk!=='tarot'&&!o.towP&&t&&!t.dead&&setCnt('stower')>=4&&R()<.1){hurt(t,Math.max(1,Math.round(r*.5)),{src:'__me',towP:1});if(!P.fxLow)SGFX.push({x:t.x,y:t.y,k:'tower',t:0})}}catch(e){}return r};
const _styWinS=styWin;styWin=function(m){const k=G.ch&&G.ch.sk;_styWinS.apply(this,arguments);try{stySetDrop(k)}catch(e){}};
