/* ---------- v4.68 Build 2 item 2: tree rework (GD-approved). Boss / Swarm / Team branches, rows per tier T2–T4, T3 capstones, locks, presets ---------- */
/* node ids: <px><branch 1-3> + a|b (old branch actives, 10 ranks) · s<T> skill-change (1) · p<T> passive (3) · k<T>a|k<T>b pick-1-of-2 (1) · c T3 capstone (1) */
const TRV=4,TR_CAPN=2,TR_CAPREQ=8;
const TRN={"lumen":{"ty":{"Bulwark":"s","Daybreak":"t","Radiant Blade":"b"},"r":[[["l_beam","lance","ลำแสงยาว"],["l_shield","splash","โล่นาน"],["l_beam","trail","ลำแสงยาว"]],[["d_dawn","cone","อรุณกว้าง"],["dw_spear","fan","ยาวขึ้น"],["dw_aegis","palhalf","นานขึ้น"]],[["su_ring","follow","นานขึ้น"],["su_lance","explode","อยู่นาน"],["su_fall","palboost","เพิ่มจำนวน"]]]},"brute":{"ty":{"Heavy Charge":"b","Whirlwind":"t","Earthquake":"s"},"r":[[["b_slam","pillar","ทุบหนัก"],["b_charge","splash","ชาร์จนาน"],["b_slam","healzone","ทุบหนัก"]],[["r_ruin","lance","ร่องยาว"],["ru_quake","pull","วงกว้าง"],["ru_rage","palhalf","นานขึ้น"]],[["wr_rift","pillarL","ยาวขึ้น"],["wr_wall","twice","วงกว้าง"],["wr_split","crack","ยาวขึ้น"]]]},"warlock":{"ty":{"Wildfire Hex":"s","Deep Curse":"b","Soul Siphon":"t"},"r":[[["w_curse","follow","สาปนาน"],["w_drain","splash12","ดูดแรง"],["w_curse","followme","สาปนาน"]],[["u_gate","follow","ประตูใหญ่"],["um_void","twice","วงกว้าง"],["um_hex","followme","นานขึ้น"]],[["ab_gate","follow","นานขึ้น"],["ab_slave","explode","อยู่นาน"],["ab_devour","shieldpal","วงกว้าง"]]]},"starmage":{"ty":{"Constellation":"s","Giant Star":"b","Element Stars":"t"},"r":[[["st_rain","pillar","ฝนกว้าง"],["st_split","pierce","ดาวเยอะ"],["st_rain","healzone","ฝนกว้าง"]],[["sf_meteor","onepoint","ดาวตกเพิ่ม"],["sfx_nova","pull","วงกว้าง"],["sfx_orbit","mark","เพิ่มจำนวน"]],[["gx_orbit","bigsum","อยู่นาน"],["gx_const","fork","เพิ่มจำนวน"],["gx_rain","palboost","เพิ่มจำนวน"]]]},"gale":{"ty":{"Razorwind":"b","Swiftfoot":"t","Gyre":"s"},"r":[[["g_triple","home","รัวห้า"],["g_bounce","fork","เด้งต่อ"],["g_triple","mark","รัวห้า"]],[["t_storm","follow","พายุใหญ่"],["tp_gust","fan","ยาวขึ้น"],["tp_cyclone","hopheal","เพิ่มจำนวน"]],[["ty_storm","follow","นานขึ้น"],["ty_pull","expand","นานขึ้น"],["ty_typhoon","palboost","เพิ่มจำนวน"]]]},"sharp":{"ty":{"One Shot":"b","Rowbreaker":"s","Rapid Fire":"t"},"r":[[["sh_pierce","lance","ทะลวงยาว"],["sh_eye","splash","ตาคม"],["sh_pierce","windtrail","ทะลวงยาว"]],[["c_comet","lance","ดาวหางคู่"],["cm_volley","metline","เพิ่มจำนวน"],["cm_focus","palhalf","นานขึ้น"]],[["ec_turret","bigsum","อยู่นาน"],["ec_pierce","fan","ยาวขึ้น"],["ec_eclipse","palhalf","นานขึ้น"]]]},"twin":{"ty":{"Bloodrush":"t","Endless Step":"s","Twin Venom":"b"},"r":[[["k_shadow","backstab","เงาลึก"],["k_poison","splash","พิษนาน"],["k_shadow","swap","เงาลึก"]],[["n_reap","reap1","เกี่ยวเยอะ"],["rp_moon","pull","วงกว้าง"],["rp_step","swap","คมขึ้น"]],[["nm_scythe","bigsum","อยู่นาน"],["nm_mark","refund","เพิ่มจำนวน"],["nm_night","reapheal","เพิ่มจำนวน"]]]},"thrower":{"ty":{"Wide Net":"s","Blast Trap":"t","Ricochet":"b"},"r":[[["t_thousand","home","พันดวงจริง"],["t_boom","fan","บูมไกล"],["t_thousand","mark","พันดวงจริง"]],[["ss_storm","follow","พายุกว้าง"],["sx_rain","twice","วงกว้าง"],["sx_burst","mark","เพิ่มจำนวน"]],[["sw_net","follow","นานขึ้น"],["sw_bounce","fork","เพิ่มจำนวน"],["sw_veil","palboost","เพิ่มจำนวน"]]]},"priest":{"ty":{"Guardian Bell":"t","Swift Bell":"s","Judgement":"b"},"r":[[["p_garden","overheal","สวนบาน"],["p_haste","splash","หอมนาน"],["p_garden","cleanse","สวนบาน"]],[["o_revive","smite","แสงชุบ"],["or_bell","pull","วงกว้าง"],["or_grace","cleanse","ฮีลมาก"]],[["et_temple","burst","นานขึ้น"],["et_angel","explode","อยู่นาน"],["et_light","healring","ฮีลมาก"]]]},"shaman":{"ty":{"Swarm":"s","Great Totem":"b","Elemental Spirits":"t"},"r":[[["sm_totem","bigsum","โทเท็มนาน"],["sm_fly","pierce","ฝูงผีเสื้อ"],["sm_totem","taunt","โทเท็มนาน"]],[["e_parade","follow","ขบวนยาว"],["el_root","expand","นานขึ้น"],["el_spirit","taunt","อยู่นาน"]],[["an_tree","bigsum","อยู่นาน"],["an_root","expand","นานขึ้น"],["an_wake","taunt","อยู่นาน"]]]}};
const TRSHT={follow:'หดเหลือรัศมี 1.5 แต่ตามติดเป้าไปด้วย',lance:'ลำแคบลงครึ่งหนึ่ง แต่เป้าแรกโดน 2 ครั้ง',splash:'ตีครั้งแรกหลังร่าย ระเบิดกระจายรอบเป้า 1.5 (50%)',
 bigsum:'เรียกตัวใหญ่ตัวเดียว แรง +80% (ถ้าเดิมมีหลายตัว รวมพลังทุกตัว +20%) แต่รัศมีแคบลง 30%',fan:'แตกเป็น 3 ทางรูปพัด ทางละ 60%',palhalf:'บัฟติดเพื่อนด้วย แรงครึ่งหนึ่ง (เพื่อนตีแรงขึ้น สูงสุด +30%)',
 palboost:'โดนศัตรูที่อยู่ใกล้เพื่อน เพื่อนได้แรง +5% 4 วิ',pull:'ดูดศัตรูเข้ามา 1 ช่องก่อนตี (ไม่ดึงบอส)',mark:'ตีแล้วติดเป้า 4 วิ เพื่อนตีเป้านั้นแรง +8%',
 trail:'ทิ้งทางแสง 3 วิ เพื่อนที่ยืนบนทางแรง +10%',crack:'ทิ้งรอยแผ่นดินแยก 3 วิ เพื่อนที่ยืนบนรอยแรง +10%',windtrail:'ทิ้งแนวลมหนุน 3 วิ เพื่อนที่อยู่ในแนวแรง +10%',
 explode:'หมดเวลาแล้วระเบิด รัศมี 2',twice:'ลงซ้ำอีกรอบ วงกว้างขึ้น 1 ช่อง แรง 50%',fork:'เด้งครั้งที่ 2 แล้วแยกเป็น 2 สาย',expand:'วงค่อย ๆ ขยาย +0.5 ทุกจังหวะ',
 taunt:'ตอนเรียกออกมา ยั่วศัตรูรอบ ๆ ให้ติดอยู่ 2 วิ (บอสไม่ติด)',pillar:'หดเป็นเสาเล็ก 1 ช่อง แรง +60%',pillarL:'เปลี่ยนเป็นเสาหินทุบลงจุดเดียวที่เป้า แรง +60%',
 healzone:'ทิ้งวงฮีล 4 วิ เพื่อนในวงฟื้น 1%/วิ',followme:'วงเดินตามตัวเราแทนอยู่กับที่',pierce:'ทะลุไปโดนตัวข้างหลังอีก 1 ตัว',home:'ทุกลูกพุ่งใส่เป้าเดียว ลูกละ 70%',
 swap:'สลับที่กับเพื่อนที่ HP น้อยสุด แล้วยั่วศัตรูรอบตัว',cleanse:'ล้างสถานะเพื่อน และเพื่อนไม่รับดาเมจ 1.5 วิ',cone:'เปลี่ยนเป็นฟันรูปกรวยด้านหน้า แรง +50%',
 splash12:'โดนเป้าแล้วกระจายรอบ 1.2 แรง 40%',shieldpal:'ให้โล่เพื่อนด้วย 5% ของ HP สูงสุด',onepoint:'ดาวตกทุกลูกลงจุดเดียวกันทีละลูก',hopheal:'เด้งแต่ละครั้งฮีลเพื่อนที่ใกล้สุด 1%',
 metline:'ศรตกเรียงเป็นแนวจากตัวเราไปหาเป้า',backstab:'พุ่งแล้วแทงซ้ำข้างหลังอีกครั้ง +50%',reap1:'เกี่ยวเฉพาะตัวที่ HP มากสุด แรง +40%',refund:'เกี่ยวตายแล้วได้เกี่ยวเพิ่มอีก 1 ครั้ง (สูงสุด 3)',
 reapheal:'เกี่ยวแต่ละครั้งฮีลเราและเพื่อนที่ใกล้สุด 2%',overheal:'ฮีลส่วนที่ล้นกลายเป็นออร่าแสงทำดาเมจรอบตัว 3 วิ',burst:'บัฟหมดแล้วระเบิดแสงรอบตัว 150%',
 smite:'ชุบ/ฮีลแล้วฟาดแสงใส่ศัตรูที่ใกล้สุด 120%',healring:'ฮีลกลายเป็นวงแหวนแผ่ออกไป ฮีลเพื่อนที่โดนคนละครั้ง'};
