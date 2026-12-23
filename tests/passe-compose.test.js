// V147 — exercices de passé composé : contenu, réponses, indices, score, reprise, sauvegarde.
const {chromium,open,alertBox,createChild,out}=require('./lib.js');
(async()=>{
 const b=await chromium.launch();let fail=0,n=0;
 const t=(name,ok,info='')=>{n++;if(!ok)fail++;console.log((ok?'PASS':'FAIL')+' | '+name+(info!==''?' | '+info:''));};
 const p=await open(b);await createChild(p,'T','CM2');
 const main=()=>p.innerText('#main');
 const bank=await p.evaluate(()=>passeComposeSeries);
 const bad=[];bank.forEach(s=>s.items.forEach((x,i)=>{const id=s.id+'/'+(i+1);
  if(!x.q||!x.e)bad.push(id);
  if(x.t==='choix'&&(!(x.a>=0&&x.a<x.c.length)||new Set(x.c).size!==x.c.length))bad.push(id);
  if(x.t==='ecrire'&&(!x.r.length||!x.h||!x.q.includes('…')))bad.push(id);
  if(!['choix','ecrire'].includes(x.t))bad.push(id);}));
 t('contenu bien formé',!bad.length&&bank.length===6&&bank.every(s=>s.items.length===8),bad.join(','));
 // accès par la leçon (clics réels)
 await p.evaluate(()=>{showLearnerHome();activeSubject='fr';renderSubjects();renderMain();});
 await p.locator('#main .lessonCard',{has:p.locator('h3',{hasText:/^Le passé composé$/})}).locator('button').click();
 await p.click('text=Faire les exercices →');
 t('accès depuis la leçon',(await main()).includes('Exercices : le passé composé'));
 await p.click('text=Relire la leçon');
 t('retour à la leçon',(await main()).includes('Comment se construit-il'));
 await p.evaluate(()=>showFamilyHome());
 await p.click('aside button:has-text("Passé composé")');
 t('accès depuis la colonne',(await p.locator('#main .lessonCard').count())===6);
 const good=async x=>{if(x.t==='choix')await p.locator('#main .answer').nth(x.a).click();else{await p.fill('#pcInput',x.r[0]);await p.click('text=Vérifier');}};
 const xp=()=>p.evaluate(()=>state.xp);
 const xp0=await xp();
 for(let s=0;s<bank.length;s++){
  await p.locator('#main .lessonCard button').nth(s).click();
  let ok=true;
  for(const x of bank[s].items){await good(x);ok=ok&&/✓ Bonne réponse/.test(await p.innerText('#pcFeedback'));await p.click('#pcNext');}
  t('série '+(s+1)+' : toutes les bonnes réponses acceptées, 8/8',ok&&(await main()).includes('8/8'));
  await p.click('text=Toutes les séries');
 }
 t('+15 XP par série',(await xp())-xp0===90,(await xp())-xp0);
 // variantes d'écriture
 const same=await p.evaluate(()=>[["  AVONS   Regardé. ","avons regardé"],["Il n’a pas mangé !","il n'a pas mangé"],["Hier, il n' a pas mangé","hier il n'a pas mangé"],["e\u0301te\u0301","été"]].filter(([a,c])=>passeComposeNormalize(a)!==passeComposeNormalize(c)));
 t('majuscules, espaces, apostrophes, ponctuation tolérés',!same.length,JSON.stringify(same));
 const diag=await p.evaluate(()=>[["mange","mangé",/accents/],["manger","mangé",/même son/],["mangées","mangé",/fin du mot/],["pri","pris",/fin du mot/],["fai","fait",/fin du mot/],["ont allée","est allée",/auxiliaire/],["allée","est allée",/manque un mot/],["est allé","est allée",/fin du mot/],["bleu","vu",/^$/]].filter(([a,c,r])=>!r.test(passeComposeDiagnose(a,c))).map(x=>x[0]));
 t('indices ciblés',!diag.length,diag.join(','));
 // erreurs : 1er essai → indice sans la réponse ; correction ; puis échec complet
 await p.locator('#main .lessonCard button').nth(3).click();
 const s4=bank[3].items;
 await p.fill('#pcInput','');await p.click('text=Vérifier');
 t('réponse vide : pas d\'essai perdu',/Écris d'abord/.test(await p.innerText('#pcFeedback'))&&await p.evaluate(()=>passeComposeRun.tries===0));
 await p.fill('#pcInput','arriver');await p.press('#pcInput','Enter');
 let fb=await p.innerText('#pcFeedback');t('1re erreur : indice, réponse non dévoilée',/Pas encore/.test(fb)&&!/arrivé\b/.test(fb.replace('arriver',''))&&await p.isEnabled('#pcInput'),fb.replace(/\n/g,' '));
 await p.fill('#pcInput','arrivé');await p.press('#pcInput','Enter');
 t('2e essai juste : « Bien corrigé »',/Bien corrigé/.test(await p.innerText('#pcFeedback')));await p.click('#pcNext');
 await p.fill('#pcInput','<b>x</b>');await p.click('text=Vérifier');await p.fill('#pcInput','venu');await p.click('text=Vérifier');
 t('2e erreur : réponse affichée',/« venue »/.test(await p.innerText('#pcFeedback')));
 t('saisie échappée',(await p.locator('#main .quizQ b').count())===0);await p.click('#pcNext');
 for(const x of s4.slice(2)){await good(x);await p.click('#pcNext');}
 let m=await main();t('résultat 6/8, deux exercices à revoir, pas de nouvel XP',m.includes('6/8')&&m.includes('À revoir')&&!/\+15 XP/.test(m));
 await p.click('text=Reprendre ces 2 exercices');
 t('reprise de 2 exercices',(await main()).includes('Exercice 1 sur 2'));
 for(const x of s4.slice(0,2)){await good(x);await p.click('#pcNext');}
 const sc=await p.evaluate(()=>state.practice.conjugation['pc-4']);
 t('meilleur score gardé, reprise non comptée',sc.best===8&&sc.last===6&&sc.attempts===2,JSON.stringify(sc));
 // persistance et isolation
 const old=await p.evaluate(()=>{state.practice.answers[0]='mon texte';save();return 1;});
 await p.reload();await p.waitForTimeout(200);
 const st=await p.evaluate(()=>{const ps=JSON.parse(localStorage.getItem('missionCM2Profiles')).profiles;return {live:state.practice,t:ps.find(x=>x.name==='T').data.practice,o:ps.find(x=>x.name!=='T').data.practice};});
 t('conservé après rechargement, atelier réponses libres intact',Object.keys(st.live.conjugation||{}).length===6&&st.live.answers[0]==='mon texte');
 t('autre profil intact',!st.o.conjugation);
 const broken=await p.evaluate(()=>{const r=[];for(const v of [null,[],'x',{'pc-1':null},{'pc-1':{best:'abc'}},{'pc-1':{best:99}}]){state.practice.conjugation=v;try{showPasseCompose();}catch(e){r.push(e.message);}}return r;});
 t('données abîmées : écran affiché quand même',!broken.length,broken.join(';'));
 // petit écran
 await p.setViewportSize({width:360,height:740});await p.evaluate(()=>{showPasseCompose();startPasseCompose(4);});
 t('pas de débordement à 360 px',await p.evaluate(()=>document.querySelector('#main').scrollWidth<=document.querySelector('#main').clientWidth+1));
 await p.evaluate(()=>{window.scrollTo(0,0);showFamilyHome();});await p.click('aside button:has-text("Passé composé")');await p.waitForTimeout(1500);
 t('mobile : l\'écran défile jusqu\'aux séries',await p.evaluate(()=>Math.abs(document.querySelector('#main').getBoundingClientRect().top)<60));
 t('aucune erreur JavaScript',!p.errs.length&&!(await alertBox(p)),p.errs.join(';'));
 for(const [name,w,h] of [['tablette',1280,800],['mobile',390,844]]){await p.setViewportSize({width:w,height:h});await p.evaluate(()=>{showPasseCompose();});await p.waitForTimeout(700);await p.screenshot({path:out('pc_'+name+'_liste.png')});await p.evaluate(()=>startPasseCompose(4));await p.fill('#pcInput','avons regarder');await p.click('text=Vérifier');await p.waitForTimeout(700);await p.screenshot({path:out('pc_'+name+'_exo.png')});}
 console.log('TOTAL '+(n-fail)+'/'+n+' FAIL='+fail);await b.close();process.exit(fail?1:0);
})();
