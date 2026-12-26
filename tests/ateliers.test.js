// V152 — ateliers CM2 : défis de raisonnement, problèmes à étapes, salle de calcul, atelier autonomie, réflexion, réponses libres, simulations 6e.
const {chromium,open,alertBox,createChild,out}=require('./lib.js');
(async()=>{
 const b=await chromium.launch();let fail=0,n=0;
 const t=(name,ok,info='')=>{n++;if(!ok)fail++;console.log((ok?'PASS':'FAIL')+' | '+name+(info!==''?' | '+info:''));};
 const p=await open(b);await createChild(p,'T','CM2');
 const num=x=>+x.replace(/\s/g,'').replace(',','.');
 // refait chaque égalité écrite dans une explication
 const wrong=txt=>[...txt.matchAll(/(\d[\d   ]*(?:,\d+)?) ([+−×÷]) (\d[\d   ]*(?:,\d+)?) = (\d[\d   ]*(?:,\d+)?)/g)].filter(m=>{const a=num(m[1]),c=num(m[3]),r=num(m[4]);return Math.abs((m[2]==='+'?a+c:m[2]==='−'?a-c:m[2]==='×'?a*c:a/c)-r)>1e-6;}).map(m=>m[0]);
 const sym={addition:'+',soustraction:'−',multiplication:'×',division:'÷'};
 const D=await p.evaluate(()=>mathChallengeBank);
 const badD=D.filter(d=>wrong(d.ex1+' '+d.ex2).length||!d.ex1.includes(sym[d.op1])||!d.ex2.includes(sym[d.op2])||num(d.ex1.match(/= ([\d  ]+)/)[1])!==d.a1||num(d.ex2.match(/= ([\d  ]+)/)[1])!==d.a2).map(d=>d.id);
 t(D.length+' défis : calculs refaits',D.length===24&&!badD.length&&new Set(D.map(d=>d.id)).size===24,badD.join(','));
 t('enchaînements variés',new Set(D.map(d=>d.op1+d.op2)).size>=9,new Set(D.map(d=>d.op1+d.op2)).size);
 await p.click('aside button:has-text("Défis de raisonnement")');
 const played=[];
 for(let i=0;i<D.length;i++){
  for(const st of [1,2]){await p.selectOption('#challengeOp'+st,D[i]['op'+st]);await p.fill('#challengeAns'+st,String(D[i]['a'+st]));await p.click(`text=Vérifier l'étape ${st}`);}
  if(!(await p.innerText('#challengeFinal')).includes('Défi réussi'))played.push(D[i].id);
  if(i<D.length-1)await p.click('text=Défi suivant →');
 }
 t('24 défis réussis (clics réels)',!played.length,played.join(','));
 // problèmes à étapes : 300 tirages par modèle
 const M=await p.evaluate(()=>multiStepTemplates.map(f=>Array.from({length:300},()=>f())));
 const badM=M.flatMap((l,i)=>l.filter(x=>wrong(x.ex1+' '+x.ex2).length||!(x.a1>0&&x.a2>0)||!Number.isInteger(x.a1)||!Number.isInteger(x.a2)||!x.ex1.includes(sym[x.op1])||!x.ex1.includes('= '+x.a1)||!x.ex2.includes('= '+x.a2)||/undefined|NaN/.test(x.story)).map(x=>i+':'+x.ex1+x.ex2));
 t(M.length+' modèles de problèmes à étapes, 300 tirages chacun',M.length===12&&!badM.length,badM.slice(0,3).join(' ; '));
 // atelier autonomie
 const V=await p.evaluate(()=>{showV6Lab();return Array.from({length:800},()=>{newV6Problem();return {...v6Problem};});});
 const badV=V.filter(x=>wrong(x.explain).length||!Number.isInteger(x.answer)||x.answer<=0||!x.explain.includes(String(x.answer)));
 t('atelier autonomie : 800 problèmes tirés',!badV.length,badV.slice(0,2).map(x=>x.question+x.explain).join(' ; '));
 t('atelier autonomie : 9 sujets, 3 points de relecture',await p.evaluate(()=>v6WritingPrompts.length===9&&v6WritingPrompts.every(x=>x.checks.length===3)));
 // salle de calcul
 const G=await p.evaluate(()=>['facile','moyen','difficile','decimaux'].flatMap(l=>Array.from({length:500},()=>({l,...makeMathQuestion(l)}))));
 const badG=G.filter(q=>{const [,a,o,c]=q.text.match(/^(\S+) (.) (\S+) =/);const x=num(a),y=num(c),r=o==='+'?x+y:o==='-'?x-y:o==='×'?x*y:x/y;return Math.abs(r-q.answer)>1e-9||r<0||String(q.answer).length>7;});
 t('salle de calcul : 2 000 calculs refaits',!badG.length,badG.slice(0,3).map(q=>q.text+q.answer).join(' ; '));
 await p.click('aside button:has-text("Salle de calcul")');await p.selectOption('#mathLevel','decimaux');
 for(let i=0;i<5;i++){const a=await p.evaluate(i=>String(mathRound.questions[i].answer).replace('.',','),i);await p.fill('#mathAns'+i,a);await p.locator('#main .quizQ').nth(i).locator('button').click();}
 await p.click('text=Corriger mes calculs');t('décimaux saisis avec une virgule : 5/5',(await p.innerText('#mathResult')).includes('5/5'));
 // réflexion et réponses libres : anciennes réponses à leur place, nouvelles enregistrées
 await p.evaluate(()=>{state.reflections[4]='ancienne';state.practice.answers[2]='ancienne libre';save();});
 await p.click('aside button:has-text("Expliquer pour apprendre")');
 const nr=await p.locator('#main textarea').count();t('réflexion : 20 consignes, ancienne réponse conservée',nr===20&&(await p.inputValue('#reflection4'))==='ancienne');
 const R=p.locator('#main details.workArea');t('consignes repliées, réponses écrites signalées',(await p.locator('#main details[open]').count())===0&&(await R.nth(4).innerText()).toLowerCase().includes('réponse écrite'));
 await R.nth(19).locator('summary').click();await p.fill('#reflection19','nouvelle');await R.nth(19).locator('button').click();
 await p.click('aside button:has-text("Atelier réponses libres")');
 t('réponses libres : 12 travaux, ancienne réponse conservée',(await p.locator('#main textarea').count())===12&&(await p.inputValue('#freeAnswer2'))==='ancienne libre');
 await R.nth(11).locator('summary').click();await p.fill('#freeAnswer11','nouvelle libre');await R.nth(11).locator('input[type=checkbox]').first().check();await R.nth(11).locator('button').click();
 // simulations
 const S=await p.evaluate(()=>{showCollegeSimulations();return collegeInteractiveScenarios;});
 const badS=[];for(const s of S){await p.evaluate(id=>startCollegeScenario(id),s.id);for(const x of s.steps){await p.locator('#main .answer').nth(x.correct).click();await p.locator('#main .parentPanel button.btn').click();}if(!(await p.innerText('#main')).includes('Résultat : '+s.steps.length+'/'+s.steps.length))badS.push(s.id);}
 t('8 simulations 6e jouées',S.length===8&&!badS.length,badS.join(','));
 await p.reload();await p.waitForTimeout(200);
 const st=await p.evaluate(()=>({d:Object.values(state.mathChallenges).filter(x=>x.completed).length,r:state.reflections[19],r4:state.reflections[4],l:state.practice.answers[11],c:state.practice.rubrics['11-0'],s:Object.values(state.collegePath.interactiveRuns).filter(x=>x.completedAt).length,o:JSON.parse(localStorage.getItem('missionCM2Profiles')).profiles.find(x=>x.name!=='T').data.xp}));
 t('tout est conservé après rechargement, autre profil intact',st.d===24&&st.r==='nouvelle'&&st.r4==='ancienne'&&st.l==='nouvelle libre'&&st.c===true&&st.s===8&&st.o===0,JSON.stringify(st));
 await p.setViewportSize({width:360,height:740});
 const over=await p.evaluate(()=>[showMathChallenge,showMultiStepLab,showV6Lab,()=>newMathRound('decimaux'),showReflectionWorkshop,showPracticeLab,showCollegeSimulations].map((f,i)=>{f();const m=document.querySelector('#main');m.querySelectorAll('details').forEach(d=>d.open=true);return m.scrollWidth>m.clientWidth+1?i:'';}).filter(x=>x!==''));
 t('pas de débordement à 360 px',!over.length,over.join(','));
 t('aucune erreur JavaScript',!p.errs.length&&!(await alertBox(p)),p.errs.join(';'));
 await p.setViewportSize({width:1280,height:800});await p.evaluate(()=>{newMathRound('decimaux')});await p.waitForTimeout(700);await p.screenshot({path:out('ate_decimaux.png')});
 console.log('TOTAL '+(n-fail)+'/'+n+' FAIL='+fail);await b.close();process.exit(fail?1:0);
})();
