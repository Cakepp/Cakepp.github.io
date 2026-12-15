/* ---------- v5.24: new job lines as AI allies (spec §1 "ทุกอาชีพใหม่เลือกเป็นเพื่อน AI ได้") ----------
 * Each pal can switch its promotion path to the matching new line (free, any time, ⇄ on the pal card):
 * tank → Spear, heal → Monk, bow → Gun, mage → Elemental or Summoner, knife → Trickster.
 * Pal skills stay per pal type; the new path adds its signature mechanic and its look/range/projectile. */
const PAL_BASE={};for(const k in PAL_JOBS)PAL_BASE[k]=PAL_JOBS[k].slice();
const PAL_ALTS={tank:[['swordman','galelancer','thrustknight','starlancer']],heal:[['acolyte','cloudfist','palmmaster','skyfist']],bow:[['ranger','cloudgunner','stormslinger','starcannoneer']],
 mage:[['magician','elementalist','circlesage','tetrasov'],['summoner','spritekeeper','spritequeen','spriteemperor']],knife:[['rogue','cardthief','cardmagician','fatedealer']]};
const PAL_ALTN={tank:['สายดาบ','สายหอก'],heal:['สายนักบวช','สายนักพรต'],bow:['สายธนู','สายปืน'],mage:['สายเวท','สายธาตุ','สายอัญเชิญ'],knife:['สายมีด','สายไพ่']};
const PAL_SIG={tank:['','ตีครบ 10 ครั้ง แทงทะลวงเป็นแนว'],heal:['','เก็บลูกพลังจิต ใช้ฮีลทีมเมื่อมีคน HP ต่ำ ไม่งั้นต่อยคลื่น'],bow:['','ยิง 6 นัดแล้วรีโหลด นัดแรกหลังรีโหลดแรง ×1.5'],
 mage:['','ตีครบ 3 ครั้งรวมธาตุระเบิดรอบเป้า','เรียกภูตตัวเล็กมาช่วย (รวมกับภูตของคุณไม่เกิน 6 ตัว)'],knife:['','จั่วไพ่ทุกครั้งที่ตี ครบ 5 ใบเปิดไพ่ใส่เป้า']};
for(const k in PAL_ALTS)for(const L of PAL_ALTS[k])if(L.length<5)L.push(L[L.length-1]);
function palAltI(k){return(P&&P.palAlt&&P.palAlt[k])|0}
for(const k in PAL_BASE)Object.defineProperty(PAL_JOBS,k,{configurable:true,enumerable:true,get(){const i=palAltI(k),A=PAL_ALTS[k];return i&&A&&A[i-1]?A[i-1]:PAL_BASE[k]}});
function palAltSet(k){const n=1+((PAL_ALTS[k]||[]).length);P.palAlt=P.palAlt||{};P.palAlt[k]=(palAltI(k)+1)%n;const a=allies.find(x=>x.pal===k);if(a){a.sig={};palStat(a);burst(a,'#ffe28a',14);palSay(a,'เปลี่ยนเป็น '+JOB[palJob(k)].n+' แล้ว!')}
 if(G.palSums&&k==='mage')G.palSums.length=0;log(PALS[k].n+' เปลี่ยนเป็น'+PAL_ALTN[k][palAltI(k)])}
{const _t=palSkTxt;palSkTxt=function(k){let h=_t.apply(this,arguments);try{const i=palAltI(k),N=PAL_ALTN[k];if(!N)return h;const nx=(i+1)%N.length,sig=PAL_SIG[k][i];
 return h+(sig?` · <b>${esc(N[i])}</b>: ${esc(sig)}`:'')+` <button class="palalt" data-a="palalt:${k}" style="padding:2px 8px;font-size:12px;color:#5a2a6a;background:#fff3fa;border:2px solid #d9a0c8;border-radius:10px">⇄ เปลี่ยนเป็น${esc(N[nx])}</button>`}catch(e){return h}}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a^="palalt:"]');if(!b)return;e.stopImmediatePropagation();e.preventDefault();try{palAltSet(b.dataset.a.split(':')[1]);drawPanel();save()}catch(x){console.error(x)}},true);
