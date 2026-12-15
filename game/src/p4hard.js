/* ---------- endgame build 3: hard-mode dungeons Lv130+ (v4.55) ---------- */
const HARD={brumble:{lv:130,n:'บรัมเบิ้ลป่ามืด',set:'hbrumble',hue:250,dk:.75,hp:0.85,at:0.9,mv:'รากพันธนาการ'},
 kiteking:{lv:140,n:'ราชาว่าวพายุทมิฬ',set:'hkiteking',hue:200,dk:.7,hp:0.85,at:0.9,mv:'ฟ้าผ่าตามรอย'},
 gardener:{lv:150,n:'คนสวนเงา',set:'hgardener',hue:140,dk:.65,hp:0.85,at:0.9,mv:'ดงหนามแตก'},
 thornqueen:{lv:160,n:'ราชินีหนามโลหิต',set:'hthorn',hue:330,dk:.7,hp:0.7,at:0.77,mv:'กากบาทหนาม'},
 moonlantern:{lv:170,n:'เจ้าแม่โคมสุริยคราส',set:'hmoon',hue:180,dk:.6,hp:0.5,at:0.4,mv:'สุริยคราส'},
 armourking:{lv:180,n:'ราชาเกราะทมิฬ',set:'harmour',hue:220,dk:.55,hp:0.45,at:0.72,mv:'หอกสามแนว'},
 conchqueen:{lv:190,n:'ราชินีสังข์ทะเลลึก',set:'hconch',hue:250,dk:.65,hp:0.42,at:0.59,mv:'คลื่นซัดสามระลอก'}};
const HARD_FULL=3,HBX={gardener:.75,kiteking:.69,brumble:1.2,cloudcat:1.2};
Object.assign(SETS,{
 hbrumble:{n:'ชุดพุ่มป่ามืด',boss:'บรัมเบิ้ลป่ามืด',lv:130,tier:gTier(130),col:'#9b7bff',hard:1,b2:{'hp%':8},d2:'HP +8%',d4:'ในการต่อสู้ เลือดต่ำกว่า 50% ฟื้น HP 0.5%/วิ',aura:'ใบไม้มืด'},
 hkiteking:{n:'ชุดว่าวพายุทมิฬ',boss:'ราชาว่าวพายุทมิฬ',lv:140,tier:gTier(140),col:'#5fc8ff',hard:1,b2:{'aspd%':6},d2:'ความเร็วตี +6%',d4:'กลิ้งหลบแล้ว 2 วิถัดไป ดาเมจ +10%',aura:'สายลมพายุ'},
 hthorn:{n:'ชุดหนามโลหิต',boss:'ราชินีหนามโลหิต',lv:160,tier:gTier(160),col:'#ff5d7a',hard:1,b2:{'critD%':8},d2:'คริติคอลดาเมจ +8%',d4:'ตีโดนมีโอกาส 10% ติดหนามโลหิต (ดาเมจเพิ่ม 30% ใน 2 วิ)',aura:'หนามโลหิต'},
 hmoon:{n:'ชุดโคมสุริยคราส',boss:'เจ้าแม่โคมสุริยคราส',lv:170,tier:gTier(170),col:'#c9a8ff',hard:1,b2:{'allDmg%':4},d2:'ดาเมจทั้งหมด +4%',d4:'กลิ้งหลบแล้วฟื้น HP 3% (ทุก 5 วิ)',aura:'แสงคราส'},
 harmour:{n:'ชุดเกราะทมิฬ',boss:'ราชาเกราะทมิฬ',lv:180,tier:gTier(180),col:'#8aa0c8',hard:1,b2:{'def%':10},d2:'ป้องกัน +10%',d4:'HP มากกว่า 70% รับดาเมจ −8%',aura:'เหล็กทมิฬ'},
 hconch:{n:'ชุดสังข์ทะเลลึก',boss:'ราชินีสังข์ทะเลลึก',lv:190,tier:gTier(190),col:'#5f7cff',hard:1,b2:{'hp%':10},d2:'HP +10%',d4:'ในการต่อสู้ ฟื้น HP 4% ทุก 12 วิ',aura:'ฟองทะเลลึก'},
 hgardener:{n:'ชุดคนสวนเงา',boss:'คนสวนเงา',lv:150,tier:gTier(150),col:'#6dffb0',hard:1,b2:{'vsBoss%':8},d2:'ดาเมจใส่บอส +8%',d4:'ทุก 10 วิ ตีบอสครั้งถัดไปแรงขึ้น 50%',aura:'ใบไม้เงา'}});
