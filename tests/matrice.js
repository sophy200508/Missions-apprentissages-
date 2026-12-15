// Génère docs/MATRICE_TESTS_V142.md à partir de tests/resultats/*.json
const fs=require('fs'),path=require('path');
const R=f=>JSON.parse(fs.readFileSync(path.join(__dirname,'resultats',f),'utf8'));
const LV=["CP","CE1","CE2","CM1","CM2","6e","5e","4e","3e"];
const esc=s=>String(s??'').replace(/\|/g,'¦').replace(/\n/g,' ').replace(/</g,'&lt;');
let md='# Matrice de tests — Mission École V142\n\n';
md+='Tests exécutés dans Chromium (Playwright, sans écran) sur `index.html`, à partir d\'un stockage vide ou de données préparées. Chaque ligne correspond à une action réellement déclenchée dans la page (clic, sélection, saisie), avec relevé des erreurs console.\n\n';
md+='Légende : **PASS** = action exécutée, effet constaté, aucune erreur · **PASS\\*** = action exécutée sans erreur mais sans changement visible parce que la valeur était déjà celle demandée (l\'effet réel est vérifié par un test ciblé des sections 1 et 2) · **FAIL** = erreur ou effet attendu absent · **NON TESTÉ** = non exécuté · **—** = bouton absent pour ce niveau, ou déjà testé par un autre chemin pour ce niveau.\n\n';
const tot={PASS:0,'PASS*':0,FAIL:0,'NON TESTÉ':0};
const cnt=s=>{tot[s]=(tot[s]||0)+1;return s==='PASS'?'PASS':s==='PASS*'?'PASS\\*':'**'+s+'**';};
// 1 & 2
for(const [f,title] of [['res_profiles.json','1. Profils enfants : création, ouverture, niveau, suppression, séparation des données, données existantes'],['res_parent.json','2. Espace parent, carnet de travaux, sauvegardes et restaurations']]){
 md+='## '+title+'\n\n| Action testée | Résultat | Observation |\n|---|---|---|\n';
 R(f).forEach(r=>{md+='| '+esc(r.name)+' | '+cnt(r.ok?'PASS':'FAIL')+' | '+esc((r.note||'').slice(0,110))+' |\n';});md+='\n';
}
// 3 sidebar
const sb=R('res_sidebar.json');
md+='## 3. Colonne latérale : « Ta salle de classe », « Défis de révision », « Ateliers spéciaux », Mission du jour, Parents\n\nUn enfant du niveau indiqué est l\'enfant actif. Colonnes « famille » : clic depuis l\'écran des espaces enfants (la colonne y est visible pour tous les niveaux). Colonne « CM2 espace » : clic depuis l\'espace de l\'enfant (la colonne n\'y est affichée que pour le CM2). ⚠ = refus explicite voulu par l\'application (« réservé au profil CM2 »).\n\n';
const keyS=r=>/selectSubject|show(CP|CE1|CE2|CM1|SixE|Cycle4)Path|showLearnerHome/.test(r.code)&&!/runAppAction/.test(r.code)?(r.level==='CM2'?r.label:'Parcours du niveau (bouton unique)'):r.label;
const rowsS=[];sb.forEach(r=>{const k=keyS(r);if(!rowsS.includes(k))rowsS.push(k);});
md+='| Bouton | '+LV.map(l=>l+' famille').join(' | ')+' | CM2 espace |\n|---|'+LV.map(()=>'---').join('|')+'|---|\n';
rowsS.forEach(k=>{md+='| '+esc(k)+' | '+LV.map(l=>{const r=sb.find(x=>x.level===l&&x.ctx==='famille'&&keyS(x)===k);return r?cnt(r.status)+(/refus explicite/.test(r.note)?' ⚠':''):'—';}).join(' | ')+' | '+(()=>{const r=sb.find(x=>x.level==='CM2'&&x.ctx==='espace'&&keyS(x)===k);return r?cnt(r.status):'—';})()+' |\n';});md+='\n';
// 4 lessons
md+='## 4. Leçons : ouverture, clic sur chaque réponse, validation, enregistrement\n\nToutes les leçons de chaque niveau sont ouvertes une à une ; les réponses sont cliquées dans la page, la mission est validée, puis on vérifie l\'enregistrement dans le profil de l\'enfant et l\'absence de changement dans l\'autre profil.\n\n| Niveau | Leçons testées | Enregistrées | Autre profil intact | Résultat |\n|---|---|---|---|---|\n';
R('res_lessons.json').forEach(r=>{md+='| '+r.level+' | '+r.n+' | '+r.storedDone+' | '+(r.otherXp===0&&r.otherDone===0?'oui':'NON')+' | '+cnt(r.ok?'PASS':'FAIL')+' |\n';});md+='\n';
// 5 monkey
const mk=[...R('res_monkey_CM2.json'),...R('res_monkey_CP_CE1_CE2_CM1_6e_5e_4e_3e.json')];
md+='## 5. Parcours approfondis : enchaînements de clics à l\'intérieur de chaque outil\n\nPour chaque bouton d\'entrée, l\'outil est ouvert puis des clics réels sont enchaînés sur ses propres boutons, listes et champs (210 clics par outil en CM2, 100 pour les autres niveaux ; séquences reproductibles). Toute erreur console ou message d\'erreur fait échouer la ligne.\n\n';
const keyM=r=>/selectSubject/.test(r.code)?'Matière : '+r.label.replace(/ ★.*$/,''):r.label;
const rowsM=[];mk.forEach(r=>{const k=keyM(r);if(!rowsM.includes(k))rowsM.push(k);});
md+='| Outil | '+LV.join(' | ')+' |\n|---|'+LV.map(()=>'---').join('|')+'|\n';
rowsM.forEach(k=>{md+='| '+esc(k)+' | '+LV.map(l=>{const r=mk.find(x=>x.level===l&&keyM(x)===k);return r?cnt(r.status):'—';}).join(' | ')+' |\n';});md+='\n';
// 6 crawl
md+='## 6. Exploration systématique des écrans (robot de clics)\n\nDepuis l\'écran des espaces enfants, le robot clique chaque bouton, puis chaque bouton de l\'écran obtenu, jusqu\'à trois niveaux de profondeur (page rechargée avant chaque action, données identiques au départ). Une même action répétée pour plusieurs éléments (par exemple « ouvrir la leçon n° … ») est testée une fois ici ; la section 4 couvre toutes les leçons.\n\n';
const norm=s=>s.replace(/child-[0-9-]+/g,'ID').replace(/'p\d:[a-z]+:\d+'/g,'PLAN').replace(/\d+/g,'N');
const normPath=s=>s.replace(/ \d+\/\d+/g,'').replace(/\d+/g,'N').replace(/Cible|Autre/g,'…');
const cr={};const order=[];
LV.forEach(l=>R('res_'+l+'.json').forEach(r=>{
 let code=norm(r.code);
 code=code.replace(/show(CP|CEN|CMN|SixE)Path\(\)|showCycleNPath\('Ne'\)/g,'show‹Niveau›Path()').replace(/(open|answer|finish)(CP|CEN|CMN|SixE|CycleN)(Lesson|Question)\(('Ne',)?/g,'$1‹Niveau›$3(').replace(/window\.(cp|ceN|cmN|sixe)SelectedPeriod=N;|window\['cycleNPeriod_'\+ 'Ne'\]=N;/g,'période=N;');
 const parts=r.path.split(' › ');const parent=normPath(parts.slice(0,-1).join(' › ')).replace(/(🌱|🌿|🌳|🌲|🚀|🎓)? ?Continuer le parcours \S+/g,'Continuer le parcours').replace(/Parcours (CP|CEN|CMN|Ne)\b/g,'Parcours du niveau');
 const k=r.zone+'|'+parent+'|'+code;
 if(!cr[k]){cr[k]={zone:r.zone,parent,label:normPath(r.label||''),code,by:{}};order.push(k);}
 const st=r.status==='SANS EFFET'?'PASS*':(r.status==='BLOQUÉ'?'FAIL':r.status);
 if(!cr[k].by[l]||st==='FAIL')cr[k].by[l]=st;}));
const zones={main:'Zone centrale (espace famille, espace enfant, espace parent)',aside:'Colonne latérale',header:'En-tête',daily:'Mission du jour'};
for(const z of ['main','aside','daily','header']){
 const ks=order.filter(k=>cr[k].zone===z);if(!ks.length)continue;
 md+='### '+zones[z]+'\n\n| Chemin | Bouton / action | '+LV.join(' | ')+' |\n|---|---|'+LV.map(()=>'---').join('|')+'|\n';
 ks.forEach(k=>{const c=cr[k];md+='| '+esc(c.parent||'(écran d\'accueil)')+' | '+esc(c.label.slice(0,45))+' `'+esc(c.code.slice(0,60))+'` | '+LV.map(l=>c.by[l]?cnt(c.by[l]):'—').join(' | ')+' |\n';});md+='\n';
}
md+='## 7. Non testé\n\n| Élément | Statut | Raison |\n|---|---|---|\n';
[['Site publié sur GitHub Pages (après déploiement)','le robot n\'a pas accès à l\'adresse publique depuis son environnement ; les tests portent sur le même fichier `index.html` ouvert localement'],
 ['Safari (iPhone, iPad, Mac), Firefox, tablettes Android','seul Chromium a été exécuté'],
 ['Navigateur avec des données réelles de la famille','aucune sauvegarde réelle fournie ; testé avec des données reconstituées (ancien format, profils incomplets, sauvegarde illisible)'],
 ['Impression du dossier annuel (boîte d\'impression du navigateur)','la fenêtre du dossier s\'ouvre et son contenu est vérifié, l\'impression elle-même non'],
 ['Pièces jointes image et PDF du carnet de travaux','seule une pièce jointe texte a été testée'],
 ['Écrans au-delà de trois clics de profondeur dans l\'espace parent','couverts seulement par les parcours approfondis de la section 5 pour les défis et ateliers'],
 ['Stockage plein ou bloqué (navigation privée stricte)','non simulé']].forEach(x=>{tot['NON TESTÉ']++;md+='| '+x[0]+' | **NON TESTÉ** | '+x[1]+' |\n';});
md='# Matrice de tests — Mission École V142\n\n**Bilan : '+tot.PASS+' PASS · '+tot['PASS*']+' PASS\\* · '+tot.FAIL+' FAIL · '+tot['NON TESTÉ']+' NON TESTÉ**\n\n'+md.split('\n').slice(2).join('\n');
fs.mkdirSync(path.join(__dirname,'..','docs'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'..','docs','MATRICE_TESTS_V142.md'),md);
console.log(JSON.stringify(tot),'lignes:',md.split('\n').length);
