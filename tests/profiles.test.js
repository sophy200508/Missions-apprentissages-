// Parcours profils : création, ouverture, niveau, suppression, isolation, persistance, données existantes
const {chromium,open,alertBox,createChild,out}=require('./lib.js');
const LEVELS=["CP","CE1","CE2","CM1","CM2","6e","5e","4e","3e"];
const R=[];const rec=(name,ok,note)=>{R.push({name,ok,note});console.log((ok?'PASS':'FAIL')+' | '+name+(note?' | '+note:''));};
const store=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('missionCM2Profiles')));
const clean=p=>!p.errs.length;
(async()=>{
 const b=await chromium.launch();
 let p=await open(b);
 rec('Chargement initial sans erreur',clean(p)&&(await p.innerText('#main')).includes('Les espaces des enfants'),p.errs.join(';'));
 // création 8 profils max : 1 défaut + 7 ; on teste 9 niveaux en 2 passes
 for(const lv of LEVELS.slice(0,7)){
  p.errs.length=0;await createChild(p,'E-'+lv,lv);
  const txt=await p.innerText('#main');
  rec('Créer un enfant '+lv,clean(p)&&txt.includes('Bonjour E-'+lv)&&txt.includes('Ton niveau : '+lv),p.errs.join(';')+p.dialogs.join(';'));
 }
 p.dialogs.length=0;await createChild(p,'Trop','CP');
 rec('Limite de 8 profils signalée',p.dialogs.some(d=>d.includes('limite de 8')),p.dialogs.join(';'));
 // rechargement
 await p.reload();await p.waitForTimeout(200);
 let s=await store(p);
 rec('Profils conservés après rechargement',s.profiles.length===8&&clean(p),'n='+s.profiles.length+' '+p.errs.join(';'));
 // ouvrir l'espace de chaque enfant + parcours + 1re leçon
 for(const lv of LEVELS.slice(0,7)){
  p.errs.length=0;p.dialogs.length=0;
  await p.evaluate(()=>showFamilyHome());
  await p.locator('.childHomeCard',{hasText:'E-'+lv}).locator('button',{hasText:'Ouvrir son espace'}).click();await p.waitForTimeout(50);
  let txt=await p.innerText('#main');
  const active=await p.evaluate(()=>learnerProfiles.find(x=>x.id===activeLearnerId).name);
  rec('Ouvrir son espace '+lv,clean(p)&&!p.dialogs.length&&txt.includes('Bonjour E-'+lv)&&txt.includes('Ton niveau : '+lv)&&active==='E-'+lv,p.errs.join(';')+p.dialogs.join(';'));
  await p.locator('#main button',{hasText:/Continuer le parcours/}).click();await p.waitForTimeout(80);
  txt=await p.innerText('#main');
  rec('Continuer le parcours '+lv,clean(p)&&!(await alertBox(p))&&!txt.includes('Bonjour E-'),txt.slice(0,60).replace(/\n/g,' ')+p.errs.join(';'));
 }
 // changement de niveau via la carte famille (enfant non actif puis actif)
 await p.evaluate(()=>showFamilyHome());
 for(const [who,to] of [['E-CP','5e'],['E-CE1','4e'],['E-CE2','3e']]){
  p.errs.length=0;p.dialogs.length=0;
  const card=p.locator('.childHomeCard',{hasText:who});
  await card.locator('select').selectOption(to);await card.locator('button',{hasText:'Enregistrer le niveau'}).click();await p.waitForTimeout(50);
  s=await store(p);const prof=s.profiles.find(x=>x.name===who);
  const shown=await p.locator('.childHomeCard',{hasText:who}).locator('.childLevel').innerText();
  rec('Changer le niveau '+who+' → '+to,clean(p)&&prof.data.familyProfile.schoolLevel===to&&shown===to,shown+' '+p.errs.join(';')+p.dialogs.join(';'));
  await p.locator('.childHomeCard',{hasText:who}).locator('button',{hasText:'Ouvrir son espace'}).click();await p.waitForTimeout(50);
  let txt=await p.innerText('#main');
  rec('Ouvrir son espace '+to+' (après changement)',clean(p)&&txt.includes('Ton niveau : '+to),p.errs.join(';'));
  await p.locator('#main button',{hasText:/Continuer le parcours/}).click();await p.waitForTimeout(80);
  rec('Continuer le parcours '+to,clean(p)&&!(await alertBox(p)),(await p.innerText('#main')).slice(0,60).replace(/\n/g,' ')+p.errs.join(';'));
  await p.evaluate(()=>showFamilyHome());
 }
 // le changement de niveau ne doit pas effacer la progression
 // isolation : faire progresser E-CM2 puis vérifier les autres
 const snap=async()=>{const s=await store(p);return Object.fromEntries(s.profiles.map(x=>[x.name,JSON.stringify(x.data)]));};
 const before=await snap();
 await p.locator('.childHomeCard',{hasText:'E-CM2'}).locator('button',{hasText:'Ouvrir son espace'}).click();
 await p.locator('#main button',{hasText:/Continuer le parcours/}).click();
 p.errs.length=0;
 await p.locator('#main .lessonCard button').first().click();await p.waitForTimeout(80);
 // répondre juste à tout via les données
 const okLesson=await p.evaluate(()=>{const s=courses.find(x=>x.id===activeSubject),l=s.lessons[currentLesson];l.quiz.forEach((q,i)=>choose(i,q[2]));finishLesson();return state.completed.length;});
 await p.evaluate(()=>showFamilyHome());
 const after=await snap();
 const changed=Object.keys(after).filter(k=>after[k]!==before[k]);
 rec('Leçon CM2 terminée et enregistrée',okLesson===1&&JSON.parse(after['E-CM2']).completed.length===1&&clean(p),'completed='+okLesson+' '+p.errs.join(';'));
 rec('Isolation : seule la fiche de E-CM2 a changé',changed.length===1&&changed[0]==='E-CM2','modifiés: '+changed.join(','));
 // isolation dans l'autre sens : CM1
 const b2=await snap();
 await p.locator('.childHomeCard',{hasText:'E-CM1'}).locator('button',{hasText:'Ouvrir son espace'}).click();
 await p.evaluate(()=>{const l=cm1Curriculum[0];openCM1Lesson(l.id);});
 await p.evaluate(()=>{state.cm1Completed.push(cm1Curriculum[0].id);state.xp+=30;save();});
 await p.evaluate(()=>showFamilyHome());
 const a2=await snap();const ch2=Object.keys(a2).filter(k=>a2[k]!==b2[k]);
 rec('Isolation : seule la fiche de E-CM1 a changé',ch2.length===1&&ch2[0]==='E-CM1','modifiés: '+ch2.join(','));
 // rechargement : progression conservée, enfant actif conservé
 await p.reload();await p.waitForTimeout(200);
 s=await store(p);
 rec('Progression conservée après rechargement',s.profiles.find(x=>x.name==='E-CM2').data.completed.length===1&&s.profiles.find(x=>x.name==='E-CM1').data.cm1Completed.length===1&&clean(p),p.errs.join(';'));
 const aft=await snap();
 rec('Rechargement sans modification des données',JSON.stringify(aft)===JSON.stringify(a2),Object.keys(aft).filter(k=>aft[k]!==a2[k]).join(','));
 // suppression : mauvais prénom, annulation, puis suppression non actif et actif
 p.dialogs.length=0;p.promptAnswer='Faux';
 await p.locator('.childHomeCard',{hasText:'E-CP'}).locator('button',{hasText:'Supprimer'}).click();await p.waitForTimeout(50);
 s=await store(p);rec('Suppression refusée si mauvais prénom',s.profiles.length===8&&p.dialogs.some(d=>d.includes('ne correspond pas')),p.dialogs.join(';'));
 p.promptAnswer='E-CP';p.confirmAnswer=false;
 await p.locator('.childHomeCard',{hasText:'E-CP'}).locator('button',{hasText:'Supprimer'}).click();await p.waitForTimeout(50);
 s=await store(p);rec('Suppression annulée à la confirmation',s.profiles.length===8,'');
 p.confirmAnswer=true;const b3=await snap();
 await p.locator('.childHomeCard',{hasText:'E-CP'}).locator('button',{hasText:'Supprimer'}).click();await p.waitForTimeout(50);
 const a3=await snap();
 rec('Supprimer un enfant non actif',!('E-CP' in a3)&&Object.keys(a3).length===7&&Object.keys(a3).every(k=>a3[k]===b3[k])&&clean(p),p.errs.join(';'));
 const act=await p.evaluate(()=>learnerProfiles.find(x=>x.id===activeLearnerId).name);
 p.promptAnswer=act;
 await p.locator('.childHomeCard',{has:p.locator('h3',{hasText:new RegExp('^'+act+'$')})}).locator('button',{hasText:'Supprimer'}).click();await p.waitForTimeout(50);
 const a4=await snap();
 rec('Supprimer l\'enfant actif ('+act+')',!(act in a4)&&Object.keys(a4).length===6&&Object.keys(a4).every(k=>a4[k]===a3[k])&&clean(p),p.errs.join(';'));
 await p.reload();await p.waitForTimeout(200);
 s=await store(p);rec('Suppressions conservées après rechargement',s.profiles.length===6&&clean(p),'n='+s.profiles.length);
 // niveaux 4e et 3e en création directe
 for(const lv of ['4e','3e']){p.errs.length=0;await createChild(p,'N-'+lv,lv);const txt=await p.innerText('#main');rec('Créer un enfant '+lv,clean(p)&&txt.includes('Ton niveau : '+lv),p.errs.join(';'));
  await p.evaluate(()=>showFamilyHome());await p.locator('.childHomeCard',{hasText:'N-'+lv}).locator('button',{hasText:'Ouvrir son espace'}).click();
  rec('Ouvrir son espace '+lv,clean(p)&&(await p.innerText('#main')).includes('Ton niveau : '+lv),p.errs.join(';'));
  await p.locator('#main button',{hasText:/Continuer le parcours/}).click();await p.waitForTimeout(80);
  rec('Continuer le parcours '+lv,clean(p)&&!(await alertBox(p)),(await p.innerText('#main')).slice(0,60).replace(/\n/g,' '));}
 await p.context().close();
 // données existantes : ancienne sauvegarde seule (avant les profils)
 const legacy={xp:120,completed:["fr:0","math:1"],best:{},badges:[],familyProfile:{learnerName:"Léa",schoolLevel:"CM2"},dictations:{d1:"texte"}};
 p=await open(b,{missionCM2:JSON.stringify(legacy)});
 const st=await p.evaluate(()=>({name:learnerProfiles[0].name,xp:state.xp,c:state.completed.length,d:state.dictations.d1,raw:localStorage.getItem('missionCM2')}));
 rec('Ancienne sauvegarde seule : reprise sans perte',clean(p)&&st.name==='Léa'&&st.xp===120&&st.c===2&&st.d==='texte'&&st.raw===JSON.stringify(legacy),JSON.stringify(st).slice(0,120)+p.errs.join(';'));
 await p.context().close();
 // profils enregistrés par une ancienne version (fiches incomplètes) : ouverture sans perte
 const oldStore={activeId:'child-1',profiles:[{id:'child-1',name:'Tom',data:{xp:45,completed:['fr:0','math:3'],familyProfile:{schoolLevel:'CE1'},ce1Completed:['ce1-fr-01']}},{id:'child-2',name:'Lou',data:{xp:10,cpCompleted:['cp-fr-sons'],familyProfile:{schoolLevel:'CP'}}},{id:'child-3',data:{familyProfile:{learnerName:'Max',schoolLevel:'3e'}}}]};
 p=await open(b,{missionCM2Profiles:JSON.stringify(oldStore)});
 for(const n of ['Tom','Lou','Max']){await p.evaluate(()=>showFamilyHome());await p.locator('.childHomeCard',{has:p.locator('h3',{hasText:new RegExp('^'+n+'$')})}).locator('button',{hasText:'Ouvrir son espace'}).click();await p.waitForTimeout(40);await p.locator('#main button',{hasText:/Continuer le parcours/}).click();await p.waitForTimeout(40);}
 const os=await store(p);const g=n=>os.profiles.find(x=>x.name===n)?.data;
 rec('Profils d\'une ancienne version : ouverture des 3 espaces sans perte',clean(p)&&!(await alertBox(p))&&g('Tom')?.xp===45&&g('Tom').completed.length===2&&g('Tom').ce1Completed.length===1&&g('Tom').familyProfile.schoolLevel==='CE1'&&g('Lou')?.cpCompleted.length===1&&g('Lou').xp===10&&g('Max')?.familyProfile.schoolLevel==='3e',p.errs.join(';')+' '+os.profiles.map(x=>x.name+':'+x.data.familyProfile.schoolLevel+':'+x.data.xp).join(','));
 await p.context().close();
 // sauvegarde illisible : ne doit pas être écrasée au chargement
 p=await open(b,{missionCM2:'{corrompu',missionCM2Profiles:'{corrompu'});
 const raw=await p.evaluate(()=>[localStorage.getItem('missionCM2'),localStorage.getItem('missionCM2Profiles')]);
 rec('Sauvegarde illisible : non écrasée au chargement',clean(p)&&raw[0]==='{corrompu'&&raw[1]==='{corrompu',JSON.stringify(raw)+p.errs.join(';'));
 await p.click('#parentAccessButton');
 rec('Bouton Parents',clean(p)&&(await p.innerText('#main')).includes('Les espaces des enfants'),p.errs.join(';'));
 await p.context().close();
 await b.close();
 const f=R.filter(x=>!x.ok);console.log('\nTOTAL '+R.length+' — PASS '+(R.length-f.length)+' — FAIL '+f.length);
 require('fs').writeFileSync(out('res_profiles.json'),JSON.stringify(R,null,1));
})();
