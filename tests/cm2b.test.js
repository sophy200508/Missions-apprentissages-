// V162 — CM2 comparé au programme officiel : chaque réponse tirée au hasard est refaite ici, à partir du texte de la question
// ou du dessin affiché, avec des calculs écrits séparément de ceux de l'application.
const {chromium,open,createChild,out}=require('./lib.js');
const {N,fig,T}=require('./verifs.js');
(async()=>{
 const b=await chromium.launch();let fail=0,n=0;const t=(name,ok,info='')=>{n++;if(!ok)fail++;console.log((ok?'PASS':'FAIL')+' | '+name+(info!==''?' | '+info:''));};
 const p=await open(b);await createChild(p,'T','CM2');
 const gens=await p.evaluate(()=>[...new Set(exerciseNotions.filter(z=>/-plus$/.test(z.id)).flatMap(z=>z.series).map(s=>s.gen).filter(Boolean))]);
 t(gens.length+' tirages ajoutés, tous vérifiés',gens.length===55&&gens.every(g=>T[g]),gens.filter(g=>!T[g]).join());
 const bad=[],few=[];let tot=0;
 for(const g of gens){const l=await p.evaluate(([g,N])=>Array.from({length:N},()=>{const x=cm2Gen[g](),r=exerciseRow(x.row||x);return {q:r.q,f:x.fig,c:r.c,r:r.r,e:r.e,h:r.h};}),[g,N]);let k=0;
  if(new Set(l.map(x=>x.q+(x.f||''))).size<8)few.push(g);
  l.forEach(x=>{tot++;let ok=false,er='';try{ok=T[g]?.({q:x.q,f:x.f,a:x.c?x.c[0]:x.r[0],o:x.c?.slice(1)});}catch(e){er=e.message;}
   if(/NaN|undefined|null|\d\.\d| de [aeiouéè](?!t )/.test([x.q,x.e,...(x.c||x.r),x.h||''].join(' | '))&&!/moitié de un/.test(x.h||''))er+=' texte';
   if(x.c&&new Set(x.c).size!==x.c.length)er+=' choix en double';
   if((!ok||er)&&k++<2)bad.push(`${g} : ${x.q} → ${x.c||x.r} ${x.f?'['+fig(x.f)+']':''} ${er}`);});}
 t(tot+' réponses recalculées à partir du texte ou du dessin',!bad.length,'\n'+bad.join('\n'));t('au moins 8 questions différentes par tirage',!few.length,few.join());
 // Les dessins restent dans l'écran d'un téléphone, et chaque série se lance.
 await p.setViewportSize({width:360,height:760});
 const wide=await p.evaluate(()=>{const r=[];exerciseNotions.filter(z=>/-plus$/.test(z.id)).forEach(z=>z.series.forEach((s,i)=>{startExercises(z.id,i);for(let k=0;k<8;k++){exerciseLoad(k);renderExercise();const f=document.querySelector('#main .exFig svg'),x=s.items[k];if(!!x.fig!==!!f)r.push(s.id+' dessin absent');if(document.documentElement.scrollWidth>361||(f&&f.getBoundingClientRect().right>352))r.push(s.id+' déborde');}}));return [...new Set(r)];});
 t('360 px : aucun dessin ne dépasse',!wide.length,wide.join());
 // Une erreur sur un dessin : notée sans enregistrer le dessin, revue avec d'autres dessins.
 const er=await p.evaluate(()=>{startExercises('espace-plus',0);const x=exerciseRun.x,j=x.c.findIndex((_,i)=>i!==x.a);answerExercise(j);save();const raw=JSON.stringify(localStorage);const key='s:es-patron';startMistakes(key);return {svg:raw.includes('<svg'),known:mistakeAll().some(o=>o.key===key),n:exerciseRun.items?.length||exerciseRun.series.items.length,fig:exerciseRun.series.items.every(z=>z.fig)};});
 t('erreur sur un dessin : retenue sans le dessin, refaite avec d\'autres',!er.svg&&er.known&&er.n===6&&er.fig,JSON.stringify(er));
 await p.evaluate(()=>{startExercises('espace-plus',0);for(let k=0;k<8;k++){const x=exerciseRun.x;answerExercise(x.c.findIndex((_,i)=>i!==x.a));document.getElementById('exNext').click();}});
 t('« À revoir » montre les dessins',(await p.locator('#main .example .exFig svg').count())===8);
 // Contenus de 6e : gardés, mais signalés.
 const six=await p.evaluate(()=>exerciseNotions.flatMap(z=>z.series).filter(s=>/6e/.test(s.goal)).map(s=>s.id).sort().join());
 t('contenus de 6e signalés',six==='lib-co,lib-imp,lib-pourcent,lib-vitesse,mod-1,mod-2,mod-3,mod-4,pro-3',six);
 const ls=await p.evaluate(()=>['fr','math'].map(id=>courses.find(c=>c.id===id).lessons.length));t('leçons : 57 en français, 66 en maths',ls.join()==='57,66',ls.join());
 t('aucune erreur JavaScript',!p.errs.length,p.errs.join());
 console.log(`TOTAL ${n-fail}/${n} FAIL=${fail}`);await b.close();process.exitCode=fail?1:0;
})();
