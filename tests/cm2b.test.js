// V162 — CM2 comparé au programme officiel : chaque réponse tirée au hasard est refaite ici, à partir du texte de la question
// ou du dessin affiché, avec des calculs écrits séparément de ceux de l'application.
const {chromium,open,createChild,out}=require('./lib.js');
const N=300,num=s=>+String(s).replace(/[\s\u00a0\u202f]/g,'').replace(',','.'),near=(a,b)=>Math.abs(a-b)<1e-9;
const nums=q=>(q.match(/\d+(?: \d{3})*(?:,\d+)?/g)||[]).map(num);
const divs=n=>{const d=[];for(let i=1;i<=n;i++)if(n%i===0)d.push(i);return d;};
const frac=s=>{let m=s.match(/^(\d+) \+ (\d+)\/(\d+)$/);if(m)return +m[1]+m[2]/m[3];m=s.match(/^(\d+)\/(\d+)$/);return m?m[1]/m[2]:num(s);};
const expr=s=>{const j=s.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/(\d) (?=\d{3})/g,'$1').replace(/(\d),(\d)/g,'$1.$2');if(!/^[\d+*/(). -]+$/.test(j))throw Error('calcul illisible : '+s);return eval(j);};
const fig=f=>(f.match(/data-fig="([^"]*)"/)||[])[1];
const all=(f,re)=>[...f.matchAll(re)];
// Un cube que l'on fait rouler sur le patron : chaque case touchée reçoit la face posée dessus.
function fold(cells){const S=new Map(cells.map((c,i)=>[c.join(),i])),face=Array(cells.length).fill(null);
 // [dessous, dessus, nord, sud, ouest, est]
 const go=(i,o)=>{if(face[i]!==null)return;face[i]=o[0];const [x,y]=cells[i],[d,u,n,s,w,e]=o;
  [[[x+1,y],[e,w,n,s,d,u]],[[x-1,y],[w,e,n,s,u,d]],[[x,y-1],[n,s,u,d,w,e]],[[x,y+1],[s,n,d,u,w,e]]].forEach(([c,p])=>{const j=S.get(c.join());if(j!==undefined)go(j,p);});};
 go(0,[0,1,2,3,4,5]);return face;}
