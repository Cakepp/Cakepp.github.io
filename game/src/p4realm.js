/* ---------- v4.98 Xenon's cursed realms Lv121–200 (GD spec §7–8, Art batch25 bosses + batch26 tiles) ----------
 * 11 instanced realms on the arena map: start → mob zone A → mob zone B → guard room → (gate) → king room.
 * Mobs: cursed variants of existing mobs (curse tint #ff4ad8) until Art's realm mobs land; p4mob2 telegraphs/support/combos.
 * Bosses: REALM[guardN|kingN] char grids, data-driven move engine (moves classified from Art's move list). */
const RLM=[
 {n:'ท่าเรือระฆังสนิม',rg:0,g:123,k:127,tr:['fly'],kit:0,hue:0,mob:['chimebird','gull3','crab2'],sup:'shield',ov:'rgba(255,190,90,.10)'},
 {n:'ผาเต่าปะการัง',rg:0,g:130,k:134,tr:['armored'],kit:1,hue:0,mob:['sturtle3','crab2','bjelly3'],sup:'heal',ov:'rgba(60,160,200,.10)'},
 {n:'โรงเผาโอ่งร้าง',rg:1,g:137,k:141,tr:['armored','mres'],kit:2,hue:0,mob:['golem','armour3','sgolem'],sup:'shield',ov:'rgba(255,90,40,.12)'},
 {n:'ป่าเห็ดเถ้าถ่าน',rg:1,g:144,k:148,tr:['agile','swarm'],kit:3,hue:0,mob:['umbrella2','bmush','mush'],sup:'heal',ov:'rgba(90,60,90,.14)'},
 {n:'ศาลโคมวิญญาณ',rg:2,g:151,k:155,tr:['mres','fly'],kit:4,hue:0,mob:['lan3','kasa3','ghost'],sup:'heal',ov:'rgba(80,140,255,.12)'},
 {n:'บึงป่าโบราณ',rg:2,g:158,k:162,tr:['swarm','armored'],kit:5,hue:0,mob:['snail2','topiary2','umbrella'],sup:'heal',ov:'rgba(60,120,60,.14)'},
 {n:'หอนาฬิการาตรี',rg:3,g:166,k:169,tr:['fly','agile'],kit:6,hue:0,mob:['owl2','cat3','chimebird'],sup:'shield',ov:'rgba(30,20,70,.22)'},
 {n:'สวนกุหลาบร้าง',rg:3,g:172,k:176,tr:['agile','undead'],kit:7,hue:0,mob:['thornknight','hound3','topiary'],sup:'heal',ov:'rgba(120,20,50,.16)'},
 {n:'หอระฆังวิญญาณ',rg:4,g:180,k:183,tr:['undead','mres'],kit:8,hue:0,mob:['armour3','lan3','ghost'],sup:'shield',ov:'rgba(40,40,80,.2)'},
 {n:'ลานสุริยะ',rg:4,g:186,k:190,tr:['armored','fly'],kit:9,hue:0,mob:['archer3','thornknight','owl'],sup:'shield',ov:'rgba(255,220,120,.10)'},
 {n:'รังแกะปุย',rg:4,g:193,k:197,tr:['mres','swarm'],kit:10,hue:0,mob:['lamb','puff','pjelly'],sup:'heal',ov:'rgba(255,200,240,.10)'}];
const RLMR=['ภูมิภาคนาฬิกาทราย','ภูมิภาคภูเขาไฟ','ภูมิภาคออโรร่า','ภูมิภาคซากเมือง','ภูมิภาคสวรรค์'];
/* QA v4.99 realm band: HP scale for realms 7-10 */
function rlHF(n,king){if(king)return[1,1,.85,.9,.9,.81,.75,.7,.75,.65,.45][n]||1;return[1,1,1,1,.8,.9,1,.8,.65,.5,.55][n]||1}
/* QA v5.00: realm EXP follows target minutes per level (122 @ realm0, 250 @ realm5, 710 @ realm10), k=20/target */
function rlTgtMin(lv){const A=[[RLM[0].g,122],[RLM[5].g,250],[RLM[10].g,710]];if(lv<=A[0][0])return A[0][1];for(let i=0;i<A.length-1;i++){const[a,x]=A[i],[b,y]=A[i+1];if(lv<=b)return Math.exp(Math.log(x)+(Math.log(y)-Math.log(x))*(lv-a)/(b-a))}const[a,x]=A[1],[b,y]=A[2];return Math.exp(Math.log(y)+(Math.log(y)-Math.log(x))*(lv-b)/(b-a))}
function rlChReward(mul,full){const k=8/rlTgtMin(P.lv)*(G.ch&&(G.ch.n===8||G.ch.n===10)?.85:G.ch&&G.ch.n===0?.9:G.ch&&G.ch.n===9?.75:1),e=Math.round(need(P.lv)*mul*k),g=Math.round((300+P.lv*40)*mul*10);gain(e);P.gold+=g;log('รางวัล: '+e+' EXP · '+g+' ทอง');if(full)dropAt(P,'chest',P.lv)}
const RLM_GATE=4.5;
function rlAF(n){return n===8?.65:n>=6&&n<=9?.85:1}
const RLM_LV=120,RLM_DAY=3,RLM_LIM=1500,RLM_HPG=190,RLM_HPK=250,RLM_HPK3=240,RLM_ATG=2.1,RLM_ATK=2.0;
const RLM_TM=[{k:'circle',r:1.8,cd:7},{k:'line',len:5,w:1.2,cd:7},{k:'leap',r:1.6,cd:8},{k:'spray',r:1.1,n:3,cd:8},{k:'ring',r:3,cd:8}];
const RLMC={rooms:[{x:14.5,y:68.5,r:4.5},{x:24.5,y:53.5,r:10},{x:52.5,y:50.5,r:10},{x:62.5,y:29.5,r:7.5},{x:38.5,y:13.5,r:9}]};
/* ---------- art: tiles + bosses ---------- */
const RLMIMG={};{for(const k in REALMT){const im=new Image();im.src=REALMT[k];RLMIMG[k]=im}}
function rlKit(n){const R0=RLM[n],K='R'+R0.kit+'_',hue=R0.hue,cv=im=>{if(!im||!im.width)return im;if(!hue)return im;const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.filter='hue-rotate('+hue+'deg) saturate(1.1)';g.drawImage(im,0,0);return c};
 const t=k=>cv(RLMIMG[K+k]);return{T:{0:[t('t_floor0'),t('t_floor1'),t('t_floor2')],2:[t('t_path')],4:[t('t_accent')],6:ARN_T&&ARN_T[6]?ARN_T[6]:[t('t_floor0')]},C:[t('t_cliffL'),t('t_cliffR')],
  P:Object.keys(REALMT).filter(k=>k.startsWith(K+'p_')).map(k=>cv(RLMIMG[k])),D:Object.keys(REALMT).filter(k=>k.startsWith(K+'d_')).map(k=>cv(RLMIMG[k]))}}
