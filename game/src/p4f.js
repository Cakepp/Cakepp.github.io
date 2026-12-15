/* ---------- tarot (full-game values: unlock Lv 30, slots 30/50/70) ---------- */
const TAR_LV=20,TSLOT_LV=[20,40,70,120,160],TCP_SPAN=130,FOOL_GATES=[20,40,50,60,70,80,90,100],FORT={x:5.5,y:15.5};
const MINOR={w:{n:'ไม้เท้า',ic:'🪄',e:{'atk%':1,'matk%':1},d:'ATK/MATK +1%',set:{'skill%':5},sd:'ดาเมจสกิล +5%'},
 c:{n:'ถ้วย',ic:'🏆',e:{'hp%':1.5,'healRcv%':1},d:'HP +1.5% · ฮีลที่ได้รับ +1%',set:{killHeal:1},sd:'ฟื้น HP 1% ทุกครั้งที่ฆ่า'},
 s:{n:'ดาบ',ic:'⚔️',e:{crit:.5,'critD%':1},d:'คริ +0.5% · คริแรง +1%',set:{critHeal:.5},sd:'คริแล้วฟื้น HP 0.5%'},
 p:{n:'เหรียญ',ic:'🪙',e:{'def%':1,'gold%':2},d:'DEF +1% · เหรียญ +2%',set:{'gold%':10},sd:'เหรียญ +10%'}};
const MAJ={
 magician:{no:'I',n:'The Magician',g:'skill',cd:60,d:m=>`สายฟ้าวงกว้าง 4 ช่อง ×${3*m} พลังโจมตี`},
 chariot:{no:'VII',n:'The Chariot',g:'skill',cd:45,d:m=>`พุ่งชน 8 ช่อง ×${2*m} กระแทกทั้งแนว`},
 strength:{no:'VIII',n:'Strength',g:'skill',cd:90,d:m=>`10 วิ ATK/MATK +${25*m}% ไม่ถูกผลัก`},
 wheel:{no:'X',n:'Wheel of Fortune',g:'skill',cd:60,d:m=>`สุ่ม: ระเบิด ×${5*m} / ฮีล ${40*m}% / เหรียญฝน`},
 death:{no:'XIII',n:'Death',g:'skill',cd:60,d:m=>`มอนไม่ใช่บอสรอบ 5 ช่องที่ HP ต่ำกว่า ${15*m}% ตายทันที`},
 tower:{no:'XVI',n:'The Tower',g:'skill',cd:90,d:m=>`เสาฟ้าผ่า 6 ต้นใน 4 วิ รวม ×${6*m}`},
 star:{no:'XVII',n:'The Star',g:'skill',cd:90,d:m=>`ฝนดาวฮีลตัวเองและเพื่อน ${30*m}% + ล้างสถานะ`},
 priestess:{no:'II',n:'The High Priestess',g:'eff',d:m=>`${5*m}% ที่ใช้สกิลแล้วคูลดาวน์รีเซ็ต`,b:m=>({cdReset:5*m})},
 lovers:{no:'VI',n:'The Lovers',g:'eff',d:m=>`ฆ่ามอนแล้วฮีลตัวเองและเพื่อน ${1*m}%`,b:m=>({loveHeal:m})},
 hanged:{no:'XII',n:'The Hanged Man',g:'eff',d:m=>`HP ต่ำกว่า 30% ดาเมจ +${20*m}%`,b:m=>({lowHp:20*m})},
 temperance:{no:'XIV',n:'Temperance',g:'eff',d:m=>`SP ที่ใช้ −${12*m}%`,b:m=>({spCut:12*m})},
 devil:{no:'XV',n:'The Devil',g:'eff',d:m=>`ดูดเลือด ${4*m}% แต่รับดาเมจ +8%`,b:m=>({lifesteal:4*m,dmgTaken:8})},
 moon:{no:'XVIII',n:'The Moon',g:'eff',d:m=>`หลังกลิ้ง หลบ 100% ${m} วิ`,b:m=>({moon:m})},
 judgement:{no:'XX',n:'Judgement',g:'eff',d:m=>`ตายแล้วฟื้นที่ ${30*m}% HP (ทุก 10 นาที)`,b:m=>({judge:30*m})},
 empress:{no:'III',n:'The Empress',g:'stat',d:m=>`เพื่อนร่วมทางและสัตว์เลี้ยง ATK/HP +${15*m}%`,b:m=>({allyP:15*m})},
 emperor:{no:'IV',n:'The Emperor',g:'stat',d:m=>`DEF +${8*m}% ไม่ถูกผลัก`,b:m=>({'def%':8*m,noKnock:1})},
 hierophant:{no:'V',n:'The Hierophant',g:'stat',d:m=>`EXP +${4*m}% (รวมบัฟ EXP ไม่เกิน 25%)`,b:m=>({'exp%':4*m,expCap:1})},
 hermit:{no:'IX',n:'The Hermit',g:'stat',d:m=>`ดรอปอุปกรณ์ +${5*m}%`,b:m=>({'drop%':5*m})},
 justice:{no:'XI',n:'Justice',g:'stat',d:m=>`ดาเมจใส่บอส +${6*m}%`,b:m=>({'vsBoss%':6*m})},
 sun:{no:'XIX',n:'The Sun',g:'stat',d:m=>`สเตตัสทุกค่า +${3*m}%`,b:m=>({'stAll%':3*m})},
 world:{no:'XXI',n:'The World',g:'stat',d:m=>`ต้านทุกธาตุ +${8*m}%`,b:m=>({'resAll%':8*m})}};
