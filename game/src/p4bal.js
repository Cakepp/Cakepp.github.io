/* v5.00 QA/GD balance.
 * T3: own-kit SP cost x.7 (physical T3s were SP-starved at Lv80); the v4.99.1 damage multipliers are reverted.
 * Oracle: keep c_holy (main attack) on the default bar.  Ascended shapes x1.08 (by skill id, so deferred/zone hits count too). */
for(const j in JOB)if((JOB[j].t|0)===3)for(const k of(JOB[j].sk||[])){const s=SK[k];if(s&&s.sp)s.sp=Math.max(1,Math.round(s.sp*.7))}
{const _cs=coreSkills;coreSkills=function(){const d=_cs.apply(this,arguments);try{const N=BARN();for(const[k,rep]of[['c_holy','c_bless']]){const i=d.indexOf(k);if(i>=N){d.splice(i,1);const j=d.indexOf(rep);if(j>=0&&j<N)d.splice(j,1,k);else d.splice(N-1,0,k)}}}catch(e){}return d}}
/* GD (b): +4% flat damage while any skill is ascended (replaces x1.08 on the ascended skill) */
{const _pp=pmPre;pmPre=function(t,o){const r=_pp.apply(this,arguments);if(P&&P.asc&&typeof ascOk==='function'&&ascOk(P.asc))r.m*=1.04;return r}}
/* QA v5.04: per-job damage factor keyed on the CURRENT job (PMF is keyed on the T2 path, so it can't target T3/T4) */
const JDMF={reaper:1.35,shadowstar:1.25,nameless:.93,riftlord:.94,eclipse:.95};
{const _pq=pmPre;pmPre=function(t,o){const r=_pq.apply(this,arguments);const f=P&&JDMF[P.job];if(f)r.m*=f;return r}}