for(let i=0;i<RLM.length;i++)ARTH['realm'+i]={n:'ภูมิสาป · '+RLM[i].n,f:['#5a3a5a','#4a2a4a','#ff4ad8'],p:['#7a5a7a','#6a4a6a','#ffb0e8'],v:'#14081a',m:'#6a3a6a',ov:RLM[i].ov};
function rlTheme(n){arTheme('tower3');const K=rlKit(n);ARN_T=Object.assign({},ARN_T,K.T);ARN_T[6]=ARN_T[6]||[];if(K.C[0]&&K.C[0].width)ARN_C=K.C;ARTKEY='realm'+n;ARN_TC=['#7a5a7a','#7a5a7a','#b08ab0','#7a5a7a','#ff8ae0','#7a5a7a','#14081a'];return K}
/* ---------- mobs: cursed variants ---------- */
function rlTint(fr){return fr.map(c=>{if(!c||!c.width)return c;const o=document.createElement('canvas');o.width=c.width;o.height=c.height;const g=o.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(120,20,110,.28)';g.fillRect(0,0,o.width,o.height);g.fillStyle='rgba(255,74,216,.12)';g.fillRect(0,0,o.width,o.height);g.globalCompositeOperation='source-over';o.fl=c.fl||(typeof flashOf==='function'?flashOf(o):null);return o})}
const RLMT={};
RLM.forEach((r,n)=>{['a','b','s'].forEach((s,i)=>{const base=MT[r.mob[i]];if(!base)return;const k='rm'+n+s,lv=s==='a'?r.g-2:r.g,d=Object.assign({},base);
 d.n=(s==='s'?(r.sup==='heal'?'หมอสาป':'ผู้คุ้มกันสาป'):'')+base.n.replace(/(ขี้ขโมย|คริสตัล|ม่วง)$/,'')+'ต้องสาป';d.lv=lv;d.hp=Math.round((40+11.4*lv)*(s==='s'?.6:.78));d.atk=Math.round((3+.44*lv)*.32*rlAF(n)*10)/10;d.def=Math.round(2+1.5*lv);d.exp=Math.round((2+7.5*lv+.03*lv*lv)*1.1*.22*(n===8||n===10?.85:n===0?.9:n===9?.75:1));
 delete d.dive7;delete d.puddle7;d.tr=s==='s'?[]:(r.tr.length>1?[r.tr[i]]:i===0?r.tr.slice():[]);if(s==='s')d.sup=r.sup;else d.tm=Object.assign({col:'#ff7ad9'},RLM_TM[(n*2+i)%RLM_TM.length]);d.rlm=n;d.curse=1;MT[k]=d;RLMT[k]=1;
 if(MSP[r.mob[i]])MSP[k]=rlTint(MSP[r.mob[i]]);if(MSPL[r.mob[i]])MSPL[k]=rlTint(MSPL[r.mob[i]])})});
/* ---------- bosses ---------- */
const RLMB={};
function rlMoveK(s){s=s.toLowerCase();if(/summon|เรียก/.test(s))return'summon';if(/berserk|คลั่ง/.test(s))return null;
 if(/invulner|-50%|shell|harden|armou?r|shield|heal|regrow|repair|ป้องกัน|กระดอง|เกราะ|โล่|งอก|ซ่อม/.test(s))return'guard';
 if(/ring|shockwave|wave|roar|echo|คลื่น|คำราม|ลั่น/.test(s))return'rings';
 if(/charge|dash|roll|pounce|leap|swoop|rush|พุ่ง|กลิ้ง|กระโจน|โฉบ|ขวิด/.test(s))return'charge';
 if(/rain|meteor|storm|spray|spit|erupt|marked|mark|scatter|ฝน|พายุ|ถ่ม|ทะลวง/.test(s))return'marks';
 if(/freeze|stop|hypno|root|grab|chain|bind|stun|สะกด|หยุด|โซ่|หนีบ|ราก/.test(s))return'root';
 if(/breath|beam|cone|sweep|arc|fan|whip|blade|feather|ลำแสง|พ่น|แส้|ฟาด|ใบมีด|ขนนก/.test(s))return'cone';return'slam'}
for(const key in REALM){const A=REALM[key],n=+key.replace(/\D/g,''),king=A.kind==='king',r=RLM[n];if(!r)continue;const lv=king?r.k:r.g,big=king&&n>=5;
 const fr={};for(const f in A.grid){const c=spr(A.grid[f],A.pal);c.fl=flashOf(c);fr[f]=c}
 const mv=A.moves.map(s=>({nm:s.split(' (')[0].split(':')[0].trim(),k:rlMoveK(s)})).filter(m=>m.k);{let g=0;for(const m of mv)if(m.k==='guard'&&++g>1)m.k=/bash|ชน|พุ่ง/.test(m.nm+'')?'charge':'slam'}const k='rb_'+key;
 MT[k]={k,n:A.name,lv,el:['earth','water','fire','fire','holy','earth','wind','dark','dark','holy','wind'][n]||'earth',sz:'l',b:'boss',boss:'field',sc:king?1.75:1.55,
  hp:Math.round((40+11.4*lv)*(king?(big?RLM_HPK3:RLM_HPK):RLM_HPG)*rlHF(n,king)),atk:Math.round((3+.44*lv)*(king?RLM_ATK:RLM_ATG)*rlAF(n)*10)/10,def:Math.round(2+1.5*lv),exp:Math.round((2+7.5*lv+.03*lv*lv)*(king?20:12)),spd:1.1,rng:2,aspd:1.5,rlm:n,king:king?1:0};
 MSP[k]=[fr.idle0,fr.idle1];RLMB[k]={A,fr,mv,n,king,phases:A.phases||2,col:A.pal.E||A.pal.X||'#ff4ad8'}}
{const _dm=drawMon;drawMon=function(m){const B=RLMB[m.t];if(!B)return _dm.apply(this,arguments);const o=MSP[m.t],F=B.fr,f=
  m.phT>G.t?(m.ph>=3&&F.phase3||F.phase2):m.fl>0&&!(m.busy>0)?F.hurt:m.sumT>G.t&&F.summon?F.summon:m.busy>0?(m.spec?F.special:F.tele):m.atkF>G.t?F.atk:null;
 if(f)MSP[m.t]=[f];try{if(m.ph>=2||m.enr){const p=.5+Math.sin(G.t*5)*.25;ell(m.x,m.y,.9*vsc(m),`rgba(255,74,216,${p*.35})`,'#ff4ad8')}return _dm.apply(this,arguments)}finally{MSP[m.t]=o}}}
function rlAdds(m,n){const r=RLM[MT[m.t].rlm],pool=['rm'+MT[m.t].rlm+'a','rm'+MT[m.t].rlm+'b'].filter(k=>MT[k]);if(!pool.length)return;for(let i=0;i<n;i++){const a=addMon(i===0&&MT['rm'+MT[m.t].rlm+'s']?'rm'+MT[m.t].rlm+'s':pickOne(pool),m,3,{tag:'add'});if(a){a.foe=P;a.st='chase'}}m.sumT=G.t+1}
function rlBossAI(m,dt,f){const B=RLMB[m.t];if(!B||m.dead)return;const c=G.ch;m.bt=(m.bt||0)+dt;
 const phN=B.phases,hpF=m.hp/m.mhp,want=phN>=3?(hpF<.3?3:hpF<.65?2:1):(hpF<.5?2:1);
 if(want>(m.ph||1)){m.ph=want;m.phT=G.t+1.2;m.busy=1.2;m.ai=1.4;banner(MT[m.t].n+' เฟส '+want+'!',1.6);G.shake=.5;ring(m.x,m.y,3.4,'#ff4ad8');if(B.king)rlAdds(m,want>=3?4:3);return}
 if(B.king&&B.n>=5&&!m.enr&&(hpF<.25||m.bt>150)){m.enr=1;m.atk*=1.2;banner('😡 '+MT[m.t].n+' คลั่ง! ท่าเร็วขึ้น 30%',2);G.shake=.6;burst(m,'#ff4ad8',30)}
 if(m.ai>0||m.busy>0)return;const fs=foes(),q=(G.ecDecoy&&G.ecDecoy.t>G.t&&Math.hypot(G.ecDecoy.x-m.x,G.ecDecoy.y-m.y)<20)?G.ecDecoy:fs.includes(P)?P:fs[0];if(!q)return;
 const sp=(m.enr?.7:1)*(m.ph>=2?.85:1),A=m.atk*(P.range>=4?.85:1),col=B.col,mvs=B.mv.filter(x=>x.k!=='summon'||B.king);m.alt=((m.alt||0)+1)%Math.max(1,mvs.length);const mv=mvs[m.alt]||{k:'slam',nm:''};
 if(B.king&&Math.hypot(q.x-m.x,q.y-m.y)>RLM_GATE&&(m.lrT||0)<=G.t){m.lrT=G.t+19;m.busy=1.1;m.ai=(B.king?3.1:3.5)*sp;txt(m,'ห่าศรสาป!',B.col);for(let i=0;i<3;i++){const a=R()*6.283,r=i?1.6:0;tele(q.x+Math.cos(a)*r,q.y+Math.sin(a)*r,1.4,1.0,A*1.3,{col:B.col})}m.atkF=G.t+1.45;return}/* GD v5.06: kings punish distance — 1s telegraph volley, CD 19s, 1.3x ATK */
 if((mv.k==='marks'||mv.k==='charge'||mv.k==='slam'||mv.k==='cone')&&Math.hypot(q.x-m.x,q.y-m.y)>RLM_GATE){m.ai=.9;return}/* QA v5.06 (a): ranged targets out of reach — skip the move and keep closing in */
 m.ai=(B.king?3.1:3.5)*sp;m.spec=mv.k!=='slam'&&mv.k!=='cone'?1:0;const W=Math.max(.7,.95*sp);if(mv.nm)txt(m,mv.nm+'!',col);
 // king special mechanics every 4th cast: 121–160 safe zone, 161+ spread/stack
 m.mc=(m.mc||0)+1;if(B.king&&m.mc%4===0){if(B.n<=5)return rlSafe(m,A,col,sp);return rlSpread(m,fs,A,col,sp)}
 const ang=Math.atan2(q.y-m.y,q.x-m.x);
 if(mv.k==='slam'){m.busy=W;tele(q.x,q.y,1.8+(m.ph>=2?.4:0),W,A*1.7,{col})}
 else if(mv.k==='cone'){m.busy=W;const n=m.ph>=2?5:3;for(let i=0;i<n;i++){const o=(i-(n-1)/2)*.32;teleL(m.x,m.y,m.x+Math.cos(ang+o)*7,m.y+Math.sin(ang+o)*7,1,W,A*1.5,{col})}}
 else if(mv.k==='rings'){m.busy=1.2*sp;const ga=R()*6.283,n=m.ph>=2?4:3;for(let i=0;i<n;i++)G.tele.push({k:'a',x:m.x,y:m.y,r0:1+i*1.6,r:2.2+i*1.6,ga:ga+i*1.9,gw:1.3,t:(1+i*.4)*sp+.2,m:(1+i*.4)*sp+.2,dmg:A*1.6,hos:1,col});}
 else if(mv.k==='charge'){const x2=m.x+Math.cos(ang)*8,y2=m.y+Math.sin(ang)*8;m.busy=W+.4;teleL(m.x,m.y,x2,y2,1.6,W,A*1.9,{col,cb:()=>{let ex=m.x,ey=m.y;for(let i=1;i<=16;i++){const nx=m.x+(x2-m.x)*i/16,ny=m.y+(y2-m.y)*i/16;if(blocked(nx,ny))break;ex=nx;ey=ny}m.x=ex;m.y=ey;G.shake=.35;burst(m,col,14)}})}
 else if(mv.k==='marks'){m.busy=1*sp;const n=m.ph>=2?7:5;for(let i=0;i<n;i++){const a=R()*6.283,r=R()*3.5;later(i*.12,()=>{if(m.dead||!G.ch)return;tele(q.x+Math.cos(a)*r,q.y+Math.sin(a)*r,1.2,W+.15,A*1.5,{col})})}}
 else if(mv.k==='root'){m.busy=W;for(const t of fs.slice(0,3))tele(t.x,t.y,1.5,W+.2,A*1.3,{col,cb:()=>{if(t===P&&Math.hypot(P.x-t.x,P.y-t.y)<.1)addBuff('rlroot',{move:-.6},1.2)}})}
 else if(mv.k==='guard'){m.busy=.6;m.ai=2.4*sp;m.grd=G.t+3;txt(m,'ป้องกัน -50%','#9fd8ff');ring(m.x,m.y,2,'#9fd8ff')}
 else if(mv.k==='summon'){m.busy=.9;rlAdds(m,m.ph>=2?3:2)}
 m.atkF=G.t+m.busy+.35}
function rlSafe(m,A,col,sp){const a=R()*6.283,sx=m.x+Math.cos(a)*4.5,sy=m.y+Math.sin(a)*4.5,W=2.2*sp;m.busy=W;banner('🛡 วิ่งเข้าวงปลอดภัย!',1.4);G.rlSafe={x:sx,y:sy,r:1.8,u:G.t+W};
 later(W,()=>{if(m.dead||!G.ch)return;G.rlSafe=null;for(const t of foes())if(Math.hypot(t.x-sx,t.y-sy)>1.8){if(t===P)rawHitP(A*2.6,MT[m.t].lv);else if(typeof allyHurt==='function')allyHurt(t,A*2)}ring(sx,sy,1.8,'#8dff9a');G.shake=.5})}
function rlSpread(m,fs,A,col,sp){const W=1.6*sp;m.busy=W;if(R()<.5){banner('↔ กระจายตัว!',1.3);for(const t of fs.slice(0,4))tele(t.x,t.y,1.4,W,A*1.4,{col})}
 else{const t=fs.find(x=>x!==P)||P;banner('⊕ รวมตัวที่ '+(t===P?'เรา':t.name||'เพื่อน')+'!',1.3);const x=t.x,y=t.y;G.tele.push({k:'c',x,y,r:1.8,t:W,m:W,dmg:0,hos:1,col:'#8dff9a'});
  later(W,()=>{if(m.dead||!G.ch)return;const n=foes().filter(q=>Math.hypot(q.x-x,q.y-y)<1.8).length,dmg=A*3/Math.max(1,n);for(const q of foes())if(Math.hypot(q.x-x,q.y-y)<1.8){if(q===P)rawHitP(dmg,MT[m.t].lv);else if(typeof allyHurt==='function')allyHurt(q,dmg*.7)}ring(x,y,1.8,'#8dff9a')})}}
{const _ba=bossAI;bossAI=function(m,dt,f){if(RLMB[m.t]){m.ai-=dt;if(m.busy>0)return;return rlBossAI(m,dt,f)}return _ba.apply(this,arguments)}}
{const _hu=hurt;hurt=function(m,x,o){if(m&&RLMB[m.t]&&m.grd>G.t)x=Math.max(1,Math.round(x*.5));return _hu.call(this,m,x,o)}}
/* ---------- map ---------- */
function genRealm(n,K){const T2=new Uint8Array(N*N).fill(6),B2=new Uint8Array(N*N),D2=[];const at=(i,j)=>j*N+i;let s=1234+n*977;const r=()=>(s=s*16807%2147483647)/2147483647;const RM=RLMC.rooms;
 const fill=(cx0,cy0,rad,t,wob)=>{for(let j=Math.max(1,Math.floor(cy0-rad-2));j<Math.min(N-1,cy0+rad+2);j++)for(let i=Math.max(1,Math.floor(cx0-rad-2));i<Math.min(N-1,cx0+rad+2);i++){const a=Math.atan2(j-cy0,i-cx0),rr=rad*(1+(wob?.12*Math.sin(a*3+n)+.06*Math.sin(a*7+n*2):0));if(Math.hypot(i+.5-cx0,j+.5-cy0)<rr)T2[at(i,j)]=t}};
 const corr=(a,b,w,t)=>{const L=Math.hypot(b.x-a.x,b.y-a.y),st=Math.ceil(L*2);for(let k=0;k<=st;k++){const x=a.x+(b.x-a.x)*k/st,y=a.y+(b.y-a.y)*k/st;for(let dj=-w;dj<=w;dj++)for(let di=-w;di<=w;di++)if(Math.hypot(di,dj)<=w+.2){const i=Math.floor(x+di),j=Math.floor(y+dj);if(i>0&&j>0&&i<N-1&&j<N-1&&T2[at(i,j)]===6)T2[at(i,j)]=t}}};
 RM.forEach((q,i)=>fill(q.x,q.y,q.r,0,i===1||i===2));for(let i=0;i<RM.length-1;i++)corr(RM[i],RM[i+1],1.6,2);
 for(let i=0;i<RM.length-1;i++)corr(RM[i],RM[i+1],.6,2);fill(RM[3].x,RM[3].y,2,4);fill(RM[4].x,RM[4].y,2.5,4);fill(RM[0].x,RM[0].y,1.5,4);
 // gate: last third of the guard→king corridor
 const G0=RM[3],G1=RM[4],gate=[];{const L=Math.hypot(G1.x-G0.x,G1.y-G0.y);for(let k=0;k<=8;k++){const f=.52+k*.01,x=G0.x+(G1.x-G0.x)*f,y=G0.y+(G1.y-G0.y)*f;for(let dj=-2;dj<=2;dj++)for(let di=-2;di<=2;di++){const i=Math.floor(x+di),j=Math.floor(y+dj);if(T2[at(i,j)]!==6&&!gate.includes(at(i,j))){gate.push(at(i,j));B2[at(i,j)]=1}}}
  const gx=G0.x+(G1.x-G0.x)*.56,gy=G0.y+(G1.y-G0.y)*.56;if(I3IMG.m5_gate)D2.push({x:Math.floor(gx)+.5,y:Math.floor(gy)+.5,c:I3IMG.m5_gate,rlGate:1})}
 const free=(i,j)=>T2[at(i,j)]===0&&!B2[at(i,j)]&&RM.every((q,k)=>k<1||Math.hypot(i+.5-q.x,j+.5-q.y)>(k>=3?q.r-1.5:2.5));
 const props=(K&&K.P||[]).filter(c=>c&&c.width);for(let k=0;k<70;k++){const i=Math.floor(2+r()*(N-4)),j=Math.floor(2+r()*(N-4));if(!free(i,j)||!props.length)continue;let edge=0;for(const[di,dj]of[[2,0],[-2,0],[0,2],[0,-2]])if(T2[at(i+di,j+dj)]===6)edge=1;if(!edge&&r()<.7)continue;D2.push({x:i+.5,y:j+.5,c:props[k%props.length]});B2[at(i,j)]=1}
 for(const q of[RM[3],RM[4]])for(let a=0;a<8;a++){const an=a/8*6.283+.39,x=q.x+Math.cos(an)*(q.r-.8),y=q.y+Math.sin(an)*(q.r-.8),i=Math.floor(x),j=Math.floor(y);if(T2[at(i,j)]===0&&props.length){D2.push({x:i+.5,y:j+.5,c:props[a%props.length],lamp:1});B2[at(i,j)]=1}}
 for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(T2[at(i,j)]===6)B2[at(i,j)]=1;
 return{T:T2,TB:B2,deco:D2,gate}}
/* ---------- run ---------- */
function rlDay(){const d=new Date(Date.now()-5*3600e3);return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()}
function rlS(){P.rlm=P.rlm||{};const o=P.rlm;if(o.day!==rlDay()){o.day=rlDay();o.d={}}o.d=o.d||{};o.fc=o.fc||{};o.p=o.p||{};return o}
function rlLeft(n){return Math.max(0,RLM_DAY-(rlS().d[n]||0))}
function rlLock(n){const r=RLM[n];if(P.lv<r.g-3)return'ปลดที่ Lv '+(r.g-3);if(n===10&&!(P.story&&(P.story.ch14||P.story.done14))&&Object.keys(rlS().fc).length<10)return'ผ่านภูมิสาป 0–9 ก่อน (บทที่ 14 กำลังมา)';return null}
function rlStart(n){const why=rlLock(n);if(why){log(why);return}if(!chOK())return;closePanel();P.auto=false;P.tg=null;const r=RLM[n];
 G.ch={k:'realm',n,x:RLMC.rooms[0].x,y:RLMC.rooms[0].y,r:999,t:0,lim:RLM_LIM,kill:0,goal:0,st:0,full:rlLeft(n)>0};const c=G.ch;
 c.ret={map:MAP==='castle'?'isle3':MAP,x:P.x,y:P.y};const K=rlTheme(n);c.th='realm'+n;const M=genRealm(n,K);c.gate=M.gate;G.arM=M;swapMap('arena');
 P.x=RLMC.rooms[0].x;P.y=RLMC.rooms[0].y;for(const a of allies){a.x=P.x-1+R()*2;a.y=P.y+1;a.path=null}camSnap();rebuildMini();
 const hi=n>=6,dens=hi?1.25:1,np=Math.round(3*dens);for(const[z,lv]of[[1,r.g-2],[2,r.g]]){const q=RLMC.rooms[z];for(let p=0;p<np;p++){const a=p/np*6.283+R()*.4,rr=q.r*(.35+R()*.4),cx0=q.x+Math.cos(a)*rr,cy0=q.y+Math.sin(a)*rr;
  const t=p%2?'rm'+n+'b':'rm'+n+'a',sup=(hi||p%2===0)&&MT['rm'+n+'s'];const cnt=3;for(let i=0;i<cnt;i++)rlMob(t,cx0,cy0,1.8,lv);if(sup)rlMob('rm'+n+'s',cx0,cy0,1.2,lv);rlMob(t,cx0,cy0,.8,lv,{leader:1})}}
 if(hi){const a=RLMC.rooms[1],b=RLMC.rooms[2];const m=m2Roamer('rm'+n+'b',[{x:a.x,y:a.y},{x:(a.x+b.x)/2,y:(a.y+b.y)/2},{x:b.x,y:b.y}],{hpM:3,atkM:1.2});if(m){m.tag='ch';m.temp=1;chScale(m,r.g+1);m.mhp=m.hp=m.mhp*3;m.name2='มินิบอสตระเวน'}}
 c.goal=mons.filter(m=>m.tag==='ch'&&!m.dead).length;banner('ภูมิสาป · '+r.n+' (Lv '+r.g+'–'+r.k+')',2.6);G.shake=.4;burst(P,'#ff4ad8',24);
 log((c.full?'รอบรางวัลเต็ม ('+(RLM_DAY-rlLeft(n)+1)+'/'+RLM_DAY+' วันนี้)':'วันนี้ได้รางวัลเต็มครบแล้ว รอบนี้ได้แต้มบอสครึ่งเดียว')+' · คุณสมบัติมอน: '+r.tr.map(k=>MTR[k].n).join(' + '))}
function rlMob(t,x,y,rr,lv,o={}){if(!MT[t])return null;let p=null;for(let k=0;k<12;k++){const a=R()*6.283,d=R()*rr,px=x+Math.cos(a)*d,py=y+Math.sin(a)*d;if(!blocked(px,py)){p={x:px,y:py};break}}if(!p)return null;
 const m=mkMon(t,p.x,p.y,Object.assign({temp:1},o));m.tag='ch';chScale(m,lv);if(o.leader){m.mhp=m.hp=Math.round(m.mhp*1.8)}mons.push(m);return m}
function rlSpawnBoss(c,king){const n=c.n,q=RLMC.rooms[king?4:3],k='rb_'+(king?'king':'guard')+n;const m=mkMon(k,q.x,q.y-1,{temp:1});m.tag='ch';m.foe=P;m.st='chase';
 {const al=allies.filter(a=>a.pal&&!a.out).length;if(al)m.mhp=m.hp=Math.round(m.mhp*(1+.3*al))}if(JOB[P.job].line==='aco')m.mhp=m.hp=Math.round(m.mhp*.65);
 mons.push(m);c[king?'kb':'gb']=m;c.bt0=c.t;banner((king?'👑 ราชา · ':'🛡 ผู้เฝ้า · ')+MT[k].n+' Lv '+MT[k].lv,2.4);G.shake=.6;burst(m,'#ff4ad8',30)}
function rlOpenGate(c){for(const i of c.gate||[])TB[i]=0;for(const d of deco)if(d.rlGate)d.c=null;const i=deco.findIndex(d=>d.rlGate);if(i>=0)deco.splice(i,1);banner('ประตูห้องราชาเปิดแล้ว!',2);G.shake=.4;rebuildMini()}
{const _ct=chTick;chTick=function(dt){const c=G.ch;if(!c||c.k!=='realm')return _ct.apply(this,arguments);if(c.wait)return;c.t+=dt;
 if(P.dead){chEnd(0,'ล้มในภูมิสาป... ลองใหม่นะ');return}if(c.t>=c.lim){chEnd(0,'หมดเวลา! คำสาปพาเรากลับออกมา');return}
 const RM=RLMC.rooms,dG=Math.hypot(P.x-RM[3].x,P.y-RM[3].y),dK=Math.hypot(P.x-RM[4].x,P.y-RM[4].y);
 if(c.st===0&&dG<RM[3].r-1){c.st=1;rlSpawnBoss(c,0)}
 if(c.st===2&&dK<RM[4].r-1){c.st=3;rlSpawnBoss(c,1)}
 // boss leash: stays in its room
 for(const b of[c.gb,c.kb])if(b&&!b.dead){const q=RM[b===c.kb?4:3];if(Math.hypot(b.x-q.x,b.y-q.y)>q.r+2){b.x=q.x;b.y=q.y}}
 // auto: walk to the next objective when nothing is near
 if(P.auto&&!P.dead){const near=mons.some(m=>!m.dead&&m.tag!=='pal'&&(m.tag==='ch'||m.tag==='add')&&dist(m,P)<11);if(!near&&!(P.path&&P.path.length)){const tgt=c.st<=1?RM[3]:RM[4];if(Math.hypot(P.x-tgt.x,P.y-tgt.y)>2.5){P.tg=null;goTo(tgt.x,tgt.y)}}
  const b=c.st===1?c.gb:c.st===3?c.kb:null;if(b&&!b.dead&&dist(b,P)<14&&!(P.tg&&!P.tg.dead&&P.tg.foe===P&&dist(P.tg,P)<2))P.tg=b}
 // mob kills: star ore + realm material
 if(G.rlSafe&&G.rlSafe.u<G.t)G.rlSafe=null}}
{const _ck=chKill;chKill=function(m){const c=G.ch;if(!c||c.k!=='realm')return _ck.apply(this,arguments);if(m.tag!=='ch'&&m.tag!=='add')return;
 if(m===c.gb){c.st=2;rlOpenGate(c);rlReward(c,0);return}
 if(m===c.kb){c.st=4;rlReward(c,1);clearTag('add');const n=c.n;ASKQ.push({t:'ปลดคำสาป '+RLM[n].n+'!',d:'เวลา '+Math.round(c.t)+' วิ · วันนี้รางวัลเต็มเหลือ '+rlLeft(n)+'/'+RLM_DAY,b:[['ออกจากภูมิสาป',()=>{if(G.ch)chEnd(1,'กลับจากภูมิสาป')}]]});askShow();c.wait=1;return}
 if(m.tag==='ch'&&RLMT[m.t]){c.kill++;const S=rlS();if(R()<(c.full?.05:.025))P.star=(P.star||0)+1;if(R()<(c.full?.35:.15)){S.mat=S.mat||{};const rg=RLM[c.n].rg;S.mat[rg]=(S.mat[rg]||0)+1}}}}
function rlPity(key,rate,pity){const S=rlS();S.p[key]=(S.p[key]||0)+1;if(R()<rate||S.p[key]>=pity){S.p[key]=0;return true}return false}
function rlReward(c,king){const n=c.n,r=RLM[n],S=rlS(),k=king?'rb_king'+n:'rb_guard'+n;
 if(king){S.d[n]=(S.d[n]||0)+1}
 const bp=king?10:6;if(typeof bpAdd==='function')bpAdd(c.full?bp:Math.ceil(bp/2),(king?'ราชา ':'ผู้เฝ้า ')+MT[k].n);
 rlChReward(c.full?(king?.18:.1):.05,c.full);
 try{const t=TR();t.sh=(t.sh||0)+(king?2:1)}catch(e){}
 if(!c.full)return;
 if(king?rlPity('kc'+n,1/15,25):rlPity('gc'+n,1/20,30)){P.cards.push(k);log('🃏 ได้การ์ด '+MT[k].n+'!');banner('🃏 การ์ด '+MT[k].n,1.8)}
 if(king){if(rlPity('set'+r.rg,1/6,10)){const sk='rlset'+r.rg,pc=pickOne(SETP),it=mkSetPiece(sk,pc);it.rar=Math.max(it.rar,n<=3?3:5);dropAt(P,'gear',0,it);log('ได้ชิ้นเซต '+SETS[sk].n+'!')}
  if(!S.fc[n]){S.fc[n]=1;P.title=r.n.replace(/^(ท่าเรือ|ผา|โรงเผา|ป่า|ศาล|บึง|หอ|สวน|ลาน|รัง)/,'ผู้ปลดสาป')+'';log('เคลียร์ครั้งแรก! ฉายา «'+P.title+'» · หน้าบันทึกซีนอน '+(n+1)+' · สัตว์ที่ปลดสาปย้ายไปอยู่ในเมือง');banner('📜 หน้าบันทึกซีนอน '+(n+1),2.4);if(typeof RLM_PAGE!=='undefined'&&RLM_PAGE[n])ASKQ.push({t:'📜 บันทึกซีนอน หน้า '+(n+1),d:RLM_PAGE[n],b:[['เก็บไว้',()=>{}]]})}}
 save()}
/* region sets (5): 2-piece stat, 4-piece stat; crafter 60 bp */
const RLSETB=[{n:'ชุดเม็ดทรายย้อนเวลา',col:'#ffd27a',b2:{'cdr%':4},d2:'คูลดาวน์ -4%',b4:{'aspd%':6},d4:'ความเร็วตี +6%'},
 {n:'ชุดเถ้าลาวา',col:'#ff7a4a',b2:{'atk%':4,'matk%':4},d2:'ATK/MATK +4%',b4:{'vsBoss%':5},d4:'ดาเมจใส่บอส +5%'},
 {n:'ชุดม่านแสงเหนือ',col:'#7ae0ff',b2:{'sp%':6},d2:'SP +6%',b4:{'matk%':5,'atk%':5},d4:'ATK/MATK +5%'},
 {n:'ชุดเงาซากเมือง',col:'#c49bff',b2:{crit:3},d2:'คริ +3%',b4:{'allDmg%':4},d4:'ดาเมจทั้งหมด +4%'},
 {n:'ชุดขนแกะสวรรค์',col:'#fff0b0',b2:{'hp%':6},d2:'HP +6%',b4:{'resAll%':5,'hp%':4},d4:'ต้านทุกธาตุ +5% HP +4%'}];
RLSETB.forEach((s,i)=>{SETS['rlset'+i]={n:s.n,boss:RLMR[i],lv:[127,141,155,169,183][i],tier:Math.min(TIERN.length-1,9+i),col:s.col,b2:s.b2,d2:s.d2,d4:s.d4,b4:s.b4,aura:'ประกายคำสาปจาง'}});
{const _sb=setB;setB=function(B){_sb.apply(this,arguments);for(const s in SETS)if(SETS[s].b4&&setCnt(s)>=4)addE(B,SETS[s].b4)}}
/* cards for the 22 bosses */
RLM.forEach((r,n)=>{CARD['rb_guard'+n]={d:'ดาเมจใส่บอส +4% HP +3%',e:{'vsBoss%':4,'hp%':3}};CARD['rb_king'+n]={d:'ATK/MATK +5% ต้านทุกธาตุ +3%',e:{'atk%':5,'matk%':5,'resAll%':3}}});
/* ---------- hub (activity panel) ---------- */
function rlHubHTML(){if(!P||P.lv<RLM_LV-5)return'';const S=rlS();let h=`<h4>🌀 ภูมิสาปของซีนอน (Lv 121–200)</h4><p class="small" style="margin:0 0 6px">โซนมอน 2 โซน → ผู้เฝ้า → ราชา · รางวัลเต็ม ${RLM_DAY} รอบ/วัน/ภูมิสาป (รีเซ็ต 05:00) · แต้มบอส ${P.bp||0}</p>`;
 RLM.forEach((r,n)=>{const lk=rlLock(n),left=rlLeft(n);h+=`<div class="li"><div><b>${n}. ${esc(r.n)}</b> <span class="small">${RLMR[r.rg]} · ผู้เฝ้า Lv ${r.g} · ราชา Lv ${r.k} · ${r.tr.map(k=>MTR[k].ic+MTR[k].n).join(' ')}${S.fc[n]?' · ✓ ผ่านแล้ว':''}</span><div class="small">${esc(MT['rb_guard'+n]?MT['rb_guard'+n].n:'')} → ${esc(MT['rb_king'+n]?MT['rb_king'+n].n:'')} · รางวัลเต็มวันนี้ ${left}/${RLM_DAY}</div></div><div class="bt"><button data-a="rlgo:${n}" ${lk?'disabled':''}>${lk?esc(lk):'เข้า'}</button></div></div>`});
 h+=`<div class="li"><div><b>ช่างคราฟต์เซตภูมิภาค</b> <span class="small">แลกชิ้นเซต 60 แต้มบอส (ต้องผ่านราชาในภูมิภาคนั้นอย่างน้อย 1 ครั้ง)</span></div><div class="bt">${RLSETB.map((s,i)=>`<button class="alt" data-a="rlset:${i}" ${(P.bp||0)<60||!RLM.some((r,n)=>r.rg===i&&S.fc[n])?'disabled':''}>${esc(s.n.replace('ชุด',''))}</button>`).join('')}</div></div>`;return h}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#panel [data-a^="rl"]');if(!b)return;const[a,x]=b.dataset.a.split(':');if(a!=='rlgo'&&a!=='rlset')return;e.stopPropagation();e.preventDefault();
 if(a==='rlgo')rlStart(+x);else{if((P.bp||0)<60)return;P.bp-=60;const sk='rlset'+x,it=mkSetPiece(sk,pickOne(SETP));it.rar=Math.max(it.rar,+x<=1?3:5);if(P.inv.length<40)P.inv.push(it);else dropAt(P,'gear',0,it);log('คราฟต์ '+it.n+' (−60 แต้มบอส)');save();drawPanel()}},true);
{const _dp=drawPanel;drawPanel=function(){_dp.apply(this,arguments);try{if(G.panel==='act'&&P.lv>=RLM_LV-5){const pn=$('panel'),h=rlHubHTML();if(h&&!pn.querySelector('.rlhub')){const d=document.createElement('div');d.className='rlhub';d.innerHTML=h;const h3=pn.querySelector('h3');if(h3&&h3.nextSibling)pn.insertBefore(d,h3.nextSibling.nextSibling||null);else pn.appendChild(d)}}}catch(e){console.error(e)}}}
/* HUD line + safe-zone draw */
{const _sd=setDraw;setDraw=function(){_sd.apply(this,arguments);try{const s=G.rlSafe;if(s&&MAP==='arena'){const p=.5+Math.sin(G.t*8)*.3;ell(s.x,s.y,s.r,`rgba(141,255,154,${.25+p*.2})`,'#8dff9a')}}catch(e){}}}
{const _hq=hud;hud=function(){_hq.apply(this,arguments);try{const c=G.ch;if(c&&c.k==='realm'){const el=$('hSw');if(el){const st=['ล้างโซนมอน แล้วไปห้องผู้เฝ้า','สู้ผู้เฝ้า!','ประตูเปิดแล้ว ไปห้องราชา','สู้ราชา!','ปลดคำสาปแล้ว'][c.st];el.textContent='🌀 '+st+' · '+Math.floor((c.lim-c.t)/60)+':'+String(Math.floor((c.lim-c.t)%60)).padStart(2,'0')}}}catch(e){}}}
/* Art batch34: real realm mobs replace the curse-tint fallback (2 attackers + 1 support per realm) */
if(typeof RMOB!=='undefined'){const by={};for(const k in RMOB){const e=RMOB[k];(by[e.realm]=by[e.realm]||[]).push([k,e])}
 for(const n in by){const L=by[n],at=L.filter(x=>x[1].role!=='support'),su=L.find(x=>x[1].role==='support');[['a',at[0]],['b',at[1]],['s',su]].forEach(([s,x])=>{const k='rm'+n+s;if(!x||!MT[k])return;const e=x[1],mk=v=>{const pal=Object.assign({},e.pal||{},(e.lv&&e.lv[v])||{});return e.f.map(r=>{const c=sprG(r,pal);return c})};
  MT[k].n=e.name;MT[k].art2=x[0];MSP[k]=mk(0);MSPL[k]=mk(2);if(e.extra&&e.extra.atk){const pal=Object.assign({},e.pal||{});MSPX[k]=Object.assign(MSPX[k]||{},{})}
  if(s==='s'){MT[k].sup=/heal|ฮีล|รักษา/i.test(e.move||'')?'heal':'shield'}MT[k].move=e.move})}}
{const _hz=hud;hud=function(){_hz.apply(this,arguments);try{const c=G.ch;if(c&&c.k==='realm'){const z=$('hZone');const t=RLM[c.n].n;if(z&&z.dataset.rl!==t){z.dataset.rl=t;z.innerHTML=esc(t)+'<small>Lv '+RLM[c.n].g+'–'+RLM[c.n].k+'</small>'}}else{const z=$('hZone');if(z&&z.dataset.rl){delete z.dataset.rl;lastZone=-1}}}catch(e){}}}