const _mkSet1=mkSetPiece;mkSetPiece=function(s,k){const it=_mkSet1.apply(this,arguments);if(SETS[s]&&SETS[s].hard&&it.rar<3){setRar(it,3);arcRoll(it,.01)}return it};
function setCost(s){return SETS[s]&&SETS[s].hard?SETCOST*2:SETCOST}
/* recolor */
const HREC={};function hueRot(a,i,deg,dk){const r=a[i],g=a[i+1],b=a[i+2],c=Math.cos(deg*Math.PI/180),s=Math.sin(deg*Math.PI/180);
 const m=[.213+c*.787-s*.213,.715-c*.715-s*.715,.072-c*.072+s*.928,.213-c*.213+s*.143,.715+c*.285+s*.140,.072-c*.072-s*.283,.213-c*.213-s*.787,.715-c*.715+s*.715,.072+c*.928+s*.072];
 a[i]=Math.max(0,Math.min(255,(m[0]*r+m[1]*g+m[2]*b)*dk));a[i+1]=Math.max(0,Math.min(255,(m[3]*r+m[4]*g+m[5]*b)*dk));a[i+2]=Math.max(0,Math.min(255,(m[6]*r+m[7]*g+m[8]*b)*dk))}
function hardSpr(t){if(HREC[t])return HREC[t];const H=HARD[t],src=MSP[t];if(!H||!src)return src;const cp=c=>{const o=document.createElement('canvas');o.width=c.width;o.height=c.height;o.getContext('2d').drawImage(c,0,0);recol(o,(a,i)=>hueRot(a,i,H.hue,H.dk));o.fl=flashOf(o);return o};
 try{HREC[t]=Array.isArray(src)?src.map(cp):cp(src)}catch(e){HREC[t]=src}return HREC[t]}
const _drawMonH=drawMon;drawMon=function(m){if(!m.hard||!HARD[m.t])return _drawMonH.apply(this,arguments);const o=MSP[m.t];MSP[m.t]=hardSpr(m.t);try{return _drawMonH.apply(this,arguments)}finally{MSP[m.t]=o}};
/* new move + phase 2 */
function hardMove(m){const fs=foes(),q=fs.includes(P)?P:fs[0];if(!q)return;m.busy=1.1;const H=HARD[m.t];log(H.n+' ใช้ '+H.mv+'!');
 if(m.t==='brumble'){const ga=R()*6.283,n=m.ph?8:6;for(let i=0;i<n;i++){const a=ga+i*6.283/n;teleL(m.x,m.y,m.x+Math.cos(a)*7,m.y+Math.sin(a)*7,1,1.2,m.atk*1.7,{col:'#9b7bff'})}}
 else if(m.t==='kiteking'){const n=m.ph?5:4;for(let i=0;i<n;i++)later(i*.4,()=>{if(m.dead||!G.ch)return;tele(P.x,P.y,1.4,.9,m.atk*1.6,{col:'#5fc8ff'})})}
 else if(m.t==='thornqueen'){for(const o of[-2,-1,0,1,2])if(o){tele(q.x+o*1.3,q.y,1.1,1.1,m.atk*1.6,{col:'#ff5d7a'});tele(q.x,q.y+o*1.3,1.1,1.1,m.atk*1.6,{col:'#ff5d7a'})}tele(q.x,q.y,1.1,1.1,m.atk*1.6,{col:'#ff5d7a'})}
 else if(m.t==='moonlantern'){tele(m.x,m.y,4.2,1.5,m.atk*1.9,{col:'#c9a8ff'});if(m.hp<m.mhp*.5)later(1.6,()=>{if(m.dead||!G.ch)return;G.tele.push({k:'a',x:m.x,y:m.y,r0:4.2,r:7.5,ga:0,gw:0,t:1.1,m:1.1,dmg:m.atk*1.7,hos:1,col:'#c9a8ff'})})}
 else if(m.t==='armourking'){const a=Math.atan2(q.y-m.y,q.x-m.x),px=-Math.sin(a),py=Math.cos(a);for(const o of[-1.6,0,1.6])teleL(m.x+px*o,m.y+py*o,m.x+px*o+Math.cos(a)*9,m.y+py*o+Math.sin(a)*9,1.1,1.2,m.atk*1.7,{col:'#8aa0c8'})}
 else if(m.t==='conchqueen'){const a=R()<.5;for(let i=0;i<3;i++)later(i*.7,()=>{if(m.dead||!G.ch)return;const o=(i-1)*2.4;if(a)teleL(q.x-7,q.y+o,q.x+7,q.y+o,1.6,1.0,m.atk*1.6,{col:'#5f7cff'});else teleL(q.x+o,q.y-7,q.x+o,q.y+7,1.6,1.0,m.atk*1.6,{col:'#5f7cff'})})}
 else if(m.t==='gardener'){G.tele.push({k:'a',x:m.x,y:m.y,r0:2.4,r:5.2,ga:0,gw:0,t:1.1,m:1.1,dmg:m.atk*1.7,hos:1,col:'#6dffb0'});later(.9,()=>{if(m.dead||!G.ch)return;tele(m.x,m.y,2.4,.9,m.atk*1.7,{col:'#6dffb0'})})}}
