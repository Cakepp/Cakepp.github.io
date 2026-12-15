/* ---------- v4.67 Build 2 item 1: T2 third actives (setup → payoff), GD-approved draft ---------- */
const T3SK={
 lumen:['l_seal',{n:'ตราแสง',sp:8,cd:8,k:'hit',m:1.8,el:'holy',mods:[],d3:'ตีแล้วติดตรา 6 วิ · ฟันลำแสงใส่เป้าที่มีตรา แรง +40% และฟื้น HP 3%'}],
 brute:['b_crack',{n:'ทุบเกราะ',sp:6,cd:9,k:'hit',m:2.4,el:'earth',mods:[],d3:'เกราะศัตรูแตก 6 วิ (ป้องกัน −25%) · ฟาดทุบพื้นใส่เป้านั้นแรง +25%'}],
 warlock:['w_burst',{n:'ปะทุคำสาป',sp:16,cd:8,k:'hit',m:1,magic:1,el:'dark',mods:[],d3:'ระเบิดคำสาปเหี่ยวเฉาที่เหลือทันที ×1.5 แล้วแพร่คำสาปใหม่ไป 2 ตัวใกล้ ๆ'}],
 starmage:['st_collapse',{n:'ดาวยุบ',sp:16,cd:7,k:'hit',m:.3,magic:1,el:'fire',mods:[],d3:'ดาวแตกกระจายสะสมฝุ่นดาว (สูงสุด 5) · ใช้สกิลนี้ระเบิดฝุ่นดาวรอบเป้า 0.5 ต่อชั้น'}],
 gale:['g_pin',{n:'ลมตรึง',sp:8,cd:8,k:'aoeTarget',m:1.4,r:1.8,el:'wind',mods:[],d3:'ตรึงศัตรูรอบเป้า 1.5 วิ และติดลมหมุน 6 วิ · ศรกระดอนใส่เป้าที่ติดลมหมุนแรง +25%'}],
 sharp:['sh_mark',{n:'เล็งจุดตาย',sp:6,cd:10,k:'hit',m:2,mods:[],d3:'เล็งเป้า 8 วิ · ศรทะลวงครั้งถัดไปที่โดนเป้านี้ คริติคอลแน่นอน'}],
 twin:['k_burst',{n:'ระเบิดพิษ',sp:6,cd:8,k:'hit',m:.2,mods:[],d3:'ระหว่างมีดอาบพิษ ตีสะสมพิษ (สูงสุด 5) · ใช้สกิลนี้ระเบิดพิษบนเป้า 1.2 ต่อชั้น'}],
 thrower:['t_trap',{n:'ดาวปักพื้น',sp:14,cd:9,k:'aoeTarget',m:.45,r:1,mods:[],d3:'ปักดาว 3 ดวงรอบเป้า 6 วิ · บูมเมอแรงบินผ่านดาวจะระเบิดดวงละ 1.5'}],
 priest:['p_bloom',{n:'หนามบุปผา',sp:16,cd:8,k:'aoeSelf',m:.9,r:3,magic:1,el:'holy',mods:[],d3:'ระเบิดหนามแสงในสวนฟื้นพลัง (หรือรอบตัว) และฮีลทั้งทีม 4%'}],
 shaman:['sm_feast',{n:'เลี้ยงวิญญาณ',sp:18,cd:12,k:'hit',m:.4,magic:1,el:'dark',mods:[],d3:'ระเบิดโทเท็มสาปที่ตั้งอยู่ 2.5 รอบโทเท็ม · ผีเสื้อวิญญาณ +3 เป้า 5 วิ'}]};