if(!PK.includes('palAlt'))PK.push('palAlt');
/* ---------- signature mechanics (keyed by the pal's current job) ---------- */
const PSIG={};for(const k in PAL_ALTS)PAL_ALTS[k].forEach((L,i)=>{for(const j of L.slice(1))PSIG[j]=k==='tank'?'spear':k==='heal'?'monk':k==='bow'?'gun':k==='knife'?'trick':i===0?'elem':'summ'});
const PALXM={trick:.77,monk:.78,elem:.83,summ:.7,spear:.9,gun:1.25};/* QA v5.28: tier split (T2 / T3+) */const PALXT={summ:[.58,.85],gun:[1.25,1.1],trick:[.85,.8]};function palXM(j){const k=PSIG[j],t=PALXT[k];if(t)return(JOB[j]&&JOB[j].t>=3)?t[1]:t[0];return PALXM[k]||1}
function palSig(a,m){const g=PSIG[a.job],S=a.sig=a.sig||{};if(!g||S.dt>G.t)return;S.dt=G.t+.15;a._sig=1;const _pd=palDmg;try{
  if(g==='spear'){S.n=(S.n||0)+1;if(S.n>=10&&m&&!m.dead){S.n=0;const an=Math.atan2(m.y-a.y,m.x-a.x);palLine(a,a.x+Math.cos(an)*4.5,a.y+Math.sin(an)*4.5,1.2,2.21,'#bfefff')}}
  else if(g==='gun'){S.mag=(S.mag==null?6:S.mag)-1;if(S.mag<=0){S.mag=6;a.cd=(a.cd||0)+1;S.boost=1;txt(a,'รีโหลด','#bcd8ff')}}
  else if(g==='monk'){S.n=Math.min(5,(S.n||0)+1);const low=P.hp<P.mhp*.5||allies.some(q=>!q.down&&q.hp<q.mhp*.5);if(low&&S.n>=3){const f=.021*S.n;healP(f);for(const q of allies)if(!q.down)q.hp=Math.min(q.mhp,q.hp+q.mhp*f);burst(a,'#ffe08a',10);S.n=0}else if(S.n>=5&&!low&&m&&!m.dead){for(const q of inR(a.x,a.y,2.4))_pd(a,q,1.26,'#ffe08a');ring(a.x,a.y,2.4,'#ffe08a');S.n=0}}
  else if(g==='elem'){S.n=(S.n||0)+1;if(S.n>=3&&m&&!m.dead){S.n=0;const el=['fire','water','wind','earth'][(S.e=((S.e|0)+1)%4)];for(const q of inR(m.x,m.y,2.2)){_pd(a,q,1.28,EL[el].c);if(!q.dead)applySt(q,el)}ring(m.x,m.y,2.2,EL[el].c)}}
  else if(g==='trick'){S.n=(S.n||0)+1;if(S.n>=5&&m&&!m.dead){S.n=0;const k=1+(R()*4|0);_pd(a,m,(1+k*.5)*.6,'#ff9ad5');txt(m,['คู่','ตอง','เรียง','ฟลัช'][k-1]+'!','#ff9ad5')}}
  else if(g==='summ'){S.n=(S.n||0)+1;if(S.n>=4){S.n=0;palSumMake(a)}}
 }catch(e){}a._sig=0}
/* every pal hit (basic attacks call hurt() directly, skills go through palDmg→hurt) carries src = pal name */
{const _h=hurt;hurt=function(m,x,o){try{if(o&&o.src&&!o.src.startsWith('__')&&typeof allies!=='undefined'){const a=allies.find(q=>q.pal&&q.name===o.src);if(a&&PSIG[a.job]){x=Math.max(1,Math.round(x*palXM(a.job)));if(a._sig)return _h.apply(this,[m,x,o])}if(a&&PSIG[a.job]&&!a._sig){const S=a.sig=a.sig||{};if(PSIG[a.job]==='gun'&&S.boost){x=Math.round(x*1.9);S.boost=0}const r=_h.apply(this,[m,x,o]);palSig(a,m);return r}}}catch(e){}return _h.apply(this,arguments)}}
/* ---------- summoner-path pal: small sprites, shared 6-summon cap with the player's ---------- */
function palSumMake(a){G.palSums=G.palSums||[];if(SUMS.length+G.palSums.length>=6){const o=G.palSums.shift();if(!o)return}const an=R()*6.28;G.palSums.push({o:a,x:a.x+Math.cos(an)*.7,y:a.y+Math.sin(an)*.7,t:10,tt:R()*.5,face:1,fl:0,skin:R()<.5?'sprite_bunny':'sprite_bird'});burst(a,'#9fe8ff',6)}
{const _st=setTick;setTick=function(dt){_st.apply(this,arguments);try{const L=G.palSums;if(!L||!L.length)return;for(let i=L.length-1;i>=0;i--){const s=L[i];s.t-=dt;if(s.t<=0||!s.o||s.o.down>0||!allies.includes(s.o)||PSIG[s.o.job]!=='summ'){L.splice(i,1);continue}
 let tg=null,bd=8;for(const m of mons)if(!m.dead&&!m.stat){const d=dist(m,s);if(d<bd){bd=d;tg=m}}
 if(tg){if(bd>1.3){step(s,tg.x-s.x,tg.y-s.y,4.4,dt);s.walk=1}else{s.face=tg.x>=s.x?1:-1;s.tt-=dt;if(s.tt<=0){s.tt=.9;palDmg(s.o,tg,.12,'#9fe8ff');G.fx.push({k:'ln',x:s.x,y:s.y,x2:tg.x,y2:tg.y,l:.12,col:'#9fe8ff'})}}}
 else if(dist(s,s.o)>2){step(s,s.o.x-s.x,s.o.y-s.y,4.4,dt);s.walk=1}}}catch(e){}}}
{const _sd=setDraw;setDraw=function(){_sd.apply(this,arguments);try{const L=G.palSums;if(!L||!L.length)return;const SS=typeof sumSprInit==='function'?sumSprInit():null;for(const s of L){const fr=SS?SS[s.skin]:MSP.puff;if(!fr)continue;const im=fr[(G.t*(s.walk?6:3)|0)%fr.length]||fr[0];s.walk=0;ds(im,s.x,s.y,s.face,{sc:SS?.85:.7})}}catch(e){}}}
{const _mk=sumMake;sumMake=function(){const d=_mk.apply(this,arguments);try{const L=G.palSums;while(L&&L.length&&SUMS.length+L.length>6)L.shift()}catch(e){}return d}}
