// V146 — textes et progression selon le niveau de l'enfant (espace parent, écran famille, dossier annuel).
const {chromium,open,createChild}=require('./lib.js');
const R=[];const rec=(name,ok,note)=>{R.push(ok);console.log((ok?'PASS':'FAIL')+' | '+name+(note?' | '+note:''));};
const mainText=p=>p.evaluate(()=>document.getElementById('main').innerText);
async function dossier(p){
 await p.evaluate(()=>{showParent();showIEFReport();});
 const [popup]=await Promise.all([p.context().waitForEvent('page',{timeout:5000}).catch(()=>null),p.click('#main button[onclick="generateIEFReport()"]')]);
 const t=popup?await popup.evaluate(()=>document.body.innerText).catch(()=>''):'';if(popup)await popup.close();return t;
}
(async()=>{
 const b=await chromium.launch();const p=await open(b);
 await createChild(p,'Léa','CE1');await createChild(p,'Tom','CM2');await createChild(p,'Zoé','5e');
 const info=await p.evaluate(()=>{const id=n=>learnerProfiles.find(x=>x.name===n).id;
  openLearnerHome(id('Léa'));openCE1Lesson(0);ce1Curriculum[0].quiz.forEach((q,i)=>answerCE1Question(0,i,q[2]));finishCE1Lesson(0);
  openLearnerHome(id('Tom'));selectSubject('fr');openLesson(0);courses[0].lessons[0].quiz.forEach((q,i)=>choose(i,q[2]));finishLesson();
  openLearnerHome(id('Zoé'));openCycle4Lesson('5e',0);cycle4Curricula['5e'][0].quiz.forEach((q,i)=>answerCycle4Question('5e',0,i,q[2]));finishCycle4Lesson('5e',0);
  return {ids:{lea:id('Léa'),tom:id('Tom'),zoe:id('Zoé')},ce1:ce1Curriculum.length,ce1Title:ce1Curriculum[0].title,ce1Fr:ce1Curriculum.filter(x=>x.subject===ce1Curriculum[0].subject).length,cm2:totalLessons(),cm2Title:courses[0].lessons[0].title,c5:cycle4Curricula['5e'].length,c5Title:cycle4Curricula['5e'][0].title};});
 const before=await p.evaluate(()=>localStorage.getItem('missionCM2Profiles'));
 // --- CE1
 await p.evaluate(id=>{openLearnerHome(id);showParent();},info.ids.lea);let t=await mainText(p);
 rec('CE1 · espace parent : avertissement « outil construit pour le CM2 »',t.includes('Outil construit pour le CM2')&&t.includes('Léa est en CE1'));
 rec('CE1 · espace parent : progression comptée sur le parcours CE1',t.includes(`1 séquence CE1 sur ${info.ce1}`),(t.match(/Progression totale[\s\S]{0,60}/)||[''])[0].replace(/\n/g,' '));
 await p.evaluate(()=>showSkillFramework());t=await mainText(p);
 rec('CE1 · référentiel : avertissement affiché',t.includes('Ce référentiel décrit des compétences de CM2'));
 await p.evaluate(()=>showAnnualPlanner());t=await mainText(p);
 rec('CE1 · pilotage annuel : avertissement affiché',t.includes('reprend les leçons du catalogue CM2'));
 await p.evaluate(()=>showChildDashboard());t=await mainText(p);
 rec('CE1 · tableau de bord enfant : plus de « Mission CM2 »',!/mission cm2/i.test(t)&&/mission scolaire/i.test(t));
 await p.evaluate(()=>showLearnerSchoolProfile());t=await mainText(p);
 rec('CE1 · profil scolaire : texte à jour',t.includes('ouvre le parcours de leçons de ce niveau')&&!t.includes('principalement construit pour le CM2'));
 let d=await dossier(p);
 rec('CE1 · dossier annuel : titre au bon niveau, plus de « Mission CM2 »',d.includes('Bilan des apprentissages — CE1')&&!d.includes('Mission CM2')&&d.includes('Mission scolaire'));
 rec('CE1 · dossier annuel : leçons du CE1 comptées',d.includes(`Leçons validées dans l'application : 1/${info.ce1}`),(d.match(/Leçons validées dans l'application[^\n]*/)||[''])[0]);
 rec('CE1 · dossier annuel : la leçon validée est citée',d.includes(info.ce1Title)&&d.includes(`1/${info.ce1Fr}`));
 // --- 5e
 await p.evaluate(id=>{openLearnerHome(id);showParent();},info.ids.zoe);t=await mainText(p);
 rec('5e · espace parent : progression comptée sur le parcours 5e',t.includes(`1 séquence 5e sur ${info.c5}`)&&t.includes('Zoé est en 5e'));
 d=await dossier(p);
 rec('5e · dossier annuel : niveau, compte et leçon corrects',d.includes('Bilan des apprentissages — 5e')&&d.includes(`: 1/${info.c5}`)&&d.includes(info.c5Title));
 // --- CM2 : rien ne change
 await p.evaluate(id=>{openLearnerHome(id);showParent();},info.ids.tom);t=await mainText(p);
 rec('CM2 · espace parent : aucun avertissement, compte CM2 inchangé',!t.includes('Outil construit pour le CM2')&&t.includes(`1 mission sur ${info.cm2}`),(t.match(/Progression totale[\s\S]{0,60}/)||[''])[0].replace(/\n/g,' '));
 await p.evaluate(()=>showSkillFramework());const t2=await mainText(p);await p.evaluate(()=>showAnnualPlanner());const t3=await mainText(p);
 rec('CM2 · référentiel et pilotage : aucun avertissement',!t2.includes('Outil construit')&&!t3.includes('Outil construit'));
 d=await dossier(p);
 rec('CM2 · dossier annuel inchangé',d.includes('Bilan des apprentissages — CM2')&&d.includes('Mission CM2')&&d.includes(`: 1/${info.cm2}`)&&d.includes(info.cm2Title));
 // --- écran famille
 await p.evaluate(()=>showFamilyHome());t=await mainText(p);
 rec('Écran famille : texte à jour, chaque niveau a un nombre de séquences',!t.includes('CP et CM2 disposent')&&!t.includes('À développer')&&t.includes(info.cm2+' leçons')&&t.includes(info.ce1+' séquences'));
 // --- données
 const after=await p.evaluate(()=>localStorage.getItem('missionCM2Profiles'));
 const prog=s=>JSON.stringify(JSON.parse(s).profiles.map(x=>[x.name,x.data.ce1Completed,x.data.completed,x.data.cinquiemeCompleted,x.data.familyProfile.schoolLevel]));
 rec('Progression et niveaux des 3 enfants inchangés par la consultation',prog(before)===prog(after));
 rec('Aucune erreur JavaScript',!p.errs.length,p.errs.join(' ; '));
 const ko=R.filter(x=>!x).length;console.log(`\n${R.length-ko}/${R.length} PASS`);await b.close();process.exit(ko?1:0);
})();
