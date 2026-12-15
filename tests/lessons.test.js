// Toutes les leçons des 9 niveaux : ouverture, clic sur les bonnes réponses, validation (clics DOM réels dans la page)
const {chromium,open,alertBox,createChild,out}=require('./lib.js');
const DEF={
 CP:{list:'cpCurriculum',open:'openCPLesson',key:'cpCompleted'},
 CE1:{list:'ce1Curriculum',open:'openCE1Lesson',key:'ce1Completed'},
 CE2:{list:'ce2Curriculum',open:'openCE2Lesson',key:'ce2Completed'},
 CM1:{list:'cm1Curriculum',open:'openCM1Lesson',key:'cm1Completed'},
 '6e':{list:'sixeCurriculum',open:'openSixELesson',key:'sixeCompleted'},
 '5e':{c4:1,key:'cinquiemeCompleted'},'4e':{c4:1,key:'quatriemeCompleted'},'3e':{c4:1,key:'troisiemeCompleted'}};
(async()=>{
 const b=await chromium.launch();const all=[];let fail=0;
 for(const lv of ["CP","CE1","CE2","CM1","CM2","6e","5e","4e","3e"]){
  const p=await open(b);await createChild(p,'T',lv);
  const r=await p.evaluate(({lv,d})=>{
   const bad=[];let n=0;
   const run=(openFn,lesson,label,doneCheck)=>{n++;try{
     openFn();
     const QS=()=>[...document.querySelectorAll('#main .quizQ')].filter(x=>x.querySelector('button.answer'));const qs=QS();
     if(qs.length!==lesson.quiz.length){bad.push(label+': '+qs.length+' questions affichées / '+lesson.quiz.length);return;}
     lesson.quiz.forEach((q,i)=>{const bs=QS()[i].querySelectorAll('button.answer');if(bs.length!==q[1].length||!(q[2]>=0&&q[2]<q[1].length)){bad.push(label+': question '+(i+1)+' mal formée');return;}bs[q[2]].click();});
     const fin=[...document.querySelectorAll('#main button')].find(x=>/^finish/.test(x.getAttribute('onclick')||''));
     if(!fin){bad.push(label+': bouton de validation absent');return;}
     if(fin.disabled){bad.push(label+': validation désactivée après réponses');return;}
     fin.click();
     if(!doneCheck())bad.push(label+': non enregistrée comme réussie');
     if(document.querySelector('#main [role=alert], #runtimeErrorPanel'))bad.push(label+': message d\'erreur');
    }catch(e){bad.push(label+': '+e.message);}};
   if(lv==='CM2'){courses.forEach(s=>s.lessons.forEach((l,i)=>run(()=>{selectSubject(s.id);document.querySelector('#main .lessonCard button[onclick="openLesson('+i+')"]').click();},l,s.id+':'+i,()=>state.completed.includes(s.id+':'+i))));}
   else if(d.c4){cycle4Curricula[lv].forEach((l,i)=>run(()=>openCycle4Lesson(lv,i),l,l.id,()=>state[d.key].includes(l.id)));}
   else{window.eval(d.list).forEach((l,i)=>run(()=>window[d.open](i),l,l.id,()=>state[d.key].includes(l.id)));}
   save();
   const stored=JSON.parse(localStorage.getItem('missionCM2Profiles')).profiles.find(x=>x.name==='T').data;
   const other=JSON.parse(localStorage.getItem('missionCM2Profiles')).profiles.find(x=>x.name!=='T').data;
   return {n,bad,storedDone:(stored[d.key]||[]).length,otherXp:other.xp,otherDone:Object.keys(other).filter(k=>/ompleted$/.test(k)).reduce((s,k)=>s+other[k].length,0)};
  },{lv,d:DEF[lv]||{key:'completed'}});
  // rechargement puis parcours affiché sans erreur
  await p.reload();await p.waitForTimeout(200);
  const ok=!r.bad.length&&!p.errs.length&&r.storedDone===r.n&&r.otherXp===0&&r.otherDone===0;
  if(!ok)fail++;
  console.log((ok?'PASS':'FAIL')+' | '+lv+' | '+r.n+' leçons ouvertes, répondues, validées | enregistrées: '+r.storedDone+' | autre profil intact: '+(r.otherXp===0&&r.otherDone===0)+(p.errs.length?' | ERR '+p.errs.slice(0,3).join(';'):'')+(p.dialogs.length?' | DLG '+[...new Set(p.dialogs)].slice(0,3).join(';'):''));
  r.bad.slice(0,15).forEach(x=>console.log('   - '+x));
  all.push({level:lv,ok,...r,errs:p.errs});
  await p.context().close();
 }
 require('fs').writeFileSync(out('res_lessons.json'),JSON.stringify(all,null,1));
 console.log('FAIL='+fail);await b.close();
})();