/* shared rows by branch type: p = passive per rank, a/b = pick */
const TRS={
 b:{2:{p:{n:'ล่าบอส',d:'ดาเมจใส่บอส +2% (ทั้งต้นรวมสูงสุด +15%)',b:{'vsBoss%':2}},a:{n:'เป้าใหญ่',d:'ใส่บอส +15% แต่ใส่มอนทั่วไป −15% (ดาเมจใส่บอสจากต้นรวมสูงสุด +15%)',b:{'vsBoss%':15,'nonBoss%':-15}},b:{n:'มือไว',d:'ตีเร็ว +6%',b:{'aspd%':6}}},
  3:{p:{n:'คมคริ',d:'แรงคริ +3%',b:{'critD%':3}},a:{n:'คริหนัก',d:'แรงคริ +25% แต่คริ −5%',b:{'critD%':25,crit:-5}},b:{n:'ตาไว',d:'คริ +5%',b:{crit:5}}},
  4:{p:{n:'ปิดฉาก',d:'ดาเมจใส่เป้า HP ต่ำกว่า 30% +3%',b:{'exec%':3}},a:{n:'ร่ายหนัก',d:'คูลดาวน์สกิล +0.2 วิ แต่ดาเมจสกิล +15%',b:{tcdA:.2,'tsk%':15}},b:{n:'จังหวะเร็ว',d:'คูลดาวน์สกิล −10%',b:{'tcdr%':10}}}},
 s:{2:{p:{n:'วงกว้าง',d:'รัศมีวง +4%',b:{'aoeR%':4}},a:{n:'แผ่ไกล',d:'รัศมีวง +15%',b:{'aoeR%':15}},b:{n:'เจาะจง',d:'สกิลเป้าเดียว +10%',b:{'single%':10}}},
  3:{p:{n:'กวาดฝูง',d:'ดาเมจสกิลใส่มอนที่ไม่ใช่บอส +2%',b:{'nbSk%':2}},a:{n:'เพิ่มเป้า',d:'สกิลยิงหลายเป้า/เด้ง +1 เป้า',b:{tcnt:1}},b:{n:'ตีหนัก',d:'ดาเมจสกิล +12%',b:{'tsk%':12}}},
  4:{p:{n:'เก็บเกี่ยว',d:'ฆ่ามอนได้ SP คืน 0.5%',b:{killSp:.5}},a:{n:'ถ่วงฝูง',d:'สกิลวงทำให้ศัตรูช้าลง',b:{aoeSlow:1}},b:{n:'วงแรง',d:'สกิลวง +10%',b:{'aoe%':10}}}},
 t:{2:{p:{n:'ร่วมแรง',d:'เพื่อนแรง +3%',b:{'palDmg%':3}},a:{n:'นำทีม',d:'เพื่อนแรง +10%',b:{'palDmg%':10}},b:{n:'นำหน้า',d:'เราแรง +5%',b:{'allDmg%':5}}},
  3:{p:{n:'รับพร',d:'รับฮีล +3%',b:{'healRcv%':3}},a:{n:'มือหมอ',d:'ฮีล +30% แต่ดาเมจ −10%',b:{'heal%':30,'allDmg%':-10}},b:{n:'มือรบ',d:'ดาเมจ +8%',b:{'allDmg%':8}}},
  4:{p:{n:'ทีมอึด',d:'HP เพื่อน +4%',b:{'palHp%':4}},a:{n:'โล่แทนฮีล',d:'ฮีลที่เพื่อนได้รับกลายเป็นโล่ +20%',b:{palShd:1}},b:{n:'ฮีลค่อยเป็น',d:'ฮีลที่เพื่อนได้รับค่อย ๆ ฟื้นใน 3 วิ แต่มากขึ้น 30%',b:{palHot:1}}}}};
