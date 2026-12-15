/* ---------- v4.75 job spec §2.1: monster class traits (per class type). Max 2 traits per zone. ---------- */
const MTR={armored:{n:'เกราะหนา',ic:'🛡',c:'#e0a96d'},mres:{n:'ต้านเวท',ic:'✦',c:'#7ab8ff'},agile:{n:'ว่องไว',ic:'💨',c:'#9dff8a'},fly:{n:'บินได้',ic:'🪶',c:'#bfefff'},swarm:{n:'ฝูง',ic:'🐝',c:'#ffd166'},undead:{n:'อันเดด',ic:'💀',c:'#c49bff'}};
/* isle7 zones (Lv82 / 85 / 88): max 2 traits per zone, one mob per zone stays untagged so every class has a neutral target */
const MTR_TAG={gull1:['fly'],sturtle1:['armored'],gull2:['fly'],bjelly2:['mres'],bjelly3:['mres'],sturtle3:['armored']};
for(const k in MTR_TAG)if(MT[k])MT[k].tr=MTR_TAG[k].slice();
const mtLine=()=>P&&JOB[P.job]?JOB[P.job].line:null;
/* per class type: damage multiplier and miss chance */
function mtrFx(t,line){const tr=MT[t.t]&&MT[t.t].tr;if(!tr)return null;let m=1,miss=0;for(const k of tr){
 if(k==='armored'&&line==='rogue')m*=.75;else if(k==='mres'&&line==='mage')m*=.75;else if(k==='agile'&&line==='ranger')miss=Math.max(miss,.2);
 else if(k==='fly'&&(line==='sword'||line==='rogue'))miss=Math.max(miss,.2);else if(k==='undead'&&line==='aco')m*=1.25}return{m,miss}}
function mtrBad(t,line){const f=mtrFx(t,line);return!!f&&(f.m<1||f.miss>0)}
const _pDmgMT=pDmg;pDmg=function(t,mult,o={}){if(t&&!t.dead&&P&&MT[t.t]&&MT[t.t].tr){const f=mtrFx(t,mtLine());if(f){if(f.miss&&R()<f.miss){txt(t,'พลาด','#d8d8d8');return 0}if(f.m!==1)mult*=f.m}
 const ud=MT[t.t].tr.includes('undead')&&P.B&&P.B.lifesteal;if(ud){const ls=P.B.lifesteal;P.B.lifesteal=0;try{return _pDmgMT.call(this,t,mult,o)}finally{P.B.lifesteal=ls}}}return _pDmgMT.call(this,t,mult,o)};
/* auto-hunt: prefer a same-range target that isn't bad for this class */
const _autoHuntMT=autoHunt;autoHunt=function(dt){try{if(P&&(!P.tg||P.tg.dead)&&(P.autoT||0)-dt<=0){const line=mtLine(),L=mons.filter(m=>!m.dead&&!m.boss&&!m.leader&&MT[m.t]&&MT[m.t].lv<=P.lv+6&&dist(m,P)<10&&!(m.ban>G.t));if(L.some(m=>mtrBad(m,line))){const g=L.filter(m=>!mtrBad(m,line)).sort((a,b)=>dist(a,P)-dist(b,P))[0];if(g)P.tg=g}}}catch(e){}return _autoHuntMT.apply(this,arguments)};
/* HUD tag above trait mobs */
const _drawMonMT=drawMon;drawMon=function(m){const r=_drawMonMT.apply(this,arguments);try{const tr=MT[m.t]&&MT[m.t].tr;if(tr&&!m.dead){const x=Math.round(SX(m.x,m.y)),y=Math.round(SY(m.x,m.y)-26*(m.sc||1)-(P.tg===m?8:0)),bad=mtrBad(m,mtLine());cx.font='bold 8px Mitr,sans-serif';cx.textAlign='center';cx.lineWidth=2;cx.strokeStyle='#2a1420';const s=tr.map(k=>MTR[k].ic+(P.tg===m?MTR[k].n:'')).join(' ');cx.strokeText(s,x,y);cx.fillStyle=bad?'#ff9a9a':tr.length?MTR[tr[0]].c:'#fff';cx.fillText(s,x,y)}}catch(e){}return r};
