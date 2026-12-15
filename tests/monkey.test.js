// Parcours approfondi : pour chaque défi/atelier, enchaîne des clics réels (pseudo-aléatoires, reproductibles) dans l'outil et relève toute erreur.
const {chromium,open,alertBox,createChild,out}=require('./lib.js');
const LEVELS=(process.argv[2]||'CM2').split(',');const STEPS=+process.argv[3]||70,SEEDS=+process.argv[4]||3;
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
const SKIP=/showFamilyHome|showParent\(|resetProgress|delete|Delete|importF|importP|export|Export|\.click\(\)|window\.print|showLearnerHome|openLearnerHome|showAddLearner|generateIEFReport|downloadEvidence/;
(async()=>{
 const b=await chromium.launch();const rows=[];let fail=0;
 for(const lv of LEVELS){
  const p=await open(b);await createChild(p,'T',lv);
  await p.evaluate(()=>{showFamilyHome();});
  let roots=await p.$$eval('aside button.subjectBtn, #dailyMissionPanel button',bs=>bs.map(b=>({label:b.innerText.replace(/\s+/g,' ').trim(),code:b.getAttribute('onclick')})));
  if(lv!=='CM2')roots=roots.filter(r=>!/selectSubject/.test(r.code));
  roots.push({label:'Mon espace › Continuer le parcours',code:'__path'});
  for(const root of roots){
   const errors=[];let clicks=0;const sigs=new Set();
   for(let seed=1;seed<=SEEDS;seed++){
    const rand=rng(seed*7919+root.label.length);
    const openRoot=async()=>{await p.evaluate(c=>{const x=document.getElementById('runtimeErrorPanel');if(x)x.remove();if(c==='__path'){showLearnerHome();[...document.querySelectorAll('#main button')].find(b=>/Continuer le parcours/.test(b.textContent)).click();}else{showFamilyHome();[...document.querySelectorAll('aside button.subjectBtn, #dailyMissionPanel button')].find(b=>b.getAttribute('onclick')===c).click();}},root.code);};
    p.errs.length=0;p.dialogs.length=0;await openRoot();
    if(p.errs.length){errors.push('ouverture: '+p.errs.join(';'));}
    for(let i=0;i<STEPS;i++){
     const r=rand();
     const info=await p.evaluate(({r,skip})=>{const m=document.getElementById('main');m.querySelectorAll('details').forEach(d=>d.open=true);
       m.querySelectorAll('input,textarea').forEach(e=>{if(e.offsetParent===null||e.disabled)return;const t=(e.type||'text').toLowerCase();if(t==='radio'||t==='checkbox'){if(Math.random()<0.5)e.click();return;}if(['file','button','submit','range','color','hidden'].includes(t)||e.value)return;const v=t==='number'?'12':t==='date'?'2026-12-15':t==='time'?'10:00':'Le chat dort sur le canapé. Il rêve.';e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));});
       const re=new RegExp(skip);const els=[...m.querySelectorAll('[onclick]')].filter(e=>e.offsetParent!==null&&!e.disabled&&!re.test(e.getAttribute('onclick')));
       const sels=[...m.querySelectorAll('select')].filter(e=>e.offsetParent!==null&&!e.disabled&&e.options.length>1);
       const all=els.concat(sels);if(!all.length)return null;const el=all[Math.floor(r*all.length)];
       if(el.tagName==='SELECT'&&!el.getAttribute('onclick')){el.selectedIndex=(el.selectedIndex+1)%el.options.length;el.dispatchEvent(new Event('change',{bubbles:true}));return 'select:'+(el.getAttribute('onchange')||el.id);}
       const code=el.getAttribute('onclick');el.click();return code;},{r,skip:SKIP.source});
     if(info===null){await openRoot();continue;}
     clicks++;sigs.add(info.replace(/\d+/g,'N'));
     await p.waitForTimeout(5);
     const al=await alertBox(p);
     if(p.errs.length||al){errors.push('après « '+info.slice(0,80)+' » : '+(p.errs.join(';')||al).slice(0,220));p.errs.length=0;await openRoot();p.errs.length=0;}
    }
   }
   const uniq=[...new Set(errors)];
   const ok=!uniq.length;if(!ok)fail++;
   rows.push({level:lv,label:root.label,code:root.code,status:ok?'PASS':'FAIL',clicks,actions:sigs.size,errors:uniq});
   console.log((ok?'PASS':'FAIL')+' | '+lv+' | '+root.label+' | '+clicks+' clics, '+sigs.size+' actions distinctes'+(ok?'':'\n     '+uniq.slice(0,6).join('\n     ')));
  }
  // intégrité : la progression de l'autre profil (« Mon enfant ») n'a pas bougé
  const other=await p.evaluate(()=>{save();const o=JSON.parse(localStorage.getItem('missionCM2Profiles')).profiles.find(x=>x.name!=='T').data;return o.xp+':'+o.completed.length+':'+Object.keys(o.dictations||{}).length+':'+(o.history||[]).length;});
  console.log((other==='0:0:0:0'?'PASS':'FAIL')+' | '+lv+' | autre profil intact après tous les parcours | '+other);
  rows.push({level:lv,label:'Autre profil intact après tous les parcours',code:'',status:other==='0:0:0:0'?'PASS':'FAIL',clicks:0,actions:0,errors:[other]});
  await p.context().close();
 }
 require('fs').writeFileSync(out('res_monkey_')+LEVELS.join('_')+'.json',JSON.stringify(rows,null,1));console.log('FAIL='+fail);await b.close();
})();