const TRROV={starmage:{s:{3:{p:{n:'กวาดฝูง',d:'ดาเมจสกิลใส่มอนที่ไม่ใช่บอส +2% และดาเมจสกิล +2.67%',b:{'nbSk%':2,'tsk%':8/3}}}}}};
function trRow(pth,ty,T){const o=TRROV[pth]&&TRROV[pth][ty]&&TRROV[pth][ty][T];return o?Object.assign({},TRS[ty][T],o):TRS[ty][T]}
const TR_VSBOSS_CAP=15,TRHALF=new Set(['br1s2','br1s3','sh1s2']),TRLANCE2={br1s3:.5,sh1s2:.25},TRPILLAR={br1s2:1},TRMUL={br1s2:.7,th3s2:.4,lu3s2:.5};
const TRTN={b:'บอส',s:'ฝูง',t:'ทีม'},TRTC={b:'#ff8a7a',s:'#ffd166',t:'#8dff9a'};
const TRTY={},TRSK={},TRABS={};
for(const pth in TRN){const d=TRN[pth];TRTY[pth]=TREE[pth].b.map(br=>d.ty[br.en]);TRSK[pth]={};TRABS[pth]={};
 d.r.forEach((row,ti)=>TREE[pth].b.forEach((br,i)=>{const[k,sh,was]=row[['b','s','t'].indexOf(TRTY[pth][i])],T=ti+2,id=TREE[pth].px+(i+1)+'s'+T,mi=SK[k]?(SK[k].mods||[]).findIndex(m=>m.n===was):-1;
  (TRSK[pth][k]=TRSK[pth][k]||[]).push({id,s:sh,mi,T});if(mi>=0)(TRABS[pth][k]=TRABS[pth][k]||new Set()).add(mi)}))}
const TRAOE=new Set(['aoeSelf','aoeTarget','dot','cone','line','meteor','summon']),TRSGL=new Set(['hit','dash','reap']);
function trNodeK(id){const pth=treePath();if(!pth)return null;for(const k in TRSK[pth])for(const n of TRSK[pth][k])if(n.id===id)return{k,...n};return null}
function shapeOf(k){const pth=treePath();if(!pth||!P||!P.tr)return null;const L=TRSK[pth]&&TRSK[pth][k];if(!L)return null;for(const n of L)if(trR(n.id)>0&&jobT()>=n.T)return n;return null}
function nodeTier(id){if(TSK[id])return 2;if(/c$/.test(id))return 3;const m=id.slice(3).match(/\d/);return m?+m[0]:2}
nodeMax=function(id){return TSK[id]?TR_MAXA:/p\d$/.test(id)?TR_MAXP:1};
nodeReq=function(id){return/c$/.test(id)?TR_CAPREQ:TSK[id]&&/b$/.test(id)?TR_REQB:0};
brIds=function(pth,i){const br=TREE[pth].b[i],px=TREE[pth].px+(i+1),o=[...Object.keys(br.a)];for(const T of[2,3,4])o.push(px+'s'+T,px+'p'+T,px+'k'+T+'a',px+'k'+T+'b');o.push(px+'c');return o};
function capsHeld(pth){return[0,1,2].filter(i=>trR(TREE[pth].px+(i+1)+'c')>0).length}
function trLock(id){const pth=treePath();if(!pth)return null;let m=id.match(/^(.{3})k(\d)([ab])$/);if(m){const o=m[1]+'k'+m[2]+(m[3]==='a'?'b':'a');return trR(o)>0?o:null}
 if(/s\d$/.test(id)){const n=trNodeK(id);if(n)for(const q of TRSK[pth][n.k])if(q.id!==id&&trR(q.id)>0)return q.id}return null}
canUp=function(id){const o=nodeOf(id);if(!o||!P)return false;const jt=jobT();if(jt<2||jt<nodeTier(id))return false;if(!brIds(o.pth,o.i).includes(id))return false;const r=trR(id);if(r>=nodeMax(id)||trLeft()<1||trSpent()>=trCap())return false;
 if(brSpent(o.pth,o.i)<nodeReq(id))return false;if(/c$/.test(id)&&capsHeld(o.pth)>=TR_CAPN)return false;if(trLock(id))return false;return true};
treeB=function(B){const pth=treePath();if(!pth||!P.tr)return;const jt=jobT(),vb0=B['vsBoss%']||0;TREE[pth].b.forEach((br,i)=>{const ty=TRTY[pth][i],px=TREE[pth].px+(i+1);for(const T of[2,3,4]){if(jt<T)continue;const row=trRow(pth,ty,T),r=trR(px+'p'+T);if(r)addE(B,row.p.b,r*(typeof trF==='function'?trF():1));for(const c of["a","b"])if(trR(px+"k"+T+c))addE(B,row[c].b,typeof trF==="function"?trF():1)}});const vb=(B['vsBoss%']||0)-vb0;if(vb>TR_VSBOSS_CAP)B['vsBoss%']=vb0+TR_VSBOSS_CAP};
/* auto-spend: deepest branch first; actives, then the tier rows, capstone when allowed, pick A by default */
trAuto=function(){const pth=treePath();if(!pth)return 0;let n=0,g=0;while(trLeft()>0&&g++<300){const ord=[0,1,2].sort((a,b)=>trPrefK(pth,b)-trPrefK(pth,a)||brSpent(pth,b)-brSpent(pth,a)||a-b);let did=false;
 for(const i of ord){const px=TREE[pth].px+(i+1),[a,b]=Object.keys(TREE[pth].b[i].a),L=[px+'c',a,px+'s2',px+'p2',px+'s3',px+'p3',px+'s4',px+'p4',b,px+'k2a',px+'k3a',px+'k4a',a,b];
  for(const id of L)if(canUp(id)&&(id!==b||trR(a)>=trR(b)||trR(a)>=TR_MAXA)&&(id!==a||trR(a)<TR_MAXA)){trUp(id);n++;did=true;break}if(did)break}if(!did)break}return n};
