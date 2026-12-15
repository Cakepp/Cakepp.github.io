// GD build 2: tarot seal trials. Own a Major card -> optional solo arena with one rule from the card. First clear: card tier +1 (same as a duplicate) + 10 boss points.
if(typeof ARTH!=='undefined')ARTH.tri={...(ARTH.rift||ARTH.tower0),n:'ห้องผนึกทาโรต์'};
const TRI_LV=TAR_LV,TRI_LIM=120;let TRI_HP=9,TRI_HPL=1.4;
const TRIR={debris:['เศษหินถล่ม','หินตกจากฟ้าทุก 1.6 วิ'],rings:['วงล้อชะตา','วงแหวนอันตรายรอบตัวทุก 4 วิ'],mire:['พื้นหนืด','มอนทิ้งรอยหนืด ช้าลงเมื่อเหยียบ'],
 heal:['ฝูงเยียวยา','มอนทุกตัวฮีลกันเอง'],shield:['โล่ศักดิ์สิทธิ์','มอนทุกตัวมีโล่'],haste:['ฝีเท้าเร็ว','มอนเร็วขึ้น 40%'],split:['เงาคู่','มอนแยกร่างเมื่อ HP ครึ่ง'],
 boom:['ระเบิดวิญญาณ','มอนระเบิดเมื่อตาย'],magnet:['แรงดึงดูด','มอนดึงเราเข้าหา'],might:['พละกำลัง','มอนตีแรง +30% แต่ HP -20%']};
const TRIC={tower:'debris',star:'debris',sun:'debris',wheel:'rings',world:'rings',hanged:'mire',moon:'mire',temperance:'heal',empress:'heal',emperor:'shield',hierophant:'shield',justice:'shield',
 chariot:'haste',magician:'haste',lovers:'split',devil:'split',death:'boom',judgement:'boom',hermit:'magnet',priestess:'magnet',strength:'might'};
