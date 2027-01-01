// Dates réelles (V164) : l'horloge du navigateur est avancée, l'application fermée puis rouverte, sur une tablette simulée à l'heure de Paris.
// 1) « Mes erreurs » : vérification le troisième jour, ni avant ni oubliée. 2) Dossier annuel : période proposée à toute date de l'année scolaire.
const {chromium,URL}=require('./lib.js');
const {devices}=require('playwright');
let ok=0,ko=0;const t=(n,c,i='')=>{c?ok++:ko++;console.log(`${c?'PASS':'FAIL'} | ${n}${c||!i?'':' | '+String(i).replace(/\s+/g,' ').slice(0,500)}`);};
const errs=[];
async function tablet(b){return b.newContext({...devices['Galaxy Tab S4'],locale:'fr-FR',timezoneId:'Europe/Paris'});}
// Ouvre l'application à une date donnée, comme après une nuit tablette éteinte.
async function at(ctx,iso){
 const p=await ctx.newPage();p.dialogs=[];
 p.on('pageerror',e=>errs.push(iso+' '+e.message));p.on('dialog',d=>{p.dialogs.push(d.message());d.accept().catch(()=>{});});
 await p.clock.install({time:new Date(iso)});await p.goto(URL);
 await p.evaluate(()=>{
  window.playRun=bad=>{while(exerciseRun){const x=exerciseRun.x,w=exerciseRun.pos<bad;if(x.t==='choix')answerExercise(w?(x.a+1)%x.c.length:x.a);else{document.querySelector('#exInput').value=w?'zzz':x.r[0];checkExercise();if(w){document.querySelector('#exInput').value='zzz';checkExercise();}}nextExercise();}};
  window.playCP=bad=>{while(cpExercise){const r=cpExercise,w=r.pos<bad;if(r.x[8]){if(w)for(let k=0;k<2;k++){r.typed=String(+r.x[2][0]+1);ce1Check();}if(!r.done){r.typed=r.x[2][0];ce1Check();}}else if(r.x[5]){if(w)for(let k=0;k<30&&!r.done;k++){const i=r.tiles.findIndex((z,i)=>!r.used.includes(i)&&z!==r.x[5][r.placed]);if(i<0)break;placeCPTile(i);}while(!r.done)placeCPTile(r.tiles.findIndex((z,i)=>!r.used.includes(i)&&z===r.x[5][r.placed]));}else{if(w)answerCPExercise(1);if(!r.done)answerCPExercise(0);}nextCPExercise();}};
  window.play=bad=>cpExercise?playCP(bad):playRun(bad);
 });
 p.text=()=>p.evaluate(()=>document.querySelector('#main').innerText);
 return p;
}
const enter=async p=>{await p.evaluate(()=>showFamilyHome());const id=await p.evaluate(()=>learnerProfiles.find(x=>x.name.startsWith('Essai')).id);await p.tap(`#main button[onclick*="openLearnerHome('${id}')"]`);};
const create=async(p,level)=>{await p.evaluate(()=>showFamilyHome());await p.tap('text=＋ Ajouter un enfant');await p.fill('#newLearnerNameV85','Essai '+level);await p.selectOption('#newLearnerLevelV85',level);await p.tap('text=Créer son espace');};