/* ---------- skill data: absorbed mods + node mod, shared row tweaks ---------- */
function trApplyMod(s,md){for(const key in md){if(key==='n'||key==='d')continue;const v=md[key];if(key==='m'){s.m=(s.m||1)*v;s.mul*=v}else if(key==='buff'){s.buff=s.buff||{};for(const a in v)s.buff[a]=typeof v[a]==='number'?(s.buff[a]||0)+v[a]:v[a]}else if(typeof v==='number'&&typeof s[key]==='number')s[key]+=v;else s[key]=v}}
const _skDataTR=skData;skData=function(k){const pth=P&&treePath(),ab=pth&&TRABS[pth]&&TRABS[pth][k];let sv=0;if(ab&&P.mod[k]&&ab.has(P.mod[k]-1)){sv=P.mod[k];P.mod[k]=0}
 let s;try{s=_skDataTR.apply(this,arguments)}finally{if(sv)P.mod[k]=sv}s._k=k;
 const n=shapeOf(k);if(n&&n.mi>=0&&SK[k].mods[n.mi])trApplyMod(s,SK[k].mods[n.mi]);
 const B=P.B||{};if(B.tcnt&&(s.k==='multi'||s.k==='chain'))s.cnt=(s.cnt||1)+B.tcnt;if(!NODMG.includes(s.k)||s.k==='summon'){if(B['tsk%'])s.mul*=1+B['tsk%']/100;if(B['aoe%']&&TRAOE.has(s.k))s.mul*=1+B['aoe%']/100;if(B['single%']&&TRSGL.has(s.k))s.mul*=1+B['single%']/100}
 if(B.tcdA)s.cd+=B.tcdA;if(B['tcdr%'])s.cd=Math.max(.5,s.cd*(1-B['tcdr%']/100));return s};
/* ---------- cast: shapes ---------- */
let TRGG=1;const _ggPreTR=ggPre;ggPre=function(){const r=_ggPreTR.apply(this,arguments);TRGG=r;return r};
const trAng=t=>t?Math.atan2(t.y-P.y,t.x-P.x):(P.face>0?-Math.PI/4:Math.PI*3/4);
const trPals=()=>allies.filter(a=>!a.down&&!a.out&&a.hp>0);
const trNearPal=(x,y,r=8)=>trPals().filter(a=>Math.hypot(a.x-x,a.y-y)<r).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
const trHealA=(a,f)=>{const v=Math.round(a.mhp*f);if(v>0){a.hp=Math.min(a.mhp,a.hp+v);txt(a,'+'+v,'#8dff9a')}};
function trLine(s,a,mul,o){const x2=P.x+Math.cos(a)*s.len,y2=P.y+Math.sin(a)*s.len;G.fx.push({k:'beam',x:P.x,y:P.y,x2,y2,w:s.w,l:.3,col:EL[s.el||'neutral'].c});for(const m of mons)if(!m.dead&&segD(m.x,m.y,P.x,P.y,x2,y2)<=s.w/2+m.sc*.3){pDmg(m,mul,o);if(s.knock)knock(m,P.x,P.y)}if(s.big){G.shake=.3;G.hs=.05}}
function trReap(k,s,t,mul,o,mode){let ts=inR(P.x,P.y,6).sort((a,b)=>a.hp/a.mhp-b.hp/b.mhp).slice(0,s.cnt);if(mode==='reap1'){const h=inR(P.x,P.y,6).sort((a,b)=>(b.boss?1e12:0)+b.hp-(a.boss?1e12:0)-a.hp)[0];ts=h?[h]:[];mul*=1+.4*trF()}let extra=0;
 const one=(m,i)=>later(i*.14,()=>{if(m.dead||!losOk(P,m))return;const ox0=P.x,oy0=P.y;P.x=m.x-.5;P.y=m.y-.5;if(blocked(P.x,P.y)){P.x=ox0;P.y=oy0}G.fx.push({k:'ln',x:ox0,y:oy0,x2:P.x,y2:P.y,l:.2,col:'#c49bff'});pDmg(m,mul*(m.hp<m.mhp*.3?2:1),{...o,crit:.3});G.fx.push({k:'sl',x:ix(m.x,m.y),y:iy(m.x,m.y)-6,l:.16,face:P.face});
  if(mode==='reapheal'){healP(.02);const a=trNearPal(P.x,P.y);if(a)trHealA(a,.02)}
  if(mode==='refund'&&(m.dead||m.hp<=0)&&extra<3){const n=inR(P.x,P.y,6).filter(q=>q!==m).sort((a,b)=>a.hp/a.mhp-b.hp/b.mhp)[0];if(n){extra++;txt(P,'เกี่ยวต่อ!','#c49bff');one(n,1)}}});
 ts.forEach(one)}
const TRREP={
 cone:(k,s,t,mul,o)=>{coneHit({...s,r:s.r+.5,arc:110},t,mul*(1+.5*trF()),o);if(s.heal)healP(s.heal);burst(P,EL[s.el||'neutral'].c,14)},
 fan:(k,s,t,mul,o)=>{const a=trAng(t);for(const d of[-.38,0,.38])trLine(s,a+d,mul*(1+.8*trF())/3,o)},
 pillarL:(k,s,t,mul,o)=>{const c=t||P;aoe(c.x,c.y,1.2,mul*(1+.6*trF()),{...o,big:1});G.fx.push({k:'pil',x:ix(c.x,c.y),y:iy(c.x,c.y),l:1});burst(c,'#c9a26b',16);G.shake=.35},
 home:(k,s,t,mul,o)=>{const n=s.cnt||3,pm=n*.7>1?(1+(n*.7-1)*trF())/n:.7;for(let i=0;i<n;i++)later(i*.07,()=>fire(t&&!t.dead?t:nearest(8),s,mul*pm))},
 fork:(k,s,t,mul,o)=>{const hit=new Set([t]),ev=[];let F=[{c:t,p:{x:P.x,y:P.y}}];for(let i=0;i<s.cnt+1&&F.length;i++){const nf=[];for(const f of F){ev.push([i,f.c,f.p]);const nx=mons.filter(m=>!m.dead&&!hit.has(m)&&dist(m,f.c)<3.5).sort((a,b)=>dist(a,f.c)-dist(b,f.c)).slice(0,i===1?2:1);for(const n of nx){hit.add(n);nf.push({c:n,p:{x:f.c.x,y:f.c.y}})}}F=nf}
  ev.forEach(([i,c,p])=>later(i*.13,()=>{if(c.dead)return;G.fx.push({k:'ln',x:p.x,y:p.y,x2:c.x,y2:c.y,l:.18,col:EL[s.el||'wind'].c});pDmg(c,mul*(i?.85*trF():1),o)}))},
 onepoint:(k,s,t,mul,o)=>{const c0=t||P;for(let i=0;i<s.cnt;i++)later(i*.14,()=>{const c=t&&!t.dead?t:c0,x=c.x,y=c.y;G.fx.push({k:'met',x,y,l:.35,m:.35});later(.3,()=>{aoe(x,y,s.r*.8,s.cnt>1?mul*(1+(s.cnt-1)*trF())/s.cnt:mul,{...o});G.shake=.2})})},
 metline:(k,s,t,mul,o)=>{const a=trAng(t),L=t?Math.max(3,dist(P,t)+1.5):6,x0=P.x,y0=P.y;for(let i=0;i<s.cnt;i++)later(i*.1,()=>{const f=(i+1)/s.cnt,x=x0+Math.cos(a)*L*f,y=y0+Math.sin(a)*L*f;G.fx.push({k:'met',x,y,l:.3,m:.3});later(.25,()=>{aoe(x,y,s.r,mul,{...o})})})},
 swap:{ok:(k,s,t)=>!!trPals().filter(a=>dist(a,P)<10).length,f:(k,s,t,mul,o)=>{const a=trPals().filter(a=>dist(a,P)<10).sort((p,q)=>p.hp/p.mhp-q.hp/q.mhp)[0],ox=P.x,oy=P.y;P.x=a.x;P.y=a.y;a.x=ox;a.y=oy;G.fx.push({k:'ln',x:ox,y:oy,x2:P.x,y2:P.y,l:.2,col:'#c49bff'});
  for(const m of inR(P.x,P.y,3)){m.st='chase';m.taunt=3}ring(P.x,P.y,3,'#ff8a5c');txt(P,'สลับที่!','#c49bff');aoe(P.x,P.y,Math.max(1.4,s.r||1.2),mul,{...o,crit:.25})}},
 reap1:(k,s,t,mul,o)=>trReap(k,s,t,mul,o,'reap1'),refund:(k,s,t,mul,o)=>trReap(k,s,t,mul,o,'refund'),reapheal:(k,s,t,mul,o)=>trReap(k,s,t,mul,o,'reapheal')};