function triRule(id){return TRIC[id]||'debris'}
function triStart(id){const t=TR();if(!t.maj[id]){log('ยังไม่มีไพ่ใบนี้');return}if((G.chCd||{})['tri_'+id]>G.t){log('ด่านนี้พักอยู่');return}if(!chOK())return;closePanel();P.auto=false;P.tg=null;
 const rule=triRule(id);G.ch={k:'tri',id,rule,x:P.x,y:P.y,r:9,t:0,lim:TRI_LIM,kill:0,goal:0,f:0};arEnter(G.ch);
 const pool=chPool(),n=8;G.ch.goal=n+1;const afx={heal:'medic',shield:'shield',haste:'hasty',split:'split',boom:'boom',magnet:'magnet'}[rule];
 for(let i=0;i<=n;i++){const L=i===n;const m=chSpawn(pool[i%pool.length],{r:L?3:6,leader:L?1:0,hpX:(L?TRI_HPL:TRI_HP)*(rule==='might'?.8:1),atX:rule==='might'?1.3:1});if(!m)continue;if(afx&&!(m.afx||[]).includes(afx)){m.afx=(m.afx||[]).concat(afx);if(afx==='shield'){m.shd=m.shdM=Math.round(m.mhp*.3)}}}
 banner('🔮 '+MAJ[id].no+' '+MAJ[id].n+' · '+TRIR[rule][0],2.4);log('ด่านผนึก: '+TRIR[rule][1]+' · ล้มให้หมดใน '+TRI_LIM+' วิ');G.shake=.4;burst(P,'#c9b8ff',24)}
{const _tk=chTick;chTick=function(dt){_tk.apply(this,arguments);const c=G.ch;if(!c||c.k!=='tri'||c.wait)return;c.rt=(c.rt||0)-dt;if(c.rt>0)return;
 if(c.rule==='debris'){c.rt=1.6;for(let i=0;i<2;i++){const x=P.x+(R()-.5)*5,y=P.y+(R()-.5)*5;tele(x,y,1.2,1,P.mhp*.12,{col:'#c9a26b'})}}
 else if(c.rule==='rings'){c.rt=4;const g=R()*6.28;G.tele.push({k:'a',x:P.x,y:P.y,r0:1.4,r:4,ga:g,gw:1.6,t:1.1,m:1.1,dmg:P.mhp*.18,hos:1,col:'#ffd166'})}
 else if(c.rule==='mire'){c.rt=.8;for(const m of mons)if(!m.dead&&m.tag==='ch'&&m.st==='chase'&&R()<.4)tele(m.x,m.y,.8,.9,0,{col:'#8a7aa8',cb:()=>{}});if(G.tele.some(t=>t.col==='#8a7aa8'&&teleIn(t,P)))addBuff('mire',{move:-.35},1)}
 else c.rt=5}}
{const _kill=chKill;chKill=function(m){const c=G.ch;if(!c||c.k!=='tri'||m.tag!=='ch')return _kill.apply(this,arguments);c.kill++;if(c.rule==='boom')tele(m.x,m.y,1.4,.7,m.atk*1.3,{col:'#c49bff'});
 if(c.kill>=c.goal){const id=c.id,t=TR(),o=t.maj[id];P.triC=P.triC||{};const first=!P.triC[id];chReward(.08,first);
  if(first){P.triC[id]=1;if(o&&o.lv<5){o.lv++;log(MAJ[id].n+' เลเวล '+o.lv+' (ผ่านด่านผนึกครั้งแรก)')}else{t.sh+=10;log('ไพ่เต็มแล้ว ได้เศษไพ่ 10')}if(typeof bpAdd==='function')bpAdd(10,'ด่านผนึก '+MAJ[id].n)}
  G.chCd={...(G.chCd||{}),['tri_'+id]:G.t+60};chEnd(1,'🔮 ผ่านด่านผนึก '+MAJ[id].n+(first?' · ไพ่อัปขั้น!':''))}}}
{const _hub=chHubHTML;chHubHTML=function(){let h=_hub.apply(this,arguments);const t=P.tarot;const own=t&&t.maj?Object.keys(t.maj).filter(k=>MAJ[k]):[];
 h+='<h4 class="skh">🔮 ด่านผนึกทาโรต์ <span class="small">(มีไพ่ใบไหนก็ท้าด่านใบนั้นได้ · ผ่านครั้งแรก ไพ่ +1 ขั้น และแต้มบอส 10)</span></h4><div class="chgrid">';
 if(!own.length)h+='<div class="small">ยังไม่มีไพ่ใหญ่ (Major) · หาได้จากการเล่นตั้งแต่ Lv '+TAR_LV+'</div>';
 for(const id of own){const r=triRule(id),cd=(G.chCd||{})['tri_'+id]>G.t,done=(P.triC||{})[id];h+=`<div class="chcard"><div class="chic">🔮</div><div class="chtx"><b>${esc(MAJ[id].no+' '+MAJ[id].n)}</b><div class="small">${esc(TRIR[r][0]+': '+TRIR[r][1])}${done?' · ผ่านแล้ว':''}</div></div><button ${cd?'disabled':''} data-a="tri:${id}">${cd?'พัก':'ท้า'}</button></div>`}
 return h+'</div>'}}
/* QA v4.96 trial tuning: HP mult scales down with level (30 @Lv100 → 17 @Lv160, floor 12); punish-standing hit; heal rule ×.65 HP for support line */
function triHpF(lv){return Math.max(12,30-(Math.max(100,lv)-100)*13/60)}
{const _ts=triStart;triStart=function(id){const f=triHpF(P.lv),h0=TRI_HP,l0=TRI_HPL;TRI_HP=f;TRI_HPL=f*3/22;if(JOB[P.job].line==='aco'){const a=.5+.35*Math.min(1,Math.max(0,(P.lv-100)/60));TRI_HP*=a;TRI_HPL*=a}try{return _ts.apply(this,arguments)}finally{TRI_HP=h0;TRI_HPL=l0}}}
{const _tk2=chTick;chTick=function(dt){_tk2.apply(this,arguments);const c=G.ch;if(!c||c.k!=='tri'||c.wait)return;c.pun=(c.pun==null?9:c.pun)-dt;if(c.pun<=0){c.pun=6+R()*2;tele(P.x,P.y,1.6,.7,P.mhp*.45,{col:'#ff4ad8'})}}}