async function recheck(b,level){
 const ctx=await tablet(b);
 // Dimanche 27 décembre, 18 h : quatre séries avec des erreurs, puis une séance réussie sur chacune.
 let p=await at(ctx,'2026-12-27T18:00:00+01:00');await create(p,level);
 const keys=await p.evaluate(()=>{const kid=['CP','CE1'].includes(mistakeLevel()),bank=(kid?kidBank():exerciseBank()).filter(n=>n.series.some(s=>!s.text&&!s.story&&!s.doc)).slice(0,5);
  bank.forEach(n=>{const i=n.series.findIndex(s=>!s.text&&!s.story&&!s.doc);kid?startCPExercise(n.id,i):startExercises(n.id,i);play(3);});
  const k=mistakeAll().map(o=>o.key);return k;});
 t(level+' · cinq points à travailler le premier jour',keys.length===5,keys);
 await p.evaluate(()=>showLearnerHome());await p.tap('#main button:has-text("Mes erreurs (5)")');
 await p.tap('.mistakeCard button');await p.evaluate(()=>play(0));
 t(level+' · réussite : vérification annoncée au 30 décembre',(await p.text()).includes('On vérifiera le 30 décembre'),await p.text());
 await p.evaluate(()=>{for(const o of mistakeAll())if(o.status==='todo'){startMistakes(o.key);play(0);}});await p.close();
 // Mardi 29 décembre, 23 h : toujours en attente.
 p=await at(ctx,'2026-12-29T23:00:00+01:00');await enter(p);
 let home=await p.text();await p.evaluate(()=>showMistakes());let s=await p.text();
 t(level+' · deux jours après : rien à vérifier, date affichée',!/Mes erreurs \(/.test(home)&&s.includes('Rien à corriger')&&(s.match(/à revérifier le 30 décembre/g)||[]).length===5,s);await p.close();
 // Mercredi 30 décembre, 8 h : les cinq points reviennent, tous signalés.
 p=await at(ctx,'2026-12-30T08:00:00+01:00');await enter(p);
 await p.tap('#main button:has-text("Mes erreurs (5)")');s=await p.text();
 t(level+' · trois jours après : cinq points à revérifier, chacun signalé',(s.match(/à revérifier aujourd'hui/gi)||[]).length===5,s);
 await p.evaluate(()=>showParent());t(level+' · espace parent : « à revérifier »',(await p.locator('#mistakeParent summary:has-text("à revérifier")').count())===5);
 await p.evaluate(()=>showMistakes());await p.tap('button:has-text("Vérifier que je sais") >> nth=0');await p.evaluate(()=>play(0));
 t(level+' · vérification réussie : erreur corrigée',(await p.text()).includes('Erreur corrigée'),await p.text());
 await p.evaluate(()=>showMistakes());await p.tap('button:has-text("Vérifier que je sais") >> nth=0');await p.evaluate(()=>play(9));
 t(level+' · vérification ratée : point remis à travailler',(await p.text()).includes("Ce n'est pas encore sûr"),await p.text());
 await p.tap('text=Essayer d\'autres exercices');await p.evaluate(()=>play(0));
 t(level+' · passage à la nouvelle année : vérification au 2 janvier',(await p.text()).includes('On vérifiera le 2 janvier'),await p.text());await p.close();
 // Samedi 2 janvier : le point raté et les trois points oubliés sont là, le point corrigé ne revient pas.
 p=await at(ctx,'2027-01-02T10:00:00+01:00');await enter(p);
 s=await p.evaluate(()=>{const a=mistakeAll();return ['check','wait','todo','fixed'].map(x=>a.filter(o=>o.status===x).length).join();});
 t(level+' · six jours après : rien n\'est perdu ni oublié',s==='4,0,0,1',s);
 await ctx.close();
}
async function dossier(b){
 const ctx=await tablet(b),cas=[['2026-09-01','2026'],['2026-12-31','2026'],['2027-01-01','2026'],['2027-06-30','2026'],['2027-08-31','2026'],['2027-09-01','2027']],levels=['CP','CE1','CE2','CM1','6e','3e'];
 for(const [i,[day,year]] of cas.entries()){
  const p=await at(ctx,day+'T09:00:00+02:00');await create(p,levels[i]);
  await p.evaluate(()=>{state.evidenceLog=[{id:'ev-1',date:'2026-10-05',title:'Exposé du volcan',subjectId:'fr',type:'Autre'}];save();showParent();showIEFReport();});
  const start=await p.inputValue('#iefStart');
  const [w]=await Promise.all([ctx.waitForEvent('page',{timeout:4000}).catch(()=>null),p.tap('#main button[onclick="generateIEFReport()"]')]);
  const d=w?await w.evaluate(()=>document.body.innerText):'';
  t(`dossier annuel ${levels[i]} ouvert le ${day} : année commencée le 1er septembre ${year}`,start===year+'-09-01'&&d.includes('Bilan des apprentissages — '+levels[i])&&(d.includes('Exposé du volcan')===(year==='2026'&&day>'2026-10-05')),start+' '+p.dialogs.join()+' '+d.slice(0,200));
  if(w)await w.close();await p.close();
 }
 await ctx.close();
}
(async()=>{
 const b=await chromium.launch();
 await Promise.all([...['CP','CE1','CM1','CM2'].map(l=>recheck(b,l)),dossier(b)]);
 t('aucune erreur JavaScript',!errs.length,errs.join(' ; '));
 console.log(`TOTAL ${ok}/${ok+ko} FAIL=${ko}`);await b.close();process.exit(ko?1:0);
})().catch(e=>{console.log('ARRÊT',e.message.slice(0,600));process.exit(1);});