const TRPRE={follow:s=>{s.r=1.5},lance:s=>{s.w*=.5},pillar:(s,t,n)=>{s.r=.9;s.mul*=n&&TRPILLAR[n.id]!=null?TRPILLAR[n.id]:1.6},bigsum:s=>{const n=s.cnt||1;s.mul*=n>1?n*1.2:1.8;s.cnt=1;s.r*=.7},
 pull:s=>{for(const m of inR(P.x,P.y,(s.r||2)+1.5))if(!m.boss)pullTo(m,P.x,P.y,1)}};
const TRTRL=[],TRHZ=[],TRRG=[],TREXT=[];
function trPost(n,k,s,t,mul,o,z0,q0,hp0){const sh=n.s,nz=G.zones.slice(z0).filter(z=>z.k===k),nq=G.totems.slice(q0);
 if(sh==='follow'){if(t&&!t.dead)for(const z of nz)z.f=t}
 else if(sh==='followme'){for(const z of nz)z.f=P}
 else if(sh==='expand'){for(const z of nz){z.r0=z.r;z.n0=z.n;z.grow=.5}}
 else if(sh==='lance'){const a=trAng(t),x2=P.x+Math.cos(a)*s.len,y2=P.y+Math.sin(a)*s.len,f=mons.filter(m=>!m.dead&&segD(m.x,m.y,P.x,P.y,x2,y2)<=s.w/2+m.sc*.3).sort((p,q)=>dist(p,P)-dist(q,P))[0];if(f)later(.12,()=>{if(!f.dead){pDmg(f,mul*(TRLANCE2[n.id]!=null?TRLANCE2[n.id]:1)*trF(),o);burst(f,EL[s.el||'neutral'].c,8)}})}
 else if(sh==='splash')P.trSpl=G.t+8;
 else if(sh==='palhalf'){const b=s.buff||{},v=Math.min(.3,((b.atk||0)+(b.matk||0)+(b.aspd||0)+(b.crit||0)*.5)/2);for(const a of trPals()){a.tbH=G.t+(s.dur||8);a.tbHv=v;burst(a,'#fff3a0',6)}}
 else if(sh==='trail'||sh==='crack'||sh==='windtrail'){const a=trAng(t),L=s.len||6;TRTRL.push({x:P.x,y:P.y,x2:P.x+Math.cos(a)*L,y2:P.y+Math.sin(a)*L,w:Math.max(1,s.w||1),t:G.t+3,tt:0,col:sh==='crack'?'#c9874a':sh==='windtrail'?'#bfffe8':'#fff3a0'})}
 else if(sh==='explode'){for(const q of nq){q.trEx=1;TREXT.push(q)}}
 else if(sh==='taunt'){for(const q of nq){for(const m of inR(q.x,q.y,3))if(!m.boss){m.root=Math.max(m.root||0,2);m.st='chase'}ring(q.x,q.y,3,'#ff8a5c')}}
 else if(sh==='twice'){const c=t||P,x=c.x,y=c.y,r=(s.r||2)+1;later(.45,()=>{aoe(x,y,r,mul*.5*trF(),{...o});ring(x,y,r,'#ffd166')})}
 else if(sh==='healzone'){const c=t||P;TRHZ.push({x:c.x,y:c.y,r:2,t:G.t+4,tt:0})}
 else if(sh==='cleanse'){P.slow=0;for(const a of trPals()){a.invT=Math.max(a.invT||0,G.t+1.5);a.slow=0;burst(a,'#e8fff0',8)}}
 else if(sh==='shieldpal'){for(const a of trPals()){a.shd=Math.min(a.mhp*.5,(a.shd||0)+a.mhp*.05);burst(a,'#9fd8ff',6)}}
 else if(sh==='backstab'){if(t)later(.15,()=>{if(!t.dead){pDmg(t,mul*.5*trF(),o);G.fx.push({k:'sl',x:ix(t.x,t.y),y:iy(t.x,t.y)-6,l:.16,face:-P.face})}})}
 else if(sh==='overheal'){const want=P.mhp*(s.heal||0)*(s.lvm||1),got=Math.max(0,P.hp-hp0),over=Math.max(0,want-got);if(over>0&&want>0){const f=Math.min(1,over/want);G.zones.push({x:P.x,y:P.y,f:P,r:2,n:6,iv:.5,tt:0,mul:.3*(s.lvm||1)*f*trF(),o:{magic:1,el:'holy',sk:k},col:'#fff3a0',k:'trAura'})}}
 else if(sh==='burst'){later(s.dur||8,()=>{if(P&&!P.dead){aoe(P.x,P.y,3,1.5*(s.lvm||1)*trF(),{magic:1,el:'holy',sk:k,big:1});G.fx.push({k:'pil',x:ix(P.x,P.y),y:iy(P.x,P.y),l:.8})}})}
 else if(sh==='smite'){const m=nearest(8);if(m){pDmg(m,1.2*(s.lvm||1)*trF(),{magic:1,el:'holy',sk:k});G.fx.push({k:'ln',x:P.x,y:P.y,x2:m.x,y2:m.y,l:.25,col:'#fff3a0'});burst(m,'#fff3a0',10)}}
 else if(sh==='healring'){TRRG.push({x:P.x,y:P.y,r:0,max:7,v:Math.min(.5,(s.heal||.3)*.5),hit:new Set(),tt:0})}}