for(const j in T3SK){const[k,s]=T3SK[j];s.d=s.d3;SK[k]=s;if(!JOB[j].sk.includes(k))JOB[j].sk.push(k)}
const T3K=Object.values(T3SK).map(x=>x[0]);
function t3Grant(){if(!P)return;const path=jobPath(P.job);for(const j in T3SK)if(path.includes(j)){const k=T3SK[j][0];if(!P.skl[k])P.skl[k]=1}}
const _initPT3=initP;initP=function(){const r=_initPT3.apply(this,arguments);try{t3Grant()}catch(e){}return r};
const _changeJobT3=changeJob;changeJob=function(){const r=_changeJobT3.apply(this,arguments);try{t3Grant()}catch(e){}return r};
const T3TR=[];
const _castT3=cast;cast=function(k,s,t){const r=_castT3.apply(this,arguments);try{t3After(k,s,t)}catch(e){console.error(e)}return r};
function t3After(k,s,t){const o={magic:s.magic,el:s.el,sk:k,t3:1};
 if(k==='l_seal'&&t){t.sealT=G.t+6;txt(t,'ตราแสง','#fff3a0')}
 else if(k==='b_crack'&&t){t.vuln=Math.max(t.vuln||0,6);txt(t,'เกราะแตก','#ffb36b')}
 else if(k==='w_burst'&&t){const zs=G.zones.filter(z=>z.k==='w_curse'&&z.n>0);if(!zs.length)return;for(const z of zs){aoe(z.x,z.y,z.r,z.mul*z.n*1.5,{...z.o,sk:'w_burst'});ring(z.x,z.y,z.r,'#9b7bff');const near=mons.filter(m=>!m.dead&&dist(m,z)>z.r&&dist(m,z)<6).sort((a,b)=>dist(a,z)-dist(b,z)).slice(0,2);for(const m of near)G.zones.push({...z,x:m.x,y:m.y,n:(SK.w_curse.ticks||10),tt:0});z.n=0}}
 else if(k==='st_collapse'&&t){let n=0;for(const m of inR(t.x,t.y,2.5)){n+=m.dust||0;m.dust=0}if(n){aoe(t.x,t.y,2.5,s.mul/s.m*.5*n,o);ring(t.x,t.y,2.5,'#ffb36b');txt(t,'ดาวยุบ ×'+n,'#ffb36b')}}
 else if(k==='g_pin'&&t){for(const m of inR(t.x,t.y,s.r)){if(!m.boss)m.root=Math.max(m.root||0,1.5);m.windT=G.t+6}}
 else if(k==='sh_mark'&&t){t.markT=G.t+8;txt(t,'🎯','#ff5d6c')}
 else if(k==='k_burst'&&t){const n=t.vstk||0;t.vstk=0;if(n){pDmg(t,s.mul/s.m*1.2*n,o);txt(t,'ระเบิดพิษ ×'+n,'#7dff9a');burst(t,'#7dff9a',14)}}
 else if(k==='t_trap'&&t){for(let i=0;i<3;i++){const a=i*2.094+R();T3TR.push({x:t.x+Math.cos(a)*1.1,y:t.y+Math.sin(a)*1.1,t:G.t+6,mul:s.mul/s.m*1.5})}}
 else if(k==='t_boom'){const a=t?Math.atan2(t.y-P.y,t.x-P.x):0,x2=P.x+Math.cos(a)*(s.len||8),y2=P.y+Math.sin(a)*(s.len||8);for(let i=T3TR.length-1;i>=0;i--){const q=T3TR[i];if(q.t<G.t){T3TR.splice(i,1);continue}if(segD(q.x,q.y,P.x,P.y,x2,y2)<=(s.w||1.4)/2+.3){aoe(q.x,q.y,1.2,q.mul,{sk:'t_trap',t3:1});ring(q.x,q.y,1.2,'#ffe27a');T3TR.splice(i,1)}}}
 else if(k==='p_bloom'){const g=G.zones.find(z=>z.k==='p_garden');if(g){aoe(g.x,g.y,3,s.mul,o);ring(g.x,g.y,3,'#fff3a0')}healP(.04);for(const a of allies)if(!a.down&&a.hp>0)a.hp=Math.min(a.mhp,a.hp+a.mhp*.04)}
 else if(k==='sm_feast'){const ts=G.totems.filter(q=>q.t>0&&q.mul);if(ts.length){const q=ts[ts.length-1];aoe(q.x,q.y,3,s.mul/s.m*2.5,o);ring(q.x,q.y,3,'#9b7bff');q.t=0}P.flyB=G.t+5}}
const _pDmgT3=pDmg;pDmg=function(t,mult,o={}){if(t&&!t.dead&&o.sk){if(o.sk==='l_beam'&&t.sealT>G.t){mult*=1.4;t.sealT=0;healP(.03)}
  else if(o.sk==='b_slam'&&t.vuln>0)mult*=1.25;else if(o.sk==='g_bounce'&&t.windT>G.t)mult*=1.25;else if(o.sk==='sh_pierce'&&t.markT>G.t){P.fcrit=Math.max(P.fcrit||0,1);t.markT=0}}
 const r=_pDmgT3.call(this,t,mult,o);try{if(r>0&&t&&!t.dead){if(o.sk==='st_split')t.dust=Math.min(5,(t.dust||0)+1);if(o.sk!=='k_burst'&&P.buffs&&P.buffs.some(b=>b.k==='k_poison'&&b.t>0))t.vstk=Math.min(5,(t.vstk||0)+1)}}catch(e){}return r};
