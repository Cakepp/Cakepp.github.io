/* ---------- data ---------- */
const EL={neutral:{n:'ไร้ธาตุ',c:'#ffffff'},fire:{n:'ไฟ',c:'#ff8a5c'},water:{n:'น้ำ',c:'#7ab8ff'},earth:{n:'ดิน',c:'#e0a96d'},wind:{n:'ลม',c:'#9dff8a'},holy:{n:'แสง',c:'#fff3a0'},dark:{n:'มืด',c:'#c49bff'}};
const BEAT={fire:'wind',wind:'earth',earth:'water',water:'fire'};
function elMul(a,d){if(!a||a==='neutral')return 1;if(BEAT[a]===d)return 1.5;if(BEAT[d]===a)return .75;if((a==='holy'&&d==='dark')||(a==='dark'&&d==='holy'))return 1.75;if(a===d)return .5;return 1}
const SZN={s:'เล็ก',m:'กลาง',l:'ใหญ่'};
const SZ={fist:{s:1,m:1,l:1},sword:{s:.85,m:1,l:.85},great:{s:.7,m:.85,l:1},dagger:{s:1,m:.85,l:.7},bow:{s:1,m:1,l:.85},shur:{s:1,m:.85,l:.85},staff:{s:1,m:1,l:1},mace:{s:.85,m:1,l:1}};
const MT={
 jelly:{n:'เจลโลพิพ',lv:1,el:'water',sz:'s',b:'jelly',cap:1},
 pjelly:{n:'เจลโลพิพสตรอว์เบอร์รี',lv:3,el:'fire',sz:'s',b:'jelly',pal:{j:'#ff9cb5'},cap:1},
 mush:{n:'มัชโบ',lv:7,el:'earth',sz:'s',b:'mush',cap:1},
 bmush:{n:'มัชโบม่วง',lv:10,el:'dark',sz:'m',b:'mush',pal:{r:'#a77bff',R:'#7552c9'},cap:1},
 bee:{n:'หนามบี',lv:13,hpM:.8,el:'wind',sz:'s',b:'bee',aggro:4,spd:1.9,cap:1},
 hornet:{n:'หนามบีส้ม',lv:16,hpM:.85,el:'fire',sz:'m',b:'bee',pal:{y:'#ffa94d'},aggro:5,spd:2,cap:1},
 ghost:{n:'ผีปุยเมฆ',lv:19,hpM:.9,el:'dark',sz:'m',b:'ghost',pal:{W:'#d9d2ff'},aggro:5,spd:1.6},
 golem:{n:'โกเล็มคริสตัล',lv:22,hpM:1.2,el:'earth',sz:'l',b:'golem',spd:.9},
 sgolem:{n:'โกเล็มดาว',lv:26,hpM:1.2,el:'holy',sz:'l',b:'golem',pal:{S:'#ffe9a8',D:'#d9b45a',C:'#ffffff'},spd:.9},
 puff:{n:'ลูกเมฆ',lv:20,hpM:.8,el:'wind',sz:'s',b:'ghost',pal:{W:'#ffffff'},spd:2.1},
 lamb:{n:'ลูกแกะเมฆฟู',lv:26,hpM:.8,el:'wind',sz:'s',b:'lamb',spd:1.43,pack:12},
 chimebird:{n:'นกกระดิ่ง',lv:28,el:'wind',sz:'s',b:'bird',rng:4,kite:1,proj:1,pack:6,aggro:5,spd:1.3},
 pinwheel:{n:'กังหันหินดื้อ',lv:30,hpM:1.2,el:'earth',sz:'l',b:'golem',pal:{S:'#d8cfb8',D:'#9a8f78',C:'#ff9fb0'},spd:.8,spin:1,pack:5},
 umbrella:{n:'เห็ดร่มฝน',lv:31,hpM:.9,el:'water',sz:'s',b:'mush',art:'umbrella',spd:1.6,aggro:5.2},
 snail:{n:'หอยทากน้ำผึ้งหนาม',lv:33,hpM:1.25,telM:1.2,el:'earth',sz:'m',b:'jelly',art:'snail',spd:.8,hide:1},
 snaprose:{n:'กุหลาบงับ',lv:35,el:'earth',sz:'m',b:'mush',art:'snaprose',spd:.01,rng:2.4,aggro:4,stat:1},
 topiary:{n:'ทหารไม้พุ่ม',lv:37,hpM:1.15,el:'earth',sz:'m',b:'golem',art:'topiary',spd:1},
 snail2:{n:'หอยทากหนามราตรี',lv:38,hpM:1.25,telM:1.2,el:'water',sz:'m',b:'jelly',art:'snail2',base:'snail',hue:200,spd:.8,hide:1},
 snaprose2:{n:'กุหลาบงับราตรี',lv:40,el:'water',sz:'m',b:'mush',art:'snaprose2',base:'snaprose',hue:150,spd:.01,rng:2.4,aggro:4,stat:1},
 gardener:{n:'คนสวนไม้กวาดยักษ์',lv:40,el:'earth',sz:'l',b:'golem',art:'gardener',boss:'field',sc:2.2,hpM:240,atkM:4,expM:25,rng:2},
 shadowself:{n:'เงาของตัวเอง',lv:70,el:'dark',sz:'m',b:'ghost',pal:{W:'#3a2a5a'},boss:'trial',sc:1.5,hpM:1,atkM:1,expM:0,rng:1.3},
 thornknight:{n:'อัศวินหนาม',lv:41,hpM:1.3,el:'earth',sz:'m',b:'golem',art:'thornknight',spd:1.1,aggro:5},
 umbrella2:{n:'เห็ดร่มน้ำค้าง',lv:42,hpM:.95,el:'water',sz:'s',b:'mush',art:'umbrella2',base:'umbrella',hue:170,spd:1.6,aggro:5.2},
 penguin:{n:'เพนกวินนักขุด',lv:46,el:'water',sz:'s',b:'mush',art:'penguin',spd:1.3,aggro:5,slide:1},
 snowball:{n:'ก้อนหิมะกลิ้ง',lv:48,hpM:1.1,el:'water',sz:'m',b:'jelly',art:'snowball',spd:1.2,roll:1},
 owl:{n:'นกฮูกหิมะ',lv:50,hpM:.9,el:'wind',sz:'s',b:'mush',art:'owl',spd:1.5,aggro:6},
 crab:{n:'ปูคริสตัล',lv:52,hpM:1.04,el:'earth',sz:'m',b:'golem',art:'crab',spd:.9,shield:1},
 penguin2:{n:'เพนกวินขุดน้ำแข็ง',lv:54,el:'water',sz:'s',b:'mush',art:'penguin2',base:'penguin',hue:200,spd:1.3,aggro:5,slide:1},
 goat:{n:'แพะเขาม้วน',lv:57,hpM:1.25,el:'earth',sz:'m',b:'golem',art:'goat',spd:1.3,aggro:5},
 owl2:{n:'นกฮูกพายุหิมะ',lv:58,hpM:.95,el:'wind',sz:'s',b:'mush',art:'owl2',base:'owl',hue:150,spd:1.5,aggro:6},
 crab2:{n:'ปูคริสตัลม่วง',lv:60,hpM:1.08,el:'earth',sz:'m',b:'golem',art:'crab2',base:'crab',hue:60,spd:.9,shield:1},
 lan1:{n:'โคมผีน้อย',lv:62,hpM:.7,atkM:1.144,el:'fire',sz:'s',b:'mush',art:'lantern5',spd:1.7,aggro:5.5,boom5:1},cat1:{n:'แมวเก้าหางม่วง',lv:62,atkM:1.573,el:'dark',sz:'m',b:'mush',art:'cat5',spd:1.45,aggro:5,dash5:1},kasa1:{n:'ร่มกระดาษหลอน',lv:62,hpM:1.3,atkM:1.43,el:'dark',sz:'m',b:'golem',art:'kasa5',spd:1,aggro:5,slam5:1},
 lan2:{n:'โคมผีน้อย',lv:65,hpM:.7,atkM:1.144,el:'fire',sz:'s',b:'mush',art:'lantern5',spd:1.7,aggro:5.5,boom5:1},cat2:{n:'แมวเก้าหางม่วง',lv:65,atkM:1.573,el:'dark',sz:'m',b:'mush',art:'cat5',spd:1.45,aggro:5,dash5:1},kasa2:{n:'ร่มกระดาษหลอน',lv:65,hpM:1.3,atkM:1.43,el:'dark',sz:'m',b:'golem',art:'kasa5',spd:1,aggro:5,slam5:1},
 lan3:{n:'โคมผีน้อย',lv:68,hpM:.7,atkM:1.144,el:'fire',sz:'s',b:'mush',art:'lantern5',spd:1.7,aggro:5.5,boom5:1},cat3:{n:'แมวเก้าหางม่วง',lv:68,atkM:1.573,el:'dark',sz:'m',b:'mush',art:'cat5',spd:1.45,aggro:5,dash5:1},kasa3:{n:'ร่มกระดาษหลอน',lv:68,hpM:1.3,atkM:1.43,el:'dark',sz:'m',b:'golem',art:'kasa5',spd:1,aggro:5,slam5:1},
 moonlantern:{n:'เจ้าแม่โคมจันทร์',lv:70,el:'dark',sz:'l',b:'boss',art:'moonlantern',boss:'field',sc:2,hpM:340,atkM:4,expM:25,rng:2},moonlamp:{n:'โคมจันทร์',lv:70,hpM:2.5,atkM:.01,expM:.05,el:'fire',sz:'s',b:'golem',art:'moonlamp',spd:.01,rng:.1,aggro:.1,stat:1},
 hound1:{n:'สุนัขเฝ้าปราสาท',lv:72,hpM:.7,atkM:.9,el:'dark',sz:'s',b:'mush',art:'hound6',spd:1.75,aggro:6},armour1:{n:'ชุดเกราะว่างเปล่า',lv:72,hpM:1.6,atkM:.9,el:'earth',sz:'m',b:'golem',art:'armour6',spd:.9,aggro:5,shield:1},archer1:{n:'นักธนูหอคอย',lv:72,hpM:.8,atkM:1.2,el:'wind',sz:'s',b:'mush',art:'archer6',rng:4,kite:1,proj:1,spd:1.2,aggro:6,volley6:1},
 hound2:{n:'สุนัขเฝ้าปราสาท',lv:75,hpM:.7,atkM:.9,el:'dark',sz:'s',b:'mush',art:'hound6',spd:1.75,aggro:6},armour2:{n:'ชุดเกราะว่างเปล่า',lv:75,hpM:1.6,atkM:.9,el:'earth',sz:'m',b:'golem',art:'armour6',spd:.9,aggro:5,shield:1},archer2:{n:'นักธนูหอคอย',lv:75,hpM:.8,atkM:1.2,el:'wind',sz:'s',b:'mush',art:'archer6',rng:4,kite:1,proj:1,spd:1.2,aggro:6,volley6:1},
 hound3:{n:'สุนัขเฝ้าปราสาท',lv:78,hpM:.7,atkM:.9,el:'dark',sz:'s',b:'mush',art:'hound6',spd:1.75,aggro:6},armour3:{n:'ชุดเกราะว่างเปล่า',lv:78,hpM:1.6,atkM:.9,el:'earth',sz:'m',b:'golem',art:'armour6',spd:.9,aggro:5,shield:1},archer3:{n:'นักธนูหอคอย',lv:78,hpM:.8,atkM:1.2,el:'wind',sz:'s',b:'mush',art:'archer6',rng:4,kite:1,proj:1,spd:1.2,aggro:6,volley6:1},
 armourking:{n:'ราชาหุ่นเกราะ',lv:80,el:'earth',sz:'l',b:'boss',art:'armourking',boss:'field',sc:2,hpM:270,atkM:2.6,expM:25,rng:2},akp_helm:{n:'ชิ้นเกราะบิน',lv:80,hpM:.35,atkM:.01,expM:.05,el:'earth',sz:'s',b:'golem',art:'akp_helm',spd:.01,rng:.1,aggro:.1,stat:1},akp_chest:{n:'ชิ้นเกราะบิน',lv:80,hpM:.35,atkM:.01,expM:.05,el:'earth',sz:'s',b:'golem',art:'akp_chest',spd:.01,rng:.1,aggro:.1,stat:1},akp_gauntlet:{n:'ชิ้นเกราะบิน',lv:80,hpM:.35,atkM:.01,expM:.05,el:'earth',sz:'s',b:'golem',art:'akp_gauntlet',spd:.01,rng:.1,aggro:.1,stat:1},akp_greave:{n:'ชิ้นเกราะบิน',lv:80,hpM:.35,atkM:.01,expM:.05,el:'earth',sz:'s',b:'golem',art:'akp_greave',spd:.01,rng:.1,aggro:.1,stat:1},
 gull1:{n:'นกนางนวลขี้ขโมย',lv:82,hpM:.6,atkM:.8,el:'wind',sz:'s',b:'bee',spd:1.5,aggro:6.5,dive7:1},
 bjelly1:{n:'แมงกะพรุนฟองสบู่',lv:82,hpM:.9,atkM:1,el:'water',sz:'s',b:'jelly',spd:1,aggro:5,puddle7:1},
 sturtle1:{n:'เต่าทรายยักษ์',lv:82,hpM:1.7,atkM:1,el:'earth',sz:'m',b:'golem',spd:.8,aggro:5,roll7:1},
 gull2:{n:'นกนางนวลขี้ขโมย',lv:85,hpM:.6,atkM:.8,el:'wind',sz:'s',b:'bee',spd:1.9,aggro:6.5,dive7:1},
 bjelly2:{n:'แมงกะพรุนฟองสบู่',lv:85,hpM:.9,atkM:1,el:'water',sz:'s',b:'jelly',spd:1,aggro:5,puddle7:1},
 sturtle2:{n:'เต่าทรายยักษ์',lv:85,hpM:1.7,atkM:1,el:'earth',sz:'m',b:'golem',spd:.8,aggro:5,roll7:1},
 gull3:{n:'นกนางนวลขี้ขโมย',lv:88,hpM:.6,atkM:.8,el:'wind',sz:'s',b:'bee',spd:1.9,aggro:6.5,dive7:1},
 bjelly3:{n:'แมงกะพรุนฟองสบู่',lv:88,hpM:.9,atkM:1,el:'water',sz:'s',b:'jelly',spd:1,aggro:5,puddle7:1},
 sturtle3:{n:'เต่าทรายยักษ์',lv:88,hpM:1.7,atkM:1,el:'earth',sz:'m',b:'golem',spd:.8,aggro:5,roll7:1},
 conchqueen:{n:'ราชินีหอยสังข์',lv:90,el:'water',sz:'l',b:'boss',boss:'field',sc:2,hpM:270,atkM:2.6,expM:25,rng:2},
 topiary2:{n:'ทหารไม้พุ่มทอง',lv:44,hpM:1.25,el:'earth',sz:'m',b:'golem',art:'topiary2',base:'topiary',hue:60,spd:1.05,aggro:5},
 thornqueen:{n:'ราชินีหนาม',lv:40,el:'earth',sz:'l',b:'boss',art:'thornqueen',boss:'dungeon',sc:2,hpM:180,atkM:3,expM:30,rng:2},
 kiteking:{n:'ราชาว่าวพายุ',lv:30,el:'wind',sz:'l',b:'kite',boss:'field',sc:2.2,hpM:280,atkM:3,expM:25,rng:2},
 brumble:{n:'บรัมเบิ้ล ราชาเยลลี่',lv:12,el:'water',sz:'l',b:'boss',boss:'dungeon',sc:2,hpM:145,atkM:3,expM:30,rng:2},
 mushking:{n:'ราชาเห็ดพองลม',lv:10,el:'earth',sz:'l',b:'mush',boss:'pq',sc:2.6,pal:{r:'#ffb03b',R:'#d9822b'},hpM:80,atkM:3,expM:25,rng:2},
 cloudcat:{n:'แมวเมฆยักษ์มุกมิก',lv:24,el:'wind',sz:'l',b:'cat',boss:'world',sc:2.4,hpM:320,atkM:4,expM:60,rng:2.6}
};
const VSZ={s:1.5,m:1.5,l:2},VBOSS={world:6,dungeon:4,pq:5,field:4};
const vsc=m=>{if(typeof P!=='undefined'&&P&&P.look&&(P.look.art===1||P.look.art===3))return m.sc;const d=MT[m.t];let v=d.boss?VBOSS[d.boss]:(VSZ[d.sz]||1);if(m.leader)v*=1.5;if(m.rare)v*=1.3;return Math.round(v*2)/2},c0=e=>e.t&&MT[e.t]?vsc(e):e.sc;
for(const k in MT){const m=MT[k];m.k=k;m.hp=Math.round((40+11.4*m.lv)*(m.hpM||1));m.atk=Math.round((3+.44*m.lv)*(m.atkM||1)*10)/10;m.def=Math.round(2+1.5*m.lv);m.exp=Math.round((2+7.5*m.lv+.03*m.lv*m.lv)*(m.expM||1));m.spd=m.spd||1.1;m.rng=m.rng||1.15;m.aspd=m.aspd||1.5;m.sc=m.sc||1;MSP[k]=BASES[m.b](m.pal||{})}
const EXPM=[1.0,1.0,0.785,0.713,0.661,0.684,0.702,0.746,0.814,0.903,1.0,0.902,0.82,0.746,0.69,0.638,0.611,0.593,0.573,0.556,0.543,0.531,0.522,0.514,0.507,0.503,0.499,0.496,0.495,0.492,0.492,0.483,0.473,0.465,0.459,0.451,0.446,0.44,0.436,0.431,0.428,0.424,0.421,0.418,0.417,0.415,0.413,0.412,0.411,0.41,0.41,0.41,0.41,0.411,0.411,0.412,0.413,0.415,0.417,0.418,0.42,0.422,0.425,0.427,0.43,0.433,0.436,0.44,0.443,0.447,0.451,0.453,0.455,0.457,0.459,0.462,0.465,0.468,0.471,0.474,0.478,0.481,0.485,0.488,0.492,0.497,0.501,0.505,0.51,0.514,0.52,0.525,0.53,0.535,0.541,0.546,0.553,0.558,0.565,0.572,0.578,0.582,0.585,0.589,0.592,0.597,0.6,0.605,0.609,0.614,0.618,0.622,0.628,0.632,0.638,0.643,0.648,0.654,0.659,0.665,0.671,0.675,0.68,0.685,0.69,0.695,0.7,0.705,0.71,0.716,0.722,0.727,0.733,0.74,0.745,0.752,0.758,0.765,0.771,0.778,0.785,0.792,0.799,0.806,0.814,0.821,0.829,0.837,0.845,0.853,0.861,0.87,0.878,0.887,0.896,0.905,0.914,0.923,0.933,0.942,0.952,0.971,0.991,1.011,1.031,1.052,1.073,1.095,1.117,1.14,1.164,1.188,1.212,1.238,1.263,1.29,1.317,1.344,1.373,1.402,1.432,1.462,1.492,1.524,1.557,1.59,1.625,1.66,1.696,1.732,1.769,1.808,1.847,1.888,1.929,1.972,2.014,2.059,2.104,2.151,1.0];const need=l=>Math.round(Math.round(6*l**1.1+4)*(6+9*l+.55*l*l)*.25*(l<15?.6+.4*(l-1)/14:1)*(EXPM[l]||1)),MAXLV=200;
/* skills: k = kind; m = damage multiplier; cnt = count */
const SK={
 bash:{n:'ตีแรง',sp:4,cd:2,k:'hit',m:1.8,mods:[{n:'ตีเร็ว',d:'คูลดาวน์ -1 วิ',cd:-1},{n:'ตีกระเด็น',d:'มอนกระเด็นถอย',knock:1}]},
 s_bash:{n:'ฟันแรง',sp:6,cd:2.5,k:'hit',m:2.4,mods:[{n:'ฟันคม',d:'ดาเมจ +30% คูลดาวน์ +1',m:1.3,cd:1},{n:'ฟันกระแทก',d:'มอนกระเด็น',knock:1}]},
 s_whirl:{n:'หมุนวน',sp:7,cd:5,k:'aoeSelf',m:1.6,r:2.8,mods:[{n:'วงกว้าง',d:'รัศมี +1',r:1},{n:'หมุนดูด',d:'ดูดมอนเข้าหา',pull:1}]},
 s_taunt:{n:'ท้าทาย',sp:10,cd:10,k:'taunt',r:6,buff:{def:15},dur:8,mods:[{n:'ตะโกนดัง',d:'รัศมี +3',r:3},{n:'ใจเหล็ก',d:'เกราะ +15 เพิ่ม',buff:{def:15}}]},
 l_beam:{n:'ฟันลำแสง',sp:16,cd:5,k:'line',m:2.4,len:6,w:1,el:'holy',mods:[{n:'ลำแสงยาว',d:'ระยะ +3',len:3},{n:'ลำแสงหนา',d:'กว้างขึ้น',w:.8}]},
 l_shield:{n:'โล่แสง',sp:18,cd:16,k:'buff',buff:{def:30,regen:.02},dur:10,mods:[{n:'โล่นาน',d:'นาน +5 วิ',dur:5},{n:'โล่ฟื้น',d:'ฟื้นเลือดมากขึ้น',buff:{regen:.02}}]},
 d_dawn:{n:'ดาบอรุณรุ่ง',sp:40,cd:14,k:'aoeSelf',m:3.8,r:3.6,el:'holy',heal:.2,big:1,mods:[{n:'อรุณกว้าง',d:'รัศมี +1.5',r:1.5},{n:'อรุณเยียวยา',d:'ฮีลเพิ่ม 20%',heal:.2}]},
 b_slam:{n:'ฟาดทุบพื้น',sp:16,cd:5,k:'aoeTarget',m:2.9,r:2.2,el:'earth',knock:1,mods:[{n:'ทุบหนัก',d:'ดาเมจ +25%',m:1.25},{n:'คลื่นกระแทก',d:'รัศมี +1',r:1}]},
 b_charge:{n:'ชาร์จดาบ',sp:14,cd:18,k:'buff',buff:{atk:.6},dur:8,mods:[{n:'ชาร์จนาน',d:'นาน +4 วิ',dur:4},{n:'ชาร์จเดือด',d:'ตีเร็วขึ้นด้วย',buff:{aspd:.25}}]},
 r_ruin:{n:'ผ่าแผ่นดิน',sp:45,cd:14,k:'line',m:5.2,len:9,w:1.5,el:'earth',big:1,knock:1,mods:[{n:'ร่องยาว',d:'ระยะ +4',len:4},{n:'ร่องลึก',d:'ดาเมจ +25%',m:1.25}]},
 m_bolt:{n:'ดาวระเบิด',sp:9,cd:3,k:'hit',m:2.6,magic:1,el:'fire',proj:'big',mods:[{n:'ดาวแตก',d:'ระเบิดรอบเป้า',splash:1.6},{n:'ดาวเร็ว',d:'คูลดาวน์ -0.8',cd:-.8}]},
 m_nova:{n:'วงน้ำแข็ง',sp:14,cd:9,k:'aoeSelf',m:1.6,r:2.5,magic:1,el:'water',slow:2.5,mods:[{n:'น้ำแข็งกว้าง',d:'รัศมี +1',r:1},{n:'แช่แข็ง',d:'ช้านานขึ้น',slow:2}]},
 m_thunder:{n:'ฟ้าผ่า',sp:15,cd:4,k:'aoeTarget',m:2,r:1.9,magic:1,el:'wind',mods:[{n:'ผ่าคู่',d:'ผ่าซ้ำอีกครั้ง',twice:1},{n:'ผ่ากว้าง',d:'รัศมี +1',r:1}]},
 w_curse:{n:'คำสาปเหี่ยวเฉา',sp:16,cd:6,k:'dot',m:.7,r:2.2,ticks:8,magic:1,el:'dark',mods:[{n:'สาปนาน',d:'+4 ครั้ง',ticks:4},{n:'สาปกว้าง',d:'รัศมี +1',r:1}]},
 w_drain:{n:'ดูดชีวิต',sp:12,cd:4,k:'hit',m:2.6,magic:1,el:'dark',proj:'dark',drain:.3,mods:[{n:'ดูดแรง',d:'ฟื้นเลือดเพิ่ม',drain:.2},{n:'ดูดคม',d:'ดาเมจ +25%',m:1.25}]},
 u_gate:{n:'ประตูเงา',sp:45,cd:16,k:'dot',m:1,r:3.2,ticks:10,magic:1,el:'dark',pull:1,big:1,mods:[{n:'ประตูใหญ่',d:'รัศมี +1',r:1},{n:'ประตูลึก',d:'ดาเมจ +30%',m:1.3}]},
 st_rain:{n:'ฝนดาว',sp:18,cd:6,k:'aoeTarget',m:2.25,r:2.6,magic:1,el:'fire',rain:1,mods:[{n:'ฝนกว้าง',d:'รัศมี +1',r:1},{n:'ฝนหนัก',d:'ดาเมจ +25%',m:1.25}]},
 st_split:{n:'ดาวแตกกระจาย',sp:16,cd:4,k:'multi',m:1.9,cnt:4,magic:1,el:'fire',proj:'big',mods:[{n:'ดาวเยอะ',d:'+2 ลูก',cnt:2},{n:'ดาวหนัก',d:'ดาเมจ +20%',m:1.2}]},
 sf_meteor:{n:'ดาวตกพร่างพรู',sp:50,cd:16,k:'meteor',m:2.6,cnt:10,r:1.7,magic:1,el:'fire',big:1,mods:[{n:'ดาวตกเพิ่ม',d:'+5 ลูก',cnt:5},{n:'ดาวตกใหญ่',d:'รัศมี +0.6',r:.6}]},
 a_double:{n:'ยิงคู่',sp:6,cd:2,k:'hit',m:1.4,shots:2,proj:'arrow',mods:[{n:'ยิงสาม',d:'+1 ดอก',shots:1},{n:'ศรคม',d:'ดาเมจ +25%',m:1.25}]},
 a_rain:{n:'ฝนธนู',sp:14,cd:4.3,k:'aoeTarget',m:2.22,r:2.1,rain:1,mods:[{n:'ฝนกว้าง',d:'รัศมี +1',r:1},{n:'ฝนหน่วง',d:'ทำให้ช้า',slow:2}]},
 a_leap:{n:'กระโดดถอย',sp:8,cd:8,k:'leap',buff:{aspd:.3},dur:5,mods:[{n:'กระโดดไกล',d:'ไกลขึ้น',far:1.5},{n:'ใจกล้า',d:'ตีเร็วนานขึ้น',dur:4}]},
 g_triple:{n:'ยิงรัวสามดอก',sp:12,cd:3,k:'multi',m:1.6,cnt:3,proj:'arrow',mods:[{n:'รัวห้า',d:'+2 เป้า',cnt:2},{n:'รัวคม',d:'ดาเมจ +20%',m:1.2}]},
 g_bounce:{n:'ศรกระดอน',sp:14,cd:4,k:'chain',m:1.7,cnt:4,el:'wind',proj:'arrow',mods:[{n:'เด้งต่อ',d:'+3 ครั้ง',cnt:3},{n:'เด้งแรง',d:'ดาเมจ +20%',m:1.2}]},
 t_storm:{n:'พายุศร',sp:45,cd:15,k:'dot',self:1,m:1.3,r:4,ticks:10,el:'wind',big:1,mods:[{n:'พายุใหญ่',d:'รัศมี +1',r:1},{n:'พายุนาน',d:'+4 ครั้ง',ticks:4}]},
 sh_pierce:{n:'ศรทะลวง',sp:16,cd:4,k:'line',m:3.3,len:10,w:.8,mods:[{n:'ทะลวงยาว',d:'ระยะ +4',len:4},{n:'ทะลวงหนัก',d:'ดาเมจ +25%',m:1.25}]},
 sh_eye:{n:'ตาเหยี่ยว',sp:14,cd:18,k:'buff',buff:{range:3,crit:.2},dur:12,mods:[{n:'ตาคม',d:'คริ +15%',buff:{crit:.15}},{n:'ตานาน',d:'นาน +6 วิ',dur:6}]},
 c_comet:{n:'ศรดาวหาง',sp:45,cd:12,k:'line',m:6.5,len:15,w:1.3,el:'holy',big:1,mods:[{n:'ดาวหางคู่',d:'ยิงซ้ำ',twice:1},{n:'ดาวหางหนัก',d:'ดาเมจ +25%',m:1.25}]},
 g_double:{n:'แทงคู่',sp:5,cd:1.6,k:'hit',m:1.3,shots:2,mods:[{n:'แทงสาม',d:'+1 ครั้ง',shots:1},{n:'แทงคม',d:'ดาเมจ +25%',m:1.25}]},
 g_hide:{n:'พรางตัว',sp:10,cd:14,k:'buff',buff:{crit:.35,dodge:.2},dur:6,mods:[{n:'เงานาน',d:'นาน +4 วิ',dur:4},{n:'เงาคม',d:'คริเพิ่ม 15%',buff:{crit:.15}}]},
 g_steal:{n:'ฉกเหรียญ',sp:6,cd:3,k:'aoeTarget',r:1.5,m:1.6,gold:1,mods:[{n:'มือไว',d:'เหรียญเพิ่ม',gold:1},{n:'ฉกแรง',d:'ดาเมจ +30%',m:1.3}]},
 k_shadow:{n:'จู่โจมจากเงา',sp:14,cd:4,k:'dash',m:3.2,r:1.4,mods:[{n:'เงาลึก',d:'ดาเมจ +25%',m:1.25},{n:'เงากว้าง',d:'รัศมีตี +1',r:1}]},
 k_poison:{n:'มีดอาบพิษ',sp:14,cd:20,k:'buff',buff:{atk:.3,el:'dark'},dur:12,mods:[{n:'พิษนาน',d:'นาน +6 วิ',dur:6},{n:'พิษแรง',d:'พลังโจมตี +15%',buff:{atk:.15}}]},
 n_reap:{n:'เกี่ยวเงา',sp:40,cd:12,k:'reap',m:3.4,cnt:5,big:1,mods:[{n:'เกี่ยวเยอะ',d:'+3 เป้า',cnt:3},{n:'เกี่ยวคม',d:'ดาเมจ +25%',m:1.25}]},
 t_thousand:{n:'ดาวกระจายพันดวง',sp:14,cd:3,k:'multi',m:1.5,cnt:6,proj:'shur',mods:[{n:'พันดวงจริง',d:'+3 เป้า',cnt:3},{n:'ดาวคม',d:'ดาเมจ +20%',m:1.2}]},
 t_boom:{n:'บูมเมอแรง',sp:16,cd:5,k:'line',m:1.9,len:6,w:1.2,twice:1,mods:[{n:'บูมไกล',d:'ระยะ +3',len:3},{n:'บูมหนัก',d:'ดาเมจ +20%',m:1.2}]},
 ss_storm:{n:'พายุดาวกระจาย',sp:42,cd:14,k:'dot',self:1,m:1.1,r:3.2,ticks:12,big:1,mods:[{n:'พายุกว้าง',d:'รัศมี +1',r:1},{n:'พายุแรง',d:'ดาเมจ +25%',m:1.25}]},
 c_heal:{n:'ฟื้นพลัง',sp:12,cd:5,k:'heal',heal:.3,mods:[{n:'ฟื้นมาก',d:'ฮีล +15%',heal:.15},{n:'ฟื้นต่อเนื่อง',d:'ฟื้นต่อเนื่อง 6 วิ',hot:.04}]},
 c_bless:{n:'พรสุริยะ',sp:12,cd:20,k:'buff',buff:{atk:.2,matk:.2},dur:15,mods:[{n:'พรนาน',d:'นาน +10 วิ',dur:10},{n:'พรเร็ว',d:'เดินเร็วขึ้น',buff:{move:.2}}]},
 c_holy:{n:'แสงชำระ',sp:12,cd:3.5,k:'aoeTarget',m:1.8,r:1.9,magic:1,el:'holy',mods:[{n:'แสงกว้าง',d:'รัศมี +1',r:1},{n:'แสงจ้า',d:'ดาเมจ +25%',m:1.25}]},
 p_garden:{n:'สวนฟื้นพลัง',sp:16,cd:10,k:'heal',heal:.1,hot:.06,mods:[{n:'สวนบาน',d:'ฟื้นต่อเนื่องมากขึ้น',hot:.03},{n:'สวนหอม',d:'ฮีลทันที +15%',heal:.15}]},
 p_haste:{n:'กลิ่นหอมเร่ง',sp:16,cd:20,k:'buff',buff:{aspd:.4,move:.2},dur:12,mods:[{n:'หอมนาน',d:'นาน +6 วิ',dur:6},{n:'หอมแรง',d:'ตีเร็ว +15%',buff:{aspd:.15}}]},
 o_revive:{n:'พรชุบชีวิต',sp:45,cd:40,k:'revive',m:2.6,r:3,magic:1,el:'holy',heal:.4,big:1,mods:[{n:'แสงชุบ',d:'รัศมี +1.5',r:1.5},{n:'ชุบเต็ม',d:'ฮีลเพิ่ม 30%',heal:.3}]},
 sm_totem:{n:'โทเท็มสาป',sp:18,cd:10,k:'summon',m:1.2,r:3,dur:10,magic:1,el:'dark',mods:[{n:'โทเท็มนาน',d:'นาน +5 วิ',dur:5},{n:'โทเท็มแรง',d:'ดาเมจ +30%',m:1.3}]},
 sm_fly:{n:'ผีเสื้อวิญญาณ',sp:14,cd:3,k:'multi',m:1.6,cnt:5,magic:1,el:'dark',proj:'dark',mods:[{n:'ฝูงผีเสื้อ',d:'+3 เป้า',cnt:3},{n:'ผีเสื้อกัด',d:'ดาเมจ +20%',m:1.2}]},
 e_parade:{n:'ขบวนวิญญาณ',sp:45,cd:15,k:'dot',self:1,m:1.2,r:5,ticks:10,magic:1,el:'dark',big:1,mods:[{n:'ขบวนยาว',d:'+4 ครั้ง',ticks:4},{n:'ขบวนดุ',d:'ดาเมจ +25%',m:1.25}]},
 dw_spear:{n:'หอกแสงตะวัน',sp:24,cd:6,k:'line',m:3.4,len:8,w:1.2,el:'holy',mods:[{n:'ยาวขึ้น',d:'ระยะ +3',len:3},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 dw_aegis:{n:'ปราการรุ่งอรุณ',sp:24,cd:22,k:'buff',buff:{def:40,regen:.03,atk:.2},dur:12,mods:[{n:'นานขึ้น',d:'นาน +6 วิ',dur:6},{n:'คูลไว',d:'คูลดาวน์ -6 วิ',cd:-6}]},
 ru_quake:{n:'ธรณีสะเทือน',sp:26,cd:7,k:'aoeSelf',m:3.6,r:3.4,el:'earth',knock:1,mods:[{n:'วงกว้าง',d:'รัศมี +1',r:1},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 ru_rage:{n:'โทสะผู้ทลาย',sp:20,cd:24,k:'buff',buff:{atk:.7,aspd:.2},dur:10,mods:[{n:'นานขึ้น',d:'นาน +6 วิ',dur:6},{n:'คูลไว',d:'คูลดาวน์ -6 วิ',cd:-6}]},
 um_void:{n:'ลูกแก้วสุญญตา',sp:24,cd:6,k:'aoeTarget',m:2.56,r:2.6,magic:1,el:'dark',mods:[{n:'วงกว้าง',d:'รัศมี +1',r:1},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 um_hex:{n:'ตราสาปซ้อน',sp:22,cd:8,k:'dot',m:.8,r:3,ticks:12,magic:1,el:'dark',mods:[{n:'นานขึ้น',d:'+4 ครั้ง',ticks:4},{n:'วงกว้าง',d:'รัศมี +1',r:1}]},
 sfx_nova:{n:'ซูเปอร์โนวา',sp:26,cd:7,k:'aoeSelf',m:3.4,r:3.4,magic:1,el:'fire',mods:[{n:'วงกว้าง',d:'รัศมี +1',r:1},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 sfx_orbit:{n:'ดาวโคจร',sp:20,cd:4,k:'multi',m:2.2,cnt:6,magic:1,el:'fire',proj:'big',mods:[{n:'เพิ่มจำนวน',d:'+3 เป้า',cnt:3},{n:'แรงขึ้น',d:'ดาเมจ +20%',m:1.2}]},
 tp_gust:{n:'ลมกรดผ่าฟ้า',sp:22,cd:5,k:'line',m:3.2,len:9,w:1.4,el:'wind',knock:1,mods:[{n:'ยาวขึ้น',d:'ระยะ +3',len:3},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 tp_cyclone:{n:'ศรไซโคลน',sp:20,cd:4,k:'chain',m:2.2,cnt:7,el:'wind',proj:'arrow',mods:[{n:'เพิ่มจำนวน',d:'+3 เป้า',cnt:3},{n:'แรงขึ้น',d:'ดาเมจ +20%',m:1.2}]},
 cm_volley:{n:'ห่าศรดาวหาง',sp:30,cd:9,k:'meteor',m:1.92,cnt:8,r:1.4,el:'holy',mods:[{n:'เพิ่มจำนวน',d:'+3 เป้า',cnt:3},{n:'แรงขึ้น',d:'ดาเมจ +20%',m:1.2}]},
 cm_focus:{n:'จิตเล็งสังหาร',sp:20,cd:24,k:'buff',buff:{crit:.3,atk:.3,range:2},dur:12,mods:[{n:'นานขึ้น',d:'นาน +6 วิ',dur:6},{n:'คูลไว',d:'คูลดาวน์ -6 วิ',cd:-6}]},
 rp_moon:{n:'เคียววงจันทร์',sp:22,cd:5,k:'aoeSelf',m:3.2,r:2.8,el:'dark',mods:[{n:'วงกว้าง',d:'รัศมี +1',r:1},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 rp_step:{n:'ก้าวเงามรณะ',sp:20,cd:5,k:'dash',m:4.2,r:1.8,el:'dark',mods:[{n:'คมขึ้น',d:'ดาเมจ +25%',m:1.25},{n:'วงกว้าง',d:'รัศมีตี +1',r:1}]},
 sx_rain:{n:'ฝนดาวกระจายเงา',sp:24,cd:6,k:'aoeTarget',m:2.8,r:2.6,rain:1,el:'dark',mods:[{n:'วงกว้าง',d:'รัศมี +1',r:1},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 sx_burst:{n:'ดาวกระจายระเบิด',sp:20,cd:4,k:'multi',m:2.1,cnt:8,proj:'shur',splash:1.4,mods:[{n:'เพิ่มจำนวน',d:'+3 เป้า',cnt:3},{n:'แรงขึ้น',d:'ดาเมจ +20%',m:1.2}]},
 or_bell:{n:'ระฆังวิหาร',sp:24,cd:7,k:'aoeSelf',m:1.6,r:3.2,magic:1,el:'holy',heal:.12,mods:[{n:'วงกว้าง',d:'รัศมี +1',r:1},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 or_grace:{n:'พรสวรรค์',sp:22,cd:12,k:'heal',heal:.35,hot:.05,mods:[{n:'ฮีลมาก',d:'ฮีล +15%',heal:.15},{n:'คูลไว',d:'คูลดาวน์ -3 วิ',cd:-3}]},
 el_root:{n:'รากรัดวิญญาณ',sp:22,cd:8,k:'dot',m:.525,r:3,ticks:10,magic:1,el:'earth',slow:2,mods:[{n:'นานขึ้น',d:'+4 ครั้ง',ticks:4},{n:'วงกว้าง',d:'รัศมี +1',r:1}]},
 el_spirit:{n:'วิญญาณป่าพิทักษ์',sp:24,cd:12,k:'summon',m:.825,r:3.5,dur:12,magic:1,el:'earth',mods:[{n:'อยู่นาน',d:'นาน +5 วิ',dur:5},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 su_ring:{n:'วงตะวัน',sp:34,cd:9,k:'dot',self:1,m:1.5,r:4,ticks:12,el:'holy',mods:[{n:'นานขึ้น',d:'+4 ครั้ง',ticks:4},{n:'วงกว้าง',d:'รัศมี +1',r:1}]},
 su_lance:{n:'หอกแสงปักพื้น',sp:30,cd:12,k:'summon',m:2.2,r:3.5,dur:12,el:'holy',mods:[{n:'อยู่นาน',d:'นาน +5 วิ',dur:5},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 su_fall:{n:'สุริยันตกพื้น',sp:60,cd:20,k:'meteor',m:3.4,cnt:16,r:2,el:'holy',big:1,mods:[{n:'เพิ่มจำนวน',d:'+3 เป้า',cnt:3},{n:'แรงขึ้น',d:'ดาเมจ +20%',m:1.2}]},
 wr_rift:{n:'แผ่นดินแยก',sp:32,cd:7,k:'line',m:4.5,len:11,w:2,el:'earth',slow:2,knock:1,mods:[{n:'ยาวขึ้น',d:'ระยะ +3',len:3},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 wr_wall:{n:'ค้อนหินผา',sp:30,cd:8,k:'aoeTarget',m:4,r:2.8,el:'earth',knock:1,mods:[{n:'วงกว้าง',d:'รัศมี +1',r:1},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 wr_split:{n:'ผ่าพิภพ',sp:60,cd:20,k:'line',m:8,len:16,w:3,el:'earth',big:1,twice:1,mods:[{n:'ยาวขึ้น',d:'ระยะ +3',len:3},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 ab_gate:{n:'ประตูหุบเหว',sp:32,cd:9,k:'dot',m:1.4,r:3.6,ticks:12,magic:1,el:'dark',pull:1,mods:[{n:'นานขึ้น',d:'+4 ครั้ง',ticks:4},{n:'วงกว้าง',d:'รัศมี +1',r:1}]},
 ab_slave:{n:'ทาสเงา',sp:30,cd:12,k:'summon',cnt:2,m:1.8,r:3.5,dur:12,magic:1,el:'dark',mods:[{n:'อยู่นาน',d:'นาน +5 วิ',dur:5},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 ab_devour:{n:'หุบเหวกลืนกิน',sp:60,cd:20,k:'aoeSelf',m:7,r:6,magic:1,el:'dark',big:1,pull:1,mods:[{n:'วงกว้าง',d:'รัศมี +1',r:1},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 gx_orbit:{n:'ดาวบริวาร',sp:30,cd:12,k:'summon',cnt:3,m:1.6,r:3,dur:12,magic:1,el:'fire',mods:[{n:'อยู่นาน',d:'นาน +5 วิ',dur:5},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 gx_const:{n:'กลุ่มดาว',sp:30,cd:6,k:'chain',m:3,cnt:8,magic:1,el:'fire',mods:[{n:'เพิ่มจำนวน',d:'+3 เป้า',cnt:3},{n:'แรงขึ้น',d:'ดาเมจ +20%',m:1.2}]},
 gx_rain:{n:'ฝนดาราจักร',sp:60,cd:20,k:'meteor',m:3,cnt:20,r:2,magic:1,el:'fire',big:1,mods:[{n:'เพิ่มจำนวน',d:'+3 เป้า',cnt:3},{n:'แรงขึ้น',d:'ดาเมจ +20%',m:1.2}]},
 ec_turret:{n:'ป้อมเล็ง',sp:30,cd:12,k:'summon',m:2.4,r:5,dur:12,el:'holy',mods:[{n:'อยู่นาน',d:'นาน +5 วิ',dur:5},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 ec_pierce:{n:'ศรทะลุแผนที่',sp:32,cd:7,k:'line',m:7,len:20,w:1.6,el:'holy',mods:[{n:'ยาวขึ้น',d:'ระยะ +3',len:3},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 ec_eclipse:{n:'สุริยคราส',sp:50,cd:30,k:'buff',buff:{crit:.25,atk:.15},dur:6,big:1,mods:[{n:'นานขึ้น',d:'นาน +6 วิ',dur:6},{n:'คูลไว',d:'คูลดาวน์ -6 วิ',cd:-6}]},
 ty_storm:{n:'พายุติดตัว',sp:32,cd:9,k:'dot',self:1,m:1.6,r:4,ticks:14,el:'wind',mods:[{n:'นานขึ้น',d:'+4 ครั้ง',ticks:4},{n:'วงกว้าง',d:'รัศมี +1',r:1}]},
 ty_pull:{n:'พายุดูด',sp:30,cd:8,k:'dot',m:1.3,r:3.4,ticks:8,el:'wind',pull:1,mods:[{n:'นานขึ้น',d:'+4 ครั้ง',ticks:4},{n:'วงกว้าง',d:'รัศมี +1',r:1}]},
 ty_typhoon:{n:'ไต้ฝุ่น',sp:60,cd:20,k:'meteor',m:3,cnt:16,r:2.2,el:'wind',big:1,mods:[{n:'เพิ่มจำนวน',d:'+3 เป้า',cnt:3},{n:'แรงขึ้น',d:'ดาเมจ +20%',m:1.2}]},
 nm_scythe:{n:'เคียวเงา',sp:30,cd:12,k:'summon',m:2,r:2.8,dur:10,el:'dark',mods:[{n:'อยู่นาน',d:'นาน +5 วิ',dur:5},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 nm_mark:{n:'ตราประหาร',sp:30,cd:7,k:'reap',m:4,cnt:6,el:'dark',mods:[{n:'เพิ่มจำนวน',d:'+3 เป้า',cnt:3},{n:'แรงขึ้น',d:'ดาเมจ +20%',m:1.2}]},
 nm_night:{n:'ราตรีไร้นาม',sp:60,cd:20,k:'reap',m:6,cnt:14,el:'dark',big:1,mods:[{n:'เพิ่มจำนวน',d:'+3 เป้า',cnt:3},{n:'แรงขึ้น',d:'ดาเมจ +20%',m:1.2}]},
 sw_net:{n:'ตาข่ายดาว',sp:30,cd:8,k:'dot',m:1.3,r:3.4,ticks:10,slow:2,el:'dark',mods:[{n:'นานขึ้น',d:'+4 ครั้ง',ticks:4},{n:'วงกว้าง',d:'รัศมี +1',r:1}]},
 sw_bounce:{n:'ดาวกระดอนวง',sp:30,cd:5,k:'chain',m:2.8,cnt:9,proj:'shur',mods:[{n:'เพิ่มจำนวน',d:'+3 เป้า',cnt:3},{n:'แรงขึ้น',d:'ดาเมจ +20%',m:1.2}]},
 sw_veil:{n:'ม่านดาวพันดวง',sp:60,cd:20,k:'meteor',m:2.8,cnt:20,r:2,el:'dark',big:1,mods:[{n:'เพิ่มจำนวน',d:'+3 เป้า',cnt:3},{n:'แรงขึ้น',d:'ดาเมจ +20%',m:1.2}]},
 et_temple:{n:'วิหารแสง',sp:30,cd:24,k:'buff',buff:{def:60,regen:.04,matk:.1},dur:12,mods:[{n:'นานขึ้น',d:'นาน +6 วิ',dur:6},{n:'คูลไว',d:'คูลดาวน์ -6 วิ',cd:-6}]},
 et_angel:{n:'เทวดาน้อย',sp:30,cd:12,k:'summon',m:1.8,r:3.5,dur:14,magic:1,el:'holy',mods:[{n:'อยู่นาน',d:'นาน +5 วิ',dur:5},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 et_light:{n:'แสงนิรันดร์',sp:60,cd:40,k:'revive',m:5,r:5,magic:1,el:'holy',heal:1,big:1,mods:[{n:'ฮีลมาก',d:'ฮีล +15%',heal:.15},{n:'คูลไว',d:'คูลดาวน์ -3 วิ',cd:-3}]},
 an_tree:{n:'ต้นไม้วิญญาณ',sp:30,cd:12,k:'summon',cnt:2,m:1.8,r:3.5,dur:14,magic:1,el:'earth',mods:[{n:'อยู่นาน',d:'นาน +5 วิ',dur:5},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]},
 an_root:{n:'รากรัด',sp:30,cd:9,k:'dot',m:1.4,r:3.6,ticks:12,slow:3,magic:1,el:'earth',mods:[{n:'นานขึ้น',d:'+4 ครั้ง',ticks:4},{n:'วงกว้าง',d:'รัศมี +1',r:1}]},
 an_wake:{n:'ป่าบรรพกาลตื่น',sp:60,cd:22,k:'summon',cnt:5,m:2,r:3.5,dur:10,magic:1,el:'earth',big:1,mods:[{n:'อยู่นาน',d:'นาน +5 วิ',dur:5},{n:'แรงขึ้น',d:'ดาเมจ +25%',m:1.25}]}
};
/* per-job skill tuning (Game Direction, Lv 20 DPS bands) */
{const JT={brute:1.75,ruin:1.75,twin:2.3,reaper:2.3,sharp:1.2,comet:1.2,starmage:.68,starfall:.68,warlock:.65,umbral:.65,gale:1.1,tempest:1.1,thrower:2.4,shadowstar:2.4,lumen:1.35,dawn:1.35,shaman:.35,elder:.35};
 const own={brute:['b_slam'],ruin:['r_ruin'],twin:['k_shadow'],reaper:['n_reap'],sharp:['sh_pierce'],comet:['c_comet'],starmage:['st_rain','st_split'],starfall:['sf_meteor'],warlock:['w_curse','w_drain'],umbral:['u_gate'],gale:['g_triple','g_bounce'],tempest:['t_storm'],thrower:['t_thousand','t_boom'],shadowstar:['ss_storm'],lumen:['l_beam'],dawn:['d_dawn'],shaman:['sm_totem','sm_fly'],elder:['e_parade']};
 const J2={twin:.91,reaper:.91,sharp:1.17,comet:1.17,thrower:.85,shadowstar:.85,gale:.88,tempest:.88,starmage:.73,starfall:.73,warlock:.67,umbral:.67,shaman:.3825,elder:.51};
 for(const j in own)for(const k of own[j])SK[k].m=Math.round(SK[k].m*JT[j]*(J2[j]||1)*100)/100
 const NEWT={'dawn': ['dw_spear', 'dw_aegis'], 'ruin': ['ru_quake', 'ru_rage'], 'umbral': ['um_void', 'um_hex'], 'starfall': ['sfx_nova', 'sfx_orbit'], 'tempest': ['tp_gust', 'tp_cyclone'], 'comet': ['cm_volley', 'cm_focus'], 'reaper': ['rp_moon', 'rp_step'], 'shadowstar': ['sx_rain', 'sx_burst'], 'oracle': ['or_bell', 'or_grace'], 'elder': ['el_root', 'el_spirit'], 'dawn4': ['su_ring', 'su_lance', 'su_fall'], 'ruin4': ['wr_rift', 'wr_wall', 'wr_split'], 'umbral4': ['ab_gate', 'ab_slave', 'ab_devour'], 'starfall4': ['gx_orbit', 'gx_const', 'gx_rain'], 'comet4': ['ec_turret', 'ec_pierce', 'ec_eclipse'], 'tempest4': ['ty_storm', 'ty_pull', 'ty_typhoon'], 'reaper4': ['nm_scythe', 'nm_mark', 'nm_night'], 'shadowstar4': ['sw_net', 'sw_bounce', 'sw_veil'], 'oracle4': ['et_temple', 'et_angel', 'et_light'], 'elder4': ['an_tree', 'an_root', 'an_wake']};for(const j in NEWT){const b=j.replace('4','');for(const k of NEWT[j]){const s2=SK[k];if(s2.m)s2.m=Math.round(s2.m*(JT[b]||1)*(J2[b]||1)*100)/100}}}
const KIND={hit:'ตีเป้าเดียว',multi:'ยิงหลายเป้า',chain:'เด้งต่อเป้า',aoeSelf:'วงรอบตัว',aoeTarget:'วงที่เป้า',line:'แนวตรง',dot:'พื้นที่ต่อเนื่อง',buff:'บัฟ',heal:'ฮีล',leap:'กระโดด',dash:'พุ่งตี',meteor:'ฝนอุกกาบาต',reap:'ไล่ตีเลือดน้อย',summon:'อัญเชิญ',taunt:'ดึงมอน',revive:'ชุบชีวิต'};
const NEEDT={hit:1,aoeTarget:1,chain:1,dash:1};
const JOB={
 novice:{n:'มือใหม่',t:0,hat:'novice',weap:'fist',wt:'fist',c:'#c9b79c',h:'#7a4b35',hp:1,sp:1,delay:1.1,range:1.4,sk:['bash'],next:['swordman','magician','ranger','rogue','acolyte'],d:'ยังไม่มีสาย'},
 swordman:{n:'นักดาบ',en:'Swordman',line:'sword',t:1,hat:'helm',weap:'sword',wt:'sword',c:'#ec5b6a',h:'#ffcf5a',hp:1.4,sp:.9,delay:1,range:1.5,sk:['s_bash','s_whirl','s_taunt'],next:['lumen','brute'],st:{str:3,vit:3},d:'ตีใกล้ ทนทาน กวาดฝูงด้วยหมุนวน'},
 lumen:{n:'อัศวินดาบแสง',en:'Lumen Blade',t:2,weap:'lsword',c:'#5fb8ff',hp:1.6,delay:.95,sk:['l_beam','l_shield'],next:['dawn'],st:{str:3,vit:4,int:2},d:'ดาบเรืองแสง ตีไกลกลาง ป้องกันดี'},
 dawn:{n:'ผู้นำรุ่งอรุณ',en:'Dawnbringer',t:3,c:'#ffd84a',hp:1.8,delay:.9,sk:['d_dawn','dw_spear','dw_aegis'],next:['sunking'],st:{str:5,vit:5,int:3},d:'ปักดาบเป็นเสาแสง ตีวงกว้างและฮีล'},
 brute:{n:'นักรบดาบยักษ์',en:'Greatblade Brute',t:2,weap:'great',wt:'great',c:'#b5483f',hp:1.5,delay:1.15,range:1.7,sk:['b_slam','b_charge'],next:['ruin'],st:{str:6,vit:3},d:'ตีช้าแต่โหด ดาเมจต่อทีสูงสุด'},
 ruin:{n:'ผู้ทลายล้าง',en:'Ruinbreaker',t:3,c:'#7a2f2a',hp:1.7,sk:['r_ruin','ru_quake','ru_rage'],next:['riftlord'],st:{str:8,vit:4},d:'ฟันเดียวแยกพื้นเป็นร่องยาว'},
 magician:{n:'นักเวท',en:'Magician',line:'mage',t:1,hat:'wiz',weap:'staff',wt:'staff',c:'#6fa8ff',h:'#ff9ad5',hp:.9,sp:1.5,delay:1.1,range:5,proj:'star',magic:1,sk:['m_bolt','m_nova','m_thunder'],next:['warlock','starmage'],st:{int:5,dex:2},d:'เวทไกล ตีวงกว้าง เลือดบาง'},
 warlock:{n:'วอร์ล็อก',en:'Warlock',t:2,weap:'wstaff',c:'#5b3f8a',proj:'dark',sk:['w_curse','w_drain'],next:['umbral'],st:{int:5,vit:2},d:'เวทมืด สาปแล้วกัดกินทั้งฝูง'},
 umbral:{n:'จอมเวทเงามืด',en:'Umbral Warlock',t:3,c:'#2f2250',sk:['u_gate','um_void','um_hex'],next:['abyss'],st:{int:8,vit:3},d:'เปิดประตูเงาดูดฝูงมอน'},
 starmage:{n:'นักเวทดวงดาว',en:'Star Mage',t:2,weap:'sstaff',c:'#3f6fd9',sk:['st_rain','st_split'],next:['starfall'],st:{int:6,dex:2},d:'ระเบิดดาววงกว้าง เคลียร์ฝูงไว'},
 starfall:{n:'จอมเวทดาวตก',en:'Starfall Archmage',t:3,c:'#1f3f8f',sk:['sf_meteor','sfx_nova','sfx_orbit'],next:['galaxy'],st:{int:9,dex:3},d:'อุกกาบาตตกทั่วจอ'},
 ranger:{n:'นักธนู',en:'Ranger',line:'ranger',t:1,hat:'hood',weap:'bow',wt:'bow',c:'#4fc06a',h:'#8a5a3a',hp:1.1,sp:1.1,delay:.85,range:5.5,proj:'arrow',sk:['a_double','a_rain','a_leap'],next:['gale','sharp'],st:{dex:4,agi:3},d:'ยิงไกล ตีเร็ว'},
 gale:{n:'นักธนูพายุ',en:'Gale Archer',t:2,c:'#2f9f8f',delay:.7,sk:['g_triple','g_bounce'],next:['tempest'],st:{agi:5,dex:3},d:'ธนูล้วน ยิงรัวเร็ว'},
 tempest:{n:'ราชันย์ธนูพายุ',en:'Tempest Bowlord',t:3,c:'#1f7f6f',delay:.62,sk:['t_storm','tp_gust','tp_cyclone'],next:['typhoon'],st:{agi:7,dex:4},d:'ยิงศรรอบตัว 360 องศา'},
 sharp:{n:'นักแม่นธนู',en:'Sharpshooter',t:2,c:'#6f8f3f',range:7.5,delay:.95,sk:['sh_pierce','sh_eye'],next:['comet'],st:{dex:6,luk:2},d:'เน้นยิงไกล ทะลุทั้งแนว'},
 comet:{n:'นักแม่นธนูดาวหาง',en:'Comet Sniper',t:3,c:'#4f6f2f',range:8.5,sk:['c_comet','cm_volley','cm_focus'],next:['eclipse'],st:{dex:9,luk:3},d:'ศรดาวหางทะลุทั้งจอ'},
 rogue:{n:'นักย่อง',en:'Rogue',line:'rogue',t:1,hat:'band',weap:'dag',wt:'dagger',c:'#5a5370',h:'#3a2a40',hp:1.15,sp:1,delay:.75,range:1.4,sk:['g_double','g_hide','g_steal'],next:['twin','thrower'],st:{agi:4,luk:3},d:'คริแรง หลบเก่ง'},
 twin:{n:'โจรมีดคู่',en:'Twin-Knife Thief',t:2,c:'#3f3850',delay:.75,sk:['k_shadow','k_poison'],next:['reaper'],st:{agi:5,luk:4},d:'มีดสองมือ ตีเร็ว คริแรง'},
 reaper:{n:'ยมทูตม่านราตรี',en:'Nightveil Reaper',t:3,c:'#24203a',delay:.55,sk:['n_reap','rp_moon','rp_step'],next:['nameless'],st:{agi:7,luk:6},d:'กระโดดเกี่ยวมอนเลือดน้อย'},
 thrower:{n:'นักดาวกระจาย',en:'Star Thrower',t:2,weap:'shur',wt:'shur',c:'#7a5a8a',range:4.5,proj:'shur',sk:['t_thousand','t_boom'],next:['shadowstar'],st:{dex:4,luk:4},d:'ปาดาวกระจายระยะกลาง ตีหลายเป้า'},
 shadowstar:{n:'จอมดาวกระจายเงา',en:'Shadowstar Master',t:3,c:'#4a3a6a',sk:['ss_storm','sx_rain','sx_burst'],next:['starweaver'],st:{dex:6,luk:6},d:'ดาวกระจายหมุนรอบตัวบดทั้งฝูง'},
 acolyte:{n:'ผู้ศรัทธา',en:'Acolyte',line:'aco',t:1,hat:'mitre',weap:'mace',wt:'mace',c:'#fff3d6',h:'#ffcf5a',hp:1.15,sp:1.3,delay:1,range:1.5,sk:['c_heal','c_bless','c_holy'],next:['priest','shaman'],st:{int:3,vit:3},d:'ฮีล บัฟ เวทแสง'},
 priest:{n:'พระบุปผา',en:'Bloom Priest',t:2,c:'#ffb3cf',sk:['p_garden','p_haste'],next:['oracle'],st:{int:4,vit:4},d:'ฮีลต่อเนื่อง บัฟความเร็ว · พาสซีฟ: แสงชำระคูลดาวน์ -1 วิ'},
 oracle:{n:'ผู้หยั่งรู้แห่งวิหาร',en:'Sanctum Oracle',t:3,c:'#fff0a0',sk:['o_revive','or_bell','or_grace'],next:['eternal'],st:{int:6,vit:6},d:'ชุบชีวิตตัวเองหนึ่งครั้ง'},
 shaman:{n:'หมอผีพงไพร',en:'Spirit Shaman',t:2,weap:'totem',c:'#5aa850',range:4.5,proj:'dark',magic:1,sk:['sm_totem','sm_fly'],next:['elder'],st:{int:5,dex:2},d:'สาปแช่ง ปักโทเท็ม เรียกวิญญาณ'},
 elder:{n:'ผู้เฒ่าวิญญาณพงไพร',en:'Soulgrove Elder',t:3,c:'#3f7f3a',sk:['e_parade','el_root','el_spirit'],next:['ancient'],st:{int:8,dex:3},d:'ขบวนวิญญาณสาปทั้งจอ'},
 sunking:{n:'ราชันย์สุริยัน',en:'Sun Sovereign',t:4,c:'#ffb020',sk:['su_ring', 'su_lance', 'su_fall'],st:{},d:'เขตตะวันเผาฝูง หอกแสงยิงเอง และตะวันถล่มทั้งจอ'},
 riftlord:{n:'ผู้แยกพิภพ',en:'Worldsplitter',t:4,c:'#5a2018',sk:['wr_rift', 'wr_wall', 'wr_split'],st:{},d:'แยกแผ่นดินเป็นแนว ทุบหินผา และผ่าจอเป็นสองซีก'},
 abyss:{n:'เจ้าแห่งหุบเหว',en:'Abyss Lord',t:4,c:'#1a1030',sk:['ab_gate', 'ab_slave', 'ab_devour'],st:{},d:'หลุมดูดมอน เรียกทาสเงา แล้วกลืนทั้งวง'},
 galaxy:{n:'ผู้เรียกดาราจักร',en:'Galaxy Caller',t:4,c:'#2a2f8f',sk:['gx_orbit', 'gx_const', 'gx_rain'],st:{},d:'ดาวบริวารยิงเอง กลุ่มดาวเด้งต่อ และฝนดาราจักร 20 ลูก'},
 eclipse:{n:'นักล่าสุริยคราส',en:'Eclipse Hunter',t:4,c:'#3a4a1f',sk:['ec_turret', 'ec_pierce', 'ec_eclipse'],st:{},d:'วางป้อมเล็ง ยิงศรทะลุแผนที่ และคราสที่ทุกนัดคริ'},
 typhoon:{n:'ผู้ครองพายุหมุน',en:'Typhoon Sovereign',t:4,c:'#13605a',sk:['ty_storm', 'ty_pull', 'ty_typhoon'],st:{},d:'พายุติดตัว ดูดฝูงเข้ากลาง และไต้ฝุ่นถล่มจอ'},
 nameless:{n:'เงาไร้นาม',en:'Nameless Shade',t:4,c:'#16121f',sk:['nm_scythe', 'nm_mark', 'nm_night'],st:{},d:'เคียวลอยฟันเอง ตราประหาร และวาร์ปฟันทุกตัวบนจอ'},
 starweaver:{n:'ช่างทอดาวเงา',en:'Starweaver',t:4,c:'#35284f',sk:['sw_net', 'sw_bounce', 'sw_veil'],st:{},d:'ตาข่ายดาวตรึงฝูง ดาวกระดอนวง และม่านดาวพันดวง'},
 eternal:{n:'ผู้พิทักษ์แสงนิรันดร์',en:'Eternal Warden',t:4,c:'#ffe27a',sk:['et_temple', 'et_angel', 'et_light'],st:{},d:'วิหารแสงกันดาเมจ เทวดาน้อยช่วยตี และแสงนิรันดร์ชุบทั้งทีม'},
 ancient:{n:'วิญญาณป่าบรรพกาล',en:'Primeval Grove',t:4,c:'#2a5f2a',sk:['an_tree', 'an_root', 'an_wake'],st:{},d:'ต้นไม้วิญญาณสู้แทน รากรัดตรึงฝูง และป่าทั้งผืนตื่น'}
};
for(const k in JOB)(JOB[k].next||[]).forEach(c=>JOB[c].par=k);
const JROLE={novice:'เริ่มต้น',swordman:'ประชิด ทนทาน',lumen:'แทงก์ ป้องกัน',dawn:'แทงก์ ฮีลวงกว้าง',brute:'แทงก์ประชิด ตีหนัก',ruin:'ตีหนักเป็นแนว',magician:'เวทระยะไกล',warlock:'เวทสาป กัดกินฝูง',umbral:'เวทมืด ดูดฝูง',starmage:'เวทวงกว้าง',starfall:'เวทวงกว้างทั้งจอ',ranger:'ยิงไกล',gale:'ยิงรัวเร็ว',tempest:'ยิงรอบตัว',sharp:'ยิงไกลทะลุแนว',comet:'สไนเปอร์ทะลุจอ',rogue:'ตีเร็ว คริแรง',twin:'มีดคู่ ดูดเลือด',reaper:'เก็บมอนเลือดน้อย',thrower:'ปาดาวเด้ง',shadowstar:'ดาวหมุนบดฝูง',acolyte:'ฮีล บัฟ',priest:'ซัพพอร์ต ฮีลต่อเนื่อง',oracle:'ซัพพอร์ต ชุบชีวิต',shaman:'สาป เรียกวิญญาณ',elder:'สาปทั้งจอ'};Object.assign(JROLE,{"sunking": "แทงก์ เขตแสง", "riftlord": "ตีหนักเป็นแนวทั้งจอ", "abyss": "เวทมืด ดูดและกลืนฝูง", "galaxy": "เวทไฟ ล้างจอ", "eclipse": "ยิงไกล ล่าบอส", "typhoon": "ธนูวงกว้าง คุมฝูง", "nameless": "ลอบสังหาร ล่าฝูง", "starweaver": "ดาวกระจาย คุมพื้นที่", "eternal": "ซัพพอร์ต อมตะ", "ancient": "อัญเชิญ คุมฝูง"});
const JOBKEYS=['hat','weap','wt','c','h','hp','sp','delay','range','proj','magic','line'];
for(const k of ['swordman','magician','ranger','rogue','acolyte','lumen','brute','warlock','starmage','gale','sharp','twin','thrower','priest','shaman','dawn','ruin','umbral','starfall','tempest','comet','reaper','shadowstar','oracle','elder','sunking','riftlord','abyss','galaxy','eclipse','typhoon','nameless','starweaver','eternal','ancient']){const j=JOB[k],p=JOB[j.par];for(const key of JOBKEYS)if(j[key]===undefined&&p[key]!==undefined)j[key]=p[key]}
{const T4P={'sunking': 'dawn', 'riftlord': 'ruin', 'abyss': 'umbral', 'galaxy': 'starfall', 'eclipse': 'comet', 'typhoon': 'tempest', 'nameless': 'reaper', 'starweaver': 'shadowstar', 'eternal': 'oracle', 'ancient': 'elder'};for(const k in T4P){const j=JOB[k],p=JOB[T4P[k]];j.hp=(p.hp||1)+.15;j.delay=Math.round((p.delay||1)*.92*100)/100;const st={};for(const a in p.st)st[a]=p.st[a]+3;j.st=st}}
{const T4F={nameless:.214,typhoon:.4,sunking:.07,eclipse:.07,eternal:.252,riftlord:.55,galaxy:.18,starweaver:.21,abyss:.24,ancient:.28};for(const j of ['sunking','riftlord','abyss','galaxy','eclipse','typhoon','nameless','starweaver','eternal','ancient'])for(const k of JOB[j].sk){const s2=SK[k];s2.sp=Math.round(s2.sp*.55);if(s2.m&&T4F[j]&&!(j==='eternal'&&k==='et_temple'))s2.m=Math.round(s2.m*T4F[j]*1000)/1000}}
const jobPath=id=>{const a=[];let j=id;while(j){a.unshift(j);j=JOB[j].par}return a};
const WTOK={sword:['sword','great'],mage:['staff'],ranger:['bow'],rogue:['dagger'],aco:['mace','staff']};
const WTN={sword:'ดาบ',great:'ดาบยักษ์',staff:'คทา',bow:'ธนู',dagger:'มีดสั้น',mace:'กระบอง'};
const WB={sword:{atk:14},great:{atk:20},staff:{atk:5,matk:16},bow:{atk:13},dagger:{atk:11,crit:.04},mace:{atk:11,matk:9}};
const TIERN=['ไม้ลูกกวาด','เหล็กขิง','คริสตัล','ดาวตก','กุหลาบหนาม','คริสตัลหิมะ','คริสตัลหิมะ+','ดาวดับ','ดาวดับ+','ขนมมุก','ขนมมุก+','อาร์คานา I','อาร์คานา I+','อาร์คานา II','อาร์คานา II+','อาร์คานา III','อาร์คานา III+','อาร์คานา IV','อาร์คานา IV+','อาร์คานา V','อาร์คานา V+'],TMUL=[1,2.3,3.9,5.8].concat(Array.from({length:17},(_,k)=>{const L=(k+3)*10+5,h=l=>40+11.4*l;return+(5.8*(1+.5*(h(L)/h(25)-1))).toFixed(2)})),RARN=['ธรรมดา','หายาก','มหากาพย์','ตำนาน','มรกต','ทับทิม','ซากุระ','อาร์คานา'],RARC=['#fff','#7ab8ff','#d7a8ff','#ffd84a','#5ee08a','#ff5a5a','#ff8fd0','#ff7ad9'],RSLOT=[0,1,1,2,2,3,3,4],RAR_ARC=7,RAROPT=[0,1,2,3,3,4,4,4],OPTM=[1,1,1,1,1.15,1.25,1.35,1.4];
const gTier=lv=>lv<30?Math.max(0,Math.min(3,Math.floor((lv-1)/7))):Math.min(20,Math.floor(lv/10)+1);
const STN={str:'STR',agi:'AGI',vit:'VIT',int:'INT',dex:'DEX',luk:'LUK'},STATS=Object.keys(STN);
const STD={str:'พลังโจมตีกายภาพ (ไม่ใช้กับสายนักย่อง)',agi:'ความเร็วตี หลบ และพลังโจมตีสายนักย่อง',vit:'HP และเกราะ',int:'พลังเวท และ SP',dex:'แม่นยำ ตีเร็วนิดหน่อย เวท',luk:'คริติคอล หลบ'};
const OPT=[{k:'atk%',n:'พลังโจมตี',lo:4,hi:12},{k:'matk%',n:'พลังเวท',lo:4,hi:12},{k:'hp%',n:'HP สูงสุด',lo:4,hi:12},{k:'crit',n:'คริติคอล',lo:2,hi:8},{k:'aspd%',n:'ความเร็วตี',lo:3,hi:10},{k:'exp%',n:'EXP',lo:5,hi:15},{k:'gold%',n:'เหรียญ',lo:5,hi:20},{k:'allDmg%',n:'ดาเมจทั้งหมด',lo:2,hi:6},{k:'lifesteal',n:'ดูดเลือด',lo:1,hi:3},{k:'vsBoss%',n:'ดาเมจใส่บอส',lo:5,hi:15},{k:'move%',n:'ความเร็วเดิน',lo:3,hi:8}];
const OPTN={};OPT.forEach(o=>OPTN[o.k]=o.n);Object.assign(OPTN,{def:'เกราะ',killHeal:'ฟื้น HP ตอนฆ่า','el_fire%':'ดาเมจธาตุไฟ','vs_dark%':'ดาเมจใส่ธาตุมืด','vsm%':'ดาเมจใส่ขนาดกลาง','vsl%':'ดาเมจใส่ขนาดใหญ่','res_wind%':'กันดาเมจธาตุลม',regenP:'ฟื้น HP'});
const CARD={penguin:{d:'HP +6%',e:{'hp%':6}},snowball:{d:'ป้องกัน +4%',e:{'def%':4}},owl:{d:'คริติคอล +4',e:{crit:4}},crab:{d:'ป้องกัน +5%',e:{'def%':5}},penguin2:{d:'ความเร็วเดิน +5%',e:{'move%':5}},goat:{d:'ดาเมจใส่ขนาดกลาง +15%',e:{'vsm%':15}},owl2:{d:'คริติคอลดาเมจ +5%',e:{'critD%':5}},crab2:{d:'ต้านทานทุกธาตุ +5%',e:{'resAll%':5}},umbrella2:{d:'ต้านทานทุกธาตุ +3% HP +3%',e:{'resAll%':3,'hp%':3}},topiary2:{d:'ป้องกัน +3% HP +3%',e:{'def%':3,'hp%':3}},thornknight:{d:'ป้องกัน +5%',e:{'def%':5}},topiary:{d:'ป้องกัน +4%',e:{'def%':4}},snail2:{d:'ฟื้นฟูที่ได้รับ +6%',e:{'healRcv%':6}},snaprose2:{d:'คริติคอลดาเมจ +5%',e:{'critD%':5}},umbrella:{d:'ต้านทานทุกธาตุ +5%',e:{'resAll%':5}},snail:{d:'HP +6%',e:{'hp%':6}},snaprose:{d:'ดาเมจสกิล +5%',e:{'skill%':5}},lamb:{d:'ความเร็วเดิน +5%',e:{'move%':5}},chimebird:{d:'คริติคอล +4',e:{crit:4}},pinwheel:{d:'เกราะ +8',e:{def:8}},kiteking:{d:'ความเร็วตี +8%',e:{'aspd%':8}},jelly:{d:'ฆ่ามอนแล้วฟื้น HP 2%',e:{killHeal:2}},pjelly:{d:'ดาเมจธาตุไฟ +15%',e:{'el_fire%':15}},mush:{d:'HP สูงสุด +10%',e:{'hp%':10}},bmush:{d:'ดาเมจใส่ธาตุมืด +20%',e:{'vs_dark%':20}},bee:{d:'ความเร็วตี +8%',e:{'aspd%':8}},hornet:{d:'คริติคอล +6%',e:{crit:6}},ghost:{d:'ดาเมจใส่ขนาดกลาง +15%',e:{'vsm%':15}},golem:{d:'เกราะ +12',e:{def:12}},sgolem:{d:'ดาเมจทั้งหมด +6%',e:{'allDmg%':6}},puff:{d:'ความเร็วเดิน +8%',e:{'move%':8}},brumble:{d:'ดาเมจใส่ขนาดใหญ่ +20%',e:{'vsl%':20}},mushking:{d:'EXP +10%',e:{'exp%':10}},cloudcat:{d:'ดาเมจทั้งหมด +10% HP +10%',e:{'allDmg%':10,'hp%':10}}};
const BOOK={penguin:[[30,{'hp%':2}],[150,{'atk%':2,'matk%':2}]],snowball:[[30,{'def%':2}],[150,{'hp%':3}]],owl:[[30,{'critD%':2}],[150,{'atk%':2,'matk%':2}]],crab:[[30,{'def%':2}],[150,{'hp%':3}]],penguin2:[[30,{'hp%':2}],[150,{'atk%':2,'matk%':2}]],goat:[[30,{'def%':2}],[150,{'atk%':2,'matk%':2}]],owl2:[[30,{'critD%':2}],[150,{'hp%':3}]],crab2:[[30,{'resAll%':2}],[150,{'hp%':3}]],umbrella2:[[30,{'resAll%':2}],[150,{'hp%':3}]],topiary2:[[30,{'def%':2}],[150,{'atk%':2,'matk%':2}]],thornknight:[[30,{'def%':2}],[150,{'atk%':2,'matk%':2}]],topiary:[[30,{'def%':2}],[150,{'hp%':3}]],snail2:[[30,{'healRcv%':3}],[150,{'hp%':3}]],snaprose2:[[30,{'critD%':2}],[150,{'atk%':2,'matk%':2}]],umbrella:[[30,{'resAll%':2}],[150,{'hp%':3}]],snail:[[30,{def:3}],[150,{'hp%':3}]],snaprose:[[30,{'skill%':2}],[150,{'atk%':2,'matk%':2}]],lamb:[[30,{'move%':2}],[150,{'hp%':3}]],chimebird:[[30,{crit:1}],[150,{crit:2}]],pinwheel:[[30,{def:3}],[150,{def:5}]],jelly:[[30,{'hp%':2}],[150,{'hp%':3}]],pjelly:[[30,{'atk%':2}],[150,{'atk%':3}]],mush:[[30,{def:2}],[150,{def:4}]],bmush:[[30,{'matk%':2}],[150,{'matk%':3}]],bee:[[30,{'aspd%':2}],[150,{'aspd%':3}]],hornet:[[30,{crit:1}],[150,{crit:2}]],ghost:[[30,{'vs_dark%':5}],[150,{'allDmg%':2}]],golem:[[30,{def:3}],[150,{'hp%':3}]],sgolem:[[30,{'allDmg%':2}],[150,{'allDmg%':3}]],puff:[[20,{'move%':2}],[80,{'move%':3}]],brumble:[[1,{'allDmg%':2}],[5,{'hp%':4}]],mushking:[[1,{'exp%':3}],[5,{'exp%':5}]],cloudcat:[[1,{'allDmg%':3}],[5,{'vsBoss%':8}]]};
const LINKB={sword:{n:'นักดาบ',e:{'hp%':3}},mage:{n:'นักเวท',e:{'matk%':3}},ranger:{n:'นักธนู',e:{'aspd%':3}},rogue:{n:'นักย่อง',e:{crit:3}},aco:{n:'ผู้ศรัทธา',e:{'exp%':5}}};
const PETSK={jelly:['pot','เก็บยาอัตโนมัติ: วิ่งเก็บยาที่ตกให้ก่อนเสมอ'],pjelly:['gold','ทองจากมอน +8%'],mush:['mag','ระยะคาบของ +50%'],bmush:['el','ติดสถานะธาตุมืดใส่มอนทุก 8 วิ (ช่วยคอมโบ ไม่มีดาเมจ)'],bee:['move','วิ่งเร็วขึ้น 5%'],hornet:['el','ติดสถานะธาตุไฟใส่มอนทุก 8 วิ (ช่วยคอมโบ ไม่มีดาเมจ)']},PSTN=['ลูก','โตแล้ว','ร่างสุดท้าย'],PSTM=[1,2,2.5],PLR=[7,10,13];
const petTier=t=>Math.min(3,Math.floor((MT[t].lv-1)/7)),petReq=p=>p.stg>=2?null:p.stg===1?{aff:300,candy:15,ev:1,g:2000*(petTier(p.t)+1),lv:20}:{aff:100,candy:5,ev:0,g:500*(petTier(p.t)+1),lv:5};
const PETB={jelly:{'hp%':5},pjelly:{'atk%':4},mush:{def:5},bmush:{'matk%':4},bee:{'aspd%':4},hornet:{crit:3}};
const COS={cat:{n:'หมวกหูแมว',hat:'cat'},flower:{n:'มงกุฎดอกไม้',hat:'flower'},mushhat:{n:'หมวกเห็ดน้อย',hat:'mushhat'},crown:{n:'มงกุฎเยลลี่',hat:'crown'},cloud:{n:'ฮู้ดแมวเมฆ',hat:'cloud'}};
const REFR=[1,1,1,1,1,.8,.7,.6,.5,.4,.35,.3,.25,.2,.15];
const PACKS=[[0,'jelly',3],[0,'pjelly',2],[1,'mush',3],[1,'bmush',2],[2,'bee',3],[2,'hornet',2],[3,'ghost',2],[3,'golem',2],[3,'sgolem',1],[7,'lamb',3],[7,'chimebird',3],[7,'pinwheel',2]];
const ZMON=[['jelly','pjelly'],['mush','bmush'],['bee','hornet'],['ghost','golem','sgolem'],['puff'],['jelly'],['mush'],['lamb','chimebird','pinwheel'],['jelly'],['umbrella','snail','snaprose'],['umbrella'],['topiary','snail2','snaprose2'],['thornknight','snail2','snaprose2'],['umbrella2','thornknight','topiary2']],ZTIER=[1,2,3,4,4,3,2,4,1,4,4,4,4,4];
const ALLYN=['ปุกปุย','โมจิ','ถั่วแดง','ชาไทย'],ALLYJ=['swordman','acolyte','ranger','magician'];