const _castTR=cast;cast=function(k,s,t){const n=shapeOf(k);if(!n)return _castTR.apply(this,arguments);
 try{const m0=s.mul==null?1:s.mul;if(TRPRE[n.s])TRPRE[n.s](s,t,n);if(TRMUL[n.id])s.mul*=TRMUL[n.id];if(typeof trF==="function"&&s.mul!=null&&m0>0){const r=s.mul/m0;if(r>1)s.mul=m0*(1+(r-1)*trF())}}catch(e){console.error(e)}
 let rp=TRREP[n.s];if(rp&&typeof rp==='object')rp=rp.ok(k,s,t)?rp.f:null;
 const z0=G.zones.length,q0=G.totems.length,hp0=P.hp;let r;
 if(rp){r=_castTR.call(this,k,{...s,k:'_tr'},t);const o={magic:s.magic,el:s.el,big:s.big,sk:k},mul=s.mul*(P.chgM||1)*TRGG*(s.exec&&t&&t.hp<t.mhp*.3?2:1);try{rp(k,s,t,mul,o)}catch(e){console.error(e)}}
 else{r=_castTR.apply(this,arguments);try{trPost(n,k,s,t,s.mul*(P.chgM||1)*TRGG,{magic:s.magic,el:s.el,big:s.big,sk:k},z0,q0,hp0)}catch(e){console.error(e)}}return r};
/* fire(): same as before, plus the tree skill key so per-hit shapes and row bonuses can see it */
fire=function(t,s,mul){if(!t||t.dead)return;const k=s._k,n=k?shapeOf(k):null,p=s.proj||JOB[P.job].proj,oo={magic:s.magic,el:s.el,tsk:k};const hit=()=>{const x=pDmg(t,mul,oo);if(s.splash)for(const m of inR(t.x,t.y,s.splash))if(m!==t)pDmg(m,mul*.3,oo);if(s.splash)ring(t.x,t.y,s.splash,'#ffb3ff');if(s.knock)knock(t,P.x,P.y);if(s.slow)t.slow=Math.max(t.slow||0,s.slow);if(s.drain)healP(0,x*s.drain);if(s.gold)for(let i=0;i<s.gold;i++){const L=MT[t.t].lv;dropAt(t,'gold',Math.max(1,Math.round(ri(2,5)*L*(1+(P.B['gold%']||0)/100)*(L>=30?GOLD_HI:1))))}
  if(n&&n.s==='pierce'){const a=Math.atan2(t.y-P.y,t.x-P.x),x2=t.x+Math.cos(a)*3,y2=t.y+Math.sin(a)*3,q=mons.filter(m=>!m.dead&&m!==t&&segD(m.x,m.y,t.x,t.y,x2,y2)<=.6+m.sc*.3).sort((u,v)=>dist(u,t)-dist(v,t))[0];if(q){pDmg(q,mul*trF(),oo);G.fx.push({k:'ln',x:t.x,y:t.y,x2:q.x,y2:q.y,l:.15,col:EL[s.el||'neutral'].c})}}
  if(n&&n.s==='splash12'){for(const m of inR(t.x,t.y,1.2))if(m!==t)pDmg(m,mul*.4*trF(),oo);ring(t.x,t.y,1.2,'#c49bff')}};
 if(p&&(s.magic||s.proj||JOB[P.job].proj))shoot(P,t,p,hit);else{hit();G.fx.push({k:'sl',x:ix(t.x,t.y),y:iy(t.x,t.y)-6,l:.16,face:P.face})}};
/* ---------- damage hooks ---------- */
const _pDmgTR=pDmg;pDmg=function(t,mult,o={}){if(!t||t.dead||!P)return _pDmgTR.apply(this,arguments);const B=P.B||{},sk=o.sk||o.tsk;let f=1;
 if(B['exec%']&&t.hp<t.mhp*.3)f+=B['exec%']/100;if(!t.boss&&B['nonBoss%'])f+=B['nonBoss%']/100;if(sk&&!t.boss&&B['nbSk%'])f+=B['nbSk%']/100;
 const r=_pDmgTR.call(this,t,mult*f,o);
 try{if(r>0){const n=sk&&shapeOf(sk);if(n){if(n.s==='mark')t.palMk=G.t+4;else if(n.s==='palboost'){for(const a of trPals())if(dist(a,t)<3)a.tbP=G.t+4}else if(n.s==='hopheal'){const a=trNearPal(t.x,t.y,10);if(a)trHealA(a,.01)}}
  if(P.trSpl>G.t&&!o.trx&&(o.basic||sk)){P.trSpl=0;for(const m of inR(t.x,t.y,1.5))if(m!==t)_pDmgTR(m,mult*.5*trF(),{...o,trx:1});ring(t.x,t.y,1.5,'#ffd166')}
  if(B.aoeSlow&&sk&&SK[sk]&&TRAOE.has(SK[sk].k)&&!t.boss)t.slow=Math.max(t.slow||0,1.5);
  if(B.killSp&&(t.dead||t.hp<=0)&&!t.trKs){t.trKs=1;P.sp=Math.min(P.msp,P.sp+P.msp*B.killSp/100)}}}catch(e){}
 return r};
