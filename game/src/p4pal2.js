/* ---------- v4.74 job spec §7: pal promotions at Lv120 and Lv160 (2 new moves + 1 passive each) ---------- */
for(const k in PAL_JOBS){const L=PAL_JOBS[k];if(L.length<5)L.push(L[L.length-1])}
palPromo=function(){let n=0;for(const l of PAL_PROMO_LV)if(P.lv>=l)n++;return Math.min(n,4)};
const PALM={tank:[['wr_rift','wr_wall'],['wr_split','ru_quake']],heal:[['et_angel','or_grace'],['et_temple','or_bell']],bow:[['ec_pierce','cm_volley'],['ec_turret','c_comet']],mage:[['gx_const','sfx_nova'],['gx_rain','sf_meteor']],knife:[['nm_mark','rp_moon'],['nm_scythe','rp_step']]};
const PALP={tank:['กันดาเมจ +5%',{dr:.05}],heal:['HP +10% · ฮีลแรงขึ้น 10%',{hp:.1,heal:.1}],bow:['พลังโจมตี +8%',{atk:.08}],mage:['พลังโจมตี +8%',{atk:.08}],knife:['พลังโจมตี +8%',{atk:.08}]};
const PALMM=[2.2,2.6],PALMCD=11;
const palMaster=k=>palTier(k)>=4;
function palPas(k){const n=Math.max(0,palTier(k)-2),p=PALP[k][1];return{dr:(p.dr||0)*n,hp:(p.hp||0)*n,atk:(p.atk||0)*n,heal:(p.heal||0)*n}}
const _palStatP2=palStat;palStat=function(a){const r=_palStatP2.apply(this,arguments);if(a.pal&&PALP[a.pal]){const p=palPas(a.pal);if(p.hp)a.mhp=Math.round(a.mhp*(1+p.hp));if(p.atk)a.atk=Math.round(a.atk*(1+p.atk));if(p.dr)a.dr=(a.dr||0)+p.dr}return r};
function palMoves(k){const pr=palTier(k),M=PALM[k];if(!M)return[];return[...(pr>=3?M[0]:[]),...(pr>=4?M[1]:[])]}
function palMove(a,t,sk,tier){const s=SK[sk];if(!s)return false;const col=EL[s.el||'neutral']?EL[s.el||'neutral'].c:'#ffe6a0',mul=PALMM[tier]*(bondOf(a.pal).lv>=10?1.05:1);
 if(s.k==='heal'||s.k==='revive'){const L=[P,...allies.filter(b=>!b.down&&!b.out)];if(!L.some(e=>e.hp<e.mhp*.8&&dist(e,a)<8))return false;const f=.08*(1+palPas(a.pal).heal);if(!P.dead&&dist(P,a)<8)healP(f);for(const b of allies)if(!b.down&&dist(b,a)<8){const v=Math.round(b.mhp*f);b.hp=Math.min(b.mhp,b.hp+v)}ring(a.x,a.y,3,'#8dff9a');if(t&&!t.dead&&s.m&&dist(a,t)<8)palDmg(a,t,mul*.6,col)}
 else if(s.k==='buff'){if(!t||t.dead||dist(a,t)>9)return false;a.pbT=G.t+8;burst(a,col,14);if(a.pal==='tank'||a.pal==='heal')for(const b of[a,...allies.filter(q=>q!==a&&!q.down&&dist(q,a)<6)])b.shd=Math.max(b.shd||0,Math.round(b.mhp*.1))}
 else{if(!t||t.dead)return false;const d=dist(a,t);if(d>Math.max(a.range,1.5)+4)return false;const self=s.k==='aoeSelf'||s.k==='dash'||s.k==='reap',c=self?a:t,r=self?2.5:2,x=c.x,y=c.y;
  if(self&&d>3.2)return false;
  if(s.k==='summon'||s.k==='meteor'){ring(x,y,r,col);for(let i=0;i<4;i++)later(.3+i*.4,()=>{for(const m of inR(x,y,r))palDmg(a,m,mul/4*1.2,col);burst({x,y},col,6)})}
  else{if(s.k==='line'||s.k==='chain')G.fx.push({k:'ln',x:a.x,y:a.y,x2:x,y2:y,l:.25,col});later(.25,()=>{for(const m of inR(x,y,r))palDmg(a,m,mul,col);ring(x,y,r,col);burst({x,y},col,10);G.shake=Math.max(G.shake,.12)})}}
 palSay(a,s.n+'!');anim(a,'cast',.2);return true}
const _palSkillP2=palSkill;palSkill=function(a,t){try{if(a&&a.pal&&!(a.down>0)&&!a.out){const L=palMoves(a.pal);a.pmc=a.pmc||{};for(let i=0;i<L.length;i++){const sk=L[i];if((a.pmc[sk]||0)>G.t)continue;if(palMove(a,t,sk,i<2?0:1)){a.pmc[sk]=G.t+PALMCD*(1+i*.15)*(bondOf(a.pal).lv>=10?.85:1);for(const q of L)if(q!==sk)a.pmc[q]=Math.max(a.pmc[q]||0,G.t+2.5);return true}}}}catch(e){console.error(e)}return _palSkillP2.apply(this,arguments)};
const _palSkTxtP2=palSkTxt;palSkTxt=function(k){const pr=palTier(k),M=PALM[k];let h=_palSkTxtP2.apply(this,arguments);if(!M)return h;const nm=a=>a.map(s=>SK[s]?SK[s].n:s).join(', ');
 return h+` · Lv120: ${nm(M[0])} + ${PALP[k][0]}${pr>=3?'':' (ปลด)'} · Lv160 ปรมาจารย์: ${nm(M[1])} + ${PALP[k][0]}${pr>=4?'':' (ปลด)'}`};
