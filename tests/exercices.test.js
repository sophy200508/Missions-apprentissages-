// V147-V148 — exercices par notion (CM2) : contenu, calculs, réponses, indices, score, reprise, sauvegarde.
const {chromium,open,alertBox,createChild,out}=require('./lib.js');
(async()=>{
 const b=await chromium.launch();let fail=0,n=0;
 const t=(name,ok,info='')=>{n++;if(!ok)fail++;console.log((ok?'PASS':'FAIL')+' | '+name+(info!==''?' | '+info:''));};
 const p=await open(b);await createChild(p,'T','CM2');
 const main=()=>p.innerText('#main');
 const N=await p.evaluate(()=>exerciseNotions.map(n=>({...n,found:n.lessons.filter(x=>courses.find(c=>c.id===n.subject)?.lessons.some(l=>l.title===x)).length})));
 const series=N.flatMap(x=>x.series),items=series.flatMap(s=>s.items.map((x,i)=>({...x,id:s.id+'/'+(i+1)})));
 const bad=[];
 N.forEach(x=>{if(x.found!==x.lessons.length)bad.push(x.id+': leçon introuvable');});
 series.forEach(s=>{if(s.items.length!==8||!s.title||!s.goal||!s.icon)bad.push(s.id);});
 if(new Set(series.map(s=>s.id)).size!==series.length||new Set(N.map(x=>x.id)).size!==N.length)bad.push('identifiants en double');
 const sig=series.filter(s=>!s.gen).flatMap(s=>s.items).map(x=>x.q+'|'+(x.c||x.r));if(new Set(sig).size!==sig.length)bad.push('question en double : '+sig.filter((q,i,a)=>a.indexOf(q)!==i));
 items.forEach(x=>{if(!x.q||!x.e||/undefined/.test(x.q+x.e))bad.push(x.id);
  if(x.t==='choix'){if(!(x.a>=0&&x.a<x.c.length)||x.c.length<2||new Set(x.c).size!==x.c.length)bad.push(x.id);}
  else if(!x.r?.length||!x.h||x.r.some(r=>!r))bad.push(x.id);});
 t(N.length+' notions, '+series.length+' séries, '+items.length+' exercices bien formés',!bad.length,bad.join(' ; '));
 // chaque calcul est refait indépendamment de la réponse écrite
 const num=s=>{const [a,d]=s.replace(/ /g,'').replace(',','.').split('/');return d?a/d:+a;};
 const calc=items.filter(x=>x.calc),wrong=calc.filter(x=>Math.abs(eval(x.calc)-num(x.r[0]))>1e-9);
 t(calc.length+' réponses numériques recalculées',!wrong.length,wrong.map(x=>x.id).join(','));
 console.log('INFO | nombres sans calcul de contrôle : '+items.filter(x=>x.t==='ecrire'&&/^\d/.test(x.r[0])&&!x.calc).map(x=>x.id+'='+x.r[0]).join(', '));
 // l'indice ne doit pas donner la réponse entière
 const low=s=>' '+s.toLowerCase().replace(/[^a-zà-ÿœ0-9']+/g,' ')+' ';
 const leak=items.filter(x=>x.t==='ecrire'&&x.r.some(r=>r.length>2&&low(x.h).includes(low(r))));
 t('les indices ne donnent pas la réponse',!leak.length,leak.map(x=>x.id+' ('+x.r[0]+')').join(', '));
 // toutes les séries jouées dans la vraie page, bonnes réponses puis mauvaises
 const play=await p.evaluate(()=>{const r=[],x0=state.xp;
  exerciseNotions.forEach(n=>n.series.forEach((s,i)=>{
   for(const good of [false,true]){startExercises(n.id,i);
    s.items.forEach((x,k)=>{
     if(document.querySelector('#main .quizQ strong').textContent!==x.q)r.push(s.id+'/'+(k+1)+' énoncé mal affiché');
     if(x.t==='choix'){const bt=[...document.querySelectorAll('#main .answer')];const el=bt.find(e=>(e.textContent.slice(3)===x.c[x.a])===good);if(!el)r.push(s.id+'/'+(k+1)+' choix absent');else el.click();}
     else for(let z=0;z<(good?1:2);z++){document.getElementById('exInput').value=good?x.r[x.r.length-1]:'zzz';checkExercise();}
     if(/✓ Bonne/.test(document.getElementById('exFeedback').textContent)!==good)r.push(s.id+'/'+(k+1)+' '+(good?'bonne réponse refusée':'mauvaise réponse acceptée'));
     document.getElementById('exNext').click();});
    if(!document.querySelector('#main .scoreBig').textContent.startsWith(good?'8/8':'0/8'))r.push(s.id+' score');
   }}));return {r,xp:state.xp-x0};});
 t('toutes les séries jouées : 0/8 puis 8/8',!play.r.length,play.r.slice(0,10).join(' ; '));
 t('15 XP par série réussie',play.xp===15*series.length,play.xp);
 // tolérances et refus
 const m=await p.evaluate(()=>{const w=(q,r)=>({t:'ecrire',q,r:[r]});return [
  ['  AVONS   Regardé. ',w('…','avons regardé'),true],['Il n’a pas mangé !',w('…',"il n'a pas mangé"),true],['e\u0301te\u0301',w('…','été'),true],
  ['4020006',w('?','4 020 006'),true],['4 020 006',w('?','4 020 006'),true],['0.70',w('?','0,7'),true],['0,07',w('?','0,7'),false],['6/8',w('?','3/4'),true],['0,75',w('?','3/4'),false],['3/4',w('?','0,75'),false],
  ['12 cm',w('Périmètre : … cm','12'),true],['12 m',w('Périmètre : … cm','12'),false],['12 cm²',w('Périmètre : … cm','12'),false],['12 €',w('Prix ? … €','12'),true],
  ['16h20',w('?','16 h 20'),true],['16 h 20',w('?','16 h 20'),true],['16 h 02',w('?','16 h 20'),false],['mange',w('…','mangé'),false],['abc',w('?','12'),false]]
  .filter(([a,x,ok])=>exerciseMatches(x,a)!==ok).map(x=>x[0]);});
 t('écritures équivalentes acceptées, erreurs refusées',!m.length,m.join(' ; '));
 const d=await p.evaluate(()=>[["mange","mangé",/accents/],["commencons","commençons",/cédille/],["manger","mangé",/même son/],["mangées","mangé",/fin du mot/],["pri","pris",/fin du mot/],["fai","fait",/fin du mot/],["ont allée","est allée",/auxiliaire/],["allée","était allée",/manque un mot/],["est allé","est allée",/fin du mot/],["bleu","vu",/^$/],["34","3,4",/virgule/],["7/10","0,7",/pas une fraction/],["5","3/4",/forme de fraction/],["abc","12",/chiffres/],["13","12",/^$/]].filter(([a,c,r])=>!r.test(exerciseDiagnose({t:'ecrire',q:'',r:[c]},a))).map(x=>x[0]));
 t('indices ciblés',!d.length,d.join(','));
 // accès (clics réels)
 await p.evaluate(()=>{showLearnerHome();activeSubject='fr';renderSubjects();renderMain();});
 await p.locator('#main .lessonCard',{has:p.locator('h3',{hasText:/^Le passé composé$/})}).locator('button').click();
 await p.click('#main button:has-text("48 exercices")');
 t('accès depuis la leçon',(await main()).includes('Exercices : Le passé composé'));
 await p.click('#main button.smallBtn:text-is("Le passé composé")');
 t('retour à la leçon',(await main()).includes('Comment se construit-il'));
 await p.evaluate(()=>{activeSubject='math';currentLesson=null;renderMain();});await p.locator('#main button',{hasText:/Fractions(?! :)/}).first().click();
 t('accès depuis la matière',(await main()).includes('Exercices : Fractions'));
 await p.evaluate(()=>showFamilyHome());await p.click('aside button:has-text("Exercices par notion")');
 t('accès depuis la colonne',(await p.locator('#main .lessonCard:not(.todayCard)').count())===N.length);
 t('compteur global',(await main()).includes(series.length+'/'+series.length+' séries réussies'));
 const reach=await p.evaluate(()=>courses.flatMap(s=>s.lessons.map((l,i)=>[s.id,i])).filter(([s,i])=>{activeSubject=s;openLesson(i);return document.querySelector('#main [onclick^="showExercises"]');}).length);
 console.log('INFO | leçons reliées à des exercices : '+reach);
 // erreur → indice → correction ; reprise ; score conservé
 await p.evaluate(()=>showExercises('passecompose'));await p.locator('#main .lessonCard button').nth(3).click();
 const s4=N[0].series[3].items;
 const good=async x=>{if(x.t==='choix')await p.locator('#main .answer',{hasText:x.c[x.a]}).first().click();else{await p.fill('#exInput',x.r[0]);await p.click('text=Vérifier');}};
 await p.click('text=Vérifier');
 t('réponse vide : pas d\'essai perdu',/Écris d'abord/.test(await p.innerText('#exFeedback'))&&await p.evaluate(()=>exerciseRun.tries===0));
 await p.fill('#exInput','arriver');await p.press('#exInput','Enter');
 t('1re erreur : indice',/Pas encore/.test(await p.innerText('#exFeedback'))&&await p.isEnabled('#exInput'));
 await p.fill('#exInput','arrivé');await p.press('#exInput','Enter');
 t('2e essai juste : « Bien corrigé »',/Bien corrigé/.test(await p.innerText('#exFeedback')));await p.click('#exNext');
 await p.fill('#exInput','<b>x</b>');await p.click('text=Vérifier');await p.fill('#exInput','venu');await p.click('text=Vérifier');
 t('2e erreur : réponse affichée, saisie échappée',/« venue »/.test(await p.innerText('#exFeedback'))&&(await p.locator('#main .quizQ b').count())===0);await p.click('#exNext');
 for(const x of s4.slice(2)){await good(x);await p.click('#exNext');}
 const r=await main();t('résultat 6/8, à revoir, pas de nouvel XP',r.includes('6/8')&&r.includes('À revoir')&&!/\+15 XP/.test(r));
 await p.click('text=Reprendre ces 2 exercices');t('reprise de 2 exercices',(await main()).includes('Exercice 1 sur 2'));
 for(const x of s4.slice(0,2)){await good(x);await p.click('#exNext');}
 const sc=await p.evaluate(()=>state.practice.conjugation['pc-4']);
 t('meilleur score gardé, reprise non comptée',sc.best===8&&sc.last===6&&sc.attempts===3,JSON.stringify(sc));
 await p.evaluate(()=>{state.practice.answers[0]='mon texte';save();});await p.reload();await p.waitForTimeout(200);
 const st=await p.evaluate(()=>{const ps=JSON.parse(localStorage.getItem('missionCM2Profiles')).profiles;return {live:state.practice,o:ps.find(x=>x.name!=='T').data.practice};});
 t('conservé après rechargement',Object.keys(st.live.conjugation||{}).length===series.length&&st.live.answers[0]==='mon texte');
 t('autre profil intact',!st.o.conjugation);
 await p.evaluate(()=>showParent());t('espace parent : séries réussies affichées',new RegExp(series.length+'/'+series.length).test(await main()));
 const broken=await p.evaluate(()=>{const r=[];for(const v of [null,[],'x',{'pc-1':null},{'pc-1':{best:'abc'}},{'pc-1':{best:99}}]){state.practice.conjugation=v;try{showExerciseHub();showExercises('passecompose');}catch(e){r.push(e.message);}}return r;});
 t('données abîmées : écran affiché quand même',!broken.length,broken.join(';'));
 // V156 — séries tirées au hasard, à écouter, sur document
 const gen=await p.evaluate(()=>{state.practice.conjugation={};const r=[];let n=0;const num=s=>{const [a,d]=s.replace(/ /g,'').replace(',','.').split('/');return d?a/d:+a;};
  for(const g of Object.keys(cm2Gen))for(let k=0;k<40;k++){const l=cm2Draw(g);if(l.length!==8)r.push(g+' : moins de 8');for(const x of l){n++;if(/NaN|undefined|\d\.\d/.test([x.q,x.e,x.r||x.c,x.h].join(' | ')))r.push(g+' '+x.q);if(x.t==='choix'&&new Set(x.c).size!==x.c.length)r.push(g+' choix '+x.c);if(x.t==='ecrire'&&!exerciseMatches(x,x.r[0]))r.push(g+' refusé '+x.r[0]);if(x.calc&&(!exerciseIsNumeric(x)||Math.abs((0,eval)(x.calc)-num(x.r[0]))>1e-9))r.push(g+' '+x.q+' = '+x.r[0]);}}
  return {r,n};});
 t(gen.n+' exercices tirés au hasard : calculs refaits',!gen.r.length,gen.r.slice(0,5).join(' ; '));
 const again=await p.evaluate(()=>{const i=0,a=(startExercises('calcul-libre',i),exerciseRun.series.items.map(x=>x.q).join()),b=(startExercises('calcul-libre',i,[1,2]),exerciseRun.series.items.map(x=>x.q).join()),c=(startExercises('calcul-libre',i),exerciseRun.series.items.map(x=>x.q).join());return a===b&&a!==c;});
 t('nouvelle série à chaque départ, mêmes exercices à la reprise',again);
 const say=await p.evaluate(async()=>{const said=[];window.SpeechSynthesisUtterance=function(x){this.text=x;};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[],cancel(){},speak(u){said.push(u.lang+'|'+u.text);setTimeout(()=>u.onend&&u.onend(),0);}}});
  const w=()=>new Promise(r=>setTimeout(r,60)),o={};
  startExercises('mots-oreille',0);await w();o.mot=said.join(' ').includes(exerciseRun.x.r[0])&&!document.querySelector('#main').innerText.includes(exerciseRun.x.r[0]);
  said.length=0;startExercises('anglais-oreille',0);await w();o.anglais=said.length===1&&said[0].startsWith('en-GB|');
  said.length=0;document.querySelector('#main .btn.secondary').click();await w();o.bouton=said.length===1;
  said.length=0;startExercises('ecouter',0);await w();o.histoire=said.join().includes('gardiens')&&!document.querySelector('#main').innerText.includes('provisions. ');
  startExercises('documents',0);o.document=document.querySelector('.exDoc').innerText.includes('PISCINE');
  Object.defineProperty(window,'speechSynthesis',{configurable:true,value:undefined});startExercises('ecouter',0);o.sansVoix=document.querySelector('#main').innerText.includes('Un adulte lit');
  return Object.keys(o).filter(k=>!o[k]);});
 t('à écouter : lu, jamais écrit avant la réponse, texte affiché sans voix',!say.length,say.join());
 const today=await p.evaluate(()=>{state.practice.conjugation={};const a=exerciseToday().map(o=>o.why+':'+o.n.subject);state.practice.conjugation={'pc-1':{best:8,date:'2026-01-01'},'pc-2':{best:3,date:'2026-02-01'}};const b=exerciseToday()[0];state.practice.conjugation['pc-2'].date=new Date().toISOString();const c=exerciseToday()[0];for(const n of exerciseNotions)for(const s of n.series)state.practice.conjugation[s.id]={best:8,date:new Date().toISOString()};const d=exerciseToday().length;exerciseTodayHTML();state.practice.conjugation={};return [a.length===3&&a[0].endsWith('fr')&&a[1].endsWith('math'),b.s.id==='pc-2',c.s.id==='pc-1',d===0];});
 t('« Pour aujourd\'hui » : séries ratées d\'abord, rien quand tout est fait',today.every(Boolean),today.join());
 const short=await p.evaluate(()=>courses.flatMap(c=>c.lessons.filter(l=>l.quiz.length<3||l.quiz.some(q=>!(q[2]>=0&&q[2]<q[1].length)||new Set(q[1]).size!==q[1].length||!q[3])||!exerciseNotions.some(n=>n.subject===c.id&&n.lessons.includes(l.title))).map(l=>l.title)));
 t('toutes les leçons : trois questions et des exercices',!short.length,short.join(' ; '));
 await p.setViewportSize({width:360,height:740});
 const over=await p.evaluate(()=>{const o=[],m=document.querySelector('#main'),chk=x=>{if(m.scrollWidth>m.clientWidth+1)o.push(x);};showExerciseHub();chk('liste');exerciseNotions.forEach(n=>{showExercises(n.id);chk(n.id);n.series.forEach((s,i)=>s.items.forEach((x,k)=>{startExercises(n.id,i,[k]);chk(s.id+'/'+(k+1));}));});return o;});
 t('pas de débordement à 360 px',!over.length,over.slice(0,8).join(','));
 await p.evaluate(()=>{window.scrollTo(0,0);showFamilyHome();});await p.click('aside button:has-text("Exercices par notion")');await p.waitForTimeout(1500);
 t('mobile : l\'écran défile jusqu\'aux exercices',await p.evaluate(()=>Math.abs(document.querySelector('#main').getBoundingClientRect().top)<60));
 t('aucune erreur JavaScript',!p.errs.length&&!(await alertBox(p)),p.errs.join(';'));
 for(const [name,w,h] of [['tablette',1280,800],['mobile',390,844]]){await p.setViewportSize({width:w,height:h});await p.evaluate(()=>showExerciseHub());await p.waitForTimeout(700);await p.screenshot({path:out('ex_'+name+'_liste.png')});await p.evaluate(()=>showExercises('fractions'));await p.waitForTimeout(700);await p.screenshot({path:out('ex_'+name+'_notion.png')});}
 console.log('TOTAL '+(n-fail)+'/'+n+' FAIL='+fail);await b.close();process.exit(fail?1:0);
})();
