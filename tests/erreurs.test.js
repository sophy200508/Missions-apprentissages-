// « Mes erreurs » (V157) : repérage, cause, autres exercices, vérification trois jours plus tard, CP et CM2.
const {chromium,open,createChild,out}=require('./lib.js');
let ok=0,ko=0;const t=(n,c,i='')=>{c?ok++:ko++;console.log(`${c?'PASS':'FAIL'} | ${n}${c||!i?'':' | '+String(i).slice(0,600)}`);};
(async()=>{
 const b=await chromium.launch(),p=await open(b);await createChild(p,'Test','CM2');
 const main=()=>p.evaluate(()=>document.querySelector('#main').innerText);
 // Aides dans la page : jouer une séance, avancer le temps.
 await p.evaluate(()=>{
  window.playRun=bad=>{while(exerciseRun){const x=exerciseRun.x,w=exerciseRun.pos<bad;if(x.t==='choix')answerExercise(w?(x.a+1)%x.c.length:x.a);else{document.querySelector('#exInput').value=w?'zzz':x.r[0];checkExercise();if(w){document.querySelector('#exInput').value='zzz';checkExercise();}}nextExercise();}};
  window.playCP=bad=>{while(cpExercise){const r=cpExercise,w=r.pos<bad;if(r.x[8]){if(w)for(let k=0;k<2;k++){r.typed=String(+r.x[2][0]+1);ce1Check();}if(!r.done){r.typed=r.x[2][0];ce1Check();}}else if(r.x[5]){if(w)for(let k=0;k<30&&!r.done;k++){const i=r.tiles.findIndex((z,i)=>!r.used.includes(i)&&z!==r.x[5][r.placed]);if(i<0)break;placeCPTile(i);}while(!r.done)placeCPTile(r.tiles.findIndex((z,i)=>!r.used.includes(i)&&z===r.x[5][r.placed]));}else{if(w)answerCPExercise(1);if(!r.done)answerCPExercise(0);}nextCPExercise();}};
  window.later=()=>{const m=state.practice.mistakes;for(const k in m)if(m[k].due)m[k].due='2020-01-01';save();};
 });
 // Tirages
 const gen=await p.evaluate(()=>{const r=[],gs=[...new Set(Object.values(mistakeGens).flat().concat('entplus','entmoins'))];let n=0;const num=s=>{const [a,d]=s.replace(/ /g,'').replace(',','.').split('/');return d?a/d:+a;};
  for(const g of gs){if(!cm2Gen[g]){r.push('absent '+g);continue;}for(let k=0;k<25;k++)for(const x of cm2Draw(g)){n++;if(/NaN|undefined|\d\.\d/.test([x.q,x.e,x.r||x.c,x.h].join(' | ')))r.push(g+' '+x.q);if(x.t==='choix'&&new Set(x.c).size!==x.c.length)r.push(g+' choix '+x.c);if(x.t==='ecrire'&&!exerciseMatches(x,x.r[0]))r.push(g+' refusé '+x.r[0]);if(x.calc&&Math.abs((0,eval)(x.calc)-num(x.r[0]))>1e-9)r.push(g+' '+x.q+' = '+x.r[0]);
   if(g==='multiple'){const k=+x.q.match(/multiple de (\d+)/)[1];if(+x.c[0]%k||x.c.slice(1).some(c=>c%k===0))r.push(x.q);}
   if(g==='fraccomp'&&x.c.slice(1).some(c=>num(c)>=num(x.c[0])))r.push(x.q);
   if(g==='fracencadre'){const [,a,d]=x.q.match(/(\d+)\/(\d+)/),[lo,hi]=x.c[0].split(' et ');if(!(a/d>lo&&a/d<hi))r.push(x.q);}
   if(g==='compareint'&&x.c.slice(1).some(c=>num(c)>=num(x.c[0])))r.push(x.q);}}
  for(const id of Object.keys(mistakeGens))if(!mistakeSeries(id))r.push('série inconnue '+id);
  for(const n of exerciseNotions)if(!mistakeTips[n.id])r.push('sans conseil '+n.id);for(const n of cpNotions)if(!mistakeCPTips[n.id])r.push('sans conseil '+n.id);
  return {n,r:[...new Set(r)]};});
 t(gen.n+' exercices de correction bien formés, calculs refaits',!gen.r.length,gen.r.slice(0,6).join(' ; '));
 // Causes
 const cause=await p.evaluate(()=>[['7 × 8 = …','56','49','voisin'],['7 × 8 = …','56','15','addition au lieu'],['56 ÷ 7 = …','8','7','voisin'],['3,4 × 100 = …','340','34','virgule'],['Pose et calcule : 256 + 178 = …','434','424','retenue'],['Un rectangle mesure 8 cm sur 3 cm. Quel est son périmètre ? … cm','22','24','confondus'],['Conjugue finir (futur) : « Nous … le travail. »','finirons','finissions','imparfait à la place du futur'],['Conjugue manger (présent) : « Tu … une pomme. »','manges','mange','sujet'],['Conjugue partir (passé composé) : « Elles … en voyage. »','sont parties','sont parti','accord du participe'],['Conjugue partir (passé composé) : « Elles … en voyage. »','sont parties','ont parti','auxiliaire'],['Conjugue partir (passé composé) : « Elles … en voyage. »','sont parties','parties','auxiliaire oublié'],['Mot','appeler','apeler','double'],['Mot','temps','temp','fin du mot'],['Mot','forêt','foret','accents'],['Mot','mangé','manger','-é, -er'],['Mot','chat','xyz','orthographe']].filter(([q,r,a,w])=>!mistakeCause({t:'ecrire',q,r:[r],h:'',e:''},a).includes(w)).map(x=>x.join('|')+' → '+mistakeCause({t:'ecrire',q:x[0],r:[x[1]],h:'',e:''},x[2])));
 t('causes reconnues',!cause.length,cause.join(' ; '));
 // Toutes les séries CM2 : erreur notée, puis 6 autres exercices différents
 const all=await p.evaluate(()=>{const r=[];for(const n of exerciseNotions)n.series.forEach((s,i)=>{state.practice.mistakes={};startExercises(n.id,i);const q=exerciseRun.x.q,shown=exerciseRun.x.fig;playRun(1);const o=mistakeAll().find(z=>z.key==='s:'+s.id);if(!o||o.e.n!==1||o.e.list[0].q!==q){r.push(s.id+' non notée');return;}const m=mistakeBuild(o).items,k=m.map(x=>x.q+(x.say||'')+(x.c||'')+(x.fig||'')),draw=!o.e.list[0].x;/* question avec dessin : six nouveaux dessins, la question d'origine n'est pas enregistrée */if(draw!==!!shown||m.length!==6||new Set(k).size!==6||(!draw&&(m[5].q!==q||m.slice(0,5).filter(x=>x.q===q&&!x.say).length)))r.push(s.id+' '+m.length+' '+new Set(k).size);});return r;});
 t('chaque série CM2 : erreur notée, 5 autres exercices puis la question ratée',!all.length,all.join(' ; '));
 // Parcours complet
 await p.evaluate(()=>{state.practice.mistakes={};state.practice.conjugation={};state.errors=[];startExercises('calcul-libre',0);playRun(2);});
 t('fin de série : bouton vers d\'autres exercices',(await main()).includes('D\'autres exercices sur mes erreurs'));
 await p.click('text=D\'autres exercices sur mes erreurs');
 t('séance de correction ouverte',(await main()).includes('Exercice 1 sur 6'));
 await p.evaluate(()=>playRun(3));t('séance ratée : conseil, nouvel essai',/3\/6/.test(await main())&&(await main()).includes('Pour ne plus te tromper'));
 await p.click('text=Essayer d\'autres exercices');await p.evaluate(()=>playRun(0));
 t('séance réussie : vérification annoncée',(await main()).includes('On vérifiera le'));
 let s=await p.evaluate(()=>[mistakeOpenCount(),mistakeAll()[0].status,state.practice.mistakes['s:lib-tables'].due===addUtcDays(utcDay(),3)]);
 t('en attente trois jours',s.join()==='0,wait,true',s);
 s=await p.evaluate(()=>{const xp=state.xp;startMistakes('s:lib-tables');playRun(0);const same=mistakeAll()[0].status;later();const c=mistakeAll()[0].status;startMistakes('s:lib-tables');playRun(0);const a=mistakeAll()[0].status,g=state.xp-xp;startExercises('calcul-libre',0);playRun(1);return [same,c,a,g>=10,mistakeAll()[0].status].join();});
 t('le même jour ne compte pas ; trois jours après : corrigée ; nouvelle erreur : rouverte',s==='wait,check,fixed,true,todo',s);
 s=await p.evaluate(()=>{state.practice.mistakes['s:lib-tables']={n:1,step:1,due:'2020-01-01',last:'',fixed:'',list:[]};startMistakes('s:lib-tables');playRun(3);return mistakeAll()[0].status;});
 t('vérification ratée : à retravailler',s==='todo',s);
 // Autres sources
 s=await p.evaluate(()=>{state.practice.mistakes={};state.practice.conjugation={};state.errors=[];const r=[];activeSubject='fr';openLesson(0);const l=courses[0].lessons[0];choose(0,(l.quiz[0][2]+1)%l.quiz[0][1].length);r.push(mistakeAll().map(o=>o.key).join()==='l:fr:0'&&state.errors.length===1);
  l.quiz.forEach((q,i)=>i&&choose(i,q[2]));openLesson(0);l.quiz.forEach((q,i)=>choose(i,q[2]));finishLesson();r.push(mistakeAll().length===0);
  startMockExam();mockExam.items.forEach((it,i)=>answerMockExam(i,(it.q[2]+(i<4?1:0))%it.q[1].length));submitMockExam();r.push(mistakeAll().reduce((n,o)=>n+o.e.n,0)===4);
  state.practice.mistakes={};state.errors=[];showV6Lab();startV6Evaluation();v6Evaluation.items.forEach((q,i)=>answerV6Eval(i,(q.correct+(i<2?1:0))%q.choices.length));finishV6Evaluation();r.push(mistakeAll().reduce((n,o)=>n+o.e.n,0)===2);
  state.practice.mistakes={};state.errors=[];mistakeFromMathGym({level:'facile',questions:[{text:'9 × 7 = ?',answer:63,explain:'x'},{text:'500 - 120 = ?',answer:380,explain:'x'},{text:'2 + 2 = ?',answer:4,explain:'x'}],answers:{0:56,1:370,2:4}});r.push(mistakeAll().map(o=>o.key).sort().join()==='s:fix-entmoins,s:lib-tables');startMistakes('s:fix-entmoins');r.push(exerciseRun.list.length===6);playRun(0);
  state.practice.mistakes={};mistakeFromDictation(['Les','oiseaux','chantent','dans','la','forêt'],[{i:2,actual:'chante'},{i:5,actual:'foret'},{i:1,actual:'le'}]);const d=mistakeAll()[0];r.push(d.key==='d:mots'&&d.e.list.length===2&&d.e.list[1].c==='accents');startMistakes('d:mots');r.push(exerciseRun.list.length===6);playRun(0);return r;});
 t('leçons, examens, salle de calcul, dictées',s.every(Boolean),s);
 // Toutes les leçons CM2
 s=await p.evaluate(()=>{const r=[];courses.forEach(c=>c.lessons.forEach((l,i)=>{if(!l.title)return;state.practice.mistakes={};state.errors=[];mistakeFromLesson(c.id,i,0,(l.quiz[0][2]+1)%l.quiz[0][1].length);const o=mistakeAll()[0],m=o&&mistakeBuild(o).items;if(!m||m.length!==6)r.push(l.title);}));return r;});
 t('chaque leçon CM2 : 6 exercices proposés',!s.length,s.join(' ; '));
 // Erreurs d'avant la V157
 s=await p.evaluate(()=>{state.practice={answers:{},rubrics:{},conjugation:{'hom-1':{best:3,date:'2026-12-01T10:00:00Z'},'hom-2':{best:7,date:'2026-12-01T10:00:00Z'}}};state.errors=[{key:'math:3',q:1},{key:'math:999',q:0},null,{key:5}];const k=mistakeAll().map(o=>o.key).sort().join();showMistakes();startMistakes('s:hom-1');const n=exerciseRun.list.length;playRun(0);later();startMistakes('s:hom-1');playRun(0);return [k,n,mistakeAll().map(o=>o.status).sort().join()].join('/');});
 t('erreurs anciennes reprises, puis corrigées',s==='l:math:3,s:hom-1/5/fixed,todo',s);
 t('afficher ne modifie pas le profil',await p.evaluate(()=>{state.errors=[];delete state.practice.mistakes;delete state.practice.conjugation;const a=JSON.stringify(state);showMistakes();showParent();showLearnerHome();return a===JSON.stringify(state);}));
 // Données abîmées et limite
 s=await p.evaluate(()=>{state.errors=[];state.practice.mistakes={'s:hom-1':5,'s:hom-3':{n:'<img src=x onerror=window.bad=1>',list:[{q:'<img src=x onerror=window.bad=1>',x:{t:'choix'}},3]},'s:x\');window.bad=1;(\'':{n:1,list:[]},'l:fr:0:\');bad(\'':{n:1,list:[]},'c:rien':{}, 'l:fr:9999':{n:1}};showMistakes();showParent();const a=mistakeAll().length;state.practice.mistakes=[];showMistakes();for(let i=0;i<120;i++)mistakeAdd('s:z'+i,{q:'q'});return [a,!window.bad,Object.keys(state.practice.mistakes).length].join();});
 await p.waitForTimeout(100);t('fiches abîmées ignorées, 80 fiches au plus',s.endsWith('true,80')&&!(await p.evaluate(()=>window.bad)),s);
 // Écrans
 await p.evaluate(()=>{state.practice.mistakes={};state.practice.conjugation={};state.errors=[];state.readingResults={[readingTexts[0].id]:{score:1,total:3,completed:true}};['calcul-libre','homophones','fractions','conjugaison-libre'].forEach(id=>{startExercises(id,0);playRun(2);});showParent();});
 t('espace parent : erreurs et causes',/Erreurs à surveiller/.test(await main())&&(await p.locator('#mistakeParent details').count())===4);
 await p.evaluate(()=>showLearnerHome());await p.click('#main button:has-text("Mes erreurs (4)")');
 t('accueil : accès direct, trois points d\'abord',(await p.locator('.mistakeCard').count())===3&&(await p.locator('.mistakeNext').count())===1&&(await main()).includes('Textes à reprendre'));
 await p.setViewportSize({width:800,height:1300});await p.waitForTimeout(500);await p.screenshot({path:out('err-cm2.png')});
 await p.setViewportSize({width:360,height:740});t('pas de débordement à 360 px',await p.evaluate(()=>document.documentElement.scrollWidth<=361));await p.setViewportSize({width:1280,height:720});
 await p.click('text=Mes erreurs >> nth=0');await p.evaluate(()=>{const n=state.practice.mistakes;window.before=JSON.stringify(n);save();});
 await p.reload();t('conservé après rechargement',await p.evaluate(()=>mistakeAll().length===4));
 // CP
 await createChild(p,'Petit','CP');t('autre profil : aucune erreur',await p.evaluate(()=>mistakeAll().length===0));
 await p.evaluate(()=>{window.playCP=bad=>{while(cpExercise){const r=cpExercise,w=r.pos<bad;if(r.x[8]){if(w)for(let k=0;k<2;k++){r.typed=String(+r.x[2][0]+1);ce1Check();}if(!r.done){r.typed=r.x[2][0];ce1Check();}}else if(r.x[5]){if(w)for(let k=0;k<30&&!r.done;k++){const i=r.tiles.findIndex((z,i)=>!r.used.includes(i)&&z!==r.x[5][r.placed]);if(i<0)break;placeCPTile(i);}while(!r.done)placeCPTile(r.tiles.findIndex((z,i)=>!r.used.includes(i)&&z===r.x[5][r.placed]));}else{if(w)answerCPExercise(1);if(!r.done)answerCPExercise(0);}nextCPExercise();}};});
 s=await p.evaluate(()=>{const r=[];for(const n of cpNotions)n.series.forEach((z,i)=>{state.practice.mistakes={};startCPExercise(n.id,i);const x=cpExercise.x;playCP(1);const o=mistakeAll().find(k=>k.key==='c:'+z.id);if(!o||o.e.n!==1){r.push(z.id+' non notée');return;}const m=mistakeCPBuild(o).items;if(m.length<(z.text||z.story?2:5)||m.length>6||m.some(y=>!Array.isArray(y[2])))r.push(z.id+' '+m.length);startMistakes(o.key);if(!cpExercise)r.push(z.id+' vide');playCP(0);if(mistakeAll().find(k=>k.key==='c:'+z.id).status!=='wait')r.push(z.id+' statut');});return r;});
 t('chaque série CP : erreur notée, autres exercices joués',!s.length,s.join(' ; '));
 s=await p.evaluate(()=>{state.practice.mistakes={};const n=cpNotion('cpx-mots'),i=n.series.findIndex(z=>z.id==='cpx-lire-ou');startCPExercise('cpx-mots',i);const w=cpExercise.x[1];playCP(1);const m=mistakeCPBuild(mistakeAll().find(o=>o.key==='c:cpx-lire-ou')).items;return [w,m.filter(x=>x[3].includes(w)).length>=3].join();});
 t('mot raté au CP : repris sous d\'autres formes',s.endsWith('true'),s);
 s=await p.evaluate(()=>{const r=[];cpCurriculum.forEach((l,i)=>{state.practice.mistakes={};state.practice.conjugation={};openCPLesson(i);answerCPQuestion(i,0,(l.quiz[0][2]+1)%l.quiz[0][1].length);const o=mistakeAll()[0];if(!o||mistakeCPBuild(o).items.length<4)r.push(l.id);startMistakes('k:'+l.id);playCP(0);});state.practice.mistakes={};startCPPeriodAssessment(0);const q=cpAssessmentSession.questions;q.forEach((x,i)=>chooseCPAssessmentAnswer(i,(x.correct+(i<3?1:0))%x.choices.length));finishCPPeriodAssessment();if(mistakeAll().reduce((n,o)=>n+o.e.n,0)!==3)r.push('bilan');return r;});
 t('leçons et bilan CP : erreurs reprises',!s.length,s.join(' ; '));
 await p.evaluate(()=>{state.practice.mistakes={};startCPExercise('cpx-calcul',0);playCP(3);startCPExercise('cpx-mots',2);playCP(2);showLearnerHome();});
 await p.click('#main button:has-text("Mes erreurs (2)")');t('accueil CP : accès direct',(await p.locator('.mistakeCard').count())===2);
 await p.setViewportSize({width:800,height:1300});await p.waitForTimeout(500);await p.screenshot({path:out('err-cp.png')});
 await p.evaluate(()=>{showParent();document.querySelector('#mistakeParent details').open=true;document.querySelector('#mistakeParent').scrollIntoView();});await p.waitForTimeout(700);await p.evaluate(()=>document.querySelector('#mistakeParent').scrollIntoView());await p.screenshot({path:out('err-parent.png')});
 await createChild(p,'Autre','CE2');await p.evaluate(()=>showMistakes());t('autre niveau : message clair, pas de bouton',(await main()).includes('pour le CP, le CE1, le CM1 et le CM2')&&await p.evaluate(()=>{showLearnerHome();return !document.querySelector('#main').innerText.includes('Mes erreurs');}));
 t('aucune erreur JavaScript',!p.errs.length,p.errs.join(' ; '));
 console.log(`TOTAL ${ok}/${ok+ko} FAIL=${ko}`);await b.close();process.exit(ko?1:0);
})();