const _bossAIH=bossAI;bossAI=function(m,dt,f){const r=_bossAIH.apply(this,arguments);if(m.hard&&HARD[m.t]&&!m.dead){const p2=m.ph||m.hp<m.mhp*.5;if(p2&&!m.hph){m.hph=1;banner(HARD[m.t].n+' เฟส 2!',1.4);m.spd=(m.spd||MT[m.t].spd)*1.2;m.hm=Math.min(m.hm||0,2)}
 m.hm=(m.hm==null?6:m.hm)-dt;if(m.hm<=0&&!(m.busy>0)){m.hm=p2?5.5:10;hardMove(m)}}return r};
/* entry */
const _arThH=arTh;arTh=function(c){return c&&c.k==="hard"?"bex":_arThH.apply(this,arguments)};
function hdToday(){const k=dayKey();if(!P.hd||P.hd.d!==k)P.hd={d:k,n:{}};return P.hd}
function hdLeft(b){return Math.max(0,HARD_FULL-(hdToday().n[b]||0))}
function chHard(b){const H=HARD[b];if(!H)return;if(P.lv<H.lv){log('ปลดที่ Lv '+H.lv);return}const ck='h_'+b;if((G.chCd||{})[ck]>G.t){log('ดันเจี้ยนนี้พักอยู่อีก '+Math.ceil(G.chCd[ck]-G.t)+' วิ');return}if(!chOK())return;closePanel();P.auto=false;
 const full=hdLeft(b)>0;G.ch={k:'hard',x:P.x,y:P.y,r:10,t:0,lim:300,kill:0,goal:1,hb:b,full:full?1:0};arEnter(G.ch);
 const m=chSpawn(b,{r:3,L:Math.max(P.lv,H.lv),hpX:(HBX[b]||1)*H.hp*(b==='cloudcat'?.5:1),atX:H.at});if(!m){arLeave(G.ch);G.ch=null;return}
 {const n=allies.filter(a=>a.pal&&!a.out).length;if(n)m.mhp=m.hp=Math.round(m.mhp*(1+.3*n))}G.ch.b=m;m.ex=1;m.hard=1;if(!full)m.hhalf=1;m.sc=(m.sc||MT[b].sc||1)*1.15;m.hm=6;m.dn=H.n;m.dl=Math.max(P.lv,H.lv);
 banner('💀 '+H.n+' (โหมดยาก) Lv '+Math.max(P.lv,H.lv),2.4);G.shake=.6;log(full?'โหมดยาก: รางวัลเต็มวันนี้เหลือ '+hdLeft(b)+' รอบ · ท่าใหม่ '+H.mv+' · เลือดต่ำกว่า 50% เร็วขึ้น':'รางวัลเต็มวันนี้หมดแล้ว · รอบนี้ได้แต้มบอสครึ่งเดียว')}
function hardWin(m){const c=G.ch,b=c.hb,H=HARD[b];G.chCd={...(G.chCd||{}),['h_'+b]:G.t+120};P.hdw=P.hdw||{};P.hdw[b]=(P.hdw[b]||0)+1;
 if(c.full){const d=hdToday();d.n[b]=(d.n[b]||0)+1;chReward(.3,1);setDrop(H.set);setDrop(H.set);const st=1+Math.floor(R()*2);P.star=(P.star||0)+st;log('ได้แร่ดาว ⭐ '+st+' (มี '+P.star+')');dropAt(P,'chest',P.lv+10);
  const ck=cardK(m.t);if(CARD[ck]&&R()<1/8)cardDrop(m,ck);chEnd(1,'💀 ปราบ '+H.n+'! (รางวัลเต็มเหลือ '+hdLeft(b)+' รอบวันนี้)')}
 else chEnd(1,'💀 ปราบ '+H.n+'! (แต้มบอสครึ่งเดียว)')}