const _skDataT3=skData;skData=function(k){const s=_skDataT3.apply(this,arguments);if(k==='sm_fly'&&P.flyB>G.t)s.cnt=(s.cnt||1)+3;return s};
const _setDrawT3=setDraw;setDraw=function(){_setDrawT3.apply(this,arguments);for(let i=T3TR.length-1;i>=0;i--){const q=T3TR[i];if(q.t<G.t){T3TR.splice(i,1);continue}const x=Math.round(SX(q.x,q.y)),y=Math.round(SY(q.x,q.y)),p=(G.t*6|0)%2;cx.fillStyle=p?'#ffe27a':'#fff6c0';cx.fillRect(x-1,y-6,3,3);cx.fillRect(x-3,y-5,7,1);cx.fillRect(x,y-8,1,7)}};
const _skActT3=skActCard;skActCard=function(k){let h=_skActT3.apply(this,arguments);const s=SK[k];if(s&&s.d3){const i=h.indexOf('<div class="skb">'),j=i<0?-1:h.indexOf('</div>',i);if(j>0)h=h.slice(0,j+6)+'<div class="small" style="color:#7a5a9a">⟳ '+esc(s.d3)+'</div>'+h.slice(j+6)}return h};

/* v4.68: auto-play follows the setup → payoff pairs (QA rule) */
const T3PAIR=[['l_seal','l_beam',t=>t.sealT>G.t,1],['b_crack','b_slam',t=>t.vuln>0,1],['w_curse','w_burst',t=>G.zones.some(z=>z.k==='w_curse'&&z.n>=4)],['st_split','st_collapse',t=>inR(t.x,t.y,2.5).reduce((a,m)=>a+(m.dust||0),0)>=3],
 ['g_pin','g_bounce',t=>t.windT>G.t],['sh_mark','sh_pierce',t=>t.markT>G.t,1],['k_poison','k_burst',t=>(t.vstk||0)>=4,1],['t_trap','t_boom',t=>T3TR.some(q=>q.t>G.t)],['p_garden','p_bloom',t=>G.zones.some(z=>z.k==='p_garden')],['sm_totem','sm_feast',t=>G.totems.some(q=>q.t>0&&q.mul)]];
const T3NOCROWD=['l_seal','b_crack','sh_mark','k_burst'];const T3AUTOSKIP=['t_trap'];
function t3Ready(k,bar){if(!bar.includes(k)||!skLv(k)||P.scd[k]>0)return false;const s=skData(k);if(P.sp<s.sp)return false;if(s.k==='buff')return!P.buffs.some(b=>b.k===k&&b.t>0);return dist(P,P.tg)<=skRange(s)+(P.tg.sc||1)*.3+.5}
const _autoSkT3=autoSkills;autoSkills=function(){const t=P&&P.tg;if(!t||t.dead||P.dead)return _autoSkT3.apply(this,arguments);const bar=barSkills(),crowd=!t.boss&&inR(t.x,t.y,3).length>=3;
 try{for(const[a,b,live,single]of T3PAIR){if(!bar.includes(b)||T3AUTOSKIP.includes(a))continue;if(single&&crowd)continue;const on=live(t);if(on&&t3Ready(b,bar)){useSkill(bar.indexOf(b));return}
  if(!on&&t3Ready(a,bar)&&(P.scd[b]||0)<2&&bar.includes(b)&&!(a==='k_poison'&&P.buffs.some(q=>q.k==='k_poison'&&q.t>0))){useSkill(bar.indexOf(a));return}}}catch(e){}
 const blk=[];for(const k of[...T3AUTOSKIP,...(crowd?T3NOCROWD:[])])if(!(P.scd[k]>0)){blk.push(k);P.scd[k]=999}try{return _autoSkT3.apply(this,arguments)}finally{for(const k of blk)if(P.scd[k]===999)P.scd[k]=0}};

/* v4.68: Star Trap stars detonate when any thrower projectile flies over them */
function t3TrapPass(x0,y0,x1,y1){for(let i=T3TR.length-1;i>=0;i--){const q=T3TR[i];if(q.t<G.t){T3TR.splice(i,1);continue}if(segD(q.x,q.y,x0,y0,x1,y1)<=.6){aoe(q.x,q.y,1.2,q.mul,{sk:'t_trap',t3:1});ring(q.x,q.y,1.2,'#ffe27a');T3TR.splice(i,1)}}}
const _shootT3=shoot;shoot=function(a,t,p,cb){if(a===P&&T3TR.length&&t&&jobPath(P.job).includes('thrower')){const x0=P.x,y0=P.y;return _shootT3.call(this,a,t,p,function(){try{if(t)t3TrapPass(x0,y0,t.x,t.y)}catch(e){}return cb&&cb.apply(this,arguments)})}return _shootT3.apply(this,arguments)};
