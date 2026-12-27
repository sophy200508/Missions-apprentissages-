// V158 — suite du CP : nouveaux tirages refaits, étiquettes sans piège, lecture chronométrée, tracé des chiffres.
const {chromium,open,createChild,out}=require('./lib.js');
let ok=0,ko=0;const t=(n,c,i='')=>{c?ok++:ko++;console.log(`${c?'PASS':'FAIL'} | ${n}${c||!i?'':' | '+String(i).slice(0,700)}`);};
// Lecture des nombres écrite à part, pour ne pas vérifier l'application avec son propre calcul.
const U={zéro:0,un:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10,onze:11,douze:12,treize:13,quatorze:14,quinze:15,seize:16,vingt:20,vingts:20,trente:30,quarante:40,cinquante:50,soixante:60};
const num=w=>{let n=0;for(const p of w.replace(/quatre-vingts?/,'huitante').split(/[- ]/))if(p==='huitante')n+=80;else if(p!=='et'){if(!(p in U))return NaN;n+=U[p];}return n;};
(async()=>{
 const b=await chromium.launch(),p=await open(b);await createChild(p,'T','CP');const main=()=>p.innerText('#main');
 const names=await p.evaluate(()=>Array.from({length:100},(_,i)=>cpNumberName(i)));
 t('nombres en lettres de 0 à 99',names.every((w,i)=>num(w)===i)&&names[21]==='vingt et un'&&names[71]==='soixante et onze'&&names[80]==='quatre-vingts'&&names[81]==='quatre-vingt-un'&&names[91]==='quatre-vingt-onze',names.filter((w,i)=>num(w)!==i).join());
 const D=await p.evaluate(()=>{const o={};for(const g of ['lettres100','lettres99','ecoute99','signe','rang','paquets','pair','droite','motif','add2','add2r','compdiz','plus9','trois','sous100','sous100d','maison','probpartie','probavant','probperte','probmoinsque','probinutile','choixcalcul','probgrand','assez','bandes','graphique','cases','calendrier'])o[g]=Array.from({length:300},()=>cpGenerators[g]());return o;});
 const N=s=>(String(s).match(/\d+/g)||[]).map(Number),ev=s=>(0,eval)(String(s).replace(/−/g,'-').replace(/[=…]/g,'')),jours=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'],rangs=['premier','deuxième','troisième','quatrième','cinquième'];
 const sol={
  lettres100:x=>num(x[1]),lettres99:x=>num(x[1]),ecoute99:x=>N(x[4])[0],signe:x=>{const [a,c]=N(x[1]);return a<c?'<':a>c?'>':'=';},
  rang:x=>x[1].split(' ')[1+rangs.findIndex(r=>x[0].includes(r+' ?'))],paquets:x=>{const n=N(x[0]);return n.length===2?Math.floor(n[0]/10):n[0]*10+n[2];},
  pair:x=>N(x[0])[0]%2?'oui':'non',droite:x=>{const s=+x[1].html.match(/de (\d+) à/)[1],c=+x[1].html.match(/circle cx="(\d+)"/)[1];return s+(c-10)/24;},
  motif:x=>{const l=x[1].split(' ').slice(0,-1);for(let k=1;k<4;k++)if(l.every((v,i)=>v===l[i%k]))return l[l.length%k];},
  add2:x=>ev(x[1]),add2r:x=>ev(x[1]),plus9:x=>ev(x[1]),trois:x=>ev(x[1]),sous100:x=>ev(x[1]),sous100d:x=>ev(x[1]),compdiz:x=>{const [a,c]=N(x[1]);return c-a;},
  maison:x=>x[2].filter(c=>ev(c)===+x[1]).length===1&&ev(x[2][0])===+x[1]?x[2][0]:'faux',
  probpartie:x=>{const n=N(x[0]);return n[0]-n[1];},probavant:x=>{const n=N(x[0]);return n[1]-n[0];},probperte:x=>{const n=N(x[0]);return n[0]-n[1];},probmoinsque:x=>{const n=N(x[0]);return n[0]-n[1];},probinutile:x=>{const n=N(x[0]);return n[1]-n[2];},probgrand:x=>{const n=N(x[0]);return n[0]+n[1];},
  choixcalcul:x=>{const n=N(x[0]);return `${n[0]} ${/reçoit|arrivent/.test(x[0])?'+':'−'} ${n[1]}`;},
  assez:x=>N(x[1].html.replace(/<[^>]*>/g,' ')).reduce((a,c)=>a+c,0)>=N(x[0])[0]?'oui':'non',
  bandes:x=>{const w=[...x[1].html.matchAll(/width="(\d+)" height="20" rx="5" fill="(#\w+)"/g)].sort((a,c)=>c[1]-a[1]),n={'#ffb84d':'la orange','#6bb8ff':'la bleue','#58d68d':'la verte'};return n[(x[0].includes('longue')?w[0]:w[2])[2]];},
  graphique:x=>{const h=[...x[1].html.matchAll(/height="(\d+)" fill/g)].map(m=>m[1]/15),d=[...x[1].html.matchAll(/>(\w+di)</g)].map(m=>m[1]);const i=d.findIndex(z=>x[0].includes(z+' ?'));return i>=0?h[i]:d[h.indexOf(Math.max(...h))];},
  cases:x=>{const r=x[1].html.split('<tr>').slice(2).map(l=>l.split('<td>').slice(2).map(c=>c.replace(/<.*/,'')));for(let y=0;y<4;y++)for(let c=0;c<4;c++)if(r[y][c])return 'ABCD'[c]+(y+1);},
  calendrier:x=>{const n=N(x[0])[0];if(x[0].startsWith('Auj'))return 'le '+(n+7);for(const l of x[1].html.split('<tr>').slice(2)){const i=l.split('<td>').slice(1).findIndex(c=>c.startsWith(n+'<'));if(i>=0)return jours[i];}}
 };
 const bad=[];for(const g in D)for(const x of D[g])if(String(sol[g](x))!==String(x[2][0])||new Set(x[2].map(String)).size!==x[2].length||x[2].length<2)bad.push(g+' '+JSON.stringify([x[0],typeof x[1]==='string'?x[1]:'',x[2]])+' attendu '+sol[g](x));
 t('8 700 tirages refaits à part',!bad.length&&Object.keys(sol).length===Object.keys(D).length,bad.slice(0,5).join(' ; '));
 const w=await p.evaluate(()=>{const r=[];cpNotions.flatMap(n=>n.series).filter(s=>s.words||s.mode==='build'||s.id.startsWith('cpx-dictee')).forEach(s=>{for(let k=0;k<15;k++)for(const x of cpBuildItems(s)){if(x[5]&&!s.sentences){const m=x[2][0];if(x[5].join('')!==m||x[6].some(e=>m.includes(e)))r.push(s.id+m+x[6]);}if(s.words&&s.words[3].some(z=>!z[0].includes(z[2])||z[3]===z[0]||z[4]===z[0]||z[3]===z[4])||s.words&&new Set(s.words[3].map(z=>z[1])).size!==s.words[3].length)r.push(s.id);}});return [...new Set(r)];});
 t('mots : son présent, images différentes, étiquettes en trop jamais dans le mot',!w.length,w.join(' ; '));
 // Lecture chronométrée
 await p.click('text=Continuer le parcours CP');await p.click('text=Ouvrir les exercices →');await p.click('text=Je lis à voix haute');
 const lists=await p.evaluate(()=>cpFluency.map((f,i)=>{startCPFluency(i);const r=cpFlu.words.some(w=>!/[\p{L}]/u.test(w));return [f[0],cpFlu.words.length,r];}));
 t('textes à lire : au moins 55 mots, pas de signe seul',lists.every(l=>l[1]>=55&&!l[2]),JSON.stringify(lists));
 await p.evaluate(()=>startCPFluency(1));await p.click('#cpFlu button:has-text("Commencer")');await p.click('#cpFlu button:has-text("tout lu")');
 t('fin touchée par erreur au début : on recommence',await p.evaluate(()=>cpFlu.step==='ready'));
 await p.click('#cpFlu button:has-text("Commencer")');await p.evaluate(()=>{cpFlu.start-=61000;});await p.waitForTimeout(500);
 t('au bout d\'une minute, l\'adulte marque le dernier mot',(await main()).includes('Touche le dernier mot lu'));
 await p.locator('.cpFluWord').nth(29).click();await p.locator('.cpFluWord').nth(3).click();await p.locator('.cpFluWord').nth(5).click();await p.locator('.cpFluWord').nth(5).click();await p.setViewportSize({width:800,height:1100});await p.waitForTimeout(400);await p.screenshot({path:out('cp-lecture.png')});
 await p.click('#cpFlu button:has-text("Voir le résultat")');const res=await main();t('30 mots lus, 1 erreur : 29 par minute, mot à relire',/\b29\b/.test(res)&&res.includes('vélo'),res);
 const half=await p.evaluate(()=>{startCPFluency(1);runCPFluency();cpFlu.start-=30000;endCPFluency(true);const n=cpFlu.words.length,s=cpFlu.step;finishCPFluency();return [s,n,cpFluencyScores('mots1').map(x=>x[1])];});
 t('tout lu en 30 secondes : vitesse doublée',half[0]==='bad'&&Math.abs(half[2][1]-half[1]*2)<=1&&half[2][0]===29,JSON.stringify(half));
 await p.evaluate(()=>{startCPFluency(0);runCPFluency();});await p.click('text=← Retour');await p.waitForTimeout(400);t('quitter arrête le chronomètre',await p.evaluate(()=>cpFlu===null));
 await p.evaluate(()=>{startCPFluency(0);runCPFluency();showLearnerHome();});await p.waitForTimeout(400);t('quitter par le menu aussi',await p.evaluate(()=>cpFlu===null));
 // Tracé au doigt
 await p.evaluate(()=>showCPExercises());await p.click("text=J'écris les chiffres");
 const tr=[];for(let d=0;d<10;d++){await p.evaluate(d=>showCPTrace(d),d);await p.waitForTimeout(350);
  const S=await p.evaluate(()=>{const b=document.getElementById('cpTrace').getBoundingClientRect();return cpTrace.strokes.map(s=>s.pts.map(([x,y])=>[b.left+x*b.width/100,b.top+y*b.height/140]));});
  // à l'envers d'abord : rien ne doit être validé
  if(d===2){await p.mouse.move(...S[0][S[0].length-1]);await p.mouse.down();for(const q of S[0].slice(5).reverse())await p.mouse.move(...q);await p.mouse.up();if(await p.evaluate(()=>cpTrace.s||cpTrace.k>2))tr.push('envers');await p.evaluate(()=>showCPTrace(2));await p.waitForTimeout(350);}
  for(const s of S){await p.mouse.move(...s[0]);await p.mouse.down();for(const q of s)await p.mouse.move(q[0]+3,q[1]-2);await p.mouse.move(...s[s.length-1]);await p.mouse.up();}
  if(!(await main()).includes('Tu as écrit '+d+'.'))tr.push(d);if(d===8)await p.screenshot({path:out('cp-trace.png')});}
 t('les dix chiffres se tracent, dans le bon sens seulement',!tr.length,tr.join());
 // Données
 await p.reload();t('mesures de lecture conservées',await p.evaluate(()=>cpFluencyScores('mots1').length===2));
 t('mesures abîmées ignorées',await p.evaluate(()=>{const k=state.practice.fluence;state.practice.fluence={mots1:[['<b>',5],null,['2026-12-01','x'],['2026-12-01',20]],syl:7};showCPFluency();const r=cpFluencyScores('mots1').length===1&&cpFluencyScores('syl').length===0;state.practice.fluence=k;return r;}));
 const over=[];await p.setViewportSize({width:360,height:740});for(const f of ['showCPFluency()','startCPFluency(5)','showCPTrace(3)',"startCPExercise('cpx-temps',6)","startCPExercise('cpx-mesures',9)","startCPExercise('cpx-mesures',10)","startCPExercise('cpx-nombres',21)","startCPExercise('cpx-nombres',22)","showCPNotion('cpx-mots')"]){await p.evaluate(f=>(0,eval)(f),f);await p.waitForTimeout(60);if(await p.evaluate(()=>document.documentElement.scrollWidth>361))over.push(f);}
 t('pas de débordement à 360 px',!over.length,over.join(' ; '));
 await p.setViewportSize({width:800,height:1100});await p.evaluate(()=>showCPExercises());await p.waitForTimeout(400);await p.screenshot({path:out('cp-hub.png')});
 for(const [n,id,i] of [['cal','cpx-temps',6],['graph','cpx-mesures',9],['droite','cpx-nombres',21],['cases','cpx-mesures',10]]){await p.evaluate(([id,i])=>startCPExercise(id,i),[id,i]);await p.waitForTimeout(300);await p.locator('#cpEx').screenshot({path:out('cp-'+n+'.png')});}
 t('aucune erreur JavaScript',!p.errs.length,p.errs.join(' ; '));
 console.log(`TOTAL ${ok}/${ok+ko} FAIL=${ko}`);await b.close();process.exit(ko?1:0);
})();
