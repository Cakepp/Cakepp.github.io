/* v5.00 Tarot screen reskin (HANDOFF §9, boards 11–13). Same data (MAJ, MINOR, TDROP, UPC, tSlots, FOOL_GATES); new layout only. */
let TS={g:'all',up:0,sel:null};const TGC={skill:'#ff6f9c',eff:'#a35bef',stat:'#2f8fd6'};
const TSRC={skill:['บรัมเบิ้ล','ดันเจี้ยน'],eff:['ราชาว่าวพายุ','ทุ่งระฆังลม'],stat:['แมวเมฆยักษ์','บอสโลก']};
const tsShort=n=>n.replace(/^The /,'');
const tsDia=lv=>'<span class="tdia">'+[1,2,3,4,5].map(i=>`<i class="${i<=lv?'on':''}"></i>`).join('')+'</span>';
function tsCan(id){const t=TR(),o=t.maj[id];if(!o||o.lv>=5)return false;const c=UPC[o.lv];return o.n+Math.floor(t.sh/10)>=c}
function tsOn(id){const t=TR();return MAJ[id].g==='skill'?t.tk===id:t.eq.includes(id)}
function tsArt(k,cls){return TAROTI[k]?`<img class="${cls||''}" src="${TAROTI[k]}" alt="">`:`<span class="${cls||''} tnoart">${esc(k)}</span>`}
function tsDeck(){const t=TR(),ns=tSlots(),nx=TSLOT_LV[ns];let s='';
 for(let i=0;i<ns;i++){const id=t.eq[i];s+=id?`<button class="tslot" data-a="tsl:${id}" style="--gc:${TGC[MAJ[id].g]}">${tsArt(id)}</button>`:'<span class="tslot emp">+</span>'}
 if(nx)s+=`<span class="tslot lock">🔒<br>Lv${nx}</span>`;
 const sk=t.tk;return`<div class="tdeck"><div class="tskl">${sk?`<button class="tbig" data-a="tsl:${sk}">${tsArt(sk)}</button>`:'<span class="tbig emp">+</span>'}<span>ไพ่สกิล · ปุ่ม T</span></div>
 <div class="tdr"><div class="tdh"><span>ช่องไพ่ <b>${t.eq.length}/${ns}</b></span><span>เศษไพ่ <b class="y">${t.sh}</b></span></div><div class="tsl">${s}</div></div></div>`}
function tsGrid(){const t=TR();let ids=Object.keys(MAJ).filter(id=>TS.g==='all'||MAJ[id].g===TS.g);
 if(TS.up)ids.sort((a,b)=>(tsCan(b)-tsCan(a))||(!!t.maj[b]-!!t.maj[a]));else ids.sort((a,b)=>(!!t.maj[b]-!!t.maj[a]));
 return'<div class="tgrid">'+ids.map(id=>{const c=MAJ[id],o=t.maj[id],gc=TGC[c.g];
  if(!o)return`<button class="tcard unk" data-a="tsl:${id}" style="--gc:${gc}"><span class="tno">${c.no}</span><span class="tq">?</span><span class="tsrc">${TSRC[c.g][1]}</span></button>`;
  const cst=o.lv<5?UPC[o.lv]:0,pct=o.lv>=5?100:Math.min(100,Math.round(o.n/Math.max(1,cst)*100)),can=tsCan(id);
  return`<button class="tcard${TS.sel===id?' sel':''}" data-a="tsl:${id}" style="--gc:${gc}">${tsArt(id,'tart')}${tsOn(id)?'<em class="ton">ใส่</em>':''}${can?'<em class="tup">อัปได้</em>':''}${tsDia(o.lv)}<span class="tnm">${esc(tsShort(c.n))}</span><span class="tbar${can?' ok':''}"><i style="width:${pct}%"></i></span></button>`}).join('')+'</div>'}
