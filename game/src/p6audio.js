/* ---------- audio: procedural chiptune BGM + SFX (Sound thread) ---------- */
const PPA=(()=>{
 let ac=null,master,mBus,sBus,echo,noiseBuf,pw={},cur=null,want=null,timer=null,poll=null,duckT=0;
 const ST=(()=>{try{return Object.assign({m:.5,s:.7,mute:false,mix:true},JSON.parse(localStorage.getItem('puffpuff-audio')||'{}'))}catch(e){return{m:.5,s:.7,mute:false,mix:true}}})();
 const store=()=>{try{localStorage.setItem('puffpuff-audio',JSON.stringify(ST))}catch(e){}};
 const mf=n=>440*Math.pow(2,(n-69)/12);
 /* ---- context, buses ---- */
 function init(){if(ac)return true;const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;
  try{ac=new C()}catch(e){ac=null;return false}
  master=ac.createGain();master.connect(ac.destination);
  const comp=ac.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;comp.connect(master);
  mBus=ac.createGain();sBus=ac.createGain();mBus.connect(comp);sBus.connect(comp);
  echo=ac.createDelay(1);const fb=ac.createGain(),eo=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2400;
  fb.gain.value=.28;eo.gain.value=.22;echo.connect(lp);lp.connect(fb);fb.connect(echo);lp.connect(eo);eo.connect(mBus);echo._in=echo;
  noiseBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  for(const duty of [.125,.25,.5]){const n=32,re=new Float32Array(n),im=new Float32Array(n);for(let k=1;k<n;k++)im[k]=2/(k*Math.PI)*Math.sin(k*Math.PI*duty);pw[duty]=ac.createPeriodicWave(re,im)}
  vols();return true}
 function vols(){if(!ac)return;const t=ac.currentTime,on=!ST.mute&&!document.hidden;
  master.gain.setTargetAtTime(on?1:0,t,.05);mBus.gain.setTargetAtTime(ST.m*ST.m*1.1*(duckT>t?.35:1),t,.15);sBus.gain.setTargetAtTime(ST.s*ST.s*.9,t,.03)}
 let iosU=0,iosEl=null;function iosMode(){try{if(navigator.audioSession)navigator.audioSession.type=ST.mix?'ambient':'playback'}catch(e){}if(ST.mix&&iosEl){try{iosEl.pause()}catch(e){}}}
 function iosUnlock(){if(iosU)return;iosU=1;iosMode();if(!ST.mix)try{const el=iosEl=document.createElement('audio');el.src='data:audio/wav;base64,UklGRsQPAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YaAPAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA';el.loop=true;el.setAttribute('playsinline','');el.setAttribute('x-webkit-airplay','deny');el.play().catch(()=>{iosU=0})}catch(e){}try{const b=ac.createBuffer(1,1,22050),s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start(0)}catch(e){}}
 function wake(){if(!init())return;iosUnlock();if(ac.state!=='running')ac.resume().catch(()=>{});if(!timer){timer=setInterval(sched,40);poll=setInterval(pick,500);pick()}}
 ['pointerdown','keydown','touchstart','touchend','click'].forEach(e=>addEventListener(e,wake,{capture:true,passive:true}));
 document.addEventListener('visibilitychange',()=>{if(!ac)return;vols();if(document.hidden)ac.suspend().catch(()=>{});else if(!ST.mute)ac.resume().catch(()=>{})});
 /* ---- voices ---- */
 function osc(type,f,t,dur,vol,dest,o={}){const g=ac.createGain(),s=ac.createOscillator();if(pw[type])s.setPeriodicWave(pw[type]);else s.type=type;
  s.frequency.setValueAtTime(f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,t+(o.slide||dur));if(o.vib){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=5.5;lg.gain.value=f*.012;l.connect(lg);lg.connect(s.frequency);l.start(t+.08);l.stop(t+dur+.2)}
  const a=o.a||.005,r=o.r||.06;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);
  if(o.dec)g.gain.exponentialRampToValueAtTime(Math.max(vol*o.dec,1e-4),t+dur);else g.gain.setValueAtTime(vol,t+Math.max(a,dur-r));
  g.gain.exponentialRampToValueAtTime(1e-4,t+dur+r);s.connect(g);g.connect(dest);if(o.wet)g.connect(echo);s.start(t);s.stop(t+dur+r+.02)}
 function noise(t,dur,vol,dest,type,f,o={}){const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;s.loop=true;fl.type=type;fl.frequency.setValueAtTime(f,t);if(o.to)fl.frequency.exponentialRampToValueAtTime(o.to,t+dur);fl.Q.value=o.q||1;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(1e-4,t+dur);s.connect(fl);fl.connect(g);g.connect(dest);s.start(t,Math.random()*.5);s.stop(t+dur+.02)}
 /* ---- music ---- */
 const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10],HMIN=[0,2,3,5,7,8,11],DOR=[0,2,3,5,7,9,10];
 const TR={
  title:{bpm:96,root:60,sc:MAJ,prog:[0,5,3,4,0,5,1,4],lead:.25,arp:1,dr:'k.......s.......',bs:'r.......f.......',rh:['x..x..x.x.x.....','x.x.x...x..x....'],seed:3},
  meadow:{bpm:116,root:65,sc:MAJ,prog:[0,3,4,0,5,3,1,4],lead:.25,arp:0,dr:'k...s..kk.k.s...',bs:'r...f...r.r.f...',rh:['x.x.x...x.x.xx..','x...x.x.x.x.x...','xx.x..x.x.......'],seed:11},
  forest:{bpm:98,root:62,sc:DOR,prog:[0,6,5,6,0,3,6,4],lead:'triangle',arp:1,dr:'k..k..s.k.....s.',bs:'r..r..f.r..f....',rh:['x..x..x.x.......','x.x...x...x.x...'],seed:23},
  crystal:{bpm:84,root:64,sc:MIN,prog:[0,5,2,6,0,5,3,4],lead:'sine',bell:1,arp:1,dr:'k.......s...h...',bs:'r.......r.......',rh:['x...x...x.x.....','x.....x.x...x...'],seed:31},
  bells:{bpm:122,root:67,sc:MAJ,prog:[0,4,5,3,0,4,3,4],lead:'sine',bell:1,arp:0,dr:'k.h.s.h.k.k.s.h.',bs:'r.f.r.f.r.f.r.f.',rh:['x.x.x.x.x...x...','x...x.x.x.x.....'],seed:41},
  town:{bpm:104,root:58,sc:MAJ,prog:[0,5,1,4,0,5,3,4],lead:.5,pad:1,swing:.18,dr:'k.h.s.h.k.hks.h.',bs:'r.f.u.f.r.f.u.f.',rh:['x.x.x...x..x.x..','x...xx..x.x.....'],seed:53},
  rose:{bpm:138,root:62,sc:HMIN,prog:[0,3,4,0,5,3,4,4],lead:'triangle',pad:1,steps:12,dr:'k...h...h...',bs:'r...f...f...',rh:['x...x.x.x...','x.....x...x.'],seed:61},
  dungeon:{bpm:118,root:60,sc:MIN,prog:[0,0,5,4,0,0,6,4],lead:.125,arp:0,dr:'k..kk.s.k..ks.s.',bs:'r.r.r.r.f.f.r.r.',rh:['x..x..x...x.x...','x.x.x...x..x....'],seed:71},
  snow:{bpm:90,root:57,sc:DOR,prog:[0,2,3,0,5,3,6,4],lead:'triangle',bell:0,arp:1,dr:'k.......s.....h.',bs:'r.......f...r...',rh:['x...x...x.x.x...','x.x.....x...x...'],seed:83},
  boss:{bpm:152,root:62,sc:HMIN,prog:[0,0,5,4,0,0,3,4],lead:.25,arp:1,dr:'k.s.k.s.kks.k.s.',bs:'r.rur.rur.rur.ru',rh:['x.xx.x.xx.x.x...','xx.x.xx.x.x.xxx.'],seed:97}
 };
 function rng(s){return()=>(s=s*16807%2147483647)/2147483647}
 function compose(tk){const r=rng(tk.seed*7919+1),n=tk.steps||16,mel=[];const rhy=tk.rh;
  const motif=b=>{const pat=rhy[Math.floor(r()*rhy.length)],out=[];let p=Math.floor(r()*3)*2;for(let i=0;i<n;i++)if(pat[i]==='x'){const strong=i%4===0;if(strong)p=[0,2,4][Math.floor(r()*3)]+(r()<.25?7:0);else p+=[-2,-1,1,1,2][Math.floor(r()*5)];let L=1;while(i+L<n&&pat[i+L]==='.'&&L<4)L++;out.push([i,Math.max(-3,Math.min(10,p)),L])}return out};
  const A=motif(),B=motif(),C=motif(),E=motif();
  const form=[A,B,A,C,A,B,E,null];
  tk.prog.forEach((c,bi)=>{let m=form[bi%8];if(!m){m=[[0,0,n/2|0],[n/2|0,4,n/4|0],[n*3/4|0,7,n/4|0]];if(bi%8===7&&tk.prog.length===8)m=[[0,4,4],[4,2,4],[8,1,4],[12,0,4]].filter(x=>x[0]<n)}mel.push(m)});
  tk.mel=mel}
 for(const k in TR)compose(TR[k]);
 const deg=(tk,d)=>{const s=tk.sc,o=Math.floor(d/7);return tk.root+s[((d%7)+7)%7]+12*o};
 function playStep(st,t){const tk=st.tk,n=tk.steps||16,bar=Math.floor(st.i/n)%tk.prog.length,i=st.i%n,ch=tk.prog[bar],dt=60/tk.bpm/4,bus=st.g;
  const sw=tk.swing&&i%2?dt*tk.swing:0;t+=sw;
  for(const[s,p,L]of tk.mel[bar])if(s===i){const f=mf(deg(tk,ch+p)+12);
   if(tk.bell){osc('sine',f,t,dt*L,.16,bus,{dec:.02,r:.3,wet:1});osc('sine',f*4.01,t,dt*.8,.035,bus,{dec:.01,r:.1})}
   else osc(tk.lead,f,t,dt*L*.92,tk.lead==='triangle'||tk.lead==='sine'?.2:.075,bus,{vib:L>2,wet:1,r:.05})}
  const b=tk.bs[i];if(b&&b!=='.'){const off=b==='f'?4:b==='u'?2:0;let L=1;while(i+L<n&&tk.bs[i+L]==='.')L++;osc('triangle',mf(deg(tk,ch+off)-12),t,dt*Math.min(L,6)*.9,.24,bus,{r:.05,dec:.45})}
  if(tk.arp&&i%2===0){const a=[0,2,4,7][(i/2)%4];osc(.125,mf(deg(tk,ch+a)+24),t,dt*.6,.025,bus,{dec:.2,wet:1})}
  if(i===0){for(const a of[0,2,4])osc('sine',mf(deg(tk,ch+a)),t,dt*n*.95,tk.pad?.045:.022,bus,{a:.15,r:.25})}
  const d=tk.dr[i];if(d==='k')osc('sine',150,t,.12,.4,bus,{to:45,slide:.1,dec:.01});else if(d==='s')noise(t,.12,.16,bus,'bandpass',1800,{q:.8});else if(d==='h')noise(t,.04,.06,bus,'highpass',7000)}
 function sched(){if(!ac||ac.state!=='running')return;const now=ac.currentTime;
  if(want!==(cur&&cur.k)){if(cur){const g=cur.g;g.gain.setTargetAtTime(0,now,.25);setTimeout(()=>{try{g.disconnect()}catch(e){}},1800);cur=null}
   if(want){const g=ac.createGain();g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(1,now+.6);g.connect(mBus);cur={k:want,tk:TR[want],g,i:0,t:now+.1}}}
  if(!cur)return;const dt=60/cur.tk.bpm/4;while(cur.t<now+.25){playStep(cur,cur.t);cur.i++;cur.t+=dt}
  if(duckT&&duckT<now){duckT=0;vols()}}
 const ZT={0:'meadow',1:'forest',2:'meadow',3:'crystal',4:'meadow',5:'dungeon',6:'meadow',7:'bells',8:'town',9:'rose',10:'rose',11:'rose',12:'dungeon',13:'rose',14:'snow',15:'snow',16:'snow'};
 let forced=null;function pick(){if(forced){want=forced;return}try{if(typeof run==='undefined'||!run||!P){want='title';return}if(P.dead){want=null;return}
  const bb=document.getElementById('bossBar');if((bb&&!bb.hidden)||(G.wb&&G.wb.boss&&!G.wb.boss.dead&&dist(P,G.wb.boss)<14)){want='boss';return}
  want=ZT[zoneAt(P.x,P.y)]||(MAP==='town'?'town':'meadow')}catch(e){want='title'}}
 /* ---- sfx ---- */
 const last={};const ok=(k,ms)=>{if(!ac||ac.state!=='running'||ST.mute)return false;const n=performance.now();if(last[k]&&n-last[k]<ms)return false;last[k]=n;return true};
 const arp=(ns,t,gap,type,vol,len,o)=>ns.forEach((n,i)=>osc(type,mf(n),t+i*gap,len,vol,sBus,o||{dec:.15,wet:1}));
 const SFX={
  hit:v=>{const t=ac.currentTime,f=520+Math.random()*160+(v||0);osc(.25,f,t,.05,.09,sBus,{to:f*.5,slide:.05});noise(t,.05,.12,sBus,'bandpass',2600,{q:1.5})},
  hurt:()=>{const t=ac.currentTime;osc('triangle',220,t,.12,.3,sBus,{to:90,slide:.12});noise(t,.08,.12,sBus,'lowpass',900)},
  kill:()=>{const t=ac.currentTime;noise(t,.22,.16,sBus,'bandpass',1200,{to:300,q:2});osc('sine',600,t,.12,.08,sBus,{to:1200,slide:.12})},
  boss:()=>{const t=ac.currentTime;noise(t,.9,.35,sBus,'lowpass',2000,{to:80});osc('sine',110,t,.6,.4,sBus,{to:35,slide:.6});arp([72,76,79,84,88],t+.35,.1,.5,.09,.35)},
  lvl:()=>{const t=ac.currentTime;arp([72,76,79,84],t,.08,.25,.1,.18);arp([79,84,88,91],t+.36,.06,.5,.07,.5,{dec:.2,vib:1,wet:1});arp([60,67,72],t+.36,0,'triangle',.18,.6,{dec:.3});duck(1.6)},
  job:()=>{const t=ac.currentTime;arp([67,72,76,79,84],t,.1,.25,.1,.2);arp([84,88,91,96],t+.55,0,.5,.06,1,{dec:.3,vib:1,wet:1});arp([48,55,60],t+.55,0,'triangle',.2,1,{dec:.3});noise(t+.55,.6,.06,sBus,'highpass',6000);duck(2.2)},
  coin:()=>{const t=ac.currentTime;osc(.5,mf(88),t,.05,.06,sBus,{});osc(.5,mf(93),t+.05,.16,.06,sBus,{dec:.1})},
  item:()=>{const t=ac.currentTime;arp([79,86],t,.06,'triangle',.18,.1)},
  card:()=>{const t=ac.currentTime;arp([79,83,86,91],t,.09,'triangle',.2,.5,{dec:.05,wet:1});noise(t,.6,.04,sBus,'highpass',8000)},
  chest:()=>{const t=ac.currentTime;arp([67,71,74,79,83,86],t,.06,.25,.08,.15);osc('sine',mf(91),t+.4,.6,.1,sBus,{dec:.05,wet:1})},
  refOk:()=>{const t=ac.currentTime;osc('square',1200,t,.04,.07,sBus,{to:300,slide:.04});noise(t,.15,.2,sBus,'bandpass',3500,{q:6});arp([84,88,91,96],t+.12,.06,'sine',.14,.3,{dec:.05,wet:1})},
  refBad:()=>{const t=ac.currentTime;noise(t,.15,.2,sBus,'bandpass',800,{q:3});arp([64,61,57],t+.08,.12,.5,.06,.14,{dec:.4})},
  refBreak:()=>{const t=ac.currentTime;noise(t,.4,.3,sBus,'lowpass',3000,{to:200});arp([64,60,55,48],t+.1,.12,.5,.07,.16,{dec:.4})},
  potion:()=>{const t=ac.currentTime;for(let i=0;i<3;i++)osc('sine',400+i*120,t+i*.06,.06,.15,sBus,{to:800+i*150,slide:.06})},
  heal:()=>{const t=ac.currentTime;arp([76,79,84],t,.05,'sine',.1,.25,{dec:.1,wet:1})},
  roll:()=>{const t=ac.currentTime;noise(t,.18,.12,sBus,'bandpass',600,{to:2400,q:1.2})},
  warp:()=>{const t=ac.currentTime;osc('sine',300,t,.45,.12,sBus,{to:1400,slide:.45,wet:1});noise(t,.45,.05,sBus,'highpass',3000,{to:9000})},
  die:()=>{const t=ac.currentTime;arp([72,71,70,69],t,.22,'triangle',.22,.25,{dec:.5});osc('triangle',mf(57),t+.9,1,.22,sBus,{dec:.05,vib:1})},
  revive:()=>{const t=ac.currentTime;arp([60,64,67,72,76],t,.07,'sine',.14,.3,{dec:.1,wet:1})},
  click:()=>{const t=ac.currentTime;osc(.5,mf(84),t,.025,.035,sBus,{r:.02})},
  catch:()=>{const t=ac.currentTime;arp([72,79,76,84],t,.07,.25,.08,.12)},
  sk_fire:()=>{const t=ac.currentTime;noise(t,.35,.22,sBus,'lowpass',400,{to:3000});osc('sawtooth',90,t,.25,.06,sBus,{to:40,slide:.25})},
  sk_water:()=>{const t=ac.currentTime;for(let i=0;i<4;i++)osc('sine',500+Math.random()*500,t+i*.04,.07,.12,sBus,{to:1500,slide:.07})},
  sk_wind:()=>{const t=ac.currentTime;noise(t,.35,.18,sBus,'bandpass',500,{to:4000,q:3})},
  sk_earth:()=>{const t=ac.currentTime;osc('sine',120,t,.3,.45,sBus,{to:40,slide:.3});noise(t,.25,.2,sBus,'lowpass',500)},
  sk_holy:()=>{const t=ac.currentTime;arp([84,88,91],t,.03,'sine',.12,.4,{dec:.05,wet:1});noise(t,.3,.04,sBus,'highpass',8000)},
  sk_dark:()=>{const t=ac.currentTime;osc(.125,220,t,.35,.07,sBus,{to:70,slide:.35,vib:1});noise(t,.3,.08,sBus,'lowpass',600,{to:150})},
  sk_neutral:()=>{const t=ac.currentTime;osc(.25,300,t,.15,.08,sBus,{to:1200,slide:.12});noise(t,.12,.1,sBus,'bandpass',2000,{to:5000})}
 };
 const ELS={fire:'sk_fire',water:'sk_water',wind:'sk_wind',earth:'sk_earth',holy:'sk_holy',dark:'sk_dark',ghost:'sk_dark',poison:'sk_dark',undead:'sk_dark'};
 function play(k,ms=50,v){if(!SFX[k]||!ok(k,ms))return;try{SFX[k](v)}catch(e){}}
 function duck(s){if(!ac)return;duckT=ac.currentTime+s;vols()}
 /* ---- settings UI ---- */
 function ui(){const zm=document.querySelector('#hud .zm');if(!zm||document.getElementById('sndB'))return;
  const st=document.createElement('style');st.textContent='#sndB{font-size:13px!important}#sndP{position:absolute;right:32px;top:0;z-index:30;width:168px;padding:8px 10px;background:var(--cream,#fff6e6);color:var(--cocoa,#4a2a22);border:3px solid var(--cocoa,#4a2a22);border-radius:14px;box-shadow:0 3px 0 var(--cocoa,#4a2a22);font:500 12px/1.3 Mitr,sans-serif;text-align:left}#sndP label{display:block;margin:2px 0 6px}#sndP input[type=range]{width:100%;accent-color:#ff8fb1}#sndP .mu{width:100%;height:28px;border-radius:9px;border:2.5px solid var(--cocoa,#4a2a22);background:var(--butter,#ffd45a);font:600 12px Mitr,sans-serif;color:var(--cocoa,#4a2a22)}';document.head.appendChild(st);
  const b=document.createElement('button');b.className='pp';b.id='sndB';const T=(th,en)=>(typeof LANG!=='undefined'&&LANG==='en')?en:th;b.setAttribute('aria-label',T('เสียง','Sound'));
  const p=document.createElement('div');p.id='sndP';p.hidden=true;
  p.innerHTML=`<label>${T('เพลง','Music')}<input type=range min=0 max=100 id=sndM></label><label>${T('เอฟเฟกต์','Effects')}<input type=range min=0 max=100 id=sndS></label><label style="display:flex;gap:6px;align-items:center"><input type=checkbox id=sndMix style="width:18px;height:18px">${T('เล่นพร้อมเพลงแอปอื่นได้','Mix with other apps\' music')}</label><button class=mu id=sndX></button>`;
  zm.appendChild(b);zm.appendChild(p);
  const sync=()=>{b.textContent=ST.mute||(!ST.m&&!ST.s)?'🔇':'🔊';p.querySelector('#sndM').value=Math.round(ST.m*100);p.querySelector('#sndS').value=Math.round(ST.s*100);p.querySelector('#sndMix').checked=!!ST.mix;p.querySelector('#sndX').textContent=ST.mute?T('เปิดเสียง','Unmute'):T('ปิดเสียงทั้งหมด','Mute all')};sync();
  b.addEventListener('click',e=>{e.stopPropagation();p.hidden=!p.hidden});
  p.addEventListener('click',e=>e.stopPropagation());p.addEventListener('pointerdown',e=>e.stopPropagation());
  p.addEventListener('input',e=>{if(e.target.id==='sndMix')return;if(e.target.id==='sndM')ST.m=e.target.value/100;if(e.target.id==='sndS'){ST.s=e.target.value/100;play('coin',120)}store();vols();sync()});
  p.querySelector('#sndMix').addEventListener('change',e=>{ST.mix=e.target.checked;store();iosMode();if(!ST.mix){iosU=0;iosUnlock()}sync()});
  p.querySelector('#sndX').addEventListener('click',()=>{ST.mute=!ST.mute;store();if(!ST.mute)wake();vols();sync()});
  document.addEventListener('pointerdown',e=>{if(!p.hidden&&!p.contains(e.target)&&e.target!==b)p.hidden=true},true)}
 ui();
 document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('button');if(b&&b.id!=='sndB')play('click',40)},true);
 return{play,ST,vols,TR,force:k=>{forced=k||null;pick()},out:()=>master,ctx:()=>ac,state:()=>({ctx:ac&&ac.state,track:cur&&cur.k,want})}
})();
/* ---- hooks: wrap existing game functions (append-only, no edits elsewhere) ---- */
{const H=(o,f)=>typeof o==='function'?f(o):o,ELS={fire:'sk_fire',water:'sk_water',wind:'sk_wind',earth:'sk_earth',holy:'sk_holy',dark:'sk_dark',ghost:'sk_dark',poison:'sk_dark',undead:'sk_dark'};
 pDmg=H(pDmg,o=>function(){const r=o.apply(this,arguments);if(r>0)PPA.play('hit',55);return r});
 rawHitP=H(rawHitP,o=>function(){const h=P&&P.hp;const r=o.apply(this,arguments);if(P&&P.hp<h)PPA.play('hurt',120);return r});
 kill=H(kill,o=>function(m){const r=o.apply(this,arguments);if(m&&m.boss)PPA.play('boss',300);else PPA.play('kill',70);return r});
 gain=H(gain,o=>function(){const l=P&&P.lv;const r=o.apply(this,arguments);if(P&&P.lv>l)PPA.play('lvl',500);return r});
 changeJob=H(changeJob,o=>function(){const j=P&&P.job;const r=o.apply(this,arguments);if(P&&P.job!==j)PPA.play('job',500);return r});
 cast=H(cast,o=>function(k,s){const r=o.apply(this,arguments);PPA.play(s&&s.heal?'heal':(s&&ELS[s.el])||'sk_neutral',90);return r});
 refine=H(refine,o=>function(it){const g=P&&P.gold,f=it&&it.ref;const r=o.apply(this,arguments);if(P&&it&&P.gold!==g)PPA.play(it.ref>f?'refOk':it.ref<f?'refBreak':'refBad',150);return r});
 pickup=H(pickup,o=>function(d){const r=o.apply(this,arguments);if(d)PPA.play(d.k==='gold'?'coin':'item',d.k==='gold'?70:90);return r});
 potion=H(potion,o=>function(){const n=P&&P.pots;const r=o.apply(this,arguments);if(P&&P.pots<n)PPA.play('potion',200);return r});
 roll=H(roll,o=>function(){const c=P&&P.rollCd;const r=o.apply(this,arguments);if(P&&P.rollCd>(c||0))PPA.play('roll',150);return r});
 swapMap=H(swapMap,o=>function(){const m=MAP;const r=o.apply(this,arguments);if(MAP!==m)PPA.play('warp',300);return r});
 openChest=H(openChest,o=>function(){const r=o.apply(this,arguments);PPA.play('chest',300);return r});
 die=H(die,o=>function(){const r=o.apply(this,arguments);if(P&&P.dead)PPA.play('die',1000);return r});
 reviveP=H(reviveP,o=>function(){const r=o.apply(this,arguments);PPA.play('revive',500);return r});
 chime=H(chime,()=>function(){PPA.play('card',300)});
}
