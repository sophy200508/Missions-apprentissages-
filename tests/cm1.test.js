// V163 — CM1 comparé aux programmes officiels : exercices, leçons, « Mes erreurs », séparation des niveaux.
// Chaque réponse tirée au hasard est refaite ici, à partir du texte ou du dessin, avec des calculs écrits à part.
const {chromium,open,createChild,out}=require('./lib.js');
const {N,num,near,nums,frac,expr,fig,all,T}=require('./verifs.js');
// — Conjugaison : tableaux recopiés à la main (Je, Tu, Il, Nous, Vous, Ils). —
const V={
 être:['suis es est sommes êtes sont','ét','ser','été'],avoir:['ai as a avons avez ont','av','aur','eu'],aller:['vais vas va allons allez vont','all','ir','allé',1],
 faire:['fais fais fait faisons faites font','fais','fer','fait'],dire:['dis dis dit disons dites disent','dis','dir','dit'],prendre:['prends prends prend prenons prenez prennent','pren','prendr','pris'],
 venir:['viens viens vient venons venez viennent','ven','viendr','venu',1],voir:['vois vois voit voyons voyez voient','voy','verr','vu'],pouvoir:['peux peux peut pouvons pouvez peuvent','pouv','pourr','pu'],
 vouloir:['veux veux veut voulons voulez veulent','voul','voudr','voulu'],finir:['finis finis finit finissons finissez finissent','finiss','finir','fini'],choisir:['choisis choisis choisit choisissons choisissez choisissent','choisiss','choisir','choisi'],
 réussir:['réussis réussis réussit réussissons réussissez réussissent','réussiss','réussir','réussi'],chanter:['chante chantes chante chantons chantez chantent','chant','chanter','chanté'],jouer:['joue joues joue jouons jouez jouent','jou','jouer','joué'],
 regarder:['regarde regardes regarde regardons regardez regardent','regard','regarder','regardé'],manger:['mange manges mange mangeons mangez mangent','mang','manger','mangé'],commencer:['commence commences commence commençons commencez commencent','commenc','commencer','commencé'],
 appeler:['appelle appelles appelle appelons appelez appellent','appel','appeller','appelé'],jeter:['jette jettes jette jetons jetez jettent','jet','jetter','jeté'],acheter:['achète achètes achète achetons achetez achètent','achet','achèter','acheté'],
 envoyer:['envoie envoies envoie envoyons envoyez envoient','envoy','enverr','envoyé'],nettoyer:['nettoie nettoies nettoie nettoyons nettoyez nettoient','nettoy','nettoier','nettoyé'],arriver:['arrive arrives arrive arrivons arrivez arrivent','arriv','arriver','arrivé',1],tomber:['tombe tombes tombe tombons tombez tombent','tomb','tomber','tombé',1]};
const IM='ais ais ait ions iez aient'.split(' '),FU='ai as a ons ez ont'.split(' ');
const conj=(inf,t,p,fem,plu)=>{const v=V[inf];if(t==='présent')return v[0].split(' ')[p];
 if(t==='imparfait'){let r=v[1];if(/^a/.test(IM[p])){if(inf==='manger')r+='e';if(inf==='commencer')r='commenç';}return r+IM[p];}
 if(t==='futur')return v[2]+FU[p];
 return V[v[4]?'être':'avoir'][0].split(' ')[p]+' '+v[3]+(v[4]?(fem?'e':'')+(plu?'s':''):'');};
