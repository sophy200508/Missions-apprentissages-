// Espace parent : profils (renommer, changer, ajouter, supprimer), réinitialisation, pilotage annuel, dossier annuel, sauvegarde/restauration
const {chromium,open,alertBox,createChild,out}=require('./lib.js');
const fs=require('fs'),path=require('path');
const R=[];const rec=(name,ok,note)=>{R.push({name,ok,note:note||''});console.log((ok?'PASS':'FAIL')+' | '+name+(note?' | '+note:''));};
const store=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('missionCM2Profiles')));
const snap=async p=>{const s=await store(p);return Object.fromEntries(s.profiles.map(x=>[x.name,JSON.stringify(x.data)]));};
(async()=>{
 const b=await chromium.launch();let p=await open(b);
 await createChild(p,'Ana','CP');await createChild(p,'Bob','CM2');await createChild(p,'Cléo','5e');
 // progression réelle pour chacun
 await p.evaluate(()=>{const id=n=>learnerProfiles.find(x=>x.name===n).id;
  openLearnerHome(id('Ana'));openCPLesson(0);cpCurriculum[0].quiz.forEach((q,i)=>document.getElementById('cpq-'+i+'-'+q[2]).click());finishCPLesson(0);
  openLearnerHome(id('Bob'));selectSubject('fr');openLesson(0);courses[0].lessons[0].quiz.forEach((q,i)=>choose(i,q[2]));finishLesson();
  openLearnerHome(id('Cléo'));openCycle4Lesson('5e',0);cycle4Curricula['5e'][0].quiz.forEach((q,i)=>answerCycle4Question('5e',0,i,q[2]));finishCycle4Lesson('5e',0);showFamilyHome();});
 let s0=await snap(p);
 rec('Préparation : 3 enfants avec chacun une leçon validée',JSON.parse(s0.Ana).cpCompleted.length===1&&JSON.parse(s0.Bob).completed.length===1&&JSON.parse(s0['Cléo']).cinquiemeCompleted.length===1&&!p.errs.length,p.errs.join(';'));
 // Espace parent
 p.errs.length=0;await p.click('#main button[onclick="showParent()"]');await p.waitForTimeout(50);
 rec('Ouvrir l\'espace parent',!p.errs.length&&!!(await p.$('#learnerProfileSelect')),p.errs.join(';'));
 // changer de profil par la liste
 const bobId=await p.evaluate(()=>learnerProfiles.find(x=>x.name==='Bob').id);
 await p.selectOption('#learnerProfileSelect',bobId);
 const swBtn=p.locator('#main button[onclick="switchLearnerProfile()"]');if(await swBtn.count())await swBtn.click();await p.waitForTimeout(50);
 let s1=await snap(p);
 rec('Changer de profil (liste parent) → Bob',await p.evaluate(()=>learnerProfiles.find(x=>x.id===activeLearnerId).name)==='Bob'&&JSON.stringify(s1)===JSON.stringify(s0)&&!p.errs.length,p.errs.join(';'));
 // renommer
 await p.fill('#renameLearnerName','Robert');await p.click('#main button[onclick="renameLearnerProfile()"]');await p.waitForTimeout(50);
 s1=await snap(p);
 rec('Renommer l\'enfant actif',('Robert' in s1)&&!('Bob' in s1)&&JSON.parse(s1.Robert).completed.length===1&&s1.Ana===s0.Ana&&s1['Cléo']===s0['Cléo']&&!p.errs.length,Object.keys(s1).join(',')+p.errs.join(';'));
 // réinitialiser la progression de l'enfant actif : niveau conservé, autres intacts
 const anaId=await p.evaluate(()=>learnerProfiles.find(x=>x.name==='Ana').id);
 await p.evaluate(id=>{openLearnerHome(id);showParent();},anaId);
 const before=await snap(p);
 await p.click('#main button[onclick="resetProgress()"]');await p.waitForTimeout(50);
 const after=await snap(p);const ana=JSON.parse(after.Ana);
 rec('Réinitialiser la progression (enfant actif seulement)',ana.cpCompleted.length===0&&ana.xp===0&&after.Robert===before.Robert&&after['Cléo']===before['Cléo']&&!p.errs.length,p.errs.join(';'));
 rec('Réinitialiser : le niveau scolaire de l\'enfant est conservé',ana.familyProfile.schoolLevel==='CP'&&ana.familyProfile.learnerName==='Ana','niveau après réinitialisation = '+ana.familyProfile.schoolLevel);
 // pilotage annuel
 await p.evaluate(()=>{showParent();showAnnualPlanner();});
 await p.locator('#main details').first().evaluate(d=>d.open=true);
 const sel=p.locator('#main select[onchange^="setPlanStatus"]').first();await sel.selectOption('doing');
 const note=p.locator('#main [onchange^="updatePlanNote"]').first();await note.fill('note test');await note.evaluate(e=>e.dispatchEvent(new Event('change',{bubbles:true})));
 await p.evaluate(()=>showAnnualPlanner());
 const pl=await p.evaluate(()=>Object.values(JSON.parse(localStorage.getItem('missionCM2Profiles')).profiles.find(x=>x.name==='Ana').data.annualPlan)[0]);
 rec('Pilotage annuel : état et note enregistrés',pl&&pl.status==='doing'&&pl.note==='note test'&&!p.errs.length,JSON.stringify(pl)+p.errs.join(';'));
 // dossier annuel imprimable
 await p.evaluate(()=>{showParent();showIEFReport();});p.errs.length=0;
 const [popup]=await Promise.all([p.context().waitForEvent('page',{timeout:5000}).catch(()=>null),p.click('#main button[onclick="generateIEFReport()"]')]);
 const ptxt=popup?await popup.evaluate(()=>document.body.innerText).catch(()=>''):'';
 rec('Générer le dossier annuel imprimable',!!popup&&ptxt.includes('Généré le')&&!p.errs.length,(popup?ptxt.match(/Généré le[^\n]*/)?.[0]:'pas de fenêtre')+' '+p.errs.join(';'));
 if(popup)await popup.close();
 // carnet de travaux : ajout avec pièce jointe, téléchargement, suppression (enfant actif : Ana)
 await p.evaluate(()=>{showParent();showEvidenceJournal();});p.errs.length=0;
 const txtFile=out('preuve.txt');fs.writeFileSync(txtFile,'Compte rendu de test');
 await p.fill('#evTitle','Expérience de test');await p.selectOption('#evSubject',{index:1}).catch(()=>{});await p.setInputFiles('#evAttachment',txtFile);
 await p.click('#main button[onclick="addEvidence()"]');await p.waitForTimeout(300);
 let ev=await p.evaluate(()=>JSON.parse(localStorage.getItem('missionCM2Profiles')).profiles.map(x=>[x.name,(x.data.evidenceLog||[]).length]));
 rec('Carnet de travaux : ajouter un travail avec pièce jointe',ev.find(x=>x[0]==='Ana')[1]===1&&ev.filter(x=>x[0]!=='Ana').every(x=>x[1]===0)&&!p.errs.length,JSON.stringify(ev)+p.errs.join(';')+p.dialogs.slice(-1).join(''));
 const dlBtn=p.locator('#main button[onclick^="downloadEvidenceAttachment"]').first();
 if(await dlBtn.count()){const [d2]=await Promise.all([p.waitForEvent('download',{timeout:5000}).catch(()=>null),dlBtn.click()]);rec('Carnet de travaux : télécharger la pièce jointe',!!d2&&!p.errs.length,d2?d2.suggestedFilename():'pas de téléchargement');}
 else rec('Carnet de travaux : télécharger la pièce jointe',false,'bouton absent');
 await p.locator('#main button[onclick^="deleteEvidence"]').first().click();await p.waitForTimeout(80);
 ev=await p.evaluate(()=>JSON.parse(localStorage.getItem('missionCM2Profiles')).profiles.find(x=>x.name==='Ana').data.evidenceLog.length);
 rec('Carnet de travaux : supprimer un travail',ev===0&&!p.errs.length,'restants='+ev+' '+p.errs.join(';'));
 // sauvegarde individuelle : export puis import dans le même enfant (Ana)
 await p.evaluate(()=>{showParent();});
 const refOne=await snap(p);
 const [d3]=await Promise.all([p.waitForEvent('download'),p.locator('#main button[onclick="exportProgress()"]').first().click()]);
 const one=out('enfant-test.json');await d3.saveAs(one);
 await p.evaluate(()=>{state.xp=999;save();});
 p.dialogs.length=0;await p.setInputFiles('#importFile',one);await p.waitForTimeout(300);
 const backOne=await snap(p);
 rec('Sauvegarde individuelle : exporter puis réimporter (enfant actif seulement)',JSON.parse(backOne.Ana).xp===JSON.parse(refOne.Ana).xp&&JSON.parse(backOne.Ana).familyProfile.schoolLevel==='CP'&&backOne.Robert===refOne.Robert&&backOne['Cléo']===refOne['Cléo']&&!p.errs.length,p.dialogs.slice(-1).join('')+' '+p.errs.join(';'));
 // sauvegarde familiale → modification → restauration
 await p.evaluate(()=>showFamilyHome());
 const ref=await snap(p);
 const [dl]=await Promise.all([p.waitForEvent('download'),p.click('text=Sauvegarder tous les enfants')]);
 const file=out('famille-test.json');await dl.saveAs(file);
 const bk=JSON.parse(fs.readFileSync(file,'utf8'));
 rec('Sauvegarder tous les enfants (fichier téléchargé)',bk.profiles.length===4&&bk.profiles.some(x=>x.name==='Robert'),'profils: '+bk.profiles.map(x=>x.name).join(','));
 p.promptAnswer='Robert';await p.locator('.childHomeCard',{hasText:'Robert'}).locator('button',{hasText:'Supprimer'}).click();await p.waitForTimeout(50);
 rec('Supprimer Robert avant restauration',!('Robert' in await snap(p)),'');
 p.dialogs.length=0;await p.setInputFiles('#familyImportFile',file);await p.waitForTimeout(300);
 const rest=await snap(p);
 rec('Restaurer une sauvegarde familiale (données identiques)',Object.keys(ref).every(k=>rest[k]===ref[k])&&Object.keys(rest).length===4&&!p.errs.length,p.dialogs.slice(-1)[0]+' '+Object.keys(ref).filter(k=>rest[k]!==ref[k]).join(','));
 // fichier invalide : rien ne change
 const bad=out('invalide.json');fs.writeFileSync(bad,'{"app":"autre"}');p.dialogs.length=0;
 await p.setInputFiles('#familyImportFile',bad);await p.waitForTimeout(300);
 const afterBad=await snap(p);
 rec('Fichier de restauration invalide : profils conservés',JSON.stringify(afterBad)===JSON.stringify(rest)&&p.dialogs.some(d=>d.includes('invalide')),p.dialogs.join(';'));
 // bilan familial → ouvrir cet espace
 await p.evaluate(()=>{showParent();showFamilyComparison();});p.errs.length=0;
 const cleoId=await p.evaluate(()=>learnerProfiles.find(x=>x.name==='Cléo').id);
 await p.click(`#main button[onclick="activateLearnerFromFamily('${cleoId}')"]`);await p.waitForTimeout(50);
 rec('Bilan familial → Ouvrir cet espace (Cléo)',await p.evaluate(()=>learnerProfiles.find(x=>x.id===activeLearnerId).name)==='Cléo'&&JSON.stringify(await snap(p))===JSON.stringify(rest)&&!p.errs.length,p.errs.join(';'));
 // fiche famille : prénom de l'enfant actif
 const bf=await snap(p);await p.fill('#learnerName','Chloé');await p.click('#main button[onclick="saveFamilyProfile()"]');await p.waitForTimeout(50);
 const af=await snap(p);
 rec('Fiche famille : enregistrer le prénom de l\'enfant actif',('Chloé' in af)&&!('Cléo' in af)&&af.Ana===bf.Ana&&af.Robert===bf.Robert&&!p.errs.length,Object.keys(af).join(','));
 // supprimer tous les enfants puis recharger : aucun enfant supprimé ne doit réapparaître
 await p.evaluate(()=>showFamilyHome());
 for(const n of await p.$$eval('.childHomeCard h3',x=>x.map(e=>e.textContent))){p.promptAnswer=n;await p.locator('.childHomeCard',{has:p.locator('h3',{hasText:new RegExp('^'+n+'$')})}).locator('button',{hasText:'Supprimer'}).click();await p.waitForTimeout(40);}
 const none=await p.$$eval('.childHomeCard',x=>x.length);
 await p.reload();await p.waitForTimeout(200);
 const names=await p.$$eval('.childHomeCard h3',x=>x.map(e=>e.textContent));
 const st=await p.evaluate(()=>({xp:state.xp,c:state.completed.length+(state.cpCompleted||[]).length+(state.cinquiemeCompleted||[]).length}));
 rec('Supprimer tous les enfants puis recharger : pas de réapparition',none===0&&names.length===1&&names[0]==='Mon enfant'&&st.xp===0&&st.c===0&&!p.errs.length,'après rechargement: '+names.join(',')+' xp='+st.xp+' leçons='+st.c+' '+p.errs.join(';'));
 p.errs.length=0;await createChild(p,'Zoé','CE2');
 rec('Recréer un enfant après suppression totale',(await p.innerText('#main')).includes('Bonjour Zoé')&&!p.errs.length,p.errs.join(';'));
 await b.close();
 const f=R.filter(x=>!x.ok);console.log('\nTOTAL '+R.length+' — PASS '+(R.length-f.length)+' — FAIL '+f.length);
 fs.writeFileSync(out('res_parent.json'),JSON.stringify(R,null,1));
})().catch(e=>{console.log('EXCEPTION',e.message.split('\n').slice(0,6).join('\n'));process.exit(1);});