const _killH=kill;kill=function(m){const was=m.dead,c=G.ch,hw=c&&c.k==='hard'&&m===c.b;const r=_killH.apply(this,arguments);try{if(!was&&hw&&G.ch===c)hardWin(m)}catch(e){console.error(e)}return r};
/* 4-piece effects */
const _pDmgH=pDmg;pDmg=function(t,mult,o={}){if(t&&!t.dead&&P){if(P.hkT>G.t&&setCnt('hkiteking')>=4)mult*=1.1;if(t.boss&&setCnt('hgardener')>=4&&G.t>=(P.hgT||0)){mult*=1.5;P.hgT=G.t+10;txt(t,'เงาคนสวน!','#6dffb0')}}return _pDmgH.call(this,t,mult,o)};
const _rollH=roll;roll=function(){const was=P&&P.roll;const r=_rollH.apply(this,arguments);if(P&&P.roll&&!was&&setCnt('hkiteking')>=4)P.hkT=G.t+2+P.roll.t;return r};
const _setTickH=setTick;setTick=function(dt){_setTickH.apply(this,arguments);if(P&&!P.dead&&P.eq&&setCnt('hbrumble')>=4&&G.t-(P.lastCombat||0)<=3&&P.hp<P.mhp*.5)P.hp=Math.min(P.mhp,P.hp+P.mhp*.005*dt)};
/* hub */
function hardHTML(){let h='<h4 class="skh">💀 ดันเจี้ยนโหมดยาก <span class="small">(Lv 130+ · รางวัลเต็มวันละ '+HARD_FULL+' รอบต่อบอส · แร่ดาว ⭐ '+(P.star||0)+')</span></h4><div class="chgrid">';
 for(const b in HARD){const H=HARD[b],lock=P.lv<H.lv,cd=(G.chCd||{})['h_'+b]>G.t,S=SETS[H.set],left=hdLeft(b);
  h+=`<div class="chcard${lock?' lock':''}"><div class="chic">💀</div><div class="chtx"><b>${esc(H.n)}</b><div class="small">ท่าใหม่: ${esc(H.mv)} · ดรอป ${esc(S.n)} (ทับทิม+) · แร่ดาว</div><div class="small">${lock?'ปลดที่ Lv '+H.lv:'รางวัลเต็มเหลือ '+left+'/'+HARD_FULL+(left?'':' (ต่อจากนี้ได้แต้มบอสครึ่งเดียว)')+(cd?' · พักอีก '+Math.ceil(G.chCd['h_'+b]-G.t)+' วิ':'')}</div></div><button ${lock||cd?'disabled':''} data-a="hard:${b}">${lock?'Lv '+H.lv:cd?'พัก':'เริ่ม'}</button></div>`}
 return h+'</div>'}
const _chHubH=chHubHTML;chHubHTML=function(){return _chHubH.apply(this,arguments)+hardHTML()};
/* 4-piece effects for Lv160–190 hard sets (v4.59) */
const _pDmgH2=pDmg;pDmg=function(t,mult,o={}){const r=_pDmgH2.call(this,t,mult,o);try{if(r>0&&t&&!t.dead&&!o.thorn&&setCnt('hthorn')>=4&&R()<.1){const q=t.thornD;t.thornD={d:r*.3+(q?q.d*q.t/2:0),t:2,a:q?q.a:0}}}catch(e){}return r};
const _rollH2=roll;roll=function(){const was=P&&P.roll;const r=_rollH2.apply(this,arguments);if(P&&P.roll&&!was&&setCnt('hmoon')>=4&&G.t>=(P.hmT||0)){P.hmT=G.t+5;const h=Math.round(P.mhp*.03);P.hp=Math.min(P.mhp,P.hp+h);txt(P,'+'+h,'#c9a8ff')}return r};
const _setBH=setB;setB=function(B){_setBH.apply(this,arguments);if(setCnt('harmour')>=4&&P&&P.hp>P.mhp*.7)addE(B,{dmgTaken:-8})};
const _setTickH2=setTick;setTick=function(dt){_setTickH2.apply(this,arguments);if(P&&!P.dead&&P.eq&&setCnt('hconch')>=4&&G.t-(P.lastCombat||0)<=3){P.hcT=(P.hcT||0)+dt;if(P.hcT>=12){P.hcT=0;const h=Math.round(P.mhp*.04);P.hp=Math.min(P.mhp,P.hp+h);txt(P,'+'+h,'#5f7cff')}}};
