setTimeout(()=>{try{if(window.JAMO)Object.assign(JAM,window.JAMO);document.querySelector('[data-n="0"]').click();const res={};
const JOBS=['brute','lumen','twin','thrower','sharp','gale','starmage','warlock','priest','shaman'];
const SUP={lumen:1,priest:1,shaman:1};
for(const j of JOBS){
 initP(newChar('t'));P.lv=20;for(const q of jobPath(j)){P.job=q;for(const k of JOB[q].sk)P.skl[k]=1}P.job=j;P.pts=5+19*5;
 const main=JOB[j].line==='rogue'?'agi':JOB[j].magic||['mage','aco'].includes(JOB[j].line)?'int':['bow','shur'].includes(JOB[j].wt)?'dex':'str';
 const sec=SUP[j]?'vit':JOB[j].line==='rogue'?'luk':main==='int'?'dex':'agi';
 const budget=P.pts;let spentMain=0;while(P.pts>=stCost(P.st[main])&&spentMain<budget*2/3){spentMain+=stCost(P.st[main]);addStat(main)}while(P.pts>=stCost(P.st[sec]))addStat(sec);
 let spt=19;for(const k of barSkills()){while(spt>0&&P.skl[k]<5){P.skl[k]++;spt--}}
 const wt=JOB[j].wt==='shur'?'dagger':JOB[j].wt==='mace'?'mace':JOB[j].wt;const wa=5+2.2*20;
 P.eq.weapon={id:999,k:'weapon',wt,tier:2,rar:0,ref:5,opts:[],cards:[],slots:0,n:'yard',base:{atk:wa,matk:wa}};
 derive();P.hp=P.mhp;P.sp=P.msp;buildSkills();
 mons=[];G.totems=[];G.zones=[];G.pr=[];G.tele=[];TM.length=0;
 const m=mkMon('golem',30,30,{temp:1});m.hp=m.mhp=1e9;m.atk=0;m.def=32;mons.push(m);MT.golem.el=MT.golem.el;
 const rg=Math.min(P.range,4);P.x=30-rg*.7;P.y=30;P.tg=m;
 for(let s=0;s<60*30;s++){m.x=30;m.y=30;m.kx=m.ky=0;m.st='idle';if(s%6===0){const bar=barSkills();for(let i=0;i<bar.length;i++){const k=bar[i],sk=SK[k];if(['leap','heal','revive'].includes(sk.k))continue;if((sk.k==='buff'||sk.k==='taunt')&&P.buffs.some(b=>b.k===k))continue;if(!(P.scd[k]>0)&&P.sp>=skData(k).sp){useSkill(i);break}}}update(1/30);P.tg=m}
 res[j]=Math.round((1e9-m.hp)/60)}
document.title=JSON.stringify(res)}catch(e){document.title='EXC '+e.message+e.stack}},800);
