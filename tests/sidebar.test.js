// Chaque bouton de la colonne (salle de classe, défis, ateliers) + Mission du jour + Parents, pour un enfant actif de chaque niveau
const {chromium,open,alertBox,createChild,out}=require('./lib.js');
(async()=>{
 const b=await chromium.launch();const rows=[];let fail=0;
 for(const lv of (process.argv[2]||"CP,CE1,CE2,CM1,CM2,6e,5e,4e,3e").split(",")){
  const p=await open(b);await createChild(p,'T',lv);
  for(const ctx of (lv==='CM2'?['famille','espace']:['famille'])){
   const reset=async()=>{await p.evaluate(c=>{if(c==='famille')showFamilyHome();else{showLearnerHome();renderSubjects();}},ctx);};
   await reset();
   const n=await p.locator('aside button.subjectBtn').count();
   const sel=['#dailyMissionPanel button','#parentAccessButton'];
   const items=[];for(let i=0;i<n;i++)items.push(['aside button.subjectBtn',i]);sel.forEach(s=>items.push([s,0]));
   for(const [s,i] of items){
    await reset();
    const btn=p.locator(s).nth(i);
    if(!(await btn.count())||!(await btn.isVisible())){continue;}
    const label=(await btn.innerText()).replace(/\s+/g,' ').replace(/ ?\d+\/\d+$/,'').trim();const oc=await btn.getAttribute('onclick');
    const before=await p.innerHTML('#main');p.errs.length=0;p.dialogs.length=0;
    await btn.click();await p.waitForTimeout(30);
    const after=await p.innerHTML('#main');const al=await alertBox(p);
    const reserved=p.dialogs.some(d=>/réservé au profil CM2/.test(d))&&lv!=='CM2';const same=s==='#parentAccessButton'&&ctx==='famille'&&after.includes('Les espaces des enfants');
    const ok=!p.errs.length&&!al&&(before!==after||reserved||same);
    if(!ok)fail++;
    rows.push({level:lv,ctx,label,code:oc,status:ok?'PASS':'FAIL',note:(reserved?'refus explicite attendu (outil réservé au CM2) ':'')+(same?'déjà sur l\'espace famille ':'')+(al||'')+p.errs.join(';')+(before===after?' écran inchangé':'')+(p.dialogs.length?' dialogue: '+p.dialogs.join(';'):''),view:(await p.innerText('#main')).slice(0,60).replace(/\n+/g,' | ')});
    if(!ok)console.log('FAIL',lv,ctx,label,oc,rows[rows.length-1].note);
    await p.evaluate(()=>{const x=document.getElementById('runtimeErrorPanel');if(x)x.remove();});
   }
  }
  const mine=rows.filter(r=>r.level===lv);console.log(lv,'boutons testés:',mine.length,'PASS:',mine.filter(r=>r.status==='PASS').length);
  await p.context().close();
 }
 require('fs').writeFileSync(out('res_sidebar'+(process.argv[2]?'_'+process.argv[2].replace(/,/g,'-'):'')+'.json'),JSON.stringify(rows,null,1));console.log('FAIL='+fail);await b.close();
})();