const dice=f=>{let n=0;for(let a=1;a<7;a++)for(let b=1;b<7;b++)if(f(a,b))n++;return n;};
const sec=t=>{const g=u=>+((t.match(new RegExp('(\\d+) '+u+'(?![a-z])'))||[])[1]||0);return g('h')*3600+g('min')*60+g('s');};
const IM=['ais','ais','ait','ions','iez','aient'];
// Chaque vérificateur rend true si la réponse annoncée (a) est juste et si les autres choix (o) sont faux.
const T={
 negcomp({q,a,o}){const m=q.match(/\(ne… (pas|jamais|plus)\)/)[1],src=q.match(/« ([^«»]*?)\.? »/)[1].replace(/^J'/,'Je '),w=src.split(' ');
  const i=w.findIndex(z=>/^(ai|as|a|avons|avez|ont|avais|avait|avions|aviez|avaient|suis|es|est|sommes|êtes|sont|étais|était|étions|étiez|étaient)$/.test(z)),n=(/^[aeéêiou]/.test(w[i])?"n'"+w[i]:'ne '+w[i])+' '+m+' '+w[i+1];
  const full=[...w.slice(0,i),n,...w.slice(i+2)].join(' ')+'.';return o?a===full&&!o.includes(full):a===n&&q.includes('→ « '+w.slice(0,i).join(' ')+' … '+w.slice(i+2).join(' '));},
 marques({q,a,o}){const f=q.match(/« (\S+) (\S+) »/)[2],fu=/er(ai|as|a|ons|ez|ont)$/.exec(f),im=/(?:(ai)(s|t|ent)|(i)(ons|ez))$/.exec(f),t=fu?'r':im[1]||im[3],p=fu?fu[1]:im[2]||im[4];
  if(/personne/.test(q))return a==='-'+p&&!o.includes(a);if(/quelle est la marque du temps/.test(q))return a==='-'+t+'-'&&!o.includes(a);return a.startsWith(fu?'Au futur':"À l'imparfait");},
 radical({q,a}){const v=q.match(/Conjugue (\S+) \((\S+)\)/),s=q.match(/« (.*?) ?… »/)[1],P={'Je':0,"J'":0,'Tu':1,'Il':2,'Elle':2,'On':2,'Mon voisin':2,'La fillette':2,'Nous':3,'Mes amis et moi':3,'Vous':4,'Ton frère et toi':4}[s]??5,inf=v[1],st=inf.slice(0,-2);
  if((s==="J'")!==(/^[aeé]/.test(inf)&&P===0))return false;
  const e=v[2]==='imparfait'?IM[P]:['e','es','e','ons','ez','ent'][P];let r=st;
  if(/ger$/.test(inf)&&/^[ao]/.test(e))r+='e';if(/cer$/.test(inf)&&/^[ao]/.test(e))r=r.slice(0,-1)+'ç';
  if(/^e(s|nt)?$/.test(e)){if(/^(appeler|jeter|épeler)$/.test(inf))r+=r.slice(-1);else if(/yer$/.test(inf))r=r.slice(0,-1)+'i';else if(/[eé][lvstnr]er$/.test(inf)&&!/[cg]er$/.test(inf))r=r.replace(/[eé](.)$/,'è$1');}
  return a===r+e;},
 diviseurs({q,a,o}){const n=nums(q)[0],d=divs(n);if(/Combien/.test(q))return num(a)===d.length;if(/n'est pas/.test(q))return n%num(a)!==0&&o.every(x=>n%num(x)===0);return a===d.join(' ; ')&&!o.includes(a);},
 divcommun({q,a,o}){const [x,y]=nums(q),c=divs(x).filter(z=>y%z===0);if(/Combien/.test(q))return num(a)===c.length;if(/plus grand/.test(q))return num(a)===Math.max(...c);return c.includes(num(a))&&o.every(z=>!c.includes(num(z)));},
 multcommun({q,a,o}){const [x,y]=nums(q),ok=z=>z%x===0&&z%y===0;if(/plus petit/.test(q)){let m=1;while(!ok(m))m++;return num(a)===m;}return ok(num(a))&&o.every(z=>!ok(num(z)));},
 critere({q,a,o}){let m;if(m=q.match(/divisible par (\d+) :/))return num(a)%m[1]===0&&o.every(x=>num(x)%m[1]);
  if(m=q.match(/^(\d+) est-il un (multiple|diviseur) de (\d+)/))return (a==='Oui')===(m[2]==='multiple'?m[1]%m[3]===0:m[3]%m[1]===0);
  m=q.match(/nombre (\d+)▢ soit divisible par (\d+)/);const l=[];for(let i=0;i<10;i++)if((m[1]+i)%m[2]===0)l.push(i);return nums(a).join()===l.join()&&o.every(x=>nums(x).join()!==l.join());},
 communpb({q,a}){const [x,y,z]=nums(q);if(/minutes/.test(q)){let m=1;while(m%x||m%y)m++;return num(a)===m;}return /le plus possible/.test(q)?num(a)===Math.max(...divs(x).filter(d=>y%d===0)):x%z===0&&y%z===0&&num(a)===x/z;},
 fracmixte({q,a}){let m;if(m=q.match(/^(\d+)\/(\d+) = … \+ (\d+)\/(\d+)/))return near(m[1]/m[2],num(a)+m[3]/m[4])&&+m[3]<+m[4];if(m=q.match(/^(\d+) \+ (\d+)\/(\d+) = …\/(\d+)/))return m[3]===m[4]&&near(+m[1]+m[2]/m[3],num(a)/m[4]);m=q.match(/: (\d+) \+ (\d+)\/(\d+)/);return near(+m[1]+m[2]/m[3],frac(a));},
 fracdroite({f,a,o}){const x=+f.match(/<circle cx="([\d.]+)"/)[1],tk=all(f,/<line x1="([\d.]+)" y1="28"/g).map(m=>+m[1]).sort((p,q)=>p-q),u=tk[1]-tk[0],v=(x-tk[0])/u,ok=s=>Math.abs(frac(s)-v)<.004;return ok(a)&&o.every(s=>!ok(s));},
 fracsomme({q,a}){const m=q.match(/(\d+)\/(\d+) ([+−]) (\d+)\/(\d+)/),v=m[1]/m[2]+(m[3]==='+'?1:-1)*m[4]/m[5];return v>0&&near(v,frac(a));},
 fracentier({q,a}){let m=q.match(/^(\d+) × (\d+)\/(\d+) = …\/(\d+)/);if(m)return near(m[1]*m[2]/m[3],num(a)/m[4]);m=q.match(/^(\d+) × (\d+)\/(\d+)/)||(m=q.match(/faut (\d+)\/(\d+) de litre.*pour (\d+)/),[0,m[3],m[1],m[2]]);return near(m[1]*m[2]/m[3],num(a));},
 fracusuel({q,a,o}){const v=frac(q.match(/(?:à|Écris) (\d+(?:\/|,)?\d*)/)[1]);return near(frac(a),v)&&(o||[]).every(x=>!near(frac(x),v));},
 moitie({q,a}){const [n]=nums(q);return near(num(a),/moitié/.test(q)?n/2:n*2);},
 distrib({q,a}){let m=q.match(/^(\d+) × (\d+) = \((\d+) × (\d+)\) \+ \(… × (\d+)\)/);return m?m[2]===m[4]&&m[2]===m[5]&&+m[3]+num(a)===+m[1]:near(expr(q.split(' =')[0]),num(a));},
 estime({q,a,o}){const v=expr(q.match(/proche de (.*)\.$/)[1]),d=s=>Math.abs(num(s)-v);return o.every(x=>d(x)>d(a)*3);},
 divdecimal({q,a}){return near(expr(q.match(/: (.*) =/)[1]),num(a))&&/,/.test(q);},
 foisplus({q,a}){const n=nums(q);if(/de plus/.test(q))return num(a)===n[0]*n[2]&&n[1]===n[2];if(/combien de fois/.test(q))return num(a)===n[1]/n[0];if(/C'est|moins cher/.test(q))return num(a)===n[0]/n[1];return num(a)===n[0]*n[1];},
 pluspiege({q,a}){const [x,y]=nums(q);return num(a)===(/de moins/.test(q)?x+y:x-y);},
 denombre({q,a}){const n=nums(q);let c=0;if(/pulls|cantine/.test(q))c=n.reduce((p,z)=>p*z,1);else if(/chiffres/.test(q)){for(const x of n)for(const y of n)if(x!==y)c++;}else if(/tournoi/.test(q)){for(let i=0;i<n[0];i++)for(let j=i+1;j<n[0];j++)c++;}else for(let i=0;i<n[0];i++)for(let j=0;j<n[0];j++)c++;return num(a)===c;},
 lots({q,a}){const [u,k,l,n]=nums(q);let b=1e9;for(let p=0;p<50;p++)for(let s=0;s<50;s++)if(p*k+s>=n)b=Math.min(b,p*l+s*u);return num(a)===b;},
 trou({q,a}){const [l,r]=q.split('. Quel')[0].replace('…',a).split(' = ');return near(expr(l),expr(r));},
 symbole({q,a}){const v=num(a);let m;if(m=q.match(/est \(N × (\d+)\) \+ (\d+)/)){const p=q.match(/payé (\d+)/),n=q.match(/N = (\d+)/);return p?v*m[1]+ +m[2]===+p[1]:n[1]*m[1]+ +m[2]===v;}
  if(m=q.match(/★ \+ ★ \+ ● = (\d+) et ● = (\d+)/))return 2*v+ +m[2]===+m[1];if(m=q.match(/^(\d+) × ★ \+ (\d+) = (\d+)/))return m[1]*v+ +m[2]===+m[3];const n=nums(q);return n[0]*v+n[1]*n[3]===n[2];},
 progcalc({q,a,o}){const m=q.match(/ajoute (\d+) ; multiplie le résultat par (\d+) ; retire (\d+)/).slice(1).map(Number),f=x=>(x+m[0])*m[1]-m[2];if(/On obtient/.test(q))return f(num(a))===+q.match(/obtient (\d+)/)[1];const x=+q.match(/part(?:ant)? de (\d+)/)[1];return /Quel calcul/.test(q)?expr(a)===f(x)&&o.every(z=>expr(z)!==f(x)):num(a)===f(x);},
 machine({q,a}){let n=nums(q);if(/Règle/.test(q)){let [,c,x,t]=n;while(t--)x=x%2?x+c:x/2;return num(a)===x;}let [x,l]=n,c=0;while(x<l){x*=2;c++;}return num(a)===(/Combien/.test(q)?c:x);},
 suite2({q,a}){const n=nums(q.split('…')[0]);if(/toujours/.test(q)){const d=n[1]-n[0],k=+q.match(/le (\d+)e/)[1];return n[2]-n[1]===d&&n[3]-n[2]===d&&num(a)===n[0]+(k-1)*d;}
  const d=[1,2,3].map(i=>n[i]-n[i-1]),r=[];if(d[1]-d[0]===d[2]-d[1])r.push(n[3]+2*d[2]-d[1]);if((d[1]/d[0])===(d[2]/d[1]))r.push(n[3]+d[2]*d[2]/d[1]);return r.includes(num(a))&&new Set(r).size===1;},
 motif({f,q,a}){const k=+q.match(/étape (\d+) \?/)[1],x=all(f,/<text x="([\d.]+)"/g).map(m=>+m[1]),c=[0,0,0];all(f,/<rect x="([\d.]+)"/g).forEach(m=>{const d=x.map(z=>Math.abs(z-m[1]-5.5));c[d.indexOf(Math.min(...d))]++;});
  const u=c[1]-c[0],s=c[2]-c[1]-u;return num(a)===c[0]+(k-1)*u+s*(k-1)*(k-2)/2;},
 aireunit({q,a,o}){const m=q.match(/^([\d ,]+) (m²|dm²|cm²) = … (m²|dm²|cm²)/),U={'m²':1,'dm²':1e-2,'cm²':1e-4};if(m)return near(num(m[1])*U[m[2]]/U[m[3]],num(a));return a===(/ongle|timbre|carte|étiquette/.test(q)?'cm²':'m²')&&!o.includes(a);},
 airequad({f,a}){return num(a)===all(f,/<rect /g).length+all(f,/<polygon /g).length/2;},
 airecomp({f,q,a}){const S={'#93c5fd':[],'#86efac':[]};all(f,/<rect x="([\d.]+)" y="([\d.]+)" width="22" height="22" fill="(#\w+)"/g).forEach(m=>S[m[3]].push([m[1]/22,m[2]/22]));const [A,B]=Object.values(S);
  const P=c=>{let p=4*c.length;c.forEach((u,i)=>c.slice(i+1).forEach(v=>{if(Math.abs(u[0]-v[0])+Math.abs(u[1]-v[1])<1.01)p-=2;}));return p;},per=/périmètre/.test(q),x=per?P(A):A.length,y=per?P(B):B.length;
  return A.length&&B.length&&(per?A.length===B.length&&nums(q)[0]===A.length:true)&&a===(x>y?'La figure A':y>x?'La figure B':per?'Elles ont le même périmètre':'Elles ont la même aire');},
 airel({f,q,a}){if(!f){const n=nums(q);return /rectangle/.test(q)?n[0]/n[1]===num(a):(n[0]/4)**2===num(a);}
  const L=all(f,/>(\d+) cm</g).map(m=>+m[1]),p=f.match(/points="([^"]*)"/)[1].split(' ').map(z=>z.split(',').map(Number));let A=0,Q=0;p.forEach((z,i)=>{const n=p[(i+1)%p.length];A+=z[0]*n[1]-z[1]*n[0];Q+=Math.abs(z[0]-n[0])+Math.abs(z[1]-n[1]);});
  const u=(p[4][0]-p[5][0])/L[2],per=/périmètre/.test(q),v=per?Q/u:Math.abs(A)/2/u/u;return Math.abs(v-num(a))<.5&&L.length===6&&(!per||L.reduce((s,z)=>s+z,0)===num(a));},
 anglecomp({f,q,a}){const l=all(f,/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/g).map(m=>m.slice(1,5).map(Number)),g=[];for(let i=0;i<l.length;i+=2){const d=k=>Math.atan2(l[k][1]-l[k][3],l[k][2]-l[k][0])*180/Math.PI;let z=d(i+1)-d(i);if(z<0)z+=360;g.push(z);}
  if(g.length===1)return a===(Math.abs(g[0]-90)<2?'un angle droit':g[0]<80?'un angle aigu':g[0]>100?'un angle obtus':'?');const s=g.slice().sort((x,y)=>x-y);if(s.some((z,i)=>i&&z-s[i-1]<14))return false;return a==="L'angle "+(g.indexOf(/petit/.test(q)?s[0]:s[2])+1);},
 angledeg({q,a}){const n=nums(q),v=num(a);if(/est…/.test(q))return a===(n[0]<90?'aigu':n[0]===90?'droit':'obtus');if(/deux tiers/.test(q))return v===60;if(/tiers/.test(q))return v===30;if(/moitié d'un/.test(q))return v===45;if(/côte à côte/.test(q))return v===n[0]+n[1];if(/plie/.test(q))return v===n[0]/2;if(/double/.test(q))return v===n[0]*2;if(/triple/.test(q))return v===n[0]*3;return v===90-n[0];},
 hms({q,a,o}){if(/chansons/.test(q)){const [x,y]=q.match(/durent (.*) et (.*)\./).slice(1);return sec(a)===sec(x)+sec(y)&&o.every(z=>sec(z)!==sec(a));}if(/course/.test(q)){const [x,y]=q.match(/à (.*) et se termine à (.*)\. Comb/).slice(1);return sec(a)===sec(y)-sec(x)&&o.every(z=>sec(z)!==sec(a));}
  if(/aussi/.test(q))return sec(a)===nums(q)[0]&&o.every(z=>sec(z)!==sec(a));if(/demi-heure/.test(q))return num(a)===1800;if(/trois quarts/.test(q))return num(a)===2700;if(/quart/.test(q))return num(a)===900;return num(a)===sec(q.replace(/… s$/,''));},
 horloge({f,a,o}){const l=all(f,/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="(#\w+)" stroke-width="([\d.]+)"/g).map(m=>m.slice(1).map((z,i)=>i===4?z:+z)),h=l.slice(-3),an=z=>(Math.atan2(z[2]-z[0],z[1]-z[3])*180/Math.PI+360)%360,len=z=>Math.hypot(z[2]-z[0],z[3]-z[1]);
  const S=h.find(z=>z[4]==='#dc2626'),[A,B]=h.filter(z=>z!==S).sort((x,y)=>len(x)-len(y)),s=Math.round(an(S)/6)%60,m=Math.floor(an(B)/6+.05)%60,H=Math.floor(an(A)/30+.02)%12||12;return a===`${H} h ${m} min ${s} s`&&!o.includes(a);},
 polygone({f,a}){const p=f.match(/points="([^"]*)"/)[1].split(' ').map(z=>z.split(',').map(Number)),n=p.length,v=p.map((z,i)=>[p[(i+1)%n][0]-z[0],p[(i+1)%n][1]-z[1]]),L=v.map(z=>Math.hypot(...z)),eq=(x,y)=>Math.abs(x-y)<1.5,cs=(i,j)=>(v[i][0]*v[j][0]+v[i][1]*v[j][1])/L[i]/L[j],R=v.map((_,i)=>Math.abs(cs(i,(i+1)%n))<.02),par=(i,j)=>Math.abs(Math.abs(cs(i,j))-1)<.002,E=L.every(x=>eq(x,L[0])),r=R.filter(Boolean).length;
  let w;if(n===3)w=r?'un triangle rectangle':E?'un triangle équilatéral':L.some((x,i)=>eq(x,L[(i+1)%3]))?'un triangle isocèle':'un triangle quelconque';
  else if(n===4){const a1=par(0,2),a2=par(1,3);w=r===4?(E?'un carré':'un rectangle'):E?'un losange':a1&&a2?'un parallélogramme':a1||a2?(r===2?'un trapèze rectangle':'un trapèze'):'un quadrilatère';}else w={5:'un pentagone',6:'un hexagone',8:'un octogone'}[n];
  return a===w||a.startsWith(w+' ')||(r===1&&n===3&&a.startsWith('un triangle rectangle'));},
 cercle({q,a}){const n=nums(q);if(/diamètre \?/.test(q))return num(a)===2*n[0];if(/rayon \?/.test(q))return num(a)===n[0]/2;if(/OM/.test(q))return num(a)===n[0];return a.startsWith(n[1]<n[0]?"à l'intérieur":n[1]>n[0]?"à l'extérieur":'sur');},
 perpar({f,q,a,o}){const l=all(f,/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="(#(?!cbd5e1)\w+)"/g).map(m=>({c:m[5],v:[m[3]-m[1],m[4]-m[2]]})),D={};all(f,/<text[^>]*fill="(#\w+)"[^>]*>\((d\d)\)</g).forEach(m=>D[m[2]]=l.find(z=>z.c===m[1]).v);
  const c=(x,y)=>Math.abs(x[0]*y[0]+x[1]*y[1])/Math.hypot(...x)/Math.hypot(...y),id=s=>s.match(/d\d/g);if(Object.keys(D).length!==4)return false;
  if(/parallèles/.test(q)){const ok=s=>c(...id(s).map(z=>D[z]))>.9995;return ok(a)&&o.every(s=>!ok(s));}const r=D[id(q)[0]],ok=s=>c(r,D[id(s)[0]])<.01;return ok(a)&&Object.keys(D).filter(k=>ok(k)).length===1;},
 symetrie({f,a}){const l=all(f,/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="#dc2626"/g)[0].slice(1,5).map(Number),c=all(f,/<circle cx="([\d.]+)" cy="([\d.]+)"/g).map(m=>[+m[1],+m[2]]),n=all(f,/<text[^>]*>([A-D])</g).map(m=>m[1]),P=Object.fromEntries(n.map((z,i)=>[z,c[i]])),d=[l[2]-l[0],l[3]-l[1]],k=((P.A[0]-l[0])*d[0]+(P.A[1]-l[1])*d[1])/(d[0]**2+d[1]**2),s=[2*(l[0]+k*d[0])-P.A[0],2*(l[1]+k*d[1])-P.A[1]],ok=z=>Math.hypot(P[z][0]-s[0],P[z][1]-s[1])<1;
  return ok(a.slice(-1))&&['B','C','D'].filter(ok).length===1;},
 patron({f,a}){const c=all(f,/<rect x="([\d.]+)" y="([\d.]+)"/g).map(m=>[(m[1]-6)/30,(m[2]-6)/30]),F=fold(c);return !F.includes(null)&&a===(c.length<6?'Non, il manque une face':new Set(F).size===6?"Oui, c'est un patron de cube":'Non, deux faces se recouvriraient');},
 faceopp({f,q,a}){const c=all(f,/<rect x="([\d.]+)" y="([\d.]+)"/g).map(m=>[(m[1]-6)/30,(m[2]-6)/30]),n=all(f,/<text[^>]*>([A-F])</g).map(m=>m[1]),F=fold(c),i=n.indexOf(q.match(/face ([A-F]) \?/)[1]);return new Set(F).size===6&&a==='La face '+n[F.indexOf(F[i]^1)];},
 solide({f,q,a}){if(f){const k=fig(f).slice(7),m=k.match(/^boite(\d+)x(\d+)/);return a===(m?(m[1]===m[2]?'un cube':'un pavé'):{pyramide:'une pyramide à base carrée',prisme:'un prisme droit à base triangulaire',cylindre:'un cylindre',cone:'un cône',boule:'une boule'}[k]);}
  const s=/cube|pavé/.test(q)?[6,8,12]:/pyramide/.test(q)?[5,5,8]:[5,6,9];return num(a)===s[/faces/.test(q)?0:/sommets/.test(q)?1:2]&&s[0]+s[1]-s[2]===2;},
 cubes({f,q,a}){const g=fig(f).slice(6).split('/').map(r=>[...r].map(Number)),t=g.flat().reduce((s,z)=>s+z,0);if(all(f,/<polygon /g).length!==3*t)return false;
  // le haut de chaque pile doit être visible : jamais plus haut devant que derrière
  if(g.some((r,y)=>r.some((z,x)=>(x&&z>r[x-1])||(y&&z>g[y-1][x]))))return false;
  const m=q.match(/(\d+) cubes de long, (\d+) de large et (\d+) de haut/);return m?m[1]*m[2]*m[3]-t===num(a)&&num(a)>0&&+m[3]===Math.max(...g.flat())&&g.length*g[0].length===m[1]*m[2]:num(a)===t;},
 robot({f,q,a,o}){let [s,m]=fig(f).slice(6).split(';'),[x,y,d]=s.split('.').map(Number);const M=Object.fromEntries(m.split(' ').map(z=>{const [n,...p]=z.split('.');return [n,p.join()];}));q.split(' : ')[1].split('. Sur')[0].split(' ; ').forEach(c=>{const k=c.match(/avance de (\d)/);if(k){if(d===0)y-=+k[1];if(d===1)x+=+k[1];if(d===2)y+=+k[1];if(d===3)x-=+k[1];}else d=(d+(/droite/.test(c)?1:3))%4;if(x<0||y<0||x>5||y>5)x=NaN;});
  return M[a.slice(-1)]===x+','+y&&o.every(z=>M[z.slice(-1)]!==x+','+y);},
 camembert({f,q,a,o}){const v=fig(f).slice(10).split(',').map(Number),n=all(f,/>[A-E] : ([^<]+)</g).map(m=>m[1]),t=nums(q)[0],w=(q.match(/activité « (.*?) »/)||[])[1];if(v.reduce((s,z)=>s+z,0)!==t||v.some(z=>z*8%t)||n.length!==v.length)return false;
  if(/plus choisie/.test(q))return v.filter(z=>z===Math.max(...v)).length===1&&a===n[v.indexOf(Math.max(...v))];const z=v[n.indexOf(w)];return /fraction/.test(q)?near(frac(a),z/t)&&o.every(s=>!near(frac(s),z/t)):num(a)===z;},
 courbe:chart,barres:chart,
 chances({q,a,o}){const p=s=>{const m=s.match(/(\d+) chances? sur (\d+)/);return m?m[1]/m[2]:NaN;};let v,m;
  if(m=q.match(/Sac A : (\d+) billes? rouges? sur (\d+) billes. Sac B : (\d+) billes? rouges? sur (\d+)/)){const x=m[1]/m[2],y=m[3]/m[4];return a===(near(x,y)?'Autant de chances dans les deux sacs':x>y?'Le sac A':'Le sac B');}
  if(/roue/.test(q)){const n=nums(q);v=n[1]/n[0];}
  else if(/Dans un sac/.test(q)){const b=Object.fromEntries(all(q.split('. On tire')[0],/(\d+) billes? (\p{L}+?)s?(?=[ ,.]|$)/gu).map(x=>[x[2],+x[1]])),c=q.match(/bille (\p{L}+) \?$/u)[1];v=b[c]/Object.values(b).reduce((s,z)=>s+z,0);}
  else{const n=nums(q.split('faces.')[1])[0],ok={pair:x=>x%2===0,impair:x=>x%2,petit:x=>x<n,grand:x=>x>n,trois:x=>x%3===0};const f=/impair/.test(q)?ok.impair:/pair/.test(q)?ok.pair:/plus petit/.test(q)?ok.petit:/plus grand/.test(q)?ok.grand:/multiple de/.test(q)?x=>x%n===0:x=>x===n;v=[1,2,3,4,5,6].filter(f).length/6;}
  return near(p(a),v)&&o.every(s=>!near(p(s),v));},
 deuxetapes({q,a,o}){const p=s=>{const m=s.match(/^(\d+) chances? sur (\d+)$/);return m?m[1]/m[2]:NaN;},n=nums(q);let v;
  if(/pièce, puis/.test(q))return num(a)===2*n[0];
  if(/Combien d'issues donnent/.test(q))return num(a)===dice((x,y)=>x+y===n[1]);
  if(/tomber \d+ fois de suite/.test(q))v=1/2;else if(/pas sorti/.test(q))v=1/6;else if(/pull/.test(q))v=1/(n[0]*n[1]);
  else if(/deux fois une pièce/.test(q)){const l=['pp','pf','fp','ff'];v=l.filter(/au moins/.test(q)?z=>z.includes('p'):/une fois pile et/.test(q)?z=>z==='pf'||z==='fp':/deux fois face/.test(q)?z=>z==='ff':z=>z==='pp').length/4;}
  else{const k=n[n.length-1];v=dice(/petite que/.test(q)?(x,y)=>x+y<k:/somme égale/.test(q)?(x,y)=>x+y===k:/pairs/.test(q)?(x,y)=>x%2===0&&y%2===0:/double/.test(q)?(x,y)=>x===y:/au moins/.test(q)?(x,y)=>x===k||y===k:()=>{throw Error('cas inconnu')})/36;}
  return near(p(a),v)&&o.every(s=>!near(p(s),v));},
 lineaire({q,a}){const n=nums(q);return Math.abs(n[1]/n[0]*n[n.length-1]-num(a))<1e-6&&(n.length===3||(near(n[3]/n[2],n[1]/n[0])&&n[4]===n[0]+n[2]));}
};
function chart({f,q,a,o}){const bars=/^barres/.test(fig(f)),lab=all(f,/text-anchor="middle"[^>]*>([^<]+)</g).map(m=>m[1]),ax=all(f,/y="([\d.]+)" font-size="12" text-anchor="end"[^>]*>(\d+)</g).map(m=>[m[1]-4,+m[2]]),y=(bars?all(f,/<rect x="[\d.]+" y="([\d.]+)"/g):all(f,/<circle cx="[\d.]+" cy="([\d.]+)"/g)).map(m=>+m[1]),k=(ax[1][1]-ax[0][1])/(ax[1][0]-ax[0][0]),V=Object.fromEntries(lab.map((z,i)=>[z,(y[i]-ax[0][0])*k])),w=all(q,/« ([^»]+) »/g).map(m=>V[m[1]]),ok=v=>Math.abs(v-num(a))<.8;
 if(/plus (grande|haute)/.test(q))return Object.keys(V).every(z=>z===a||V[z]<V[a]-1)&&o.every(z=>z in V);return /écart/.test(q)?ok(Math.abs(w[0]-w[1])):/en tout/.test(q)?ok(w[0]+w[1]):ok(w[0]);}
['decmental','dizaines','div48','fois5','parenth'].forEach(g=>T[g]=({q,a})=>near(expr(q.split(' =')[0]),num(a)));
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
