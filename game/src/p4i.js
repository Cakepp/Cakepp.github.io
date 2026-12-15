/* ---------- skill tree: 3 branches per tier-2 path (v3.64) ---------- */
/* node ids: <pfx><branch 1-3><a|b|p|c>. a/b = actives (rank 1-10), p = passive (1-3), c = capstone (1) */
const TR_MAXA=10,TR_MAXP=3,TR_REQB=2,TR_REQP=6,TR_REQC=18,TR_FREE=40;
const TREE={
 lumen:{px:'lu',b:[
  {n:'ป้อมปราการ',en:'Bulwark',a:{lu1a:{n:'กำแพงแสง',sp:16,cd:6,k:'line',m:2.2,len:5,w:1.6,knock:1,el:'holy'},lu1b:{n:'ปราการยืนหยัด',sp:14,cd:16,k:'taunt',r:3,dur:8,buff:{def:.25,noKnock:1}}},
   p:{n:'ใจป้อม',b:{'def%':5}},c:{n:'ป้อมแสง',d:'เขตแสงลดดาเมจที่รับ 30% (จาก 20%) และดึงมอนในเขตเข้าหากลาง'}},
  {n:'รุ่งอรุณ',en:'Daybreak',a:{lu2a:{n:'สนามอรุณ',sp:18,cd:9,k:'dot',m:.45,r:2.4,ticks:8,el:'holy',hl:.01},lu2b:{n:'แสงโอบ',sp:16,cd:12,k:'heal',heal:.18,hot:.02}},
   p:{n:'ไออุ่นรุ่งเช้า',b:{'healRcv%':6}},c:{n:'อรุณตามตัว',d:'เขตแสงฮีล 2%/วิ และเดินตามตัวเรา'}},
  {n:'ดาบแสง',en:'Radiant Blade',a:{lu3a:{n:'พุ่งแสง',sp:14,cd:5,k:'dash',m:2.6,r:1.3,el:'holy'},lu3b:{n:'คำตัดสินแสง',sp:20,cd:9,k:'hit',m:4.2,el:'holy',big:1}},
   p:{n:'คมแสง',b:{'skill%':1.5}},c:{n:'แสงปะทุ',d:'ตีโดนในเขตแสงแล้วแสงระเบิดรอบเป้า (ทุก 1 วิ)'}}]},
 brute:{px:'br',b:[
  {n:'ชาร์จหนัก',en:'Heavy Charge',a:{br1a:{n:'ฟันกวาดพัด',sp:16,cd:5,k:'cone',m:2.6,r:2.6,arc:100,el:'earth'},br1b:{n:'ค้อนพิพากษา',sp:20,cd:10,k:'hit',m:4.6,el:'earth',knock:1,big:1}},
   p:{n:'กำลังดิบ',b:{'atk%':1.5}},c:{n:'ชาร์จสุดแรง',d:'ชาร์จได้สูงสุด 3 เท่า (จาก 2.5)'}},
  {n:'หมุนวน',en:'Whirlwind',a:{br2a:{n:'พายุดาบ',sp:18,cd:9,k:'dot',m:.55,r:1.8,ticks:7,self:1,el:'fire'},br2b:{n:'คำรามศึก',sp:14,cd:20,k:'buff',buff:{aspd:.25,atk:.1},dur:10}},
   p:{n:'เลือดนักรบ',b:{'aspd%':2}},c:{n:'หมุนเดินได้',d:'เดินได้ระหว่างชาร์จ ปล่อยแล้วหมุนฟันรอบตัว'}},
  {n:'แผ่นดินไหว',en:'Earthquake',a:{br3a:{n:'รอยแยกพสุธา',sp:16,cd:6,k:'line',m:2.5,len:7,w:1.2,el:'earth'},br3b:{n:'เหยียบสะเทือน',sp:14,cd:8,k:'aoeSelf',m:1.6,r:2.4,slow:2,el:'earth'}},
   p:{n:'หนักแน่น',b:{'critD%':3}},c:{n:'พื้นแยก',d:'ปล่อยชาร์จแล้วทิ้งรอยแยกลุกไฟ 3 วิ'}}]},
 warlock:{px:'wl',b:[
  {n:'ลามไว',en:'Wildfire Hex',a:{wl1a:{n:'หมอกสาปลาม',sp:16,cd:8,k:'dot',m:.42,r:2.6,ticks:9,magic:1,el:'dark'},wl1b:{n:'ระเบิดสาป',sp:18,cd:7,k:'aoeTarget',m:2.4,r:2,magic:1,el:'dark'}},
   p:{n:'นิ้วสาป',b:{'matk%':1.5}},c:{n:'ลามสองทาง',d:'คำสาปกระโดดไป 2 ตัวเมื่อมอนตาย'}},
  {n:'สาปลึก',en:'Deep Curse',a:{wl2a:{n:'เข็มเงา',sp:14,cd:5,k:'line',m:2.6,len:8,w:.7,magic:1,el:'dark'},wl2b:{n:'ตราสาปซ้อน',sp:14,cd:6,k:'hit',m:2.8,magic:1,el:'dark',curse:2}},
   p:{n:'ความมืดลึก',b:{'skill%':1.5}},c:{n:'สาปแปดชั้น',d:'คำสาปซ้อนได้ 8 ชั้น ดาเมจต่อเนื่องแรงขึ้น 25%'}},
  {n:'ดูดวิญญาณ',en:'Soul Siphon',a:{wl3a:{n:'มือเงาฉุด',sp:18,cd:12,k:'summon',m:1.1,r:2.4,dur:8,magic:1,el:'dark',pull:1},wl3b:{n:'จูบวิญญาณ',sp:12,cd:5,k:'hit',m:2.4,magic:1,el:'dark',drain:.25}},
   p:{n:'กระหายชีวิต',b:{lifesteal:1}},c:{n:'สาปเลี้ยงชีพ',d:'ดาเมจจากคำสาปฮีลเรา 10%'}}]},
 starmage:{px:'st',b:[
  {n:'กลุ่มดาว',en:'Constellation',a:{st1a:{n:'สายใยดารา',sp:16,cd:5,k:'line',m:2.3,len:8,w:1,magic:1,el:'wind'},st1b:{n:'เรียกดาว',sp:12,cd:14,k:'buff',buff:{matk:.1},dur:8,stars:3}},
   p:{n:'ดาวนำทาง',b:{'matk%':1.5}},c:{n:'ฟ้าเต็มดาว',d:'ดาวโคจรสูงสุด 9 ดวง (จาก 6)'}},
  {n:'ดาวยักษ์',en:'Giant Star',a:{st2a:{n:'หลุมดึงดาว',sp:18,cd:9,k:'dot',m:.5,r:2.6,ticks:6,pull:1,magic:1,el:'water'},st2b:{n:'ดาวยักษ์ตก',sp:22,cd:10,k:'aoeTarget',m:3.6,r:2.4,magic:1,el:'fire',big:1,delay:.5}},
   p:{n:'แสงดาวแรงกล้า',b:{'critD%':3}},c:{n:'สามดาวยักษ์',d:'ดาวโคจรเหลือ 3 ดวง แต่แรง 3 เท่า'}},
  {n:'ดาวธาตุ',en:'Element Stars',a:{st3a:{n:'พัดดาวหลากสี',sp:16,cd:5,k:'cone',m:2.3,r:3,arc:90,magic:1,cyc:1},st3b:{n:'สลับขั้วธาตุ',sp:12,cd:16,k:'buff',buff:{matk:.15},dur:8}},
   p:{n:'ผลึกธาตุ',b:{'allDmg%':1}},c:{n:'ดาวติดธาตุ',d:'ดาวโคจรติดสถานะธาตุของสกิลที่สร้างมัน'}}]},
 gale:{px:'ga',b:[
  {n:'ลมกรด',en:'Razorwind',a:{ga1a:{n:'พัดศร',sp:14,cd:4,k:'cone',m:2,r:4.5,arc:70,el:'wind',proj:'arrow'},ga1b:{n:'ศรตัดลม',sp:18,cd:8,k:'hit',m:1.5,shots:3,el:'wind',proj:'arrow'}},
   p:{n:'นิ้วไว',b:{'aspd%':2}},c:{n:'แตกสามทาง',d:'ลูกศรตอนวิ่งแตก 3 ทาง (จาก 2)'}},
  {n:'เท้าไว',en:'Swiftfoot',a:{ga2a:{n:'ก้าวลม',sp:12,cd:5,k:'dash',m:2.2,r:1.2,el:'wind'},ga2b:{n:'ลมหนุน',sp:14,cd:18,k:'buff',buff:{move:.25,aspd:.15},dur:10}},
   p:{n:'ฝีเท้าลม',b:{'move%':3}},c:{n:'เท้าลม',d:'วิ่งเร็ว +10% คูลดาวน์กลิ้งหลบ −40% กลิ้งแล้วได้สมาธิ 2'}},
  {n:'ลมหมุน',en:'Gyre',a:{ga3a:{n:'วงลมวน',sp:16,cd:8,k:'dot',m:.5,r:2.2,ticks:6,pull:1,el:'wind'},ga3b:{n:'ลมย้อนกลับ',sp:14,cd:5,k:'line',m:1.6,len:6,w:1,twice:1,el:'water'}},
   p:{n:'ตาลม',b:{crit:1}},c:{n:'ศรวนกลับ',d:'ลูกศรวนกลับมาโดนซ้ำ 40%'}}]},
 sharp:{px:'sh',b:[
  {n:'นัดเดียวจอด',en:'One Shot',a:{sh1a:{n:'เหยี่ยวคู่ใจ',sp:16,cd:14,k:'summon',m:1.3,r:1.4,dur:10,el:'wind'},sh1b:{n:'ศรปลิดชีพ',sp:20,cd:10,k:'hit',m:4,exec:1,proj:'arrow',big:1}},
   p:{n:'นักล่าบอส',b:{'vsBoss%':4}},c:{n:'มาร์กสังหาร',d:'ล็อกเป้าแล้ว 3 นัดถัดไปใส่เป้านั้นคริแน่นอน แรงคริสูงขึ้น'}},
  {n:'ทะลุแถว',en:'Rowbreaker',a:{sh2a:{n:'ศรทะลวงแนว',sp:16,cd:5,k:'line',m:2.7,len:12,w:.9,el:'wind'},sh2b:{n:'ศรหนามตรึง',sp:12,cd:6,k:'hit',m:2.2,slow:2,proj:'arrow'}},
   p:{n:'ปลายศรคม',b:{'critD%':3}},c:{n:'ทะลุทั้งแนว',d:'สกิลยิงเป้าเดียวทะลุต่อเป็นเส้น 50%'}},
  {n:'ยิงรัว',en:'Rapid Fire',a:{sh3a:{n:'ระดมศร',sp:16,cd:5,k:'cone',m:2.2,r:5,arc:40,proj:'arrow'},sh3b:{n:'จังหวะนักล่า',sp:14,cd:20,k:'buff',buff:{aspd:.3},dur:10}},
   p:{n:'มือนิ่ง',b:{'aspd%':2}},c:{n:'ลูกที่สาม',d:'ลูกคริแน่นอนทุกลูกที่ 3 (จากลูกที่ 5)'}}]},
 twin:{px:'tw',b:[
  {n:'คลั่งเลือด',en:'Bloodrush',a:{tw1a:{n:'ฟันพัดเลือด',sp:14,cd:4,k:'cone',m:2.4,r:2,arc:120,el:'dark'},tw1b:{n:'ปลิดเลือด',sp:18,cd:8,k:'hit',m:3.8,el:'dark',big:1}},
   p:{n:'กระหายเลือด',b:{lifesteal:1}},c:{n:'คลั่งดูดเลือด',d:'ระหว่างคลั่งดูดเลือดเพิ่ม 0.5% ต่อชั้น'}},
  {n:'วาร์ปไม่หยุด',en:'Endless Step',a:{tw2a:{n:'เงาพริ้ว',sp:12,cd:4,k:'dash',m:2.6,r:1.2,el:'dark'},tw2b:{n:'ม่านเงา',sp:12,cd:18,k:'buff',buff:{dodge:.25,move:.15},dur:8,shareRoll:1}},
   p:{n:'ก้าวเงา',b:{'move%':3}},c:{n:'วาร์ปถี่',d:'วาร์ปฟันฟรีทุก 6 ชั้นคลั่ง (จาก 10)'}},
  {n:'พิษคู่',en:'Twin Venom',a:{tw3a:{n:'หมอกพิษ',sp:16,cd:9,k:'dot',m:.45,r:2,ticks:8,el:'dark'},tw3b:{n:'พิษปะทุ',sp:16,cd:7,k:'hit',m:3,splash:1.2,el:'dark'}},
   p:{n:'เขี้ยวพิษ',b:{crit:1}},c:{n:'ทุกคมมีพิษ',d:'ตีทุกครั้งติดพิษ (20% ของดาเมจใน 3 วิ)'}}]},
 thrower:{px:'th',b:[
  {n:'ตาข่ายกว้าง',en:'Wide Net',a:{th1a:{n:'ดาวขึงตาข่าย',sp:16,cd:9,k:'dot',m:.4,r:2.6,ticks:6,slow:2,el:'wind'},th1b:{n:'สลักดาว',sp:12,cd:6,k:'hit',m:2.6,slow:2.5,proj:'shur'}},
   p:{n:'มือปาแม่น',b:{'atk%':1.5}},c:{n:'ตาข่ายหกจุด',d:'วางกับดักได้ 6 อัน (จาก 4)'}},
  {n:'กับดักระเบิด',en:'Blast Trap',a:{th2a:{n:'ดาวเพลิงพัด',sp:16,cd:5,k:'cone',m:2.3,r:3.5,arc:80,el:'wind',proj:'shur'},th2b:{n:'ดาวระเบิดเวลา',sp:18,cd:8,k:'aoeTarget',m:3.2,r:2,el:'dark',delay:1,big:1}},
   p:{n:'ดินปืนดาว',b:{'critD%':3}},c:{n:'กับดักปะทุ',d:'กับดักหมดเวลาแล้วระเบิด'}},
  {n:'ดาวสะท้อน',en:'Ricochet',a:{th3a:{n:'ดาวพุ่งทะลุ',sp:14,cd:5,k:'line',m:2.5,len:8,w:.8,el:'dark'},th3b:{n:'ดาวเด้งสามจังหวะ',sp:14,cd:5,k:'chain',m:1.9,cnt:3,el:'wind'}},
   p:{n:'ข้อมือสะบัด',b:{crit:1}},c:{n:'เด้งสามตัว',d:'ดาวที่ปาธรรมดาเด้งต่อได้ 3 ตัว'}}]},
 priest:{px:'pr',b:[
  {n:'ระฆังพิทักษ์',en:'Guardian Bell',a:{pr1a:{n:'โดมแสง',sp:18,cd:14,k:'dot',m:.3,r:2.4,ticks:8,self:1,magic:1,el:'holy',hl:.015},pr1b:{n:'พรเกราะ',sp:14,cd:18,k:'buff',buff:{def:.3},dur:10}},
   p:{n:'ใจพิทักษ์',b:{'hp%':4}},c:{n:'ระฆังเกราะ',d:'ระฆังให้โล่หนาขึ้น 50% และอยู่ 8 วิ'}},
  {n:'ระฆังเร่ง',en:'Swift Bell',a:{pr2a:{n:'ภูตกระดิ่ง',sp:16,cd:14,k:'summon',m:1,r:2,dur:10,magic:1,el:'holy'},pr2b:{n:'พรเร่งฝีเท้า',sp:14,cd:18,k:'buff',buff:{aspd:.25},dur:10}},
   p:{n:'ใจเร็ว',b:{'aspd%':2}},c:{n:'ระฆังเร่ง',d:'ระฆังให้ทีมตีเร็ว +15% 6 วิ'}},
  {n:'แสงลงทัณฑ์',en:'Judgement',a:{pr3a:{n:'หอกแสง',sp:14,cd:5,k:'line',m:2.4,len:7,w:1,magic:1,el:'holy'},pr3b:{n:'ตราลงทัณฑ์',sp:16,cd:7,k:'hit',m:3.2,magic:1,el:'holy',gg:10}},
   p:{n:'ศรัทธาแรงกล้า',b:{'matk%':1.5}},c:{n:'แสงเติมศรัทธา',d:'ดาเมจแสงทุกครั้งได้ศรัทธา +3'}}]},
 shaman:{px:'sm',b:[
  {n:'ฝูงผีเสื้อ',en:'Swarm',a:{sm1a:{n:'ฝูงผีเสื้อวิญญาณ',sp:14,cd:10,k:'summon',m:.8,r:1.6,dur:8,magic:1,el:'water',cnt:3},sm1b:{n:'ผงปีกวิญญาณ',sp:12,cd:6,k:'aoeTarget',m:1.6,r:2,slow:2,magic:1,el:'water'}},
   p:{n:'สายใยวิญญาณ',b:{'matk%':1.5}},c:{n:'ฝูงห้าตัว',d:'วิญญาณเล็ก 5 ตัวแทน 3'}},
  {n:'โทเท็มยักษ์',en:'Great Totem',a:{sm2a:{n:'วงหินศักดิ์สิทธิ์',sp:16,cd:9,k:'dot',m:.42,r:2.6,ticks:8,magic:1,el:'earth'},sm2b:{n:'กลองโทเท็ม',sp:14,cd:18,k:'buff',buff:{matk:.15,aspd:.1},dur:10}},
   p:{n:'รากหยั่งลึก',b:{'hp%':4}},c:{n:'โทเท็มเดียว',d:'วิญญาณรวมเป็นโทเท็มยักษ์ตัวเดียว แรง 3 เท่า'}},
  {n:'วิญญาณธาตุ',en:'Elemental Spirits',a:{sm3a:{n:'คลื่นวิญญาณ',sp:14,cd:5,k:'cone',m:2.2,r:3.5,arc:90,magic:1,cyc:1},sm3b:{n:'ผนึกสองธาตุ',sp:14,cd:7,k:'hit',m:2.6,magic:1,el:'holy',st2:1}},
   p:{n:'ผลึกธาตุวิญญาณ',b:{'allDmg%':1}},c:{n:'วิญญาณสลับธาตุ',d:'วิญญาณสลับธาตุทุกครั้งที่ตี คอมโบธาตุบ่อยขึ้น'}}]}
};
/* yard tuning: per-branch multiplier scale (QA owns final numbers) */
const TR_ADJ={starmage: [0.42, 0.42, 0.39], warlock: [0.31, 0.5, 0.25], priest: [1, 0.17, 0.18], shaman: [0.08, 0.43, 0.42], sharp: [0.78, 0.98, 1], gale: [0.83, 1, 0.94]};
const TSK={};/* tree skill key -> {path,b} */
for(const pth in TREE)TREE[pth].b.forEach((br,i)=>{for(const k in br.a){const s=br.a[k];s.mods=s.mods||[];s.tree=1;const f=(TR_ADJ[pth]||[])[i];if(f&&s.m)s.m=Math.round(s.m*f*100)/100;SK[k]=s;TSK[k]={pth,b:i};if(s.el&&!NODMG.includes(s.k))SKEL[k]=s.el}});
KIND.cone=KIND.cone||'กรวยหน้า';NEEDT.cone=0;
function treePath(){const p=P&&jobPath(P.job);return p&&p[2]&&TREE[p[2]]?p[2]:null}
function treePts(lv,job){const j=JOB[job||(P&&P.job)];return(lv<15?0:2+(Math.min(lv,30)-15)*2+Math.floor(Math.max(0,lv-30)/3))+(j&&j.t>=3?4:0)}
function trR(id){return(P.tr&&P.tr[id])|0}
function brIds(pth,i){const br=TREE[pth].b[i],px=TREE[pth].px+(i+1);return[...Object.keys(br.a),px+'p',px+'c']}
function brSpent(pth,i){return brIds(pth,i).reduce((a,k)=>a+trR(k),0)}
function trSpent(){let n=0;for(const k in P.tr||{})n+=P.tr[k]|0;return n}
function trLeft(){return treePts(P.lv)-trSpent()}
function capOn(pth,i){return!!P&&treePath()===pth&&trR(TREE[pth].px+(i+1)+'c')>0}
function nodeMax(id){return id.endsWith('c')?1:id.endsWith('p')?TR_MAXP:TR_MAXA}
function nodeReq(id){return id.endsWith('c')?TR_REQC:id.endsWith('p')?TR_REQP:id.endsWith('b')?TR_REQB:0}
function nodeOf(id){const pth=treePath();if(!pth)return null;const px=TREE[pth].px;if(!id.startsWith(px))return null;const i=+id[2]-1;if(!(i>=0&&i<3))return null;return{pth,i}}
function canUp(id){const o=nodeOf(id);if(!o||(JOB[P.job].t||0)<2)return false;const r=trR(id);if(r>=nodeMax(id)||trLeft()<1)return false;return brSpent(o.pth,o.i)-(id.endsWith('c')?0:0)>=nodeReq(id)}
function trUp(id){if(!canUp(id))return false;P.tr=P.tr||{};P.tr[id]=trR(id)+1;if(TSK[id]&&P.tr[id]===1)barAutoPut(id);derive();return true}
function respecCost(){return P.lv<TR_FREE||P.trFree?0:P.lv*100}
function trReset(){const c=respecCost();if(P.gold<c){log('ทองไม่พอรีเซ็ตต้นสกิล ต้องใช้ '+c);return}P.gold-=c;if(P.lv>=TR_FREE&&P.trFree)P.trFree=0;P.tr={};if(P.bar)P.bar=P.bar.map(k=>TSK[k]?null:k);derive();buildSkills();log(c?'รีเซ็ตต้นสกิลแล้ว (−'+c+' ทอง)':'รีเซ็ตต้นสกิลฟรีแล้ว (ฟรีจนถึง Lv '+TR_FREE+')')}
function treeB(B){const pth=treePath();if(!pth||!P.tr)return;TREE[pth].b.forEach((br,i)=>{const r=trR(TREE[pth].px+(i+1)+'p');if(r)addE(B,br.p.b,r)})}
/* auto-spend: deepest branch first (ties -> branch 1), actives before passive, capstone when allowed */
function trAuto(){const pth=treePath();if(!pth)return 0;let n=0,g=0;while(trLeft()>0&&g++<200){const ord=[0,1,2].sort((a,b)=>brSpent(pth,b)-brSpent(pth,a)||a-b);let did=false;for(const i of ord){const ids=brIds(pth,i),c=ids[3],[a,b2,p]=ids;for(const id of[c,a,b2,p,a,b2])if(canUp(id)&&(id!==b2||trR(a)>=trR(b2)||trR(a)>=TR_MAXA)){trUp(id);n++;did=true;break}if(did)break}if(!did)break}return n}
/* ---------- skill bar loadout ---------- */
const BARN=()=>{const t=P&&JOB[P.job]?JOB[P.job].t|0:0;return[6,6,7,8,9,10][t]||6};
let skMax=k=>P2K.has(k)?p2Max(k):5+(JOB[P.job].t>=3?5:0)+(JOB[P.job].t>=4?5:0);
const skLvm=l=>1+.18*Math.min(l-1,4)+.04*Math.max(0,l-5);
function coreSkills(){const p=jobPath(P.job),q=JOB[P.job].t>=1?p.slice(1):p;return(JOB[P.job].t>=3?q.slice().reverse():q).flatMap(j=>JOB[j].sk)}
function skKnown(k){return TSK[k]?trR(k)>0&&TSK[k].pth===treePath():coreSkills().includes(k)}
function barSkills(){const N=BARN(),d=coreSkills();if(!P.bar)return d.slice(0,N);const out=P.bar.slice(0,N).map(k=>k&&skKnown(k)?k:null),used=new Set(out.filter(Boolean));let j=0;for(let i=0;i<N;i++)if(!out[i]){while(j<d.length&&used.has(d[j]))j++;if(j<d.length){out[i]=d[j];used.add(d[j]);j++}}return out.filter(Boolean)}
function barAutoPut(k){const b=barSkills();if(b.includes(k))return;const core=coreSkills(),t1=jobPath(P.job)[1],t1s=JOB[t1]?JOB[t1].sk:[];let i=b.length<BARN()?b.length:b.findIndex(x=>t1s.includes(x));if(i<0){log('เรียน "'+SK[k].n+'" แล้ว ใส่ในแถบได้ที่ สกิล > แถบสกิล');return}const nb=b.slice();while(nb.length<BARN())nb.push(null);nb[i]=k;P.bar=nb;buildSkills();log('ใส่ "'+SK[k].n+'" ในแถบสกิลช่อง '+(i+1)+' แล้ว (เปลี่ยนได้ที่หน้าต้นสกิล)')}
function barSet(i,k){const b=barSkills().slice();while(b.length<BARN())b.push(null);const j=b.indexOf(k);if(j>=0)b[j]=b[i];b[i]=k;P.bar=b;buildSkills()}
function skLv(k){return TSK[k]?trR(k):(P.skl[k]||0)}
/* cone helper used by cast() */
function coneHit(s,t,mul,o){const a=t?Math.atan2(t.y-P.y,t.x-P.x):(P.face>0?-Math.PI/4:Math.PI*3/4),h=(s.arc||90)*Math.PI/360;let n=0;
 for(const m of mons){if(m.dead)continue;const dx=m.x-P.x,dy=m.y-P.y,d=Math.hypot(dx,dy);if(d>s.r+m.sc*.25)continue;let da=Math.abs(Math.atan2(dy,dx)-a);if(da>Math.PI)da=2*Math.PI-da;if(d>.6&&da>h)continue;pDmg(m,mul,o);if(s.slow)m.slow=Math.max(m.slow||0,s.slow);if(s.knock)knock(m,P.x,P.y);n++}
 const col=EL[o.el||'neutral'].c;for(let i=-2;i<=2;i++){const b=a+h*i/2;G.fx.push({k:'ln',x:P.x,y:P.y,x2:P.x+Math.cos(b)*s.r,y2:P.y+Math.sin(b)*s.r,l:.2,col})}return n}
let CYC=0;function cycEl(){const l=ELS[JOB[P.job].line]||['neutral'];return l[(CYC++)%l.length]}
