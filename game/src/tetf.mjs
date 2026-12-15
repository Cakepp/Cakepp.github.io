import { launch } from './cdp.mjs';
const job=process.argv[2]||'tetrasov',n=5;
const b = await launch('file:///home/user/qa/v3/test.html',{w:390,h:844,port:9700+Math.floor(Math.random()*50)});
await b.ev('localStorage.clear()');await b.send('Page.reload');await b.sleep(1500);
await b.ev(`document.querySelector('[data-n="0"]').click();document.querySelector('[data-cr="go"]')?.click()`);await b.sleep(800);
const E=s=>b.ev('__E('+JSON.stringify(s)+')').catch(e=>'ERR '+e.message);
console.log(await E(`(()=>{P.tour=9;document.getElementById('ask').hidden=true;P.job='${job}';P.lv=165;P.pts=600;autoStat();spRecalc();P.skl={};for(const j of jobPath(P.job))for(const s of JOB[j].sk||[])P.skl[s]=5;try{autoSkill()}catch(e){}derive();P.hp=P.mhp;P.sp=P.msp;P.pots=99;rlStart(${n});
 window.__c={};window.__f=0;window.__d={};const _c=cast;cast=function(k){__c[k]=(__c[k]||0)+1;return _c.apply(this,arguments)};const _f=elFuse;elFuse=function(){__f++;return _f.apply(this,arguments)};
 const _h=pDmg;pDmg=function(m,x,o){const r=_h.apply(this,arguments);if(m&&m.tag==='ch'&&m.boss&&r>0){const k=(o&&(o.sk||(o.basic?'basic':o.big?'big':'')))||'other';__d[k]=(__d[k]||0)+r}return r};return MAP})()`));
console.log(await E(`(()=>{const c=G.ch;for(const m of mons)if(m.tag==='ch'&&!m.dead)m.hp=1;P.auto=true;for(let i=0;i<4000&&G.ch&&c.st<1;i++)update(.05);__c={};__f=0;__d={};let tl=0,sp=0,sl=0;for(let i=0;i<1200&&G.ch&&c.st<2&&!P.dead;i++){if(c.gb)c.gb.frz=1;update(.05);tl+=.05;P.hp=P.mhp;sp+=P.sp/P.msp;sl+=(P.ering||[]).length}
 const tot=Object.values(__d).reduce((a,b)=>a+b,0);return JSON.stringify({t:tl.toFixed(0),ghp:c.gb&&Math.round(c.gb.hp/c.gb.mhp*100),dps:Math.round(tot/tl),fuse:__f,spAvg:(sp/(tl/.05)).toFixed(2),ringAvg:(sl/(tl/.05)).toFixed(2),casts:__c,dmg:Object.fromEntries(Object.entries(__d).map(([k,v])=>[k,Math.round(v/tot*100)]))})})()`));
b.close();process.exit(0)
