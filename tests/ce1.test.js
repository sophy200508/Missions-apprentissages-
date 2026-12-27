// V159 — CE1 : leçons, banque d'exercices, pavé de chiffres, calcul posé, « Mes erreurs », espace parent
const {chromium,open,createChild,out}=require('./lib.js');
(async()=>{
 const b=await chromium.launch(),p=await open(b);let ok=0,ko=0;
 const t=(n,c,d='')=>{c?ok++:ko++;console.log((c?'PASS':'FAIL')+' | '+n+(c?'':' | '+d));};
 const main=()=>p.evaluate(()=>document.querySelector('#main').innerText);
 await createChild(p,'Lou','CE1');
 // Joue une série avec de vrais clics ; wrong = nombre d'exercices ratés complètement.
 await p.evaluate(()=>{window.playCE1=(wrong=0)=>{
  const btn=s=>document.querySelector('#cpEx '+s),type=v=>{const pose=cpExercise.x[8]==='pose';(pose?[...v].reverse():[...v]).forEach(c=>[...document.querySelectorAll('.ce1Pad button')].find(x=>x.textContent===c).click());btn('.ce1Pad .ok').click();};
  const n=cpExercise.items.length;
  for(let k=0;k<n;k++){const r=cpExercise,x=r.x,bad=k<wrong;
   if(x[8]){if(bad){const w=String((Number(x[2][0])+1)%10+(x[2][0].length>1?10:0)||1);const v=Number(w)===Number(x[2][0])?'7':w;type(v);type(v);}else type(x[2][0]);}
   else if(x[5]){let g=0;while(!cpExercise.done&&g++<60){const want=r.x[5][r.placed],i=r.tiles.findIndex((q,z)=>!r.used.includes(z)&&(bad?q!==want:q===want));document.querySelectorAll('.cpTile')[i].click();}}
   else if(bad){let g=0;while(!cpExercise.done&&g++<4)document.querySelector('.cpAnswers .answer:nth-child(1):not([disabled])')&&[...document.querySelectorAll('.cpAnswers .answer')].find((q,z)=>!q.disabled&&r.order[z]!==0).click();}
   else [...document.querySelectorAll('.cpAnswers .answer')][r.order.indexOf(0)].click();
   if(!cpExercise.done)throw Error('bloqué '+r.series.id+' '+x[0]);btn('#cpNextBtn').click();}
 };});
 let r=await p.evaluate(()=>({n:ce1Notions.flatMap(n=>n.series).length,ids:new Set(ce1Notions.flatMap(n=>n.series).map(s=>s.id)).size,l:ce1Curriculum.length,no:ce1Curriculum.filter(l=>!ce1Notions.some(n=>n.lessons.includes(l.id))||l.quiz.length<4).map(l=>l.id),first:ce1Curriculum[0].id,emc:ce1Curriculum[25].id}));
 t('banque CE1 : identifiants uniques, chaque leçon a 4 questions et ses exercices',r.n>=170&&r.n===r.ids&&r.l===44&&!r.no.length&&r.first==='ce1-fr-01'&&r.emc==='ce1-emc-26',JSON.stringify(r));
 // Recalcul indépendant des opérations
 r=await p.evaluate(()=>{const bad=[];const ev=s=>{const m=s.match(/^(\d+) ([+−×]) (\d+)$/);return m&&{'+':+m[1]+ +m[3],'−':m[1]-m[3],'×':m[1]*m[3]}[m[2]];};let n=0;
  for(const no of ce1Notions)for(const s of no.series.filter(s=>s.gen))for(let i=0;i<250;i++){const x=cpGenerators[s.gen](),a=x[2][0],txt=(typeof x[1]==='string'?x[1]:'');n++;
   if(x.slice(0,5).some(v=>/undefined|NaN|null/.test(JSON.stringify(v)||'')))bad.push('vide '+s.id);
   if(!x[8]&&(x[2].length<2||new Set(x[2]).size!==x[2].length))bad.push('choix '+s.id+x[2]);
   if(x[8]&&(!/^\d+$/.test(a)||+a>1000&&s.gen!=='c1conv'))bad.push('nombre '+s.id+a);
   let m=txt.match(/^(\d+ [+−×] \d+) = …$/);if(m&&ev(m[1])!==+a)bad.push(s.id+txt+a);
   m=txt.match(/^(\d+) ([+×]) … = (\d+)$/);if(m&&(m[2]==='+'?+m[1]+ +a:m[1]*a)!==+m[3])bad.push(s.id+txt+a);
   m=x[0].match(/^Pose et calcule : (.+)$/);if(m&&(ev(m[1])!==+a||+a<0))bad.push(s.id+m[1]);
   m=txt.match(/^(\d+) … (\d+)$/);if(m&&a!==(+m[1]<+m[2]?'<':+m[1]>+m[2]?'>':'='))bad.push(s.id+txt);
   m=String(x[3]).match(/(\d+) ([+−×]) (\d+) = (\d+)(?! [×\d])/);if(m&&ev(m.slice(1,4).join(' '))!==+m[4]&&!/\d+ [+−×] \d+ [+−×]/.test(x[3])&&!/\d+ [+] \d+ [+]/.test(x[3]))bad.push('explication '+s.id+x[3]);
   if(s.gen==='c1ranger'){const l=a.split(' – ').map(Number);if(!(l[0]<l[1]&&l[1]<l[2]))bad.push(a);}
   if(s.gen==='c1fracadd'){m=txt.match(/^(\d+)\/(\d+) ([+−]) (\d+)\/(\d+)/);const v=m[3]==='+'?+m[1]+ +m[4]:m[1]-m[4];if(m[2]!==m[5]||a!==v+'/'+m[2]||v>+m[2]||v<1)bad.push(txt+a);}
   if(s.gen==='c1lire'&&txt!==ce1NumberName(+a))bad.push(txt+a);
  }return {n,bad:[...new Set(bad)].slice(0,8)};});
 t(`calculs, comparaisons, fractions recalculés (${r.n} tirages)`,!r.bad.length,r.bad.join(' ; '));
 r=await p.evaluate(()=>[71,80,81,91,100,101,200,280,300,321,680,999,1000].map(ce1NumberName).join('|'));
 t('nombres en lettres',r==='soixante et onze|quatre-vingts|quatre-vingt-un|quatre-vingt-onze|cent|cent un|deux cents|deux cent quatre-vingts|trois cents|trois cent vingt et un|six cent quatre-vingts|neuf cent quatre-vingt-dix-neuf|mille',r);
 r=await p.evaluate(()=>{const f=(v,t)=>ce1Forms(v,t).join(' ');return [f('chanter','pr'),f('chanter','fu'),f('chanter','im'),f('dire','pr'),f('faire','pr'),f('venir','fu')].join('|');});
 t('conjugaison : formes attendues',r==='chante chantes chante chantons chantez chantent|chanterai chanteras chantera chanterons chanterez chanteront|chantais chantais chantait chantions chantiez chantaient|dis dis dit disons dites disent|fais fais fait faisons faites font|viendrai viendras viendra viendrons viendrez viendront',r);
 r=await p.evaluate(()=>{const bad=[];for(const [g] of ce1ConjSeries)for(let i=0;i<300;i++){const x=cpGenerators[g]();if(/\bje [aeéêi]|j'[^aeéêi]/i.test(x[3]))bad.push(x[3]);if(g.startsWith('c1fu')&&x[2].some((c,k)=>k&&Object.keys(ce1Irregular).concat(ce1RegularNames).some(v=>ce1Forms(v,'pr').includes(c))))bad.push(x[1]+x[2]);}return bad.slice(0,5);});
 t('conjugaison : élision de « je », aucune réponse au présent proposée au futur',!r.length,r.join(' ; '));
 // Navigation réelle
 await p.evaluate(()=>showLearnerHome());await p.click('#main button:has-text("Mes exercices CE1")');
 t('accueil : bouton vers les exercices CE1',(await main()).includes('Entraînement CE1'.toUpperCase())||(await main()).includes('Mes exercices CE1'));
 t('exercices : 27 notions, seulement du CE1',await p.evaluate(()=>{const l=[...document.querySelectorAll('#main [onclick^="showCPNotion"]')];return l.length===27&&l.every(x=>x.getAttribute('onclick').includes('ce1x-'));}));
 t('mon chemin : trois séries',await p.evaluate(()=>ce1Path().length===3));
 await p.click('#main button:has-text("Parcours CE1")');
 await p.click('#main button:has-text("Tous")');
 t('parcours : « Tous » montre les 44 leçons, EMC comprise',await p.evaluate(()=>document.querySelectorAll('#main [onclick^="openCE1Lesson"]').length===44&&document.querySelector('#main').innerText.includes('Écouter et coopérer')&&document.querySelector('#main [aria-pressed=true]').textContent==='Tous'));
 await p.click('#main button:has-text("P4")');
 t('parcours : une période affiche ses leçons',await p.evaluate(()=>document.querySelectorAll('#main [onclick^="openCE1Lesson"]').length===ce1Curriculum.filter(l=>l.period===4).length&&document.querySelector('#main [aria-pressed=true]').textContent==='P4'));
 // Toutes les séries, en cliquant
 for(const w of [0,8]){
  r=await p.evaluate(w=>{const bad=[];state.practice=state.practice||{};for(const n of ce1Notions)n.series.forEach((s,i)=>{try{startCPExercise(n.id,i);playCE1(w);const b=cpBest(s);if(w?b===null:b!==cpSeriesLength(s))bad.push(s.id+' '+b);}catch(e){bad.push(s.id+' '+e.message);}});return bad.slice(0,6);},w);
  t(w?'toutes les séries jouables avec des fautes':'toutes les séries jouables et réussies',!r.length,r.join(' ; '));
  if(!w){t('tout réussi : message de bravo',await p.evaluate(()=>{showCPExercises();return document.querySelector('#main').innerText.includes('toutes les séries sont réussies');}));await p.evaluate(()=>{state.practice.conjugation={};state.practice.mistakes={};});}
 }
 r=await p.evaluate(()=>{const bad=[];const all=mistakeAll();if(all.length!==ce1Notions.flatMap(n=>n.series).length)bad.push('nombre '+all.length);for(const o of all){if(!o.i.tip)bad.push('conseil '+o.key);try{startMistakes(o.key);if(cpExercise.items.length<4)bad.push('court '+o.key);playCE1(0);if(mistakeEntry(o.key).step!==1)bad.push('étape '+o.key);}catch(e){bad.push(o.key+' '+e.message);}}return bad.slice(0,6);});
 t('mes erreurs : chaque série ratée propose un entraînement qui se termine',!r.length,r.join(' ; '));
 // Pavé
 await p.evaluate(()=>{state.practice.mistakes={};state.practice.conjugation={};startCPExercise('ce1x-poser',1);});
 let x=await p.evaluate(()=>({a:cpExercise.x[2][0],q:cpExercise.x[0]}));
 await p.locator('.ce1Pad button',{hasText:x.a[1]}).first().click();
 t('calcul posé : le premier chiffre va dans les unités',await p.evaluate(a=>{const c=[...document.querySelectorAll('.ce1Pose .res td')].map(x=>x.textContent.trim());return c[c.length-1]===a&&!c[c.length-2];},x.a[1]));
 await p.setViewportSize({width:800,height:1200});await p.waitForTimeout(500);await p.screenshot({path:out('ce1-pose.png')});
 await p.click('.ce1Pad button[aria-label=Effacer]');t('effacer',await p.evaluate(()=>cpExercise.typed===''&&document.querySelector('.ce1Pad .ok').disabled));
 await p.evaluate(()=>{ce1Key('1');ce1Check();});t('première erreur : on peut recommencer',await p.evaluate(()=>!cpExercise.done&&cpExercise.typed===''&&cpExercise.wrong.length===1));
 await p.evaluate(()=>{ce1Key('1');ce1Check();});r=await p.evaluate(()=>state.practice.mistakes['c:ce1x-po-b'].list[0]);
 t('erreur notée : question, réponse donnée, bonne réponse',r&&r.q===x.q&&r.a==='1'&&r.r===x.a,JSON.stringify(r));
 // Leçon ratée
 await p.evaluate(()=>{state.practice.mistakes={};openCE1Lesson(28);});
 await p.evaluate(()=>{const q=ce1Curriculum[28].quiz[0];document.querySelector('#ce1q-0-'+((q[2]+1)%q[1].length)).click();answerCE1Question(28,0,q[2]);});
 r=await p.evaluate(()=>mistakeAll().map(o=>o.key+o.e.n).join()+'|'+ce1AnswerState[0]);
 t('leçon : erreur notée une fois, réponse non modifiable',r.startsWith('k:ce1-fr-291|')&&!r.endsWith('|'+await p.evaluate(()=>ce1Curriculum[28].quiz[0][2])),r);
 r=await p.evaluate(()=>{const bad=[];ce1Curriculum.forEach((l,i)=>{state.practice.mistakes={};openCE1Lesson(i);const q=l.quiz[1];answerCE1Question(i,1,(q[2]+1)%q[1].length);const o=mistakeAll()[0];if(!o){bad.push(l.id);return;}startMistakes(o.key);if(!cpExercise||cpExercise.items.length<4)bad.push('court '+l.id);else playCE1(0);});return bad;});
 t('les 44 leçons : erreurs reprises',!r.length,r.join(' ; '));
 await p.evaluate(()=>openCE1Lesson(0));await p.click('#main button:has-text("Bien écrire les sons")');t('leçon → exercices de la leçon',(await main()).includes('Bien écrire les sons'));
 // Lecture chronométrée
 await p.evaluate(()=>showCPFluency());t('lecture à voix haute : textes et repère du CE1',(await main()).includes('La nuit des étoiles')&&(await main()).includes('fin de CE1 est d\'environ 70 mots')&&!(await main()).includes('Une petite histoire'));
 r=await p.evaluate(()=>{startCPFluency(2);runCPFluency();cpFlu.start-=30000;endCPFluency(true);finishCPFluency();return state.practice.fluence['ce1-renard'];});t('lecture : résultat enregistré',r&&r.length===1&&r[0][1]>50,JSON.stringify(r));
 // Voix
 r=await p.evaluate(()=>['12 kg','5 m','5 mètres','2 € et 50 c','3 × 4','20 cm','7 minutes','20 g'].map(s=>cpSpeechParts(s).map(x=>x.t).join()).join('|'));
 t('voix : unités et signes dits en entier',r==='12 kilogrammes|5 mètres|5 mètres|2 euros et 50 centimes|3 fois 4|20 centimètres|7 minutes|20 grammes',r);
 // Largeur 360
 await p.setViewportSize({width:360,height:740});
 r=await p.evaluate(()=>{const bad=[];const wide=()=>document.documentElement.scrollWidth>361;for(const n of ce1Notions)n.series.forEach((s,i)=>{startCPExercise(n.id,i);for(let k=0;k<3;k++){if(wide())bad.push(s.id);cpExercise.done=true;nextCPExercise();}});showCE1Path();if(wide())bad.push('parcours');showCPExercises();if(wide())bad.push('exercices');return [...new Set(bad)];});
 t('téléphone 360 px : rien ne dépasse',!r.length,r.join(' ; '));
 // Parent, sauvegarde, autres profils
 await p.setViewportSize({width:800,height:1200});
 await p.evaluate(()=>{state.practice.mistakes={};state.practice.conjugation={};startCPExercise('ce1x-calcul',0);playCE1(0);startCPExercise('ce1x-homo',0);playCE1(5);showParent();});
 r=await main();t('espace parent : séries CE1 et erreurs',/CE1 réussies\s*1\/\d+/.test(r)&&r.includes('Erreurs à surveiller')&&r.includes('a ou à'),(r.match(/CE1 réussies[\s\S]{0,30}/)||[''])[0]);
 await p.reload();await p.waitForTimeout(200);
 r=await p.evaluate(()=>({l:learnerLevelV146(),b:state.practice.conjugation['ce1x-ca-add1']?.best,m:Object.keys(state.practice.mistakes).join()}));t('après rechargement : tout est gardé',r.l==='CE1'&&r.b===8&&r.m==='c:ce1x-ho-a',JSON.stringify(r));
 await createChild(p,'Petit','CP');r=await p.evaluate(()=>{showCPExercises();const l=[...document.querySelectorAll('#main [onclick^="showCPNotion"]')];return {n:l.length,ok:l.every(x=>x.getAttribute('onclick').includes("'cpx-")),m:Object.keys(state.practice?.conjugation||{}).length+mistakeAll().length,t:document.querySelector('#main').innerText.includes('Mes exercices CP')};});
 t('profil CP : inchangé, sans données du CE1',r.n===(await p.evaluate(()=>cpNotions.length))&&r.ok&&r.m===0&&r.t,JSON.stringify(r));
 // Un enfant qui passe du CP au CE1 garde ses résultats, sans erreurs de CP dans sa liste
 r=await p.evaluate(()=>{startCPExercise('cpx-calcul',0);cpExercise.wrong=[1];cpExercise.done=true;mistakeFromCP();const a=mistakeAll().length;state.familyProfile.schoolLevel='CE1';const c=mistakeAll().length;state.familyProfile.schoolLevel='CP';return a+'-'+c+'-'+mistakeAll().length;});
 t('passage CP → CE1 : les erreurs de CP ne se mélangent pas',r==='1-0-1',r);
 t('aucune erreur JavaScript',!p.errs.length,p.errs.join(' ; '));
 console.log(`TOTAL ${ok}/${ok+ko} FAIL=${ko}`);await b.close();process.exit(ko?1:0);
})();