function tsSheet(){const id=TS.sel;if(!id||!MAJ[id])return'';const t=TR(),c=MAJ[id],o=t.maj[id],gc=TGC[c.g];
 let h=`<div class="tsheet" style="--gc:${gc}"><button class="tsx" data-a="tsx" aria-label="ปิด">✕</button><div class="tsh1"><div class="tsbig">${tsArt(id)}</div><div class="tsi"><span class="tgl">${MGN[c.g]}</span> <b class="tno2">${c.no}</b><h4>${esc(c.n)}</h4>`;
 if(!o){h+=`<p class="small">ยังไม่มีไพ่ใบนี้</p></div></div>`}
 else{const nx=Math.min(5,o.lv+1),cst=o.lv<5?UPC[o.lv]:0,need=Math.max(0,cst-o.n);
  h+=`<div class="tlv">${tsDia(o.lv)} Lv ${o.lv}${o.lv<5?' → '+nx:' (เต็ม)'}</div><div class="teff">${esc(c.d(tMul(o.lv)))}${o.lv<5?`<br><span class="tnx">→ ${esc(c.d(tMul(nx)))}</span>`:''}${c.cd?`<br><span class="small">คูลดาวน์ ${c.cd} วิ</span>`:''}</div>`;
  if(o.lv<5)h+=`<div class="tcp"><span>ใบซ้ำ</span><b>${o.n}/${cst}</b></div><span class="tbar big${tsCan(id)?' ok':''}"><i style="width:${Math.min(100,Math.round(o.n/Math.max(1,cst)*100))}%"></i></span><p class="small">${need?`ขาด ${need} ใบ · ใช้เศษไพ่ ${need*10} ชิ้นแทนได้ (มี ${t.sh})`:'ใบซ้ำครบแล้ว'}</p>`;
  h+='</div></div>'}
 h+=`<div class="tdrop"><span>🎴 ดรอปจาก <b>${TSRC[c.g][0]}</b> (${TSRC[c.g][1]}) · ภารกิจปาร์ตี้ · ทดสอบไพ่</span><button class="sky" data-a="tsgo:${c.g}">ไปที่บอส</button></div>`;
 if(o){const on=tsOn(id),full=c.g!=='skill'&&!on&&t.eq.length>=tSlots();const cst=o.lv<5?UPC[o.lv]:0,fromN=Math.min(o.n,cst),rest=cst-fromN;
  h+=`<div class="tbtn"><button class="${on?'gr':'cream'}" data-a="tmq:${id}" ${full?'disabled':''}>${on?'ถอดไพ่':c.g==='skill'?'ใส่เป็นไพ่สกิล':full?'ช่องเต็ม':'ใส่ช่องว่าง'}</button>`+(o.lv<5?`<button class="gold" data-a="tmu:${id}" ${tsCan(id)?'':'disabled'}>อัปเป็น Lv ${o.lv+1}<small>${fromN?'ใบซ้ำ '+fromN:''}${fromN&&rest?' + ':''}${rest?'เศษ '+rest*10:''}</small></button>`:'<button class="gold" disabled>เลเวลเต็ม</button>')+'</div>'}
 return h+'</div>'}
