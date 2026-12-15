// Atelier dictées : lecture à voix haute (V143). La voix du navigateur est simulée : on enregistre ce qui serait dit.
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
 for(let d=0;d<bank.length;d++){
  await p.selectOption('#dictSelect',String(d));
  const segs=await p.evaluate(()=>dictationSegments(dictationCurrentText()));
  const rebuilt=segs.map(s=>s.words+s.punct).join(' ');
  check(`dictée ${d+1} : découpage sans perte`,rebuilt===bank[d],rebuilt);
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
 await p.click('text=Afficher le texte modèle');check('texte modèle affiché à la demande',await p.locator('#dictModel').isVisible());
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
 await p.selectOption('#dictSelect','2');await p.click('text=Afficher le texte modèle');
 check('sans voix : aucune erreur',!p.errs.length&&!(await alertBox(p)),p.errs.join(';'));
 await p.context().close();

 // 3. Vraie synthèse de Chromium (souvent sans voix installée ici) : aucun plantage
 p=await open(b);await createChild(p,'Réel','CM2');await p.evaluate(()=>runAppAction('showWorkshop','dictation'));
 if(await p.locator('#dictNextBtn').count()){await p.click('text=Écouter tout le texte');await p.waitForTimeout(400);await p.click('#dictNextBtn');await p.waitForTimeout(400);await p.click('text=Arrêter');}
 check('moteur réel du navigateur : aucune erreur',!p.errs.length&&!(await alertBox(p)),p.errs.join(';'));
 await b.close();
 console.log(`\n${n-fail}/${n} PASS`);process.exit(fail?1:0);
})();
