// Usage: node crawl.js <LEVEL> <maxDepth> [asideDepth]
const {chromium,open,alertBox,createChild,out}=require('./lib.js');
const fs=require('fs');
const LEVEL=process.argv[2]||'CM2',MAXD=+process.argv[3]||4,ASIDED=+(process.argv[4]||MAXD);
const norm=s=>s.replace(/child-[0-9-]+/g,'ID').replace(/'p\d:[a-z]+:\d+'/g,'PLANKEY').replace(/\d+/g,'N');
const SEL='#main [onclick], aside [onclick], header [onclick], #dailyMissionPanel [onclick], #main select[onchange], #main input[onchange], #main textarea[onchange], #main [oninput]';
async function listActions(p){
 return await p.evaluate(sel=>{document.querySelectorAll('#main details').forEach(d=>d.open=true);return [...document.querySelectorAll(sel)].filter(e=>e.offsetParent!==null&&!e.disabled).map(e=>({h:e.getAttribute('onclick')?'onclick':(e.getAttribute('onchange')?'onchange':'oninput'),code:e.getAttribute('onclick')||e.getAttribute('onchange')||e.getAttribute('oninput'),tag:e.tagName,label:(e.innerText||e.getAttribute('aria-label')||e.id||e.name||'').trim().replace(/\s+/g,' ').slice(0,60),zone:e.closest('aside')?'aside':(e.closest('header')?'header':(e.closest('#dailyMissionPanel')?'daily':'main'))}))},SEL);
}
async function fillInputs(p){
 await p.evaluate(()=>{const m=document.getElementById('main');if(!m)return;
  m.querySelectorAll('input,textarea').forEach(e=>{if(e.offsetParent===null||e.disabled||e.readOnly)return;const t=(e.type||'text').toLowerCase();
   if(t==='radio'){const g=m.querySelectorAll('input[type=radio][name="'+e.name+'"]');if(![...g].some(x=>x.checked))e.checked=true;return;}
   if(['checkbox','file','button','submit','range','color','hidden'].includes(t))return;
   if(e.value)return;
   if(t==='number')e.value='5';else if(t==='date')e.value='2026-12-15';else if(t==='time')e.value='10:00';else e.value='Texte de test 12';});});
}
async function act(p,a){
 const ok=await p.evaluate(({a,SEL})=>{document.querySelectorAll('#main details').forEach(d=>d.open=true);const norm=s=>s.replace(/child-[0-9-]+/g,'ID').replace(/'p\d:[a-z]+:\d+'/g,'PLANKEY').replace(/\d+/g,'N');
  const els=[...document.querySelectorAll(SEL)].filter(e=>e.offsetParent!==null&&!e.disabled);
  const code=e=>e.getAttribute(a.h);
  let el=els.find(e=>code(e)===a.code)||els.find(e=>code(e)&&norm(code(e))===norm(a.code));
  if(!el)return false;
  el.setAttribute('data-crawl-target','1');return true;},{a,SEL});
 if(!ok)return false;
 const loc=p.locator('[data-crawl-target="1"]').first();
 try{
  if(a.h==='onclick')await loc.click({timeout:2000});
  else{
   const tag=await loc.evaluate(e=>e.tagName+':'+(e.type||''));
   if(tag.startsWith('SELECT')){const n=await loc.evaluate(e=>e.options.length);const cur=await loc.evaluate(e=>e.selectedIndex);if(n>1)await loc.selectOption({index:(cur+1)%n});else return 'noopt';}
   else if(/checkbox|radio/.test(tag))await loc.click({timeout:2000});
   else if(/file/.test(tag))return 'file';
   else{await loc.fill(/number/.test(tag)?'7':(/date/.test(tag)?'2026-12-14':'Saisie de test 34'));await loc.evaluate(e=>e.dispatchEvent(new Event('change',{bubbles:true})));}
  }
 }catch(e){p.errs.push('CLICKFAIL '+e.message.split('\n')[0]);}
 await p.evaluate(()=>document.querySelectorAll('[data-crawl-target]').forEach(e=>e.removeAttribute('data-crawl-target'))).catch(()=>{});
 await p.waitForTimeout(40);
 return true;
}
(async()=>{
 const b=await chromium.launch();
 // seed via the app itself
 let p=await open(b);
 await createChild(p,'Cible',LEVEL);await createChild(p,'Autre',LEVEL==='CM2'?'CP':'CM2');
 await p.evaluate(()=>{openLearnerHome(learnerProfiles.find(x=>x.name==='Cible').id);showFamilyHome();});
 const seed=await p.evaluate(()=>({missionCM2:localStorage.getItem('missionCM2'),missionCM2Profiles:localStorage.getItem('missionCM2Profiles')}));
 const ids=await p.evaluate(()=>Object.fromEntries(learnerProfiles.map(x=>[x.name,x.id])));
 await p.context().close();
 const seen=new Map();const queue=[];const results=[];
 const consider=(a,path)=>{
  if(a.code.includes(ids['Autre'])||/ID/.test(norm(a.code))&&!a.code.includes(ids['Cible']))return; // only target child's card
  const depthLimit=(path.length?path[0].zone:a.zone)==='main'?MAXD:ASIDED;
  if(path.length+1>depthLimit)return;
  const k=a.h+'|'+norm(a.code);const c=seen.get(k)||0;if(c>=1)return;seen.set(k,c+1);queue.push([...path,a]);
 };
 p=await open(b,seed);
 for(const a of await listActions(p))consider(a,[]);
 await p.context().close();
 let n=0;
 while(queue.length){
  const path=queue.shift();n++;
  fs.writeFileSync(out('cur_'+LEVEL+'.txt'),n+' '+path.map(x=>x.code).join(' >> '));
  let p;
  const guard=new Promise(res=>setTimeout(()=>res('TIMEOUT'),25000));
  const work=(async()=>{
  p=await open(b,seed);let reached=true;
  if(/delete|Delete|supprim/i.test(path[path.length-1].code))p.promptAnswer='Cible';
  for(let i=0;i<path.length-1;i++){await fillInputs(p);const r=await act(p,path[i]);if(r!==true){reached=false;break;}}
  const last=path[path.length-1];
  const rec={level:LEVEL,zone:path[0].zone,path:path.map(x=>x.label||x.code).join(' › '),code:last.code,h:last.h,label:last.label};
  if(!reached){rec.status='NON TESTÉ';rec.note='chemin non rejouable (contenu aléatoire)';results.push(rec);await p.context().close();return;}
  await fillInputs(p);
  p.errs.length=0;p.dialogs.length=0;
  const before=await p.evaluate(()=>document.getElementById('main').innerHTML+'§'+document.querySelector('aside').innerHTML+'§'+JSON.stringify(localStorage)+document.body.className);
  let dl=false;p.once('download',()=>dl=true);let fc=false;p.once('filechooser',()=>fc=true);
  const r=await act(p,last);
  await p.waitForTimeout(60);
  const after=await p.evaluate(()=>document.getElementById('main').innerHTML+'§'+document.querySelector('aside').innerHTML+'§'+JSON.stringify(localStorage)+document.body.className).catch(e=>'NAVIGATED');
  const al=await alertBox(p).catch(()=>'' );
  const hard=p.errs.filter(e=>!e.startsWith('CLICKFAIL'));
  rec.errors=p.errs.slice();rec.alert=al;rec.dialogs=p.dialogs.slice();
  if(r!==true){rec.status='NON TESTÉ';rec.note=r===false?'élément introuvable au rejeu':('type '+r);}
  else if(hard.length||al){rec.status='FAIL';}
  else if(p.errs.length){rec.status='FAIL';rec.note='clic impossible';}
  else if(before===after&&!p.dialogs.length&&!dl&&!fc){rec.status='SANS EFFET';}
  else{rec.status='PASS';rec.note=(dl?'téléchargement ':'')+(fc?'sélecteur de fichier ':'')+(p.dialogs.length?'dialogue':'');}
  results.push(rec);
  if(rec.status==='PASS'||rec.status==='SANS EFFET'){for(const a of await listActions(p).catch(()=>[]))consider(a,path);}
  await p.context().close();
  })();
  const g=await Promise.race([work.then(()=>'ok',e=>'EXC '+e.message),guard]);
  if(g!=='ok'){results.push({level:LEVEL,zone:path[0].zone,path:path.map(x=>x.label||x.code).join(' › '),code:path[path.length-1].code,h:path[path.length-1].h,label:path[path.length-1].label,status:'BLOQUÉ',note:g,errors:[],dialogs:[]});try{await Promise.race([p.context().close(),new Promise(r=>setTimeout(r,3000))]);}catch(e){}}
  if(n%25===0)fs.writeFileSync(out('res_')+LEVEL+'.json',JSON.stringify(results,null,1));
  if(n%50===0)console.error(LEVEL,'done',n,'queue',queue.length);
 }
 fs.writeFileSync(out('res_')+LEVEL+'.json',JSON.stringify(results,null,1));
 const c={};results.forEach(r=>c[r.status]=(c[r.status]||0)+1);console.log(LEVEL,JSON.stringify(c));
 results.filter(r=>r.status==='FAIL'||r.status==='BLOQUÉ').forEach(r=>console.log('FAIL',r.path,'|',r.code,'|',r.errors.join(';'),r.alert,r.note||''));
 await b.close();
})();