const _hurtTR=hurt;hurt=function(m,x,o={}){if(P&&o&&o.src&&!o.src.startsWith('__')){const a=allies.find(q=>q.name===o.src);if(a){const B=P.B||{};let f=1+(B['palDmg%']||0)/100+(a.tbP>G.t?.05:0)+(a.tbT>G.t?.1:0)+(a.tbH>G.t?a.tbHv||0:0)+(a.pbT>G.t?.25:0);if(m.palMk>G.t)f*=1.08;x=Math.max(1,Math.round(x*f))}}return _hurtTR.call(this,m,x,o)};
const _palStatTR=palStat;palStat=function(a){const r=_palStatTR.apply(this,arguments);const v=P&&P.B&&P.B['palHp%'];if(v)a.mhp=Math.round(a.mhp*(1+v/100));return r};
const _deriveTR=derive;derive=function(){const r=_deriveTR.apply(this,arguments);try{const v=(P.B&&P.B['palHp%'])||0;if(v!==P._phv){P._phv=v;for(const a of allies)if(a.pal)a.lv=-1}}catch(e){}return r};
/* ---------- per-frame: trails, heal zones, heal rings, exploding summons, growing zones, pal shield / HoT ---------- */
const _setTickTR=setTick;setTick=function(dt){_setTickTR.apply(this,arguments);if(!P)return;try{
 for(let i=TRTRL.length-1;i>=0;i--){const q=TRTRL[i];if(q.t<G.t){TRTRL.splice(i,1);continue}q.tt-=dt;if(q.tt<=0){q.tt=.2;G.fx.push({k:'ln',x:q.x,y:q.y,x2:q.x2,y2:q.y2,l:.25,col:q.col})}for(const a of trPals())if(segD(a.x,a.y,q.x,q.y,q.x2,q.y2)<=q.w/2+.4)a.tbT=G.t+.5}
 for(let i=TRHZ.length-1;i>=0;i--){const q=TRHZ[i];if(q.t<G.t){TRHZ.splice(i,1);continue}q.tt-=dt;if(q.tt<=0){q.tt=.5;ring(q.x,q.y,q.r,'#8dff9a');for(const a of trPals())if(Math.hypot(a.x-q.x,a.y-q.y)<=q.r)a.hp=Math.min(a.mhp,a.hp+a.mhp*.005)}}
 for(let i=TRRG.length-1;i>=0;i--){const q=TRRG[i];q.r+=8*dt;q.tt-=dt;if(q.tt<=0){q.tt=.12;ring(q.x,q.y,q.r,'#fff3a0')}for(const a of trPals())if(!q.hit.has(a)&&Math.hypot(a.x-q.x,a.y-q.y)<=q.r){q.hit.add(a);trHealA(a,q.v)}if(q.r>=q.max)TRRG.splice(i,1)}
 for(let i=TREXT.length-1;i>=0;i--){const q=TREXT[i];if(q.t>0)continue;TREXT.splice(i,1);aoe(q.x,q.y,2,(q.mul||1)*2*trF(),{...(q.o||{})});burst(q,'#ffd166',12);G.shake=Math.max(G.shake,.15)}
 for(const z of G.zones)if(z.grow&&z.n0!=null)z.r=z.r0+z.grow*(z.n0-z.n);
 const B=P.B||{};for(const a of allies){if(a.down||a.hp<=0){a.lhp=0;a.hot=null;continue}if((B.palShd||B.palHot)&&a.lhp>0&&a.hp>a.lhp){const d=a.hp-a.lhp;a.hp=a.lhp;if(B.palShd)a.shd=Math.min(a.mhp*.5,(a.shd||0)+d*1.2);else a.hot={v:d*1.3/3,t:3}}
  if(a.hot){const s=Math.min(dt,a.hot.t);a.hp=Math.min(a.mhp,a.hp+a.hot.v*s);a.hot.t-=dt;if(a.hot.t<=0)a.hot=null}a.lhp=a.hp}}catch(e){console.error(e)}};
/* ---------- presets: 2, 3rd at Lv160, free swap in town ---------- */
const TRP_LV3=160;
function trpN(){return P.lv>=TRP_LV3?3:2}
function trpInit(){if(!P.trp||!Array.isArray(P.trp.s))P.trp={c:0,s:[]};while(P.trp.s.length<3)P.trp.s.push({tr:{},bar:null});return P.trp}
function trpSwap(n){const p=trpInit();if(n===p.c||n<0||n>=trpN())return;if(MAP!=='town'){log('สลับชุดต้นสกิลได้ในเมืองเท่านั้น');return}
 p.s[p.c]={tr:Object.assign({},P.tr||{}),bar:P.bar?P.bar.slice():null};const d=p.s[n]||{tr:{}},pth=treePath(),ok=pth?new Set([0,1,2].flatMap(i=>brIds(pth,i))):new Set();
 const tr={};for(const id in d.tr||{})if(ok.has(id))tr[id]=d.tr[id];const sk=spSpent()-trSpent(),tot=Object.values(tr).reduce((a,b)=>a+b,0);P.tr=tot+sk<=spEarned()?tr:{};if(!tot||P.tr!==tr)P.bar=P.bar?P.bar.map(k=>k&&TSK[k]?null:k):null;else P.bar=d.bar?d.bar.slice():P.bar;
 if(tot&&P.tr!==tr)log('ชุด '+(n+1)+' ใช้แต้มเกินที่มี เลยเริ่มชุดนี้ใหม่ว่าง ๆ');p.c=n;derive();buildSkills();log('เปลี่ยนเป็นชุดต้นสกิล '+(n+1)+' แล้ว')}
/* ---------- migration: one-time full SP refund into the new tree ---------- */
function trMigrate(){if(!P||(P.trv|0)>=TRV)return;const had=(P.trv|0)<2?(P.tr&&Object.keys(P.tr).length>0):trRowSpent()>TR_ROWCAP;if(had){spClear();P.trFree=1;spRecalc();P.trMig=1}P.trv=TRV}
const _initPTR=initP;initP=function(){const r=_initPTR.apply(this,arguments);try{trMigrate();trpInit();derive();if(P.trMig){P.trMig=0;later(3,()=>{banner('ต้นสกิลใหม่: คืนแต้ม SP ทั้งหมดแล้ว',3);log('ต้นสกิลแบบใหม่ (บอส / ฝูง / ทีม) · คืนแต้มให้ฟรี '+P.spt+' แต้ม · แบบเสริมของสกิลบางตัวย้ายไปอยู่ในต้นสกิล')})}}catch(e){console.error(e)}return r};
/* ---------- skill page: absorbed mods leave the picker ---------- */
const _skActTR=skActCard;skActCard=function(k){let h=_skActTR.apply(this,arguments);const pth=P&&treePath(),ab=pth&&TRABS[pth]&&TRABS[pth][k];if(!ab)return h;
 for(const mi of ab)h=h.replace(new RegExp('<button data-a="mod:'+k+':'+(mi+1)+'"[^>]*>[^<]*</button>'),'');const nm=[...ab].map(mi=>SK[k].mods[mi]&&SK[k].mods[mi].n).filter(Boolean).join(', ');
 const n=shapeOf(k);return h.replace('<div class="mods">','<div class="small" style="color:#7a5a9a">🌳 '+esc(nm)+' ย้ายไปอยู่ในต้นสกิลแล้ว'+(n?' (ลงแล้ว: '+esc(TRSHT[n.s]||'')+')':'')+'</div><div class="mods">')};
