// V153-V154 — exercices CP : données bien formées, calculs refaits, toutes les séries jouées, voix (simulée), enregistrement.
const {chromium,open,alertBox,createChild,out}=require('./lib.js');
(async()=>{
 const b=await chromium.launch();let fail=0,n=0;
 const t=(name,ok,info='')=>{n++;if(!ok)fail++;console.log((ok?'PASS':'FAIL')+' | '+name+(info!==''?' | '+info:''));};
 const p=await open(b);
 // voix simulée : garde ce qui est dit, avec la langue
 await p.addInitScript(()=>{window.__said=[];window.SpeechSynthesisUtterance=function(x){this.text=x;};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[],cancel(){},speak(u){window.__said.push(u.lang+'|'+u.text);setTimeout(()=>u.onend&&u.onend(),0);}}});});
 await p.reload();await createChild(p,'T','CP');
 const S=await p.evaluate(()=>cpNotions.flatMap(n=>n.series.map((s,i)=>({n:n.id,i,id:s.id,text:s.text||'',story:s.story||'',reading:!!(s.words&&s.mode==='lire'),runs:Array.from({length:s.gen?60:4},()=>cpBuildItems(s))}))));
 const items=S.flatMap(s=>s.runs.flat().map(x=>({s,x})));
 const bad=items.filter(({x})=>x[5]?!x[0]||!x[3]||!x[4].includes(x[2][0])||x[5].length<2||x[5].join(x[7]).replace(/\u00a0/g,' ')!==x[2][0]||x[6].some(k=>x[5].includes(k)):x[8]?!x[0]||!/^\d+$/.test(x[2][0])||+x[2][0]>100||!x[3]:!x[0]||!Array.isArray(x[2])||x[2].length<2||x[2].length>3||new Set(x[2].map(String)).size!==x[2].length||x[2].some(c=>!String(c).trim()||/NaN|undefined|-\d/.test(c))||!x[3]||/NaN|undefined/.test(x[0]+x[3]+JSON.stringify(x[1])));
 t(S.length+' séries, exercices bien formés, réponses toutes différentes',!bad.length&&new Set(S.map(s=>s.id)).size===S.length&&S.every(s=>s.runs.every(r=>r.length>=4)),bad.slice(0,4).map(o=>o.s.id+JSON.stringify(o.x)).join(' ; '));
 // chaque égalité écrite est refaite, et la bonne réponse des calculs est recalculée
 const calc=e=>e.split(/ (?=[+−])/).reduce((a,k)=>a+(k.startsWith('+')?+k.slice(2):k.startsWith('−')?-k.slice(2):+k),0);
 const eq=items.flatMap(({s,x})=>[...x[3].matchAll(/(\d+(?: [+−] \d+)+) = (\d+)/g)].filter(m=>calc(m[1])!==+m[2]).map(m=>s.id+m[0]));
 const ans=items.filter(({x})=>typeof x[1]==='string'&&/^\d+ [+−] \d+ = …$/.test(x[1])&&calc(x[1].split(' = ')[0])!==+x[2][0]);
 const words=items.filter(({s,x})=>/^cpx-p-(?!probmix|tableau)/.test(s.id)&&!(new RegExp('\\b'+parseInt(x[2][0])+'\\b')).test(x[3]));
 t(items.length+' exercices tirés : calculs refaits',!eq.length&&!ans.length&&!words.length,[...eq.slice(0,3),...ans.slice(0,3).map(o=>o.x.join()),...words.slice(0,3).map(o=>o.x.join())].join(' ; '));
 t('compter : images et réponse d\'accord',items.filter(({s})=>/compter/.test(s.id)&&/^cpx-n/.test(s.id)).every(({x})=>[...x[1].replace(/[\n\uFE0F]/g,'')].length===+x[2][0]));
 t('lecture : le mot à lire n\'est jamais dit avant la réponse',items.filter(o=>o.s.reading).every(({x})=>!(x[4]||x[0]).includes(x[1])));
 t('mot à trou : la bonne réponse redonne le mot',items.filter(o=>/^cpx-trou/.test(o.s.id)).every(({x})=>x[3]===`On écrit : ${x[1].split(' ').slice(1).join(' ').replace('__',x[2][0])}.`));
 t('trouver ou compléter un mot : le mot n\'est jamais écrit dans la consigne',items.filter(o=>/^cpx-(mot|trou)/.test(o.s.id)).every(({x})=>!x[0].includes(x[3].slice(11,-1))&&x[4].includes(x[3].slice(11,-1))));
 const L=await p.evaluate(()=>({miss:cpNotions.flatMap(n=>n.lessons.filter(l=>!cpCurriculum.some(c=>c.id===l))),per:cpCurriculum.filter(c=>!cpPeriodById[c.id]).length,pr:cpCurriculum.filter(c=>!(cpPracticeBank[c.id]||[]).length).length,ex:cpCurriculum.filter(c=>!cpNotions.some(n=>n.lessons.includes(c.id))).map(c=>c.id)}));
 t('109 leçons : période, exercices réels et exercices sur tablette',!L.miss.length&&!L.per&&!L.pr&&!L.ex.length,JSON.stringify(L));
 // choix de la période, au doigt : le bouton choisi se voit, les bonnes leçons s'affichent juste dessous
 await p.click('text=Continuer le parcours CP');const per=[];
 for(const [n,k] of [['P2',2],['Tous',0],['P5',5],['P3',3],['P4',4],['P1',1]]){await p.locator('.periodTabs button',{hasText:new RegExp('^'+n+'$')}).click();
  const r=await p.evaluate(k=>{const on=[...document.querySelectorAll('.periodTabs .active')],off=document.querySelector('.periodTabs button:not(.active)'),box=document.querySelector('.periodTabs').closest('.parentPanel');return {on:on.map(e=>e.innerText).join(),seen:getComputedStyle(on[0]).backgroundColor!==getComputedStyle(off).backgroundColor,n:document.querySelectorAll('#main .lessonCard').length,want:cpCurriculum.filter(c=>k===0||cpPeriodById[c.id]===k).length,next:!!box.nextElementSibling.querySelector('.lessonCard')};},k);
  if(r.on!==n||!r.seen||r.n!==r.want||!r.next)per.push(n+JSON.stringify(r));}
 t('périodes : Tous et P1 à P5 se choisissent et se voient',!per.length,per.join(' ; '));
 // parcours réel
 await p.click('text=Ouvrir les exercices →');await p.locator('#main .btn').first().click();
 t('la consigne est lue toute seule',(await p.evaluate(()=>__said.join(' '))).includes('fr-FR|'));
 const wrong=async()=>{const k=await p.evaluate(()=>cpExercise.order.findIndex(j=>j!==0&&!cpExercise.wrong.includes(j)));await p.locator('#main .cpAnswerRow .answer').nth(k).click();};
 const right=async()=>{const k=await p.evaluate(()=>cpExercise.order.indexOf(0));await p.locator('#main .cpAnswerRow .answer').nth(k).click();};
 await wrong();t('après une erreur : deuxième essai',(await p.innerText('#main .feedback')).includes('Essaie')&&!(await p.locator('#cpNextBtn').count()));
 await right();await p.click('#cpNextBtn');for(let i=1;i<8;i++){await right();await p.click('#cpNextBtn');}
 t('le point ne compte qu\'au premier essai : 7/8',(await p.innerText('#main')).includes('7/8')&&(await p.innerText('#main')).includes('+10 XP'));
 // toutes les séries, au clic, sans faute
 const res=await p.evaluate(()=>{const r=[];cpNotions.forEach(n=>n.series.forEach((s,i)=>{startCPExercise(n.id,i);let g=0;while(cpExercise&&g++<20){if(cpExercise.x[8]){const v=[...cpExercise.x[2][0]];(cpExercise.x[8]==='pose'?v.reverse():v).forEach(c=>[...document.querySelectorAll('.ce1Pad button')].find(e=>e.textContent===c).click());document.querySelector('.ce1Pad .ok').click();document.getElementById('cpNextBtn').click();continue;}if(cpExercise.x[5]){for(let z=0;z<40&&!cpExercise.done;z++){const w=cpExercise.x[5][cpExercise.placed],q=cpExercise.tiles.findIndex((t,i)=>t===w&&!cpExercise.used.includes(i));document.querySelectorAll('#main .cpTile')[q].click();}document.getElementById('cpNextBtn').click();continue;}const k=cpExercise.order.indexOf(0),el=document.querySelectorAll('#main .cpAnswerRow .answer');if(el.length!==cpExercise.x[2].length){r.push(s.id+' boutons');break;}el[k].click();document.getElementById('cpNextBtn').click();}if(!cpPassed(s)||cpBest(s)!==cpSeriesLength(s))r.push(s.id);}));return r;});
 t('toutes les séries réussies',!res.length,res.join(','));
 // étiquettes : une erreur garde l'exercice ouvert, quatre erreurs montrent la réponse sans donner le point
 const tile=await p.evaluate(()=>{startCPExercise('cpx-construire',0);const bad=()=>{const w=cpExercise.x[5][cpExercise.placed];document.querySelectorAll('#main .cpTile')[cpExercise.tiles.findIndex(t=>t!==w)].click();};bad();const a=[cpExercise.done,cpExercise.placed];bad();bad();bad();const shown=document.querySelector('.cpSlots').textContent.trim(),r=[...a,cpExercise.done,cpExercise.score,shown===cpExercise.x[2][0]];const before=cpBest(cpNotion('cpx-construire').series[0]);return r.join()+before;});
 t('étiquettes : essais, puis réponse montrée sans point',tile==='false,0,true,0,true8',tile);
 const ch=await p.evaluate(()=>{const c=exerciseScores(),keep=JSON.stringify(c);Object.keys(c).filter(k=>k.startsWith('cpx-')).forEach(k=>delete c[k]);const one=cpPath().map(o=>o.s.id),seen=new Set();for(let k=0;k<400;k++){const l=cpPath();if(!l.length)break;l.forEach(o=>{seen.add(o.s.id);c[o.s.id]={best:cpSeriesLength(o.s)};});}const left=cpNotions.flatMap(n=>n.series).filter(s=>!seen.has(s.id)).length;Object.assign(c,JSON.parse(keep));return {one,left};});
 t('« Mon chemin » : trois séries pour commencer, puis passe par toutes',ch.one.length===3&&!ch.left,JSON.stringify(ch));
 // leçons : quatre questions bien formées, lues à voix haute, sans question adressée à l'adulte
 const Q=await p.evaluate(()=>cpCurriculum.flatMap((l,i)=>[l.quiz.length===4?'':l.id+' '+l.quiz.length,...l.quiz.map(q=>q.length===4&&q[2]>=0&&q[2]<q[1].length&&new Set(q[1]).size===q[1].length&&q[3]&&!/graphème|graphie n|évaluer/.test(q[0]+q[1].join())||/^cp-fr-(graphies|graphies-complexes)$/.test(l.id)?'':l.id+': '+q[0])]).filter(Boolean));
 t('109 leçons : quatre questions bien formées',!Q.length,Q.slice(0,4).join(' ; '));
 const les=await p.evaluate(async()=>{const r=[];for(let i=0;i<cpCurriculum.length;i++){openCPLesson(i);const h=[...document.querySelectorAll('#main .cpHear')];if(h.length!==cpCurriculum[i].body.length+5)r.push(cpCurriculum[i].id+h.length);__said=[];h.forEach(x=>x.click());if(__said.length<h.length||/[«»\/\[\]]|undefined/.test(__said.join()))r.push(cpCurriculum[i].id+' voix '+__said.find(z=>/[«»\/\[\]]/.test(z)));}return r;});
 t('leçons : titre, passages et questions lus',!les.length,les.slice(0,4).join(' ; '));
 await p.evaluate(()=>{window.__said=[];startCPExercise('cpx-anglais',0);});await p.waitForTimeout(60);
 t('l\'anglais est dit par une voix anglaise',(await p.evaluate(()=>__said.join(' '))).includes('en-GB|'));
 const nice=await p.evaluate(()=>cpNotions.flatMap(n=>n.series.flatMap(s=>cpBuildItems(s).flatMap(x=>[x[4]||x[0],x[3],...x[2].map(String)].flatMap(y=>cpSpeechParts(y).map(z=>z.t))))).filter(z=>/[−+=€_…«»\[\]]|\p{Extended_Pictographic}/u.test(z)));
 t('rien d\'imprononçable dans la voix',!nice.length,nice.slice(0,3).join(' ; '));
 await p.click('text=Voix automatique');await p.evaluate(()=>{window.__said=[];startCPExercise('cpx-calcul',0);});await p.waitForTimeout(60);
 t('voix coupée : silence, mais bouton 🔊 actif',(await p.evaluate(()=>__said.length))===0&&(await p.click('#main .cpHear'),await p.waitForTimeout(30),(await p.evaluate(()=>__said.length))>0));
 await p.reload();await p.waitForTimeout(200);
 const st=await p.evaluate(()=>({ok:cpNotions.flatMap(n=>n.series).filter(cpPassed).length,off:state.practice.cpVoiceOff,o:JSON.parse(localStorage.getItem('missionCM2Profiles')).profiles.find(x=>x.name!=='T').data}));
 t('scores conservés après rechargement, autre profil intact',st.ok===S.length&&st.off===true&&st.o.xp===0&&!Object.keys(st.o.practice?.conjugation||{}).length);
 // sans synthèse vocale : le texte à lire est affiché pour l'adulte
 await p.evaluate(()=>{Object.defineProperty(window,'speechSynthesis',{configurable:true,value:undefined});startCPExercise('cpx-histoires',0);});
 const mute=await p.innerText('#main');await p.evaluate(()=>startCPExercise('cpx-syllabes',5));
 t('sans voix : l\'histoire et la consigne cachée s\'affichent',mute.includes('Samir a planté')&&(await p.innerText('#main')).includes('Un adulte lit'));
 await p.setViewportSize({width:360,height:740});
 const over=await p.evaluate(()=>cpNotions.flatMap(n=>n.series.filter((s,i)=>{startCPExercise(n.id,i);const m=document.querySelector('#main');let bad=false;while(cpExercise.pos<cpExercise.items.length-1){if(m.scrollWidth>m.clientWidth+1)bad=true;cpExercise.done=true;nextCPExercise();}return bad;}).map(s=>s.id)));
 t('pas de débordement à 360 px',!over.length,over.join(','));
 t('aucune erreur JavaScript',!p.errs.length&&!(await alertBox(p)),p.errs.join(';'));
 await p.evaluate(()=>Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[],cancel(){},speak(){}}}));
 await p.setViewportSize({width:800,height:1100});
 for(const [id,i] of [['cpx-construire',9],['cpx-mots',0],['cpx-ecrire',1],['cpx-textes',2],['cpx-mesures',1],['cpx-mesures',3],['cpx-problemes',7],['cpx-sons',0],['cpx-mesures',0]]){await p.evaluate(([a,b])=>{startCPExercise(a,b);window.scrollTo(0,0)},[id,i]);await p.waitForTimeout(80);await p.screenshot({path:out('cp_'+id+i+'.png')});}
 await p.evaluate(()=>{showCPExercises();window.scrollTo(0,0)});await p.waitForTimeout(80);await p.screenshot({path:out('cp_hub.png')});
 console.log('TOTAL '+(n-fail)+'/'+n+' FAIL='+fail);await b.close();process.exit(fail?1:0);
})();
