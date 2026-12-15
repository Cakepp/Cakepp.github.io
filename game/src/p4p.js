/* ---------- cloud save (claude.ai artifact db) + save indicator ---------- */
const CS={st:'off',wait:false,after:null,ref:null,dirty:false,busy:false,rev:-1,lastT:0,CH:60000};
function saveInd(){let e=document.getElementById('saveInd');if(!e){e=document.createElement('div');e.id='saveInd';document.body.appendChild(e)}
 e.textContent=CS.st==='ok'?'💾 เซฟแล้ว ☁️':CS.st==='err'?'💾 เซฟในเครื่องแล้ว (คลาวด์ยังไม่ได้)':'💾 เซฟแล้ว';e.className='on';clearTimeout(e._t);e._t=setTimeout(()=>e.className='',1800)}
function cloudLine(){return CS.st==='ok'?'☁️ เซฟคลาวด์เปิดอยู่: ความคืบหน้าเก็บไว้กับบัญชี Claude ของคุณ':CS.st==='load'?'☁️ กำลังโหลดเซฟจากคลาวด์...':CS.st==='err'?'⚠️ ต่อเซฟคลาวด์ไม่ได้ตอนนี้ เซฟเก็บในเครื่องนี้เท่านั้น':''}
async function cloudRead(){const m=await CS.ref.doc('save').get();if(!m.exists)return null;const d=m.data(),n=d.n|0;CS.bad=1;if(!n||n>40)return null;
 const parts=await Promise.all(Array.from({length:n},(_,i)=>CS.ref.doc('save'+i).get()));let s='',r=null;for(const p of parts){if(!p.exists)return null;const v=p.data();if(r===null)r=v.rev;if(v.rev!==r||(v.rev|0)<(d.rev|0))return null;s+=v.s}
 const o=parseSave(s);if(!o)return null;CS.bad=0;return {o,rev:Math.max(d.rev|0,r|0,o.rev|0),raw:s}}
async function cloudWrite(){if(!CS.ref||CS.busy||!CS.dirty||saveStale)return;CS.busy=true;CS.dirty=false;try{const raw=JSON.stringify(SAVE),rev=SAVE.rev|0,n=Math.ceil(raw.length/CS.CH)||1;
 for(let i=0;i<n;i++)await CS.ref.doc('save'+i).set({rev,s:raw.slice(i*CS.CH,(i+1)*CS.CH)});await CS.ref.doc('save').set({rev,n,t:Date.now()});CS.rev=rev;CS.lastT=Date.now();if(CS.st!=='ok'){CS.st='ok'}}
 catch(e){CS.dirty=true;CS.st='err'}finally{CS.busy=false}}
function cloudMark(){if(CS.ref){CS.dirty=true;if(Date.now()-CS.lastT>30000)cloudWrite()}}
function cloudFlush(){if(run)save();if(CS.ref&&CS.dirty)cloudWrite()}
function cloudDone(){CS.wait=false;try{drawSlots()}catch(e){}const f=CS.after;CS.after=null;if(f)f()}
async function cloudInit(){try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(e){}
 if(!window.claude||typeof claude.use!=='function')return;CS.wait=true;CS.st='load';const to=setTimeout(()=>{if(CS.wait){CS.st='err';cloudDone()}},10000);
 try{const db=await claude.use('db'),us=await claude.use('user');const id=us&&await us.id();if(!db||!id)throw 0;CS.ref=db.collection('data/users/'+id);
  const c=await cloudRead();clearTimeout(to);if(!c&&CS.bad){CS.ref=null;CS.st='err';cloudDone();return}if(!CS.wait&&slot>=0){if(c&&c.rev>saveRev){CS.ref=null;CS.st='err';try{banner('มีเซฟคลาวด์ที่ใหม่กว่า รีเฟรชหน้าเพื่อโหลด',4)}catch(e){}return}CS.st='ok';CS.dirty=true;cloudWrite();return}
  if(c&&c.rev>saveRev){SAVE=c.o;SAVE.slots=SAVE.slots.map(fixSlot);while(SAVE.slots.length<3)SAVE.slots.push(null);saveRev=c.rev;try{localStorage.setItem(KEY,c.raw)}catch(e){}SAVEMSG='';CS.rev=c.rev}
  else if(SAVE.slots.some(Boolean)&&(!c||saveRev>c.rev))CS.dirty=true;CS.st='ok';cloudDone();if(CS.dirty)cloudWrite()}
 catch(e){clearTimeout(to);CS.ref=null;CS.st=CS.st==='load'?'':CS.st;cloudDone()}}
setInterval(()=>{if(CS.dirty)cloudWrite()},30000);
addEventListener('pagehide',cloudFlush);document.addEventListener('visibilitychange',()=>{if(document.hidden)cloudFlush()});
