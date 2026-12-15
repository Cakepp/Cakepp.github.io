// QA/GD retune pass (v4.83)
{const SC=(ks,x)=>ks.forEach(k=>{if(SK[k])SK[k].m=+(SK[k].m*x).toFixed(4)});
 SC(['wr_rift','wr_wall','wr_split'],.6);SC(['ty_storm','ty_pull','ty_typhoon'],.8);SC(['su_ring','su_lance','su_fall'],1.75);
 SC(['e_parade','el_root','el_spirit','sm_fly','c_holy'],1.5);SC(['ec_turret','ec_pierce','ec_eclipse'],1.15);SC(['sw_net','sw_bounce','sw_veil'],1.3);}
PMF.shaman=.9;
// T4 magic boss passive
const JOB_VSB={galaxy:80,abyss:130,umbral:80,starfall:80,oracle:40,elder:40};
{const _tbRT=treeB;treeB=function(B){const r=_tbRT.apply(this,arguments);const v=P&&JOB_VSB[P.job];if(v)B['vsBoss%']=(B['vsBoss%']||0)+v;return r}}
// tree: 30 row ranks, per-path value scale f on shapes and picks
TR_ROWCAP=30;
const TRF_J={sunking:.30,riftlord:.30,abyss:.30,galaxy:.90,eclipse:.15,typhoon:.30,nameless:.10,starweaver:.45,eternal:.30,ancient:.60},TRF={};
for(const j in TRF_J){try{const p=jobPath(j);if(p&&p[2])TRF[p[2]]=TRF_J[j]}catch(e){}}
let TRF1=0;function trF(){if(TRF1>0)return 1;const p=treePath();return p&&TRF[p]||1}
for(const j in JOB_VSB)if(JOB[j])JOB[j].d+=' · ติดตัว: ดาเมจใส่บอส +'+JOB_VSB[j]+'%';
for(const k of['e_parade','el_root']){const s=SK[k];if(!s)continue;s.ticks=Math.round(s.ticks/2);s.m=+(s.m*2).toFixed(4);(s.mods||[]).forEach(m=>{if(m.ticks===4){m.ticks=2;m.d='+2 ครั้ง'}})}
// GD: auto-spend = max main skills (bar order) first, then tree with Boss / Farm branch preference
let TR_PREF=null;
function trPrefK(pth,i){if(!TR_PREF||!TRTY[pth])return 0;return TRTY[pth][i]===TR_PREF?1:0}
function skAutoMain(){spRecalc();const seen=new Set(),ord=[];for(const k of barSkills().concat(coreSkills()))if(k&&!TSK[k]&&!P2K.has(k)&&!seen.has(k)&&skKnown(k)){seen.add(k);ord.push(k)}let n=0;for(const k of ord){while(P.spt>0&&(P.skl[k]||0)<skMax(k)){P.spt--;P.skl[k]=(P.skl[k]||0)+1;n++}}return n}
{const _taRT=trAuto;trAuto=function(mode){const m=mode==='farm'?'s':'b';let n=0;try{n+=skAutoMain()}catch(e){console.error(e)}TR_PREF=m;try{n+=_taRT()}finally{TR_PREF=null}spRecalc();return n}}
// GD: redesign trap nodes. tw3s2 backstab -> 'behind' (end behind target + 1 s sure dodge); sh1s3 lance -> 'pierceline' (narrow line, pierces all, no 2nd hit / no twice mod)
{const OV={tw3s2:['behind',null],sh1s3:['pierceline',-1]};for(const pth in TRSK)for(const k in TRSK[pth])for(const n of TRSK[pth][k])if(OV[n.id]){n.s=OV[n.id][0];if(OV[n.id][1]!=null)n.mi=OV[n.id][1]}}
TRSHT.behind='พุ่งไปจบหลังเป้า แล้วหลบการโจมตีได้แน่นอน 1 วิ';TRSHT.pierceline='ลำแคบลงครึ่งหนึ่ง แต่ทะลุทุกตัวในแนว (ไม่มีนัดซ้ำ)';
TRPRE.pierceline=s=>{s.w*=.5};
{const _tpRT=trPost;trPost=function(n,k,s,t){if(n&&n.s==='behind'){if(t&&!t.dead){const a=Math.atan2(t.y-P.y,t.x-P.x),x=t.x+Math.cos(a)*.9,y=t.y+Math.sin(a)*.9;if(!blocked(x,y)){P.x=x;P.y=y}}P.moonT=Math.max(P.moonT||0,G.t+1);txt(P,'หลบ!','#a8e8ff');return}return _tpRT.apply(this,arguments)}}
// fix: skills added to JOB.sk after SKT was built (T2 third actives from p4t2) had no tier -> stuck at Lv5. Rebuild missing tiers.
for(const j in JOB)for(const s of JOB[j].sk||[]){const t=JOB[j].t|0;if(SKT[s]==null||t<SKT[s])SKT[s]=t}