const MGN={skill:'ไพ่สกิล',eff:'ไพ่เอฟเฟค',stat:'ไพ่สเตตัส'};
// boss -> group, rate, pity kills (plan rates; pity 1.5x expected for bosses)
const TDROP={dungeon:['skill',1/12,20],world:['stat',1/6,10],field:['eff',1/20,30],pq:['any',1/5,8],trial:['any',1/5,8]};
const UPC=[0,1,1,2,3];// copies to go lv1->2,2->3,3->4,4->5
const tMul=lv=>1+(lv-1)*.25;
function TR(){if(!P.tarot)P.tarot={on:false,fool:0,fk:0,cp:0,mi:{w:0,c:0,s:0,p:0},maj:{},eq:[],tk:null,sh:0,pity:{},ov:0};return P.tarot}
const tSlots=()=>TSLOT_LV.filter(l=>P.lv>=l).length;
const cpTotal=()=>{const t=TR();return t.cp+Object.values(t.mi).reduce((a,b)=>a+b,0)};
function tarotLevelUp(){const t=TR();if(P.lv<TAR_LV)return;t.cpa=(t.cpa||0)+56;while(t.cpa>=TCP_SPAN){t.cpa-=TCP_SPAN;if(cpTotal()<56)t.cp++;else{t.bank=(t.bank||0)+1;txt(P,'+1 แต้มไพ่สำรอง','#c9b8ff')}}}
function tarotOverflow(e){const t=TR();if(!t.on)return;t.ov=(t.ov||0)+e;const n=need(MAXLV);while(t.ov>=n){t.ov-=n;if(cpTotal()<56){t.cp++;txt(P,'+1 แต้มไพ่','#c9b8ff');log('EXP เต็มหลอด ได้แต้มไพ่ +1')}else{t.bank=(t.bank||0)+1;txt(P,'+1 แต้มไพ่สำรอง','#c9b8ff')}}}
function tarotBonus(B){const t=P.tarot;if(!t||!t.on)return;if(t.fool)for(const k of STATS)B['st_'+k]=(B['st_'+k]||0)+t.fool;
 for(const s in MINOR){const n=t.mi[s]||0;if(n)addE(B,MINOR[s].e,n);if(n>=14)addE(B,MINOR[s].set)}
 for(const id of t.eq){const c=MAJ[id],o=t.maj[id];if(c&&o&&c.b)addE(B,c.b(tMul(o.lv)))}
 if(B.expCap)B['exp%']=Math.min(25,B['exp%']||0)}
