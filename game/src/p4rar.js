/* ---------- v4.74 job spec §9.3: rarity gated by level (emerald 60+, ruby 100+, sakura 140+, arcana 160+) ---------- */
const RAR_LV=[0,0,0,0,60,100,140,160];let RARLV=null;
function rarCap(lv){let c=3;for(let r=4;r<RAR_LV.length;r++)if(lv>=RAR_LV[r])c=r;return c}
const _setRarG=setRar;setRar=function(it,r,msg){const c=rarCap(RARLV!=null?RARLV:(P?P.lv:1));if(r>c){if(it.rar>=c)return it;return _setRarG.call(this,it,c,null)}return _setRarG.apply(this,arguments)};
rarUp=function(it,m,lv){if(!m.boss)return it;RARLV=lv;try{const w=m.boss==='world';if(lv>=RAR_LV[7]&&R()<(w?.01:.0025))return setRar(it,RAR_ARC,'✨ ได้ของระดับอาร์คานา!');if(lv>=RAR_LV[6]&&R()<.015)return setRar(it,6,'🌸 ได้ของระดับซากุระ!');if(lv>=RAR_LV[5]&&R()<.05)return setRar(it,5,'❤️ ได้ของระดับทับทิม!');if(lv>=RAR_LV[4]&&R()<(w?.016:.006))return setRar(it,4,'💚 ได้ของระดับมรกต!');return it}finally{RARLV=null}};