function tsFoolCard(compact){const t=TR();return`<div class="tfool${compact?' cmp':''}">${tsArt('fool')}<div><b>0 The Fool <span class="y">Lv ${t.fool}/10</span></b><div>สเตตัสทุกค่า +${t.fool} · ไม่กินช่อง</div><div class="small">${t.fool>=10?'เลเวลเต็มแล้ว':t.fool>=foolCap()?'อัปต่อได้ที่ Lv '+FOOL_GATES[t.fool]:'อัปต่อ: ล้มมอน <b>'+Math.min(100,t.fk)+'/100</b> แล้วคุยกับหมอดูปุย'}</div>${t.fool<10&&t.fool<foolCap()?`<span class="tbar fool"><i style="width:${Math.min(100,t.fk)}%"></i></span>`:''}</div></div>`}
function tsMinor(){const t=TR(),used=Object.values(t.mi).reduce((a,b)=>a+b,0),SC={w:'#ff9a2a',c:'#3a9ae8',s:'#b8a8e0',p:'#ffc83a'};
 let h=`<div class="tmh"><div class="tmp"><span>แต้มไพ่</span><b>${t.cp}</b></div><p>ได้ตามเลเวลตั้งแต่ Lv ${TAR_LV} (ครบ 56 ราว Lv150) และเมื่อ EXP เต็มหลอดตอนเลเวลตัน${t.bank?' · แต้มสำรอง '+t.bank:''}</p><div class="tmu"><span>ลงแล้ว</span><b>${used}/56</b></div></div>`;
 for(const k in MINOR){const s=MINOR[k],n=t.mi[k]||0,full=n>=14;
  h+=`<div class="tmrow" style="--sc:${SC[k]}">${tsArt('mi_'+k,'tma')}<div class="tmi"><b>${s.n} ${n}/14</b><div class="tpip">${Array.from({length:14},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div><div class="small">ต่อใบ: ${esc(s.d)}</div><div class="tset"><em class="${full?'ok':''}">${full?'ครบชุด ✓':'ครบ 14'}</em> ${esc(s.sd)}</div></div><button class="${full?'gr':'gold'}" data-a="tmi:${k}" ${full||t.cp<=0?'disabled':''}>+<small>${full?'ครบ':'+1'}</small></button></div>`}
 return h+tsFoolCard(1)}
{const _tp=tarotPanel;tarotPanel=function(){const t=TR();if(!t.on)return _tp.apply(this,arguments);const tb=pTab.tarot||'major',nOwn=Object.keys(t.maj).filter(k=>MAJ[k]).length;
 let h=H3('ไพ่ทาโรต์')+tabs('tarot',[['major','ไพ่หลัก '+nOwn+'/21'],['minor','ไพ่รอง'+(t.cp?' ('+t.cp+')':'')],['fool','The Fool']])+'<div class="tarot2">';
 if(tb==='minor')h+=tsMinor();else if(tb==='fool')h+=tsFoolCard(0);
 else{h+=tsDeck()+`<div class="tflt">${[['all','ทั้งหมด'],['skill','สกิล'],['eff','เอฟเฟค'],['stat','สเตตัส']].map(([k,n])=>`<button data-a="tsg:${k}" class="${TS.g===k?'on':''}">${k!=='all'?`<i style="background:${TGC[k]}"></i>`:''}${n}</button>`).join('')}<button data-a="tso" class="${TS.up?'on':''}">⇅ อัปได้</button></div>`+tsGrid()+tsSheet()}
 return h+'</div>'}}
function tsGo(g){if(MAP!=='world'){closePanel();openPanel('warp');log('วาร์ปไปแผนที่โลกก่อน แล้วกด "ไปที่บอส" อีกครั้ง');return}
 let p=null;if(g==='skill')p=ALTAR;else if(g==='eff')p=BELLK;else if(G.wb&&G.wb.boss&&!G.wb.boss.dead)p=G.wb.boss;
 if(!p){log('แมวเมฆยักษ์ยังไม่เกิด รอประกาศบอสโลก');return}closePanel();goTo(p.x,p.y);log('กำลังเดินไปหา'+TSRC[g][0])}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#panel [data-a^="ts"]');if(!b||!P)return;const[a,x]=b.dataset.a.split(':');if(!/^ts(l|g|o|x|go)$/.test(a))return;e.stopPropagation();e.preventDefault();
 if(a==='tsl')TS.sel=TS.sel===x?null:x;else if(a==='tsg')TS.g=x;else if(a==='tso')TS.up=TS.up?0:1;else if(a==='tsx')TS.sel=null;else if(a==='tsgo'){tsGo(x);return}
 const pn=$('panel'),st=pn?pn.scrollTop:0;drawPanel();if(pn)pn.scrollTop=st},true);