/* skill card on T */
function tarotSkill(){const t=TR();if(!P||P.dead||!t.on)return;const id=t.tk;if(!id){log('ยังไม่ได้ใส่ไพ่สกิล เปิดไพ่ทาโรต์ (Y)');return}if((G.tcd||0)>0){txt(P,'ไพ่ยังไม่พร้อม','#c9b8ff');return}
 const c=MAJ[id],m=tMul(t.maj[id].lv),mag=P.matk>P.atk,o={magic:mag,big:1,sk:'tarot'},tg=P.tg&&!P.tg.dead?P.tg:nearest(8);G.tcd=c.cd;P.atkA=.15;P.lastCombat=G.t;banner(c.no+' '+c.n,1.2);burst(P,'#c9b8ff',14);
 if(id==='magician'){const c0=tg||P;for(let i=0;i<5;i++)rainFx(c0.x,c0.y,4);aoe(c0.x,c0.y,4,3*m,{...o,col:'#fff3a0'})}
 else if(id==='chariot'){let dx,dy;if(tg){dx=tg.x-P.x;dy=tg.y-P.y}else{dx=P.face;dy=-P.face}const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;const x0=P.x,y0=P.y;let n=0;for(let i=0;i<32;i++){const nx=P.x+dx*.25,ny=P.y+dy*.25;if(blocked(nx,ny))break;P.x=nx;P.y=ny;n++}
  P.dest=null;P.path=null;for(const mm of mons)if(!mm.dead&&segD(mm.x,mm.y,x0,y0,P.x,P.y)<1.2){pDmg(mm,2*m,o);knock(mm,P.x-dx,P.y-dy)}G.shake=Math.max(G.shake,.3)}
 else if(id==='strength'){P.buffs.push({k:'t_str',b:{atk:.25*m,matk:.25*m,noKnock:1},t:10});derive()}
 else if(id==='wheel'){const r=Math.floor(R()*3);if(r===0){const c0=tg||P;aoe(c0.x,c0.y,3,5*m,{...o,col:'#ff9e5e'});log('วงล้อ: ระเบิด!')}else if(r===1){healP(Math.min(1,.4*m));log('วงล้อ: ฟื้น HP!')}else{for(let i=0;i<10;i++)dropAt(P,'gold',Math.round(P.lv*ri(3,6)*m));log('วงล้อ: เหรียญฝน!')}}
 else if(id==='death'){let n=0;for(const mm of inR(P.x,P.y,5))if(!mm.boss&&mm.hp<mm.mhp*.15*m){hurt(mm,mm.hp+1,{col:'#c49bff'});n++}log(n?'Death: ปลิดชีพ '+n+' ตัว':'Death: ไม่มีมอนที่ HP ต่ำพอ');ring(P.x,P.y,5,'#c49bff')}
 else if(id==='tower'){for(let i=0;i<6;i++)TM.push({t:i*.66,f:()=>{if(P.dead)return;const a=R()*6.283,r=1+R()*2.5,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;rainFx(x,y,1.5);aoe(x,y,1.8,1*m,{...o,col:'#fff3a0'});G.shake=Math.max(G.shake,.2)}})}
 else if(id==='star'){healP(Math.min(1,.3*m));for(const a of allies)if(!a.down&&a.hp>0)a.hp=Math.min(a.mhp,a.hp+a.mhp*.3*m);P.buffs=P.buffs.filter(b=>!b.neg);P.slow=0;derive();for(let i=0;i<12;i++)G.fx.push({k:'p',x:ix(P.x,P.y)+(R()-.5)*40,y:iy(P.x,P.y)-40,vx:0,vy:30,l:.8,col:'#fff3a0'})}}
/* drops */
function tarotBossKill(m){const t=TR();if(!m.boss||!t.on)return;if(m.boss==='world'&&!(m.cont.__me>0))return;t.sh++;txt(P,'+1 เศษไพ่','#c9b8ff');
 const dr=TDROP[m.boss];if(!dr)return;const[g,rate,pity]=dr;t.pity[m.boss]=(t.pity[m.boss]||0)+1;
 if(R()<rate||t.pity[m.boss]>=pity){t.pity[m.boss]=0;const ids=Object.keys(MAJ).filter(k=>g==='any'||MAJ[k].g===g);gainMajor(pickOne(ids))}}