// Verbe et temps possibles au début d'un groupe de mots : la forme la plus longue l'emporte (« avons dit », pas « avons »).
const formes=(txt,p,fem)=>{const l=[];for(const i in V)for(const t of ['présent','imparfait','futur','passé composé']){const f=conj(i,t,p,fem,p>2);if(txt.startsWith(f+' '))l.push([i,t,f.length]);}const m=Math.max(...l.map(x=>x[2]));return l.filter(x=>x[2]===m);};
const temps=q=>(q.match(/\((présent|imparfait|futur|passé composé)\)/)||[])[1];
const PERS=s=>/^(je|j')$/i.test(s)?0:/^tu$/i.test(s)?1:/^nous$/i.test(s)||/ et moi$/.test(s)?3:/^vous$/i.test(s)||/ et toi$/.test(s)?4:/^(ils|elles|les|mes|tes|ses|des|deux|ces|nos)\b/i.test(s)||/ et /.test(s)?5:2;
const FEM=s=>/^(Elle|Elles|La|Mes sœurs|Ma)\b/.test(s)&&!/ et /.test(s);
function conjugue({q,a}){const m=q.match(/^Conjugue (\S+) \(.*?\) : « (.*?) ?… /),s=m[2],p=PERS(s);
 if((s==="J'")!==(p===0&&/^[aeéêiou]/.test(a)))return false;return a===conj(m[1],temps(q),p,FEM(s),p>2);}
['c1pr','c1im','c1fu','c1pc','c1pcetre','c1mixte'].forEach(g=>T[g]=conjugue);
// — Nombres écrits en lettres : lecture, dans l'autre sens que l'application. —
const U={un:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10,onze:11,douze:12,treize:13,quatorze:14,quinze:15,seize:16,vingt:20,vingts:20,trente:30,quarante:40,cinquante:50,soixante:60};
const lire=s=>{let t=0,c=0;for(const w of s.replace(/-et-/g,'-').split('-')){if(w==='mille'){t+=(c||1)*1000;c=0;}else if(/^cents?$/.test(w))c=(c||1)*100;else if(/^vingts?$/.test(w)&&c%100===4)c+=76;else if(w in U)c+=U[w];else return NaN;}return t+c;};
const UNIT={km:1000,m:1,dm:.1,cm:.01,mm:.001,t:1e6,kg:1000,g:1,mg:.001,hL:100,L:1,dL:.1,cL:.01,mL:.001};
const convertit=({q,a})=>{const [l,r]=q.split(' = … ');let v=0;for(const m of l.matchAll(/([\d ,]+) (km|dm|cm|mm|kg|mg|hL|dL|cL|mL|m|t|g|L)(?= |$)/g))v+=num(m[1])*UNIT[m[2]];return Math.abs(v/UNIT[r]-num(a))<1e-6;};
const plusgrand=({q,a,o})=>o.every(x=>frac(x)<frac(a))&&q.includes(a);
const calcul=({q,a})=>near(expr(q.replace(/^Pose et calcule : /,'').split(' =')[0]),num(a));
const encadre=({q,a,o})=>{const v=frac(q.match(/se trouve ([\d ]+(?:[,/]\d+)?)/)[1]),I=s=>s.split(' et ').map(num),[x,y]=I(a),pas=/centaines/.test(q)?100:/milliers/.test(q)?1000:/dizaines de mille/.test(q)?1e4:1;return x<v&&v<y&&y-x===pas&&x%pas===0&&o.every(s=>{const [i,j]=I(s);return !(i<=v&&v<=j);});};
const heure=s=>{const m=s.match(/^(\d+) h(?: (\d+))?$/);return +m[1]*60+ +(m[2]||0);};
const DATES={476:/Empire romain d'Occident/,1163:/Notre-Dame/,1492:/Colomb/,1515:/Marignan/,1522:/tour du monde/,1598:/Nantes/,1610:/mort d'Henri IV/,1682:/Versailles/,1685:/Code noir/,1789:/Bastille/},an=s=>+Object.keys(DATES).find(k=>DATES[k].test(s));
const rom=s=>{const R={I:1,V:5,X:10};return [...s.replace(/(er|e)$/,'')].reduce((t,c,i,l)=>t+(R[c]<(R[l[i+1]]||0)?-R[c]:R[c]),0);};
const ORDRE=['impossible','peu probable','une chance sur deux','probable','certain'];
Object.assign(T,{
 c1neg:x=>T.negcomp(x),c1radical:x=>T.radical(x),
 c1reco({q,a}){const m=q.match(/« (Il|Nous|Vous|Ils) (.*?)\. »/),p={Il:2,Nous:3,Vous:4,Ils:5}[m[1]],l=formes(m[2],p,false);return l.length>0&&l.every(x=>x[1]===a);},
 c1inf({q,a}){const m=q.match(/« (Elle|Nous|Vous|Ils) (.*?)\. »/),p={Elle:2,Nous:3,Vous:4,Ils:5}[m[1]];return [...new Set(formes(m[2],p,p===2).map(x=>x[0]))].join()===a;},
 c1sujet({q,a}){const m=q.match(/^Accorde le verbe (\S+) \((.*?)\) : « (.*?) … /),s=m[3],p=/^Toi et moi/.test(s)?3:/ et toi$/.test(s)?4:/^(Les|Mes) | et son /.test(s)?5:2;return a===conj(m[1],m[2],p);},
 c1grands({q,a,o}){return o?num(q.match(/nombre ([\d ]+)/)[1])===lire(a)&&o.every(x=>lire(x)>0&&lire(x)!==lire(a)):lire(q.match(/: (.*)\.$/)[1])===num(a);},
 c1decomp({q,a}){if(/…$/.test(q))return near(expr(q.split(' =')[0]),num(a));const m=q.match(/^Dans ([\d ]+), quel(?:le)? est (?:le chiffre des (.*)|la valeur du chiffre (\d)) \?/),s=m[1].replace(/ /g,'').split('').reverse();
  return m[3]?num(a)===s.indexOf(m[3])**0*m[3]*10**s.indexOf(m[3]):a===s[['unités','dizaines','centaines','unités de mille','dizaines de mille','centaines de mille'].indexOf(m[2])];},
 c1combien({q,a}){const v={dizaines:10,centaines:100,milliers:1000}[q.match(/de (\w+) enti/)[1]],n=num(q.match(/dans ([\d ]+)/)[1]);return num(a)*v<=n&&(num(a)+1)*v>n;},
 compareint:plusgrand,compare:plusgrand,fraccomp:plusgrand,fracencadre:encadre,
 c1encadre(x){const m=x.q.match(/juste (avant|après) ([\d ]+) \?/);return m?num(x.a)===num(m[2])+(m[1]==='avant'?-1:1):encadre(x);},
 c1arrondint({q,a}){const m=q.match(/Arrondis ([\d ]+) (?:à|au) (?:la )?(\S+)\./),v={dizaine:10,centaine:100,millier:1000}[m[2]],n=num(m[1]);return num(a)%v===0&&Math.abs(num(a)-n)<=v/2&&num(a)!==n;},
 c1axe({f,a}){const x=+f.match(/<circle cx="([\d.]+)"/)[1],l=all(f,/<text x="([\d.]+)" y="70"[^>]*>([^<]+)</g).map(m=>[+m[1],num(m[2])]);return l.length===2&&Math.abs(l[0][1]+(x-l[0][0])/(l[1][0]-l[0][0])*(l[1][1]-l[0][1])-num(a))<1e-6;},
 c1axedec:x=>T.c1axe(x),
 c1multiple({q,a,o}){let m;if(/plus grand multiple/.test(q)){const [t,n]=nums(q);return num(a)%t===0&&num(a)<n&&num(a)+t>=n;}if(m=q.match(/^(\d+) = (\d+) × …/))return m[2]*num(a)===+m[1];if(/diviseur/.test(q)){const n=nums(q)[0];return n%num(a)===0&&o.every(x=>n%num(x));}const t=nums(q)[0];return num(a)%t===0&&o.every(x=>num(x)%t);},
 c1bande({f,a,o,q}){const r=all(f,/<rect x="([\d.]+)"[^>]*fill="(#\w+)"/g),u=/Chaque grand/.test(q)?2:1,b=r.length/u,n=r.filter(m=>m[2]==='#93c5fd').length;return a===`${n}/${b}`&&o.every(x=>!near(frac(x),n/b));},
 c1fracplus({q,a}){let m;if(m=q.match(/^(\d+)\/(\d+) \+ …\/(\d+) = 1/))return m[2]===m[3]&&+m[1]+num(a)===+m[2];if(m=q.match(/^1 − (\d+)\/(\d+)/))return a===`${m[2]-m[1]}/${m[2]}`;m=q.match(/^(\d+)\/(\d+) ([+−]) (\d+)\/(\d+)/);return m[2]===m[5]&&a===`${m[3]==='+'?+m[1]+ +m[4]:m[1]-m[4]}/${m[2]}`&&frac(a)>0;},
 c1fracqte({q,a}){const W={moitié:2,tiers:3,quart:4,cinquième:5,sixième:6,huitième:8,dixième:10};let m=q.match(/est (?:la|le) (\S+) de (\d+)/);if(m)return num(a)===m[2]/W[m[1]];const d=+q.match(/1\/(\d+)/)[1],n=+q.replace(/1\/\d+/,'').match(/\d+/)[0];return num(a)===(/reste/.test(q)?n-n/d:n/d);},
 c1fracdeci({q,a}){let m;if(m=q.match(/^(\d+)\/10 = …\/100/))return num(a)===m[1]*10;if(m=q.match(/: (\d+)\/10 \+ (\d+)\/100/))return near(frac(a),m[1]/10+m[2]/100)&&a.endsWith('/100');if(m=q.match(/^(\d+) unités? = …\/10/))return num(a)===m[1]*10;m=q.match(/^(\d+)\/100 = … \+ (\d+)\/100/);return num(a)*100+ +m[2]===+m[1]&&m[2]<100;},
 c1fracdec({q,a}){let m=q.match(/^Écris (\d+)\/(\d+)/);if(m)return near(m[1]/m[2],num(a));m=q.match(/^([\d,]+) = …\/(\d+)/);return near(num(m[1])*m[2],num(a));},
 c1position({q,a,o}){const m=q.match(/^Dans (\d)(\d),(\d)(\d), (?:quel est le chiffre des (\S+)|que vaut le chiffre (\d))/),d=m.slice(1,5),R=['dizaine','unité','dixième','centième'];if(m[5])return a===d[R.indexOf(m[5].slice(0,-1))];const i=d.indexOf(m[6]),w=m[6]+' '+R[i]+(m[6]>1?'s':'');return a===w&&!o.includes(w);},
 c1decdecomp({q,a}){let m;if(m=q.match(/partie entière de (\d+),/))return a===m[1];if(/…/.test(q))return near(q.split(' = ')[0].split(' + ').reduce((s,x)=>s+frac(x),0),num(a));const g=w=>+((q.match(new RegExp('(\\d+) '+w))||[])[1]||0);return near(g('unité')+g('dixième')/10+g('centième')/100,num(a));},
 c1arrondi(x){if(/Entre/.test(x.q))return encadre(x);const v=num(x.q.match(/proche de ([\d,]+)/)[1]);return Math.abs(v-num(x.a))<.5;},
 complement({q,a}){const m=q.match(/^([\d, ]+) \+ … = ([\d ]+)\./);return near(num(m[1])+num(a),num(m[2]));},
 c1moitie({q,a}){const n=nums(q)[0];return num(a)===(/double/.test(q)?2*n:/triple/.test(q)?3*n:/quart/.test(q)?n/4:n/2);},
 c1decmental(x){return /manque/.test(x.q)?T.complement(x):calcul(x);},
 c1div({q,a}){const n=nums(q);if(/a-t-on partagé/.test(q))return num(a)===n[0]*n[1]+n[2]&&n[2]<n[0];const r=n[0]%n[1];return num(a)===(/reste/.test(q)?r:(n[0]-r)/n[1]);},
 c1etapes({q,a}){const n=nums(q),v=num(a);if(/bus/.test(q))return v===n[0]-n[1]+n[2]&&n[1]<n[0];if(/rangées/.test(q))return v===n[0]*n[1]-n[2]&&v>0;if(/paquets/.test(q))return v*n[2]===n[0]*n[1];if(/livres à/.test(q))return v===n[0]*n[1]+n[2]*n[3];if(/musée/.test(q))return v===2*n[0]+n[1];if(/cuve/.test(q))return v===n[0]-n[1]*n[2]&&v>0;return v*n[2]===n[0]-n[1];},
 c1achats({q,a}){const n=nums(q),v=num(a);return /billet/.test(q)?near(v,n[2]-n[0]-n[1])&&v>0:/tickets/.test(q)?near(v,n[0]*n[1]):near(v,n[0]-n[1])&&v>0;},
 partage({q,a}){const [x,y]=nums(q);return num(a)===(/pleines/.test(q)?Math.floor:Math.ceil)(x/y);},
 c1denombre({q,a}){const n=nums(q);let c=0;if(/shorts/.test(q))c=n[0]*n[1];else if(/parfums/.test(q))c=n[0]+n[0];else if(/chiffres/.test(q)){for(const x of n)for(const y of n)if(x!==y)c++;}else for(let i=0;i<n[0];i++)for(let j=0;j<i;j++)c++;return num(a)===c;},
 c1symbole({q,a}){const v=num(a);let m;if(m=q.match(/^★ \+ ★ \+ (\d+) = (\d+)/))return 2*v+ +m[1]===+m[2];if(m=q.match(/^★ \+ (\d+) = (\d+)/))return v+ +m[1]===+m[2];if(m=q.match(/^(\d+) × ★ = (\d+)/))return m[1]*v===+m[2];const [p,l,x]=nums(q);return /payé/.test(q)?v*p+l===x:x*p+l===v;},
 c1prog({q,a,o}){const [x,y,z]=nums(q),f=n=>(n+x)*y;return /On obtient/.test(q)?f(num(a))===z:o?expr(a)===f(z)&&o.every(s=>expr(s)!==f(z)):num(a)===f(z);},
 suite({q,a}){const [x,y,z]=nums(q);return (y-x===z-y&&num(a)===z+z-y)||(y/x===z/y&&num(a)===z*z/y);},
 c1suite({q,a}){const n=nums(q),d=n.slice(1).map((x,i)=>x-n[i]);return n.length===6&&d[0]===d[2]&&d[2]===d[4]&&d[1]===d[3]&&num(a)===n[5]+d[1]&&n.every(x=>x>=0);},
 c1long:convertit,c1masse:convertit,c1contenance:convertit,
 c1perim(x){if(x.f)return T.airel(x);const {q,a}=x,n=nums(q),v=num(a);return /rectangle/.test(q)?v===2*n[0]+2*n[1]:/a un périmètre/.test(q)?4*v===n[0]:/polygone/.test(q)?v===n[0]+n[1]+n[2]+n[3]:v===n[0]*(/triangle/.test(q)?3:4);},
 c1unite({q,a,o}){const R=[[/crayon/,'cm'],[/villes/,'km'],[/pièce de monnaie|fourmi/,'mm'],[/maison/,'m'],[/éléphant|camion/,'t'],[/pomme/,'g'],[/enfant/,'kg'],[/plume/,'mg'],[/verre/,'cL'],[/cuillère/,'mL'],[/baignoire|arrosoir/,'L'],[/récréation/,'min'],[/avion/,'h']].filter(([r])=>r.test(q));return R.length===1&&a===R[0][1]&&!o.includes(a);},
 c1pesee({q,a}){const n=nums(q),v=num(a);return v===(/saladier/.test(q)?n[0]-n[1]:/bouteille/.test(q)?n[0]*n[1]/100:/compote/.test(q)?n[0]*n[1]:n[1]*100/n[0]);},
 c1horloge({f,q,a,o}){const h=all(f,/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="[^"]*" stroke-width="([\d.]+)"/g).map(m=>m.slice(1).map(Number)).slice(-2),A=z=>(Math.atan2(z[2]-z[0],z[1]-z[3])*180/Math.PI+360)%360,[pt,gd]=h.sort((x,y)=>y[4]-x[4]),m=Math.round(A(gd)/6)%60,H=Math.round((A(pt)-m/2)/30+12)%12||12,v=(/matin/.test(q)?H:H+12)*60+m;return heure(a)===v&&o.every(s=>heure(s)!==v);},
 c1hmin({q,a,o}){let m;const mn=s=>{const x=s.match(/^(\d+) h (\d+) min/);return x[1]*60+ +x[2];};if(m=q.match(/^(\d+) min, c'est aussi/))return mn(a)===+m[1]&&o.every(s=>mn(s)!==+m[1]);if(/ h \d+ min/.test(q))return num(a)===mn(q);if(m=q.match(/^(\d+) (jours|semaines)/))return num(a)===m[1]*(m[2]==='jours'?24:7);return num(a)===[['une demi-heure',30],["un quart d'heure",15],["trois quarts d'heure",45],['une heure et demie',90],['deux heures et quart',135],['une heure et quart',75]].find(x=>q.includes(x[0]))[1];},
 duree({q,a}){const h=[...q.replace(/\(exemple.*?\)/,'').matchAll(/(\d+) h(?: (\d+))?/g)].map(m=>m[1]*60+ +(m[2]||0));return /finit/.test(q)?num(a)===h[1]-h[0]:heure(a)===h[0]+ +q.match(/dure (\d+)/)[1];},
 c1polygone:x=>T.polygone(x),
 c1sym({f,a}){const [k,p]=fig(f).slice(4).split(';'),P=Object.fromEntries(p.split(' ').map(z=>{const [n,x,y]=z.split('.');return [n,[+x,+y]];})),l=all(f,/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="#dc2626"/g)[0].slice(1,5).map(Number),v=k==='v',ax=((v?l[0]:l[1])-6)/24;
  if(v?l[0]!==l[2]:l[1]!==l[3])return false;const s=v?[2*ax-P.A[0],P.A[1]]:[P.A[0],2*ax-P.A[1]];return ['B','C','D'].filter(n=>P[n].join()===s.join()).join()===a.slice(-1);},
 c1tableau({f,q,a}){const t=all(f,/<text x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]*)</g).map(m=>[+m[1],+m[2],m[3]]),ys=[...new Set(t.map(z=>z[1]))],R=ys.map(y=>t.filter(z=>z[1]===y).sort((x,z)=>x[0]-z[0]).map(z=>z[2])).map((r,i)=>i?r:r.filter(Boolean)),C=R[0],w=all(q,/« (.*?) »/g).map(m=>m[1]),row=n=>R.slice(1).find(r=>r[0]===n)?.slice(1).map(num),sum=l=>l.reduce((s,z)=>s+z,0);
  if(/lit-on/.test(q))return row(w[0])[C.indexOf(w[1])]===num(a);if(/total de la ligne/.test(q))return sum(row(w[0]))===num(a);if(/total de la colonne/.test(q))return sum(R.slice(1).map(r=>num(r[1+C.indexOf(w[0])])))===num(a);const r=row(w[0]),M=Math.max(...r);return r.filter(z=>z===M).length===1&&C[r.indexOf(M)]===a;},
 c1chances({q,a,o}){if(/résultats possibles/.test(q))return num(a)===(/dé/.test(q)?6:/pièce/.test(q)?2:/jour/.test(q)?7:/roue/.test(q)?8:/carte/.test(q)?10:12);
  const B=Object.fromEntries(all(q.split('.')[0],/(\d+) billes? (\p{L}+?)s?(?=[ ,.]|$)/gu).map(m=>[m[2],+m[1]])),M=Math.max(...Object.values(B));if(/plus de chances/.test(q))return B[a]===M&&Object.values(B).filter(z=>z===M).length===1&&o.every(z=>z in B);
  const p=(B[q.match(/une bille (\p{L}+), c'est/u)[1]]||0)/Object.values(B).reduce((s,z)=>s+z,0),i=p===0?0:p===1?4:p===.5?2:p<.5?1:3;return ORDRE[i]===a&&o.length===2&&!o.includes(a);},
 c1prop:x=>T.lineaire({q:x.q.replace(/(\d+) (\D*) coûtent/,'$1 $2 coûtent'),a:x.a}),
 c1siecle({q,a,o}){let m;if(m=q.match(/^(\d+) : (.*)\. C'était/))return an(m[2])===+m[1]&&rom(a.split(' ')[0])===Math.ceil(m[1]/100)&&o.every(z=>rom(z.split(' ')[0])!==Math.ceil(m[1]/100));if(/plus ancien/.test(q))return o.every(z=>an(z)>an(a));const [,x,i,y,j]=q.match(/séparent (.*) \((\d+)\) et (.*) \((\d+)\)/);return an(x)===+i&&an(y)===+j&&num(a)===j-i;}
});
['tables','c1mental','c1dix','c1fois','c1dizaines','c1plus','c1moins','plusdec','moinsdec','c1fois1','fois2','foisdec','c1parenth'].forEach(g=>T[g]=calcul);
// Listes de mots et tirages anglais : la réponse vient d'une liste relue à la main, déjà contrôlée ailleurs.
const LISTES=['adjectif','pluriel','homo1','homo2','homo3','homo4','c1inv','c1muettes','c1sons','c1motsclasse','enmot','ennombre','enphrase'];
(async()=>{
 const b=await chromium.launch();let fail=0,n=0;const t=(name,ok,info='')=>{n++;if(!ok)fail++;console.log((ok?'PASS':'FAIL')+' | '+name+(info!==''?' | '+info:''));};
 const p=await open(b);await createChild(p,'T','CM1');
 // — 1. Tous les tirages —
 const gens=await p.evaluate(()=>[...new Set(cm1Notions.flatMap(z=>z.series).map(s=>s.gen).filter(Boolean))]);
 t(gens.length+' tirages au CM1',gens.length===107&&gens.every(g=>T[g]||LISTES.includes(g)),gens.filter(g=>!T[g]&&!LISTES.includes(g)).join());
 const bad=[],few=[];let tot=0,calc=0;
 for(const g of gens){const l=await p.evaluate(([g,N])=>Array.from({length:N},()=>{const x=cm2Gen[g](),r=exerciseRow(x.row||x);return {q:r.q,f:x.fig,c:r.c,r:r.r,e:r.e,h:r.h,s:x.say};}),[g,N]);let k=0;
  if(new Set(l.map(x=>x.q+(x.f||'')+(x.s||''))).size<8)few.push(g);
  l.forEach(x=>{tot++;let ok=!T[g],er='';if(T[g]){calc++;try{ok=T[g]({q:x.q,f:x.f,a:x.c?x.c[0]:x.r[0],o:x.c?.slice(1)});}catch(e){er=e.message;}}
   if(/NaN|undefined|null|\d\.\d|\d \S+\(s\)/.test([x.q,x.e,...(x.c||x.r),x.h||''].join(' | ')))er+=' texte';
   if(x.c&&(new Set(x.c).size!==x.c.length||x.c.length<3&&!/^homo/.test(g)&&x.c.join()!=='Oui,Non'&&x.c.join()!=='Non,Oui'))er+=' choix';
   if(!x.c&&x.r[0].length>2&&!/^[\d ,]+$/.test(x.r[0])&&new RegExp('(^|[^\\p{L}])'+x.r[0].replace(/[.*+?()[\]/]/g,'\\$&')+'($|[^\\p{L}])','iu').test(x.h||''))er+=' indice qui donne la réponse';
   if((!ok||er)&&k++<2)bad.push(`${g} : ${x.q} → ${x.c||x.r} ${x.f?'['+fig(x.f)+']':''} {${x.h||''}} ${er}`);});}
 t(`${tot} tirages relus, dont ${calc} réponses refaites à part`,!bad.length,'\n'+bad.join('\n'));t('au moins 8 questions différentes par tirage',!few.length,few.join());
 // Le contrôle sert-il à quelque chose ? On lui donne exprès une mauvaise réponse : il doit la refuser.
 const mou=[];for(const g of gens.filter(g=>T[g])){const l=await p.evaluate(g=>Array.from({length:40},()=>{const x=cm2Gen[g](),r=exerciseRow(x.row||x);return {q:r.q,f:x.fig,c:r.c,r:r.r};}),g);
  const pass=l.filter(x=>{const a=x.c?x.c[0]:x.r[0],faux=x.c?x.c[1]:/^[\d ,]+$/.test(a)?String(num(a)+2).replace('.',','):/^\d+\/\d+$/.test(a)?a.replace(/^\d+/,z=>+z+1):a+'s';try{return T[g]({q:x.q,f:x.f,a:faux,o:x.c?[a,...x.c.slice(2)]:undefined});}catch(e){return false;}}).length;if(pass)mou.push(g+' '+pass);}
 t('le contrôle refuse une mauvaise réponse',!mou.length,mou.join(' ; '));
 // — 2. Banque : numéros, choix, textes —
 const bk=await p.evaluate(()=>{const r=[],S=cm1Notions.flatMap(z=>z.series),ids=S.map(s=>s.id),nid=cm1Notions.map(z=>z.id);
  if(new Set(ids).size!==ids.length)r.push('série en double');if(new Set(nid).size!==nid.length)r.push('notion en double');
  const old=new Set(exerciseNotions.flatMap(z=>[z.id,...z.series.map(s=>s.id)]));[...ids,...nid].forEach(i=>old.has(i)&&r.push('déjà pris au CM2 : '+i));
  S.forEach(s=>{if(s.gen){if(!cm2Gen[s.gen])r.push(s.id+' tirage absent');return;}if(s.items.length!==8)r.push(s.id+' '+s.items.length+' exercices');const q=s.items.map(x=>x.q+(x.say||''));if(new Set(q).size!==q.length)r.push(s.id+' question en double');
   s.items.forEach(x=>{if(x.t==='choix'){if(x.c.length<2||new Set(x.c).size!==x.c.length||!(x.a in x.c))r.push(s.id+' choix : '+x.q);}else if(!x.r?.length)r.push(s.id+' sans réponse : '+x.q);if(!x.e&&!x.h)r.push(s.id+' sans explication : '+x.q);if(/undefined|\bnull\b|NaN/.test(JSON.stringify(x)))r.push(s.id+' texte : '+x.q);});});
  cm1Notions.forEach(z=>{if(!mistakeTips[z.id])r.push('sans conseil : '+z.id);if(!exerciseSubjects(cm1Notions).some(s=>s.id===z.subject||s===z.subject||s[0]===z.subject))r.push('matière ? '+z.id+' '+z.subject);});
  cm1Curriculum.forEach(l=>{if(new Set(l.quiz.map(q=>q[0])).size!==l.quiz.length)r.push(l.id+' question en double');l.quiz.forEach(q=>{if(q[1].length!==3||new Set(q[1]).size!==3||!(q[2] in q[1])||!q[3])r.push(l.id+' '+q[0]);});if(!cm1LessonExercisesHTML(l))r.push('sans exercice : '+l.id);});
  return {r,n:cm1Notions.length,s:S.length,l:cm1Curriculum.length,q:cm1Curriculum.map(l=>l.quiz.length).join(),pos:[0,1,2].map(i=>cm1Curriculum.flatMap(l=>l.quiz).filter(q=>q[2]===i).length)};});
 t('banque CM1 saine : 44 notions, 222 séries, 148 leçons de 4 questions',!bk.r.length&&bk.n===44&&bk.s===222&&bk.l===148&&/^4(,4){147}$/.test(bk.q)&&bk.pos.every(x=>x>100),JSON.stringify({...bk,q:undefined}));
 // — 3. Parcours dans l'application, à 360 px —
 await p.setViewportSize({width:360,height:760});
 const wide=await p.evaluate(()=>{const r=new Set(),chk=w=>{if(document.documentElement.scrollWidth>361)r.add(w);const e=document.querySelector('#main [role=alert]');if(e)r.add(w+' alerte : '+e.innerText.slice(0,80));};
  showLearnerHome();chk('accueil');showCM1Path();chk('parcours');showExerciseHub();chk('fiches');
  cm1Notions.forEach(z=>{showExercises(z.id);chk(z.id);z.series.forEach((s,i)=>{startExercises(z.id,i);for(let k=0;k<8;k++){exerciseLoad(k);renderExercise();chk(s.id);const f=document.querySelector('#main .exFig svg');if(!!exerciseRun.x.fig!==!!f)r.add(s.id+' dessin absent');if(f&&f.getBoundingClientRect().right>352)r.add(s.id+' dessin trop large');}});});
  cm1Curriculum.forEach((l,i)=>{openCM1Lesson(i);chk(l.id);});return [...r];});
 t('360 px : accueil, 44 fiches, 222 séries et 148 leçons sans débordement',!wide.length,wide.slice(0,8).join(' ; '));
 // — 4. Une leçon faite avec les vrais boutons, une erreur, puis « Mes erreurs » —
 await p.evaluate(()=>{state.practice.mistakes=undefined;openCM1Lesson(cm1Curriculum.findIndex(x=>x.id==='cm1-79'));});
 const q0=await p.evaluate(()=>{const l=cm1Curriculum.find(x=>x.id==='cm1-79');return l.quiz.map(q=>q[2]);});
 const btn=await p.evaluate(()=>[...document.querySelectorAll('#main button')].filter(x=>/answerCM1Question/.test(x.getAttribute('onclick')||'')).map(x=>x.getAttribute('onclick')));
 t('la leçon affiche 4 questions de 3 choix',btn.length===12,btn[0]||'aucun');
 await p.evaluate(([l,q0])=>{document.querySelector(`#main button[onclick="${l[(q0[0]+1)%3]}"]`).click();},[btn,q0]);
 await p.evaluate(([l,q0])=>{for(let i=1;i<4;i++)document.querySelector(`#main button[onclick="${l[i*3+q0[i]]}"]`).click();},[btn,q0]);
 const m1=await p.evaluate(()=>({k:mistakeAll().map(x=>x.key),d:state.cm1Completed.includes('cm1-79')}));
 t('erreur de leçon retenue sous « n:cm1-79 »',m1.k.includes('n:cm1-79'),JSON.stringify(m1));
 await p.evaluate(()=>showMistakes());const mt=await p.innerText('#main');t('« Mes erreurs » s\'ouvre au CM1',/erreur/i.test(mt)&&!/undefined|NaN/.test(mt)&&!p.errs.length);
 await p.screenshot({path:out('cm1-erreurs-360.png'),fullPage:true});
 const run=await p.evaluate(()=>{startMistakes('n:cm1-79');const n=exerciseRun.series.items.length,qs=new Set(exerciseRun.series.items.map(x=>x.q+(x.fig||'')+(x.say||''))).size,ok=[];
  for(let k=0;k<n;k++){const x=exerciseRun.x;if(x.t==='choix')answerExercise(x.a);else{document.getElementById('exInput').value=x.r[0];checkExercise();}ok.push(exerciseRun.ok);document.getElementById('exNext').click();}return {n,qs,ok:ok.every(Boolean),end:document.querySelector('#main').innerText.slice(0,160)};});
 t('séance de reprise : questions toutes différentes',run.n>=4&&run.qs===run.n&&run.ok&&!/undefined|NaN/.test(run.end),JSON.stringify(run));
 // — 5. Une erreur d'exercice (tirage) —
 const er=await p.evaluate(()=>{const z=cm1Notions.find(z=>z.series.some(s=>s.gen==='c1horloge')),i=z.series.findIndex(s=>s.gen==='c1horloge');startExercises(z.id,i);const x=exerciseRun.x;answerExercise((x.a+1)%x.c.length);save();const key='s:'+z.series[i].id;startMistakes(key);return {key,svg:JSON.stringify(localStorage).includes('<svg'),known:mistakeAll().some(o=>o.key===key),fig:exerciseRun.series.items.every(z=>z.fig),n:exerciseRun.series.items.length};});
 t('erreur sur un dessin : retenue sans le dessin, refaite avec d\'autres',!er.svg&&er.known&&er.fig&&er.n===6,JSON.stringify(er));
 // — 6. Niveaux séparés —
 const sep=await p.evaluate(()=>{return {cm1:exerciseBank()===cm1Notions,hub:(showExerciseHub(),document.querySelector('#main').innerText)};});
 t('les fiches du CM1 ne montrent que le CM1',sep.cm1&&!/undefined/.test(sep.hub));
 await createChild(p,'U','CM2');const c2=await p.evaluate(()=>({b:exerciseBank()===exerciseNotions,k:mistakeAll().length}));t('un enfant de CM2 garde ses fiches, sans les erreurs du CM1',c2.b&&c2.k===0,JSON.stringify(c2));
 await createChild(p,'W','CE2');const c3=await p.evaluate(()=>{showLearnerHome();return /Mes exercices CM1/.test(document.body.innerText);});t('CE2 : rien du CM1',!c3);
 // — 7. Plus de 100 leçons terminées : tout est gardé après rechargement et après une sauvegarde relue —
 await createChild(p,'Z','CM1');
 const big=await p.evaluate(()=>{state.cm1Completed=cm1Curriculum.map(l=>l.id);save();return state.cm1Completed.length;});await p.waitForTimeout(200);await p.reload();await p.waitForTimeout(200);
 const back=await p.evaluate(()=>JSON.parse(localStorage.missionCM2Profiles).profiles.find(x=>x.name==='Z').data.cm1Completed.length);
 t('148 leçons terminées conservées',big===148&&back===148,back);
 // Sauvegarde téléchargée puis relue dans un autre navigateur.
 const js=await p.evaluate(()=>localStorage.missionCM2Profiles),p2=await open(b,{missionCM2Profiles:js});
 const lu=await p2.evaluate(()=>{const z=learnerProfiles.find(x=>x.name==='Z');openLearnerHome(z.id);showCM1Path();return {n:state.cm1Completed.length,txt:document.querySelector('#main').innerText.slice(0,300)};});
 t('profil relu ailleurs : 148 leçons terminées',lu.n===148&&!p2.errs.length,lu.n);await p2.close();
 // — 8. Espace parent —
 const pa=await p.evaluate(()=>{const id=learnerProfiles.find(x=>x.name==='T').id;openLearnerHome(id);const z=cm1Notions[0];startExercises(z.id,0);for(let k=0;k<8;k++){answerExercise(exerciseRun.x.a);document.getElementById('exNext').click();}showParent();const m=[...document.querySelectorAll('#main .parentMetric')].map(x=>x.innerText.replace(/\s+/g,' '));const o={m:m.filter(x=>/CM1|exercices/i.test(x)),bad:/undefined|NaN/.test(document.querySelector('#main').innerText)};['showAnnualPlanner','showProgress','showIEFReport'].forEach(f=>{if(typeof window[f]==='function'){window[f]();if(/undefined|NaN/.test(document.querySelector('#main').innerText))o.bad=f;}});return o;});
 t('espace parent : séries CM1 comptées sur 222',pa.m.some(x=>/CM1/.test(x)&&/1\/222/.test(x))&&!pa.bad,JSON.stringify(pa));
 t('aucune erreur JavaScript',!p.errs.length,p.errs.join());
 console.log(`TOTAL ${n-fail}/${n} FAIL=${fail}`);await b.close();process.exitCode=fail?1:0;
})();
