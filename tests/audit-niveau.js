// Relève les textes visibles qui parlent de « CM2 » (ou de la 6e) pour un enfant d'un autre niveau.
// Usage : node tests/audit-niveau.js <NIVEAU> [profondeur]
const {chromium,open,createChild}=require('./lib.js');
const LEVEL=process.argv[2]||'CE1',MAXD=+(process.argv[3]||2);
const RE=LEVEL==='CM2'?/a^/:(LEVEL==='6e'?/CM2/:/CM2|\b6e\b|sixième/i);
const SEL='#main [onclick], aside [onclick], header [onclick], #dailyMissionPanel [onclick]';
const norm=s=>s.replace(/child-[0-9-]+/g,'ID').replace(/\d+/g,'N');
(async()=>{
 const b=await chromium.launch();let p=await open(b);
 await createChild(p,'Cible',LEVEL);
 await p.evaluate(()=>{openLearnerHome(learnerProfiles.find(x=>x.name==='Cible').id);});
 const cible=await p.evaluate(()=>learnerProfiles.find(x=>x.name==='Cible').id);
 const seed=await p.evaluate(()=>({missionCM2:localStorage.getItem('missionCM2'),missionCM2Profiles:localStorage.getItem('missionCM2Profiles')}));
 await p.context().close();
 const OPEN="openLearnerHome(learnerProfiles.find(x=>x.name==='Cible').id);";
 const starts=[['Espace enfant',OPEN],['Écran famille',OPEN+'showFamilyHome()'],['Espace parent',OPEN+'showParent()']];
 const found=new Map(),seen=new Set();let screens=0;const errs=new Set();
 const grab=async(p,where)=>{
  const lines=await p.evaluate(()=>{document.querySelectorAll('#main details').forEach(d=>d.open=true);
   const t=[];const vis=e=>e&&e.offsetParent!==null;
   for(const root of [document.querySelector('header'),document.getElementById('main'),document.querySelector('aside'),document.getElementById('dailyMissionPanel')])if(vis(root))t.push(...root.innerText.split('\n'));
   document.querySelectorAll('#main [placeholder],#main [title],#main [aria-label]').forEach(e=>{if(vis(e))t.push(e.getAttribute('placeholder')||e.getAttribute('title')||e.getAttribute('aria-label'))});
   return t.map(x=>(x||'').trim()).filter(Boolean)});
  screens++;
  for(const l of lines)if(RE.test(l)){const k=l.slice(0,220);if(!found.has(k))found.set(k,where);}
  for(const e of p.errs)errs.add(e+' @ '+where);for(const d of p.dialogs)if(RE.test(d)&&!found.has(d))found.set(d,where+' (message)');
 };
 const actions=p=>p.evaluate(sel=>{document.querySelectorAll('#main details').forEach(d=>d.open=true);return [...document.querySelectorAll(sel)].filter(e=>e.offsetParent!==null&&!e.disabled).map(e=>({code:e.getAttribute('onclick'),label:(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,40)}))},SEL);
 const click=async(p,a)=>{const ok=await p.evaluate(({a,SEL})=>{document.querySelectorAll('#main details').forEach(d=>d.open=true);const el=[...document.querySelectorAll(SEL)].filter(e=>e.offsetParent!==null&&!e.disabled).find(e=>e.getAttribute('onclick')===a.code);if(!el)return false;el.setAttribute('data-t','1');return true},{a,SEL});if(!ok)return false;
  try{await p.locator('[data-t="1"]').first().click({timeout:1500});}catch(e){}
  await p.evaluate(()=>document.querySelectorAll('[data-t]').forEach(e=>e.removeAttribute('data-t'))).catch(()=>{});await p.waitForTimeout(30);return true;};
 for(const [name,code] of starts){
  const queue=[[]];
  while(queue.length){
   const path=queue.shift();
   p=await open(b,seed);p.promptAnswer='1234';
   await p.evaluate(c=>{eval(c)},code);await p.waitForTimeout(30);
   let ok=true;for(const a of path){if(!(await click(p,a))){ok=false;break;}}
   if(ok){
    const where=name+(path.length?' › '+path.map(x=>x.label||x.code).join(' › '):'');
    await grab(p,where);
    if(path.length<MAXD)for(const a of await actions(p)){if(!a.code||/delete|reset|import|export|print|download|backup/i.test(a.code))continue;const k=norm(a.code);if(seen.has(k)||(/ID/.test(k)&&!a.code.includes(cible)))continue;seen.add(k);queue.push([...path,a]);}
   }
   await p.context().close();
  }
 }
 console.log('NIVEAU '+LEVEL+' — '+screens+' écrans visités, '+found.size+' textes relevés');
 for(const [t,w] of found)console.log('• ['+w+'] '+t);
 if(errs.size)console.log('ERREURS:\n'+[...errs].join('\n'));
 await b.close();
})();