function gainMajor(id){const t=TR(),c=MAJ[id];let s='';if(!t.maj[id]){t.maj[id]={lv:1,n:0};s='ได้ไพ่ใหม่!'}else if(t.maj[id].lv+0>=5&&t.maj[id].n>=0&&needCopies(id)<=0){t.sh+=5;s='ไพ่ซ้ำแตกเป็นเศษ 5 ชิ้น'}else{t.maj[id].n++;s='ไพ่ซ้ำ ใช้อัปเลเวลได้'}
 G.hs=Math.max(G.hs||0,1);G.cardFx={t:2.6,name:c.no+' '+c.n,maj:1,tk:id};if(typeof chime==='function')chime();banner('ไพ่ทาโรต์ '+c.no+' '+c.n,2.4);log('ไพ่ทาโรต์ '+c.n+' · '+s);if(typeof showShot==='function')showShot();save()}
function needCopies(id){const o=TR().maj[id];if(!o)return 0;let need=0;for(let l=o.lv;l<5;l++)need+=UPC[l];return need-o.n}
function upMajor(id){const t=TR(),o=t.maj[id];if(!o||o.lv>=5)return;const c=UPC[o.lv];const fromN=Math.min(o.n,c),rest=c-fromN;if(t.sh<rest*10){log('ไพ่ซ้ำหรือเศษไพ่ไม่พอ');return}o.n-=fromN;t.sh-=rest*10;o.lv++;burst(P,'#c9b8ff',16);log(MAJ[id].n+' เลเวล '+o.lv);
 if(o.lv>=5&&o.n>0){t.sh+=o.n*5;o.n=0}derive();save()}
function tarotEquip(id){const t=TR(),c=MAJ[id];if(!t.maj[id])return;if(c.g==='skill'){t.tk=t.tk===id?null:id;G.tcd=Math.min(G.tcd||0,10);buildSkills();return}
 if(t.eq.includes(id)){t.eq=t.eq.filter(x=>x!==id)}else{if(t.eq.length>=tSlots()){log('ช่องไพ่เต็ม ถอดใบอื่นก่อน');return}t.eq.push(id)}derive()}
/* fortune teller: unlock + Fool quest */
const foolCap=()=>FOOL_GATES.filter(l=>P.lv>=l).length;
function fortuneAct(){const t=TR();if(!t.on){if(P.lv<TAR_LV){log('หมอดูปุย: กลับมาตอน Lv '+TAR_LV+' แล้วฉันจะเปิดไพ่ให้');return}t.on=true;t.fool=1;t.fk=0;t.cp=Math.max(t.cp,Math.min(56,Math.floor((P.lv-TAR_LV+1)*56/TCP_SPAN))-cpTotal()+t.cp);{const ks=Object.keys(MINOR),k=ks[Math.floor(R()*ks.length)];t.mi[k]=(t.mi[k]||0)+1;log('ของขวัญเริ่มต้น: ไพ่ '+MINOR[k].n+' 1 ใบ')}banner('ได้สำรับไพ่ทาโรต์!',2.4);G.cardFx={t:2.6,name:'0 The Fool',maj:1,tk:'fool'};if(typeof chime==='function')chime();log('ได้ไพ่ The Fool และแต้มไพ่ '+t.cp+' แต้ม · เปิดไพ่ทาโรต์ด้วยปุ่ม Y');derive();save();return}
 if(t.fool>=10)return;if(t.fool>=foolCap()){log('หมอดูปุย: The Fool อัปครั้งต่อไปได้ที่ Lv '+FOOL_GATES[t.fool]);return}if(t.fk<100){log('หมอดูปุย: ล้มมอนอีก '+(100-t.fk)+' ตัว แล้วค่อยกลับมา');return}
 t.fool++;t.fk=0;burst(P,'#fff3a0',20);banner('The Fool เลเวล '+t.fool,2);derive();save()}
