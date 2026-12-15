/* ---------- Art Studio paper-doll renderer (px64, nearest) ---------- */
const ARTI=new Image();let ARTOK=false;const ARTP={};ARTI.onload=()=>{ARTOK=true;for(const k in HEROC)if(k.startsWith('A|'))delete HEROC[k]};ARTI.src=ART_IMG;
const HAIRN=['spiky','wavy','long','twintails','ponytail','bob','sidebraid','curlypuff'],AFR=['idle_0','walk_0','walk_1','attack_1','hit_0'];
const JWPN={novice:['sword_wood'],swordman:['sword_short'],lumen:['sword_star'],dawn:['sword_star'],brute:['sword_broad'],ruin:['sword_broad'],magician:['staff_wood'],warlock:['staff_orb'],umbral:['staff_orb'],starmage:['staff_comet'],starfall:['staff_comet'],ranger:['bow_wood'],gale:['bow_leaf'],tempest:['bow_leaf'],sharp:['bow_prism'],comet:['bow_prism'],rogue:['dagger'],twin:['dagger_twin_a','dagger_twin_b'],reaper:['sickle_crescent'],thrower:['dagger'],shadowstar:['dagger_twin_a','dagger_twin_b'],acolyte:['mace_star'],priest:['wand_candycane'],oracle:['staff_bell'],shaman:['staff_wood'],elder:['staff_bell']};
const OUTL={sword:'swordman',mage:'magician',ranger:'ranger',rogue:'rogue',aco:'acolyte'};
function artPiece(n){if(ARTP[n])return ARTP[n];const m=ART_MAP[n];if(!m)return null;const c=document.createElement('canvas');c.width=m[2];c.height=m[3];c.getContext('2d').drawImage(ARTI,m[0],m[1],m[2],m[3],0,0,m[2],m[3]);return ARTP[n]={c,m}}
const SKBASE=[253,212,180];
function recol(c,fn,mask){const g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height),a=d.data;const md=mask?mask.getContext('2d').getImageData(0,0,c.width,c.height).data:null;for(let i=0;i<a.length;i+=4)if(a[i+3]&&(!md||md[i+3]))fn(a,i);g.putImageData(d,0,0);return c}
const cv64=()=>{const c=document.createElement('canvas');c.width=c.height=64;return c};
function artFrame(L,job,fr){const j=JOB[job],path=jobPath(job),tier=j.t||0,line=tier?OUTL[JOB[path[1]].line]:null;
 if(L.art===2){const p=artPiece(`ref_${L.body===1?'girl':'boy'}_${fr}`);const o=document.createElement('canvas');o.width=48;o.height=46;if(p)o.getContext('2d').drawImage(p.c,p.m[4],p.m[5]);o.fl=flashOf(o);return o}
 const on=(tier?`outfit_${line}_t${tier}`:'outfit_starter')+'_'+fr,bn=`body_${L.body===1?'girl':'boy'}_${fr}`,hn='hair_'+HAIRN[L.hair%8];
 const put=(g,n)=>{const p=artPiece(n);if(p)g.drawImage(p.c,p.m[4],p.m[5]);return!!p};
 const sk=hx(LOOK.skin.c[L.skin]||'#ffd9bd'),f=sk.map((v,i)=>v/SKBASE[i]),tone=(a,i)=>{a[i]=Math.min(255,a[i]*f[0]);a[i+1]=Math.min(255,a[i+1]*f[1]);a[i+2]=Math.min(255,a[i+2]*f[2])};
 const c=cv64(),g=c.getContext('2d');
 if(line==='ranger'){const q=artPiece('back_quiver');if(q)g.drawImage(q.c,Math.round(34-q.c.width/2),Math.round(30-q.c.height/2))}
 const bc=cv64();put(bc.getContext('2d'),bn);if(L.skin)recol(bc,(a,i)=>{if(a[i]>150&&a[i]-a[i+2]>40&&a[i]-a[i+1]>20)tone(a,i)});g.drawImage(bc,0,0);
 const oc=cv64();put(oc.getContext('2d'),on);if(L.skin){const mk=cv64();if(put(mk.getContext('2d'),'m_'+on))recol(oc,tone,mk)}g.drawImage(oc,0,0);
 const hp=artPiece(hn+'_'+fr)||artPiece(hn);if(hp){const h=document.createElement('canvas');h.width=hp.c.width;h.height=hp.c.height;h.getContext('2d').drawImage(hp.c,0,0);const hc=hx(L.hc<0?(j.h||(path[1]&&JOB[path[1]].h)||'#7a4b35'):LOOK.hc.c[L.hc]);
  recol(h,(a,i)=>{for(let k=0;k<3;k++){const v=a[i+k]/255,m=v*hc[k];a[i+k]=Math.min(255,m+(255-m)*v*.3)}});g.drawImage(h,hp.m[4],hp.m[5])}
 const wo=fr==='attack_1'?[4,-4]:[0,0];(JWPN[job]||[]).map(w=>artPiece('wpn_'+w)).filter(Boolean).forEach((p,k)=>g.drawImage(p.c,Math.round(42-p.c.width/2+(k?-20:0)+wo[0]),Math.round(43-p.c.height/2+(k?2:0)+wo[1])));
 const o=document.createElement('canvas');o.width=64;o.height=61;const og=o.getContext('2d');og.translate(64,0);og.scale(-1,1);og.drawImage(c,0,0);o.fl=flashOf(o);return o}
function heroArt(L,job){const key='A|'+JSON.stringify(L)+job;if(HEROC[key])return HEROC[key];return HEROC[key]=AFR.map(f=>artFrame(L,job,f))}