/* ---------- tree panel ---------- */
(function(){const st=document.createElement('style');st.textContent='.trt{font-size:11px;font-weight:bold;opacity:.8;margin:4px 0 0;border-top:1px dotted rgba(255,255,255,.25);padding-top:3px}.trk{display:grid;grid-template-columns:1fr 1fr;gap:4px}.trk .trn{font-size:12px}.trty{display:inline-block;border-radius:4px;padding:0 5px;font-size:11px;color:#222;margin-left:4px}.trn.sc{border-style:dashed}.trn.xl{opacity:.45}.trps{display:flex;gap:4px;flex-wrap:wrap;align-items:center;margin:0 0 6px}.trps button.cur{outline:2px solid #ffd84a}';document.head.appendChild(st)})();
treeHTML=function(){const pth=treePath(),tp=treePts(P.lv);if(!pth||jobT()<2){const ln=JOB[P.job].line,ps=Object.keys(TREE).filter(q=>JOB[q].line===ln||(!ln));return`<p class="small">ต้นสกิลปลดเมื่อเปลี่ยนอาชีพขั้น 2 (Lv 15) แต่ละทางมี 3 แนว: บอส / ฝูง / ทีม ลงแต้มเลือกบิลด์เอง ตอนนี้สะสมแต้มไว้แล้ว <b>${tp}</b> แต้ม</p>`+ps.map(q=>`<div class="li"><div><b>${esc(JOB[q].n)}</b> <span class="small">${TREE[q].b.map((b,i)=>esc(b.n)+(TRTY[q]?' ('+TRTN[TRTY[q][i]]+')':'')).join(' · ')}</span></div></div>`).join('')}
 const T=TREE[pth],left=trLeft(),jt=jobT(),p=trpInit(),N=trpN(),town=MAP==='town';
 let h=`<p class="small" style="margin:0 0 6px">แต้ม SP เหลือ <b>${left}</b> (ใช้ร่วมกับหน้าสกิล) · ต้นสกิลลงได้ ${trSpent()}/${trCap()>=999?'ไม่จำกัด':trCap()} · ทุกช่อง 1 ระดับ = 1 แต้ม · แถวใหม่ปลดตามขั้นอาชีพ · ช่องปลาย ★ ขั้น 3 ต้องลงแนวนั้น ${TR_CAPREQ} แต้ม ถือได้ ${TR_CAPN} แนว · ช่อง ⟳ ที่เปลี่ยนสกิลเดียวกันเลือกได้อันเดียว</p>`;
 h+=`<div class="trps"><span class="small">ชุดต้นสกิล:</span>${[0,1,2].map(i=>i<N?`<button data-a="trps:${i}" class="${p.c===i?'cur':''}" ${!town&&p.c!==i?'disabled':''}>ชุด ${i+1}</button>`:`<button disabled>ชุด ${i+1} (Lv ${TRP_LV3})</button>`).join('')}<span class="small">${town?'สลับฟรีในเมือง':'สลับได้ในเมือง'}</span></div>`;
 h+=`<div class="bt" style="margin:0 0 6px"><button data-a="trauto:boss" ${left<1?"disabled":""}>อัตโนมัติ: บอส</button><button data-a="trauto:farm" ${left<1?"disabled":""}>อัตโนมัติ: ฟาร์ม</button>${spResetBtn()}</div><div class="trg">`;
 T.b.forEach((br,i)=>{const sp=brSpent(pth,i),ty=TRTY[pth][i],px=T.px+(i+1),[a1,a2]=Object.keys(br.a);
  const node=(id,body,cls='')=>{const r=trR(id),mx=nodeMax(id),tier=nodeTier(id),req=nodeReq(id),lk=trLock(id);let why='';
   if(jt<tier)why='ปลดที่อาชีพขั้น '+tier;else if(lk&&!r)why='🔒 เลือก '+(trNodeK(lk)?'⟳ อีกช่อง':'อีกแบบ')+' ไปแล้ว';else if(sp<req&&!r)why='ต้องลงแนวนี้ '+req+' แต้ม';else if(/c$/.test(id)&&!r&&capsHeld(pth)>=TR_CAPN)why='ถือช่องปลายครบ '+TR_CAPN+' แนวแล้ว';
   return`<div class="trn ${cls} ${r?'on':''} ${why?'lk':''} ${lk&&!r?'xl':''}">${body}<div class="trf"><span class="small">${why||'ระดับ '+r+'/'+mx}</span><button data-a="trup:${id}" ${canUp(id)?'':'disabled'} aria-label="อัป">+</button></div></div>`};
  const sc=T2=>{const id=px+'s'+T2,n=trNodeK(id);if(!n)return'';const md=n.mi>=0&&SK[n.k].mods[n.mi];const hv=TRHALF.has(id)?(n.s==='pillar'?'หดเป็นเสาเล็ก 1 ช่อง ตีจุดเดียว':n.s==='lance'?'ลำแคบลงครึ่งหนึ่ง แต่เป้าแรกโดนซ้ำอีกครั้ง '+Math.round((TRLANCE2[id]||.5)*100)+'%':null):null;return node(id,`<b>⟳ ${esc(SK[n.k].n)}</b><div class="small">${esc(hv||TRSHT[n.s]||'')}${md?' · รวมแบบเสริม "'+esc(md.n)+'" ('+esc(md.d)+')':''}</div>`,'sc')};
  const row=T2=>{const R=trRow(pth,ty,T2);return sc(T2)+node(px+'p'+T2,`<b>ติดตัว: ${esc(R.p.n)}</b><div class="small">${esc(R.p.d)} ต่อระดับ</div>`)+`<div class="trk">`+['a','b'].map(c=>node(px+'k'+T2+c,`<b>${c==='a'?'ก':'ข'}: ${esc(R[c].n)}</b><div class="small">${esc(R[c].d)}</div>`)).join('')+`</div>`};
  h+=`<div class="trc"><div class="trh"><b>${esc(br.n)}<span class="trty" style="background:${TRTC[ty]}">${TRTN[ty]}</span></b><span class="small">${LANG==='en'?'':esc(br.en)+' · '}ลงแล้ว ${sp}</span></div>`
   +`<div class="trt">ขั้น 2</div>`+[a1,a2].map(k=>node(k,`<b>${esc(SK[k].n)}</b><div class="small">${skLine(k,trR(k))}</div>`)).join('')+row(2)
   +`<div class="trt">ขั้น 3</div>`+row(3)+node(px+'c',`<b>★ ${esc(br.c.n)}</b><div class="small">เปลี่ยนการเล่น: ${esc(br.c.d)}</div>`,'cap')
   +`<div class="trt">ขั้น 4</div>`+row(4)+`<div class="trt">ขั้น 5</div><div class="small" style="opacity:.6">แถวขั้น 5 และช่องปลาย ★ ขั้น 5 มาพร้อมอาชีพขั้น 5</div></div>`});return h+`</div>`};
// GD interim Lv200 rule: T2–T4 row nodes (everything but the old a/b actives) capped at TR_ROWCAP; T5 rows will carry 160→200 growth
let TR_ROWCAP=12;
function trIsRow(id){return id.length>3&&!/^[ab]$/.test(id.slice(3))}
function trRowSpent(){let n=0;for(const k in P.tr||{})if(trIsRow(k))n+=P.tr[k]|0;return n}
{const _cuRC=canUp;canUp=function(id){if(trIsRow(id)&&trRowSpent()>=TR_ROWCAP)return false;return _cuRC(id)}}
{const _tsRC=trpSwap;trpSwap=function(n){const r=_tsRC.apply(this,arguments);try{if(trRowSpent()>TR_ROWCAP){spClear();spRecalc();log('ชุดต้นสกิลเกินเพดาน '+TR_ROWCAP+' แต้ม · คืนแต้มให้จัดใหม่')}}catch(e){console.error(e)}return r}}
{const _thRC=treeHTML;treeHTML=function(){const h=_thRC.apply(this,arguments);if(!treePath()||jobT()<2)return h;const u=trRowSpent();return`<p class="small" style="margin:0 0 4px">แต้มต้นสกิล <b>${u}/${TR_ROWCAP}</b> (ขั้น 5 เปิดแถวใหม่) · แต้มเกินเพดานใช้กับหน้าสกิลได้</p>`+h}}
