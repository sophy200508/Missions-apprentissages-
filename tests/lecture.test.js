// V149 — atelier de lecture : contenu, liste, questions, réponse rédigée, sauvegarde, anciens résultats.
const {chromium,open,alertBox,createChild,out}=require('./lib.js');
(async()=>{
 const b=await chromium.launch();let fail=0,n=0;
 const t=(name,ok,info='')=>{n++;if(!ok)fail++;console.log((ok?'PASS':'FAIL')+' | '+name+(info!==''?' | '+info:''));};
 const p=await open(b);await createChild(p,'T','CM2');
 const T=await p.evaluate(()=>readingTexts),bad=[],pos=[0,0,0];
 T.forEach(x=>{if(!x.id||!x.title||!x.text||!x.open||!x.model||!['Accessible','Intermédiaire','Défi'].includes(x.level))bad.push(x.id);
  x.questions.forEach((q,i)=>{pos[q[2]]++;if(q[1].length!==3||new Set(q[1]).size!==3||!(q[2]>=0&&q[2]<3)||!q[3])bad.push(x.id+'/'+(i+1));});});
 t(T.length+' textes, '+T.reduce((s,x)=>s+x.questions.length,0)+' questions bien formés',T.length===21&&!bad.length&&new Set(T.map(x=>x.id)).size===21,bad.join(','));
 t('bonnes réponses réparties entre A, B et C',Math.min(...pos)>=15,pos.join('/'));
 t('les trois premiers textes gardent leur place',T.slice(0,3).map(x=>x.id).join()==='carnet,mare,sentier');
 await p.evaluate(()=>{state.readingResults.carnet={score:3,total:4,answers:{},openAnswer:'ancienne réponse',completed:true};save();showFamilyHome();});
 await p.click('aside button:has-text("Lecture & compréhension")');
 t('liste : 21 textes, ancien résultat conservé',(await p.locator('#main .lessonCard').count())===21&&(await p.innerText('#main')).includes('Dernier score : 3/4'));
 await p.locator('#main .lessonCard',{hasText:'Le carnet retrouvé'}).locator('button').click();
 t('ancienne réponse rédigée retrouvée',(await p.inputValue('#readingOpen'))==='ancienne réponse');
 await p.click('text=Tous les textes');
 const err=[];
 for(const x of T){
  await p.locator('#main .lessonCard',{has:p.locator('h3',{hasText:x.title})}).locator('button').click();
  const shown=(await p.locator('.readingPassage').innerText()).replace(/\s+/g,''),want=('Le texte'+x.text).replace(/\s+/g,'');
  if(shown.toLowerCase()!==want.toLowerCase())err.push(x.id+' texte affiché différent');
  await p.fill('#readingOpen','Ma réponse '+x.id);
  for(let i=0;i<x.questions.length;i++)await p.locator('#main .quizQ').nth(i).locator('.answer').nth(x.questions[i][2]).click();
  if(await p.inputValue('#readingOpen')!=='Ma réponse '+x.id)err.push(x.id+' réponse rédigée perdue');
  await p.click('text=Vérifier et enregistrer');
  if(!(await p.innerText('#readingResult')).includes(x.questions.length+'/'+x.questions.length))err.push(x.id+' score');
  await p.click('text=Voir un exemple de réponse');
  if(!(await p.innerText('#readingResult')).includes('Exemple de réponse possible'))err.push(x.id+' modèle');
  await p.click('text=Tous les textes');
 }
 t('21 textes lus, répondus, enregistrés (clics réels)',!err.length,err.join(' ; '));
 await p.locator('#main .lessonCard button').first().click();await p.click('text=Suivant →');
 t('navigation Suivant',(await p.innerText('#main')).includes('Texte 2/21'));
 await p.reload();await p.waitForTimeout(200);
 const st=await p.evaluate(()=>{const ps=JSON.parse(localStorage.getItem('missionCM2Profiles')).profiles;return {n:Object.values(state.readingResults).filter(x=>x.completed).length,o:Object.keys(ps.find(x=>x.name!=='T').data.readingResults).length};});
 t('conservé après rechargement, autre profil intact',st.n===21&&st.o===0,JSON.stringify(st));
 await p.evaluate(()=>showParent());t('espace parent : 21/21 textes',(await p.innerText('#main')).includes('21/21'));
 await p.setViewportSize({width:360,height:740});
 const over=await p.evaluate(()=>{const m=document.querySelector('#main');return readingTexts.filter((x,i)=>{openReading(i);return m.scrollWidth>m.clientWidth+1;}).map(x=>x.id);});
 t('pas de débordement à 360 px',!over.length,over.join(','));
 t('aucune erreur JavaScript',!p.errs.length&&!(await alertBox(p)),p.errs.join(';'));
 await p.setViewportSize({width:1280,height:800});await p.evaluate(()=>showReadingWorkshop());await p.waitForTimeout(700);await p.screenshot({path:out('lec_liste.png')});await p.evaluate(()=>openReading(9));await p.waitForTimeout(700);await p.screenshot({path:out('lec_poeme.png')});
 console.log('TOTAL '+(n-fail)+'/'+n+' FAIL='+fail);await b.close();process.exit(fail?1:0);
})();
