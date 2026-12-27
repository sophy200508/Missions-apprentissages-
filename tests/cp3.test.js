// V161 — CP comparé au programme officiel : chaque tirage est refait à part, dessins compris, puis pavé, addition posée, leçons et affichage étroit.
const {chromium,open,createChild,out}=require('./lib.js');
let ok=0,ko=0;const t=(n,c,i='')=>{c?ok++:ko++;console.log(`${c?'PASS':'FAIL'} | ${n}${c||!i?'':' | '+String(i).slice(0,900)}`);};
const U={zéro:0,un:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10,onze:11,douze:12,treize:13,quatorze:14,quinze:15,seize:16,vingt:20,trente:30,quarante:40,cinquante:50,soixante:60};
const num=w=>w.split(/[- ]/).reduce((n,p)=>p==='et'?n:n+(p in U?U[p]:NaN),0);
(async()=>{
 const b=await chromium.launch(),p=await open(b);await createChild(p,'T','CP');const main=()=>p.innerText('#main');
 const D=await p.evaluate(()=>{const o={};for(const s of cpNotions.flatMap(n=>n.series))if(s.gen&&s.gen.startsWith('p1'))o[s.gen]=Array.from({length:300},()=>{const x=cpGenerators[s.gen]();return {q:x[0],s:x[1]&&x[1].html||x[1]||'',c:x[2],e:x[3],say:x[4]||'',pad:x[8]||''};});return o;});
 const N=s=>(String(s).match(/\d+/g)||[]).map(Number),sum=l=>l.reduce((a,c)=>a+c,0),ev=s=>(0,eval)(String(s).replace(/−/g,'-').replace(/[=…]/g,'')),txt=h=>h.replace(/<[^>]*>/g,' ');
 const E={je:['suis','ai','e'],"j'":['suis','ai','e'],tu:['es','as','es'],il:['est','a','e'],elle:['est','a','e'],nous:['sommes','avons','ons'],vous:['êtes','avez','ez'],ils:['sont','ont','ent'],elles:['sont','ont','ent']},who=s=>s.toLowerCase().match(/^(j'|\S+)/)[1];
 const pas=h=>[...h.matchAll(/<tr>(.*?)<\/tr>/g)].map(r=>[...r[1].matchAll(/<td[^>]*>(.*?)<\/td>/g)].map(c=>c[1]));
 const bars=h=>{const i=[...h.matchAll(/font-size="18">([^<]+)</g)].map(m=>m[1]);return [...h.matchAll(/height="(\d+)" fill="#(?:ffb84d|6bb8ff|58d68d|ff8fb1)"/g)].map((m,k)=>[i[k],m[1]/13]);};
 const F={pommes:'🍎',bananes:'🍌',poires:'🍐',fraises:'🍓'},poly=h=>h.match(/points="([^"]+)"/)[1].split(' ').map(c=>c.split(',').map(Number)),boxes={nom:'chien table fille gâteau lune camion ami jardin',verbe:'manger dormir jouer lire sauter parler courir écrire',adjectif:'petit rouge gentil froid joli grand triste rapide'};
 const sol={
  p1etre:x=>E[who(x.s)][0],p1avoir:x=>E[who(x.s)][1],p1etreavoir:x=>E[who(x.s)][/maison|retard|cour/.test(x.s)?0:1],p1fin:x=>E[who(x.s)][2],
  p1pron:x=>({es:'Tu',ons:'Nous',ez:'Vous',ent:'Ils'})[x.s.split(' ')[1].match(/(es|ons|ez|ent)$/)[1]],
  p1boite:x=>'un '+Object.keys(boxes).find(k=>boxes[k].split(' ').includes(x.s)),p1alpha:x=>x.c.slice().sort((a,c)=>a.localeCompare(c,'fr'))[0],p1alpha2:x=>x.s[0]<x.s.slice(-1)?'avant':'après',
  p1ecris:x=>num(x.s),p1dicte:x=>N(x.say)[0],p1enlettres:x=>x.c.find(w=>num(w)===+x.s),p1rebours:x=>N(x.s).at(-1)-1,
  p1motifrang:x=>{const l=x.s.split(' ').slice(0,-1);for(let k=1;k<4;k++)if(l.every((v,i)=>v===l[i%k]))return l[(N(x.q)[0]-1)%k];},
  p1file:x=>x.q.startsWith('Tu es')?N(x.q)[0]-1:N(x.q)[0]+1,p1autant:x=>{const [a,c]=x.s.split('\n\n').map(z=>[...z.replace(/[\n\uFE0F]/g,'')].length);return a>c?'plus':a<c?'moins':'autant';},
  p1unites:x=>+x.s.match(/(\d+) dizaine/)[1]*10+ +x.s.match(/(\d+) unité/)[1],p1decroit:x=>x.c.find(l=>{const n=N(l);return n[0]>n[1]&&n[1]>n[2];}),
  p1egal:x=>{const [a,c]=x.s.split('=');return ev(a)===ev(c)?'vrai':'faux';},p1trous:x=>{for(let k=0;k<21;k++){const [a,c]=x.s.replace('…',k).split('=');if(ev(a)===ev(c))return k;}},
  p1tables:x=>ev(x.s),p1un:x=>ev(x.s),p1famille:x=>ev(x.s.split('\n')[1]),p1doubles:x=>x.q.includes('double')?N(x.q)[0]*2:N(x.q)[0]/2,p1moitie:x=>N(x.q)[0]/2,p1casse:x=>ev(x.s),p1saute:x=>ev(x.s),p1diz:x=>ev(x.s),p1cent:x=>100-N(x.s).find(k=>k!==100),
  p1posea:x=>sum(N(x.q)),p1poseb:x=>sum(N(x.q)),p1posec:x=>sum(N(x.q)),p1posed:x=>sum(N(x.q)),
  p1trois:x=>sum(N(x.q)),p1bus:x=>{const n=N(x.q);return n[0]-n[1]+n[2];},p1reste:x=>{const n=N(x.q);return n[0]-n[1]-n[2];},p1equipes:x=>{const n=N(x.q);return n[0]/n[1];},p1paquets:x=>{const n=N(x.q);return n[0]*n[1];},p1partage:x=>{const n=N(x.q);return n[1]/n[0];},p1mange:x=>sum(N(x.q)),p1envole:x=>{const n=N(x.q);return n[0]-n[1];},p1piege:x=>{const n=N(x.q);return x.q.includes('de plus')?n[0]-n[1]:n[0]+n[1];},p1argent:x=>{const n=N(x.q);return n[0]-n[1];},p1possible:x=>{const n=N(x.q);return n[1]<=n[0]?'oui':'non';},
  p1billets:x=>sum(N(txt(x.s))),p1bourses:x=>{const [a,c]=x.s.split('</div><div>').map(z=>sum([...z.matchAll(/>(\d+) €/g)].map(m=>+m[1])));return a>c?'la première':a<c?'la deuxième':'pareil';},
  p1payer:x=>{const n=N(x.q)[0],best=[0];for(let i=1;i<=n;i++)best[i]=1+Math.min(...[1,2,5,10,20,50].filter(k=>k<=i).map(k=>best[i-k]));const good=x.c.filter(l=>sum(N(l))===n&&N(l).length===best[n]);return good.length===1?good[0]:'faux';},
  p1rend:x=>{const n=N(x.q);return n[1]-n[0];},p1aiguille:x=>'sur le '+(x.q.includes('midi')?12:N(x.q)[0]),p1metre:x=>100-N(x.s)[0],p1sommets:x=>poly(x.s).length,
  p1figure:x=>{if(x.s.includes('<circle'))return 'un disque';const q=poly(x.s);if(q.length===3)return 'un triangle';const l=q.map((a,i)=>Math.hypot(a[0]-q[(i+1)%4][0],a[1]-q[(i+1)%4][1]));return Math.max(...l)-Math.min(...l)<1.5?'un carré':'un rectangle';},
  p1aligne:x=>{const m=[...x.s.matchAll(/M(\S+) (\S+?)l/g)].map(z=>[+z[1],+z[2]]);return Math.abs(m[1][1]-(m[0][1]+m[2][1])/2)<1?'oui':'non';},
  p1robot:x=>{const g=pas(x.s),h=['⬆️','➡️','⬇️','⬅️'];let X,Y,d;g.forEach((r,y)=>r.forEach((c,i)=>{if(h.includes(c)){X=i;Y=y;d=h.indexOf(c);}}));const go=n=>{X+=[0,1,0,-1][d];Y+=[-1,0,1,0][d];if(n>1)go(n-1);},[a,c]=N(x.q);go(a);d=(d+(x.q.includes('à droite')?1:3))%4;go(c);return g[Y]&&g[Y][X];},
  p1plan:x=>{const g=pas(x.s),[,w,n]=x.q.match(/juste (à droite|à gauche|devant|derrière) (?:de )?(\S+) \?/);let r;g.forEach((l,y)=>l.forEach((c,i)=>{if(c===n)r=w==='à droite'?l[i+1]:w==='à gauche'?l[i-1]:w==='devant'?g[y-1][i]:g[y+1][i];}));return r;},
  p1croise:x=>{const g=pas(x.s);for(let y=1;y<3;y++)for(let i=1;i<4;i++)if(g[y][i]==='?')return {cœur:{rouge:'❤️',bleu:'💙',vert:'💚'},livre:{rouge:'📕',bleu:'📘',vert:'📗'}}[g[y][0]][g[0][i]];},
  p1batons:x=>{const r=pas(x.s).find(l=>l[0]===F[x.q.match(/les (\S+) \?/)[1]]);return r[1].replace(/ /g,'').length;},
  p1barres:x=>{const l=bars(x.s),v=l.map(z=>z[1]);if(x.q.includes('autant')){const me=F[x.q.match(/les (\S+) \?/)[1]],h=l.find(z=>z[0]===me)[1],o=l.filter(z=>z[0]!==me&&z[1]===h);return o.length===1?o[0][0]:'faux';}const k=x.q.includes('moins')?Math.min(...v):Math.max(...v),o=l.filter(z=>z[1]===k);return o.length===1?o[0][0]:'faux';},
  p1barres2:x=>{const l=bars(x.s);return sum([...x.q.matchAll(/les (\S+)/g)].map(m=>l.find(z=>z[0]===F[m[1]])[1]));}
 };
 const bad=[];for(const g in D)for(const x of D[g]){let r;try{r=sol[g](x);}catch(e){r=e.message;}if(String(r)!==String(x.c[0])||(x.pad?!(+x.c[0]>=0&&+x.c[0]<=100):x.c.length<2||new Set(x.c).size!==x.c.length))bad.push(g+' '+JSON.stringify([x.q,x.s.length<80?x.s:'',x.c])+' attendu '+r);}
 t(Object.keys(D).length+' tirages refaits à part, 300 fois chacun',!bad.length&&Object.keys(sol).length===Object.keys(D).length,bad.slice(0,5).join(' ; ')+Object.keys(D).filter(k=>!sol[k]));
 t('problèmes à étapes et partages : jamais plus de 30',['p1bus','p1reste','p1equipes','p1paquets','p1partage'].every(g=>D[g].every(x=>N(x.q).every(n=>n<=30)&&+x.c[0]<=30)));
 t('élision : jamais « que Inès » ni « de Inès »',!Object.values(D).flat().some(x=>/\b(que|de) [AEIOUÉÈaeiouéè](?!nze)/.test(x.q+' '+x.e)),Object.values(D).flat().filter(x=>/\b(que|de) [AEIOUÉÈaeiouéè](?!nze)/.test(x.q+' '+x.e)).slice(0,3).map(x=>x.q).join());
 const S=await p.evaluate(()=>cpNotions.flatMap(n=>n.series.map(s=>({id:s.id,title:s.title,n:n.id,gen:s.gen||'',text:(s.text||s.story||''),items:s.items||[]}))));
 t('textes : même titre jamais deux fois, assez de questions',new Set(S.filter(s=>s.text).map(s=>s.title)).size===S.filter(s=>s.text).length&&S.filter(s=>s.text).every(s=>s.items.length>=4));
 const dup=S.flatMap(s=>{const k=s.items.map(x=>JSON.stringify([x[0],x[1],x[2],x[4]]));return new Set(k).size===k.length?[]:[s.id];});t('aucun exercice répété dans une série',!dup.length,dup.join());
 // Pavé de chiffres, au doigt
 await p.evaluate(()=>{const n=cpNotion('cpx-poser');startCPExercise('cpx-poser',n.series.findIndex(s=>s.gen==='p1poseb'));});
 const key=c=>p.locator('.ce1Pad button',{hasText:new RegExp('^'+c+'$')}).click(),r1=await p.evaluate(()=>cpExercise.x[2][0]);
 await key(r1[1]);await key(r1[0]);t('addition posée : le chiffre des unités se place à droite',(await p.innerText('#cpEx .ce1Pose tr.res')).replace(/\s/g,'')===r1);await p.click('.ce1Pad .ok');
 t('addition posée réussie',(await main()).includes('Bravo'));await p.click('#cpNextBtn');
 await p.evaluate(()=>{ce1Key('1');ce1Check();});t('erreur : conseil sur la retenue, deuxième essai',(await main()).includes('retenue')&&await p.evaluate(()=>!cpExercise.done));
 // Leçons : reliées à leurs exercices, bien rangées
 const L=await p.evaluate(()=>['cp-fr-boites','cp-fr-types-phrases','cp-fr-accords','cp-fr-etre-avoir','cp-fr-terminaisons','cp-fr-muettes','cp-fr-lettres-pieges','cp-fr-dictionnaire','cp-fr-mots-construits','cp-m-egalite','cp-m-rang','cp-m-moities','cp-m-addition-posee','cp-m-tableaux'].filter(id=>{const i=cpCurriculum.findIndex(l=>l.id===id);if(i<95)return true;openCPLesson(i);const m=document.querySelector('#main');return !m.innerText.includes("Je m'entraîne")||!(cpPracticeBank[id].length===2)||!cpPeriodById[id];}));
 t('14 nouvelles leçons, à la suite, avec leurs exercices',!L.length,L.join());
 const first=await p.evaluate(()=>[cpCurriculum[0].id,cpCurriculum[94].id,cpNotions[0].series[0].id,cpNotion('cpx-textes').series[29].id,cpNotion('cpx-calcul').series[23].id].join());
 t('anciennes leçons et séries à la même place',first==='cp-fr-sons,cp-langues-dialogue,cpx-sons-debut,cpx-tx-30,cpx-c-sous100d',first);
 const over=await p.setViewportSize({width:360,height:740}).then(()=>p.evaluate(()=>{const r=[];for(const n of cpNotions)n.series.forEach((s,i)=>{if(!(s.gen||'').startsWith('p1'))return;startCPExercise(n.id,i);for(let k=0;k<8;k++){if(document.documentElement.scrollWidth>361||[...document.querySelectorAll('#cpEx table,#cpEx svg,#cpEx .cpShow')].some(e=>e.getBoundingClientRect().right>361))r.push(s.id);cpExercise.done=true;nextCPExercise();}});return [...new Set(r)];}));
 t('pas de débordement à 360 px, dessins compris',!over.length,over.join());
 await p.setViewportSize({width:800,height:1100});
 for(const g of ['p1robot','p1plan','p1barres','p1croise','p1bourses','p1batons','p1posed','p1aligne']){await p.evaluate(g=>{for(const n of cpNotions){const i=n.series.findIndex(s=>s.gen===g);if(i>=0)startCPExercise(n.id,i);}},g);await p.waitForTimeout(80);await p.locator('#cpEx').screenshot({path:out('cp3_'+g+'.png')});}
 t('aucune erreur JavaScript',!p.errs.length,p.errs.join(' ; '));
 console.log(`TOTAL ${ok}/${ok+ko} FAIL=${ko}`);await b.close();process.exit(ko?1:0);
})();
