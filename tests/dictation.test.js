// Atelier dictées : lecture à voix haute (V143), code parent sur la correction et dictées longues (V144), mot de secours (V145). La voix du navigateur est simulée : on enregistre ce qui serait dit.
// Ce test vérifie la logique (passages, répétition, ponctuation, vitesse, texte caché), pas la qualité réelle de la voix.
const {chromium,open,alertBox,createChild}=require('./lib.js');
const stub=()=>{
 window.__spoken=[];window.__cancels=0;
 window.SpeechSynthesisUtterance=function(t){this.text=t;};
 Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
  getVoices:()=>[{lang:'en-US',name:'EN'},{lang:'fr-FR',name:'FR'}],
  cancel:()=>{window.__cancels++;},
  speak:u=>{window.__spoken.push({text:u.text,rate:u.rate,lang:u.lang,voice:u.voice&&u.voice.name});setTimeout(()=>u.onend&&u.onend(),5);}
 }});
};
(async()=>{
 const b=await chromium.launch();let fail=0,n=0;
 const check=(name,ok,note)=>{n++;if(!ok)fail++;console.log(ok?'PASS':'FAIL',name,ok?'':(note||''));};
 const spoken=p=>p.evaluate(()=>window.__spoken.splice(0));
 const status=p=>p.innerText('#dictSpeakStatus');
 const wait=async(p,re)=>{try{await p.waitForFunction(s=>new RegExp(s).test(document.getElementById('dictSpeakStatus').textContent),re,{timeout:15000});return true;}catch(e){return false;}};

 // 1. Avec une voix (simulée)
 let p=await open(b);await p.addInitScript(stub);await p.reload();await p.waitForTimeout(150);
 await createChild(p,'Dictée','CM2');
 await p.evaluate(()=>runAppAction('showWorkshop','dictation'));
 check('panneau audio affiché',await p.locator('#dictAudioPanel').isVisible());
 check('vitesse lente par défaut',await p.inputValue('#dictSpeed')==='0.7');
 check('texte modèle caché au départ',!(await p.locator('#dictModel').isVisible()));
 const bank=await p.evaluate(()=>dictationBank.map(d=>d.text));
 const counts=bank.map(t=>t.split(/\s+/).length);
 check('12 dictées, chacune de 70 mots au moins',bank.length===12&&counts.every(c=>c>=70),counts.join(','));
 // node tests/dictation.test.js 1-4 : seulement ces dictées, pour lancer plusieurs parties en parallèle
 const [from,to]=(process.argv[2]||'1-'+bank.length).split('-').map(Number);
 for(let d=from-1;d<Math.min(to,bank.length);d++){
  await p.selectOption('#dictSelect',String(d));
  const segs=await p.evaluate(()=>dictationSegments(dictationCurrentText()));
  const rebuilt=segs.map(s=>s.words+s.punct).join(' ');
  check(`dictée ${d+1} : découpage sans perte`,rebuilt===bank[d].replace(/ ([?!:;])/g,'$1'),rebuilt);
  check(`dictée ${d+1} : passages courts (≤ 8 mots)`,segs.every(s=>s.words.split(' ').length<=8),JSON.stringify(segs));
  await spoken(p);
  await p.click('text=Écouter tout le texte');check(`dictée ${d+1} : lecture entière terminée`,await wait(p,'Lecture terminée'));
  let sp=await spoken(p);
  check(`dictée ${d+1} : lecture entière = tout le texte`,sp.map(x=>x.text).join(' ')===bank[d],JSON.stringify(sp));
  check(`dictée ${d+1} : voix française, vitesse 0.7`,sp.every(x=>x.rate===0.7&&x.lang==='fr-FR'&&x.voice==='FR'),JSON.stringify(sp[0]));
  for(let i=0;i<segs.length;i++){
   await p.click('#dictNextBtn');
   const ok=await wait(p,`Passage ${i+1} sur ${segs.length} — (écris|c'était)`);
   sp=await spoken(p);
   const texts=sp.map(x=>x.text);
   const good=ok&&texts[0]===segs[i].words&&texts[1]===segs[i].words&&(segs[i].punct?texts.length===3&&texts[2].length>0:texts.length===2);
   if(!good||i===0||i===segs.length-1)check(`dictée ${d+1} passage ${i+1} : dit deux fois + ponctuation`,good,JSON.stringify(texts));
   if(i===segs.length-1)check(`dictée ${d+1} : « point final » annoncé`,texts[2]==='point final',texts[2]);
  }
  await p.click('text=Répéter le passage');await wait(p,`Passage ${segs.length} sur ${segs.length} — c'était`);
  sp=await spoken(p);check(`dictée ${d+1} : répéter redit le même passage`,sp[0]&&sp[0].text===segs[segs.length-1].words);
  await p.click('#dictNextBtn');sp=await spoken(p);
  check(`dictée ${d+1} : rien après le dernier passage`,sp.length===0&&/terminée/.test(await status(p)));
  check(`dictée ${d+1} : texte modèle toujours caché`,!(await p.locator('#dictModel').isVisible()));
 }
 // vitesse très lente, reprise au début, arrêt
 await p.selectOption('#dictSpeed','0.55');await p.click('text=Reprendre au début');await p.click('#dictNextBtn');await wait(p,'Passage 1 sur');
 let sp=await spoken(p);check('vitesse très lente appliquée + reprise au passage 1',sp[0]&&sp[0].rate===0.55&&/Passage 1 sur/.test(await status(p)),JSON.stringify(sp[0]));
 await p.click('#dictNextBtn');const c0=await p.evaluate(()=>window.__cancels);await p.click('text=Arrêter');await p.waitForTimeout(2500);
 sp=await spoken(p);check('Arrêter coupe la lecture',(await p.evaluate(()=>window.__cancels))>c0&&sp.length<=1&&/arrêtée/.test(await status(p)),JSON.stringify(sp));
 // changer de dictée remet à zéro ; l'écriture et la correction marchent toujours
 await p.selectOption('#dictSelect','0');check('changer de dictée repart du début',await p.evaluate(()=>dictationAudio.index)===-1);
 await p.fill('#dictInput','Après la pluie');await p.click('text=Enregistrer mon travail');
 check('enregistrement inchangé',await p.evaluate(()=>state.dictations[0])==='Après la pluie');
 // code parent : la correction reste fermée sans code
 const txt=async sel=>(await p.locator(sel).count())?await p.innerText(sel):'';
 const hidden=async()=>!(await p.locator('#dictModel').isVisible())&&!/Analyse indicative/.test(await txt('#dictAnalysis'))&&!(await txt('#main')).includes('Un merle cherche');
 await p.click('text=Afficher le texte modèle');
 check('sans code : création du code demandée, texte caché',/Créer le code parent/.test(await txt('#dictLock'))&&await hidden());
 await p.fill('#dictCodeNew','12');await p.fill('#dictCodeNew2','12');await p.click('text=Enregistrer le code');
 check('code trop court refusé',/4 à 8 chiffres/.test(await txt('#dictLockMsg'))&&await hidden());
 await p.fill('#dictCodeNew','2580');await p.fill('#dictCodeNew2','2581');await p.click('text=Enregistrer le code');
 check('deux saisies différentes refusées',/différentes/.test(await txt('#dictLockMsg'))&&await hidden());
 await p.fill('#dictCodeNew','2580');await p.fill('#dictCodeNew2','2580');await p.click('text=Enregistrer le code');
 check('création sans mot de secours refusée',/mot de secours/i.test(await txt('#dictLockMsg'))&&await hidden());
 await p.fill('#dictRescueNew','Éléphant Bleu');await p.click('text=Enregistrer le code');
 check('code créé : texte modèle affiché',await p.locator('#dictModel').isVisible()&&(await txt('#dictModel')).includes('Un merle cherche'));
 const stored=await p.evaluate(()=>localStorage.getItem('missionEcoleCodeParent'));
 check('code gardé brouillé, hors des données enfants',!!stored&&!stored.includes('2580')&&!(await p.evaluate(()=>localStorage.getItem('missionCM2Profiles'))).includes('2580'),stored);
 await p.click('text=Reverrouiller');check('reverrouiller cache la correction',await hidden());
 await p.click('text=Analyser mes erreurs');
 check('analyse : code demandé, rien affiché',/Correction réservée au parent/.test(await txt('#dictLock'))&&await hidden());
 await p.fill('#dictCodeInput','0000');await p.click('#dictLock >> text=Valider');
 check('mauvais code refusé',/Code incorrect/.test(await txt('#dictLockMsg'))&&await hidden());
 await p.fill('#dictCodeInput','2580');await p.press('#dictCodeInput','Enter');
 check('bon code : analyse affichée',/Analyse indicative/.test(await txt('#dictAnalysis')));
 await p.click('text=Afficher le texte modèle');check('déverrouillé : texte modèle sans redemander',await p.locator('#dictModel').isVisible());
 await p.selectOption('#dictSelect','1');await p.selectOption('#dictSelect','0');
 check('changer de dictée reverrouille (analyse enregistrée masquée)',await hidden()&&/code parent/.test(await txt('#dictAnalysis')));
 await p.reload();await p.waitForTimeout(150);await p.evaluate(()=>runAppAction('showWorkshop','dictation'));
 await p.click('text=Afficher le texte modèle');
 check('après rechargement : code toujours demandé',/Correction réservée au parent/.test(await txt('#dictLock'))&&await hidden());
 await p.fill('#dictCodeInput','2580');await p.click('#dictLock >> text=Valider');
 await p.click('text=Changer le code parent');await p.fill('#dictCodeNew','13579');await p.fill('#dictCodeNew2','13579');await p.click('text=Enregistrer le code');
 await p.click('text=Reverrouiller');await p.click('text=Afficher le texte modèle');
 await p.fill('#dictCodeInput','2580');await p.click('#dictLock >> text=Valider');const oldRefused=/Code incorrect/.test(await txt('#dictLockMsg'));
 await p.fill('#dictCodeInput','13579');await p.click('#dictLock >> text=Valider');
 check('changement de code : ancien refusé, nouveau accepté',oldRefused&&await p.locator('#dictModel').isVisible());
 // code oublié : mot de secours
 await p.click('text=Reverrouiller');await p.click('text=Afficher le texte modèle');await p.click('text=Code oublié ?');
 await p.fill('#dictRescueInput','girafe');await p.fill('#dictCodeNew','4321');await p.fill('#dictCodeNew2','4321');await p.click('text=Enregistrer le nouveau code');
 check('mauvais mot de secours refusé',/incorrect/.test(await txt('#dictLockMsg'))&&await hidden());
 await p.fill('#dictRescueInput','elephant bleu');await p.fill('#dictCodeNew','43');await p.fill('#dictCodeNew2','43');await p.click('text=Enregistrer le nouveau code');
 check('récupération : code trop court refusé',/4 à 8 chiffres/.test(await txt('#dictLockMsg'))&&await hidden());
 await p.fill('#dictCodeNew','4321');await p.fill('#dictCodeNew2','4321');await p.click('text=Enregistrer le nouveau code');
 check('bon mot de secours (sans accents ni majuscules) : nouveau code créé, correction ouverte',await p.locator('#dictModel').isVisible());
 await p.click('text=Reverrouiller');await p.click('text=Afficher le texte modèle');
 await p.fill('#dictCodeInput','13579');await p.click('#dictLock >> text=Valider');const oldGone=/Code incorrect/.test(await txt('#dictLockMsg'));
 await p.fill('#dictCodeInput','4321');await p.click('#dictLock >> text=Valider');
 check('après récupération : ancien code refusé, nouveau accepté',oldGone&&await p.locator('#dictModel').isVisible());
 await p.click('text=Changer le mot de secours');await p.fill('#dictRescueNew','ab');await p.click('text=Enregistrer le mot de secours');
 const shortRefused=/au moins 4/.test(await txt('#dictLockMsg'));
 await p.fill('#dictRescueNew','Tournesol');await p.click('text=Enregistrer le mot de secours');
 await p.click('text=Reverrouiller');await p.click('text=Afficher le texte modèle');await p.click('text=Code oublié ?');
 await p.fill('#dictRescueInput','elephant bleu');await p.fill('#dictCodeNew','1111');await p.fill('#dictCodeNew2','1111');await p.click('text=Enregistrer le nouveau code');
 const oldWordRefused=/incorrect/.test(await txt('#dictLockMsg'));
 await p.fill('#dictRescueInput','tournesol');await p.fill('#dictCodeNew','13579');await p.fill('#dictCodeNew2','13579');await p.click('text=Enregistrer le nouveau code');
 check('changer le mot de secours : trop court refusé, ancien mot refusé, nouveau accepté',shortRefused&&oldWordRefused&&await p.locator('#dictModel').isVisible());
 const keys=await p.evaluate(()=>[localStorage.getItem('missionEcoleCodeParentSecours'),localStorage.getItem('missionCM2Profiles')]);
 check('mot de secours gardé brouillé, hors des données enfants',!!keys[0]&&!/tournesol/i.test(keys[0])&&!/tournesol/i.test(keys[1]),keys[0]);
 // code créé en V144, sans mot de secours : avertissement, ajout possible, et message clair si le code est oublié
 await p.evaluate(()=>localStorage.removeItem('missionEcoleCodeParentSecours'));
 await p.click('text=Reverrouiller');await p.click('text=Afficher le texte modèle');await p.click('text=Code oublié ?');
 check('code V144 sans mot de secours : message clair, rien affiché',/Aucun mot de secours/.test(await txt('#dictLock'))&&await hidden());
 await p.click('#dictLock >> text=Retour');await p.fill('#dictCodeInput','13579');await p.click('#dictLock >> text=Valider');
 check('code V144 : avertissement et bouton « Ajouter un mot de secours »',/Aucun mot de secours/.test(await txt('#dictLock'))&&await p.locator('text=Ajouter un mot de secours').count()>0);
 await p.click('text=Ajouter un mot de secours');await p.fill('#dictRescueNew','Tournesol');await p.click('text=Enregistrer le mot de secours');
 check('mot de secours ajouté après coup',!/Aucun mot de secours/.test(await txt('#dictLock'))&&await p.evaluate(()=>!!localStorage.getItem('missionEcoleCodeParentSecours')));
 // un autre enfant de la famille est soumis au même code
 await createChild(p,'Autre','CM2');await p.evaluate(()=>runAppAction('showWorkshop','dictation'));
 await p.click('text=Afficher le texte modèle');
 check('autre enfant : même code demandé',/Correction réservée au parent/.test(await txt('#dictLock'))&&await hidden());
 // quitter l'atelier coupe la voix
 await p.selectOption('#dictSelect','1');await p.click('#dictNextBtn');await p.evaluate(()=>showFamilyHome());await p.waitForTimeout(2500);
 sp=await spoken(p);check('quitter l\'atelier arrête la lecture',sp.length<=1,JSON.stringify(sp));
 check('aucune erreur console (avec voix)',!p.errs.length&&!(await alertBox(p)),p.errs.join(';'));
 await p.context().close();

 // 2. Sans synthèse vocale : message clair, pas d'erreur
 p=await open(b);await p.addInitScript(()=>{try{delete window.speechSynthesis;Object.defineProperty(window,'speechSynthesis',{configurable:true,value:undefined});}catch(e){}});await p.reload();await p.waitForTimeout(150);
 await createChild(p,'Sans voix','CM2');await p.evaluate(()=>runAppAction('showWorkshop','dictation'));
 check('sans voix : message d\'indisponibilité',/indisponible/.test(await p.innerText('#dictAudioPanel')));
 check('sans voix : pas de bouton d\'écoute',!(await p.locator('#dictNextBtn').count()));
 await p.selectOption('#dictSelect','2');await p.click('text=Afficher le texte modèle');check('sans voix : code parent demandé aussi',/code parent/i.test(await p.innerText('#dictLock')));
 check('sans voix : aucune erreur',!p.errs.length&&!(await alertBox(p)),p.errs.join(';'));
 await p.context().close();

 // 3. Vraie synthèse de Chromium (souvent sans voix installée ici) : aucun plantage
 p=await open(b);await createChild(p,'Réel','CM2');await p.evaluate(()=>runAppAction('showWorkshop','dictation'));
 if(await p.locator('#dictNextBtn').count()){await p.click('text=Écouter tout le texte');await p.waitForTimeout(400);await p.click('#dictNextBtn');await p.waitForTimeout(400);await p.click('text=Arrêter');}
 check('moteur réel du navigateur : aucune erreur',!p.errs.length&&!(await alertBox(p)),p.errs.join(';'));
 await b.close();
 console.log(`\n${n-fail}/${n} PASS`);process.exit(fail?1:0);
})();