function tarotKill(){const t=P.tarot;if(t&&t.on&&t.fool<10)t.fk++}
function tarotPanel(){const t=TR();if(!t.on)return H3('ไพ่ทาโรต์')+`<p class="small">ไปหาหมอดูปุยในหมู่บ้านตอน Lv ${TAR_LV} เพื่อรับสำรับไพ่ทาโรต์</p>`;
 const tb=pTab.tarot||'major';let h=H3('ไพ่ทาโรต์')+tabs('tarot',[['major','ไพ่หลัก'],['minor','ไพ่รอง ('+t.cp+')'],['fool','The Fool']]);
 if(tb==='minor'){h+=`<p class="small" style="margin:0 0 6px">แต้มไพ่ ${t.cp} · ได้แต้มตามเลเวลตั้งแต่ Lv ${TAR_LV} (ครบ 56 ราว Lv 150) และทุกครั้งที่ EXP เต็มหลอดตอนเลเวลตัน · ใส่ได้ชุดละ 14${t.bank?' · แต้มสำรอง '+t.bank+' (ใช้ได้เมื่อเพดานแต้มไพ่เพิ่มในอัปเดตหน้า)':''}</p>`+Object.entries(MINOR).map(([k,s])=>{const n=t.mi[k]||0;return`<div class="li"><div style="display:flex;gap:8px;align-items:center">${TCI('mi_'+k,48)}<div><b>${s.n} ${n}/14</b><div class="opt">ต่อใบ: ${s.d} · ครบชุด: <span style="opacity:${n>=14?1:.55}">${s.sd}</span></div></div></div><div class="bt"><button data-a="tmi:${k}" ${t.cp<1||n>=14?'disabled':''}>+1</button></div></div>`}).join('')}
 else if(tb==='fool'){h+=`<div class="li"><div style="display:flex;gap:8px;align-items:center">${TCI('fool',72)}<div><b>0 The Fool · เลเวล ${t.fool}/10</b><div class="opt">สเตตัสทุกค่า +${t.fool} · ไม่กินช่อง</div><div class="small">อัปต่อ: ${t.fool>=10?'เต็มแล้ว':t.fool>=foolCap()?'ถึง Lv '+FOOL_GATES[t.fool]:'ล้มมอน '+Math.min(100,t.fk)+'/100 แล้วคุยกับหมอดูปุย'}</div></div></div></div>`}
 else{h+=`<p class="small" style="margin:0 0 6px">ช่องไพ่ ${t.eq.length}/${tSlots()} · ไพ่สกิลใช้ปุ่ม T ได้ทีละใบ · เศษไพ่ ${t.sh} (10 ชิ้นแทนไพ่ 1 ใบ) · ดรอปจากบอสเท่านั้น</p>`;
  for(const g of ['skill','eff','stat']){h+=`<div class="small" style="margin:6px 0 2px"><b>${MGN[g]}</b> · ${g==='skill'?'บรัมเบิ้ล (ดันเจี้ยน)':g==='stat'?'แมวเมฆยักษ์ (บอสโลก)':'ราชาว่าวพายุ (ทุ่งระฆังลม)'}</div>`;
   h+=Object.entries(MAJ).filter(([,c])=>c.g===g).map(([id,c])=>{const o=t.maj[id];if(!o)return`<div class="li" style="opacity:.5"><div><b>${c.no} ???</b></div></div>`;const on=g==='skill'?t.tk===id:t.eq.includes(id);const cst=o.lv<5?UPC[o.lv]:0;const can=o.lv<5&&o.n+Math.floor(t.sh/10)>=cst;
    return`<div class="li"><div style="display:flex;gap:8px;align-items:center">${TCI(id)}<div><b>${c.no} ${c.n} · Lv ${o.lv}</b> <span class="small">${o.lv<5?'ซ้ำ '+o.n+'/'+cst:'เต็ม'}</span><div class="opt">${c.d(tMul(o.lv))}${c.cd?' · CD '+c.cd+' วิ':''}</div></div></div><div class="bt"><button data-a="tmq:${id}">${on?'ถอด':'ใส่'}</button><button data-a="tmu:${id}" ${can?'':'disabled'}>อัป</button></div></div>`}).join('')}}
 return h}
