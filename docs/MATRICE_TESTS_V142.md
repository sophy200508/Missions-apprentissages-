# Matrice de tests — Mission École V142

**Bilan : 2271 PASS · 69 PASS\* · 0 FAIL · 7 NON TESTÉ**

Tests exécutés dans Chromium (Playwright, sans écran) sur `index.html`, à partir d'un stockage vide ou de données préparées. Chaque ligne correspond à une action réellement déclenchée dans la page (clic, sélection, saisie), avec relevé des erreurs console.

Légende : **PASS** = action exécutée, effet constaté, aucune erreur · **PASS\*** = action exécutée sans erreur mais sans changement visible parce que la valeur était déjà celle demandée (l'effet réel est vérifié par un test ciblé des sections 1 et 2) · **FAIL** = erreur ou effet attendu absent · **NON TESTÉ** = non exécuté · **—** = bouton absent pour ce niveau, ou déjà testé par un autre chemin pour ce niveau.

## 1. Profils enfants : création, ouverture, niveau, suppression, séparation des données, données existantes

| Action testée | Résultat | Observation |
|---|---|---|
| Chargement initial sans erreur | PASS |  |
| Créer un enfant CP | PASS |  |
| Créer un enfant CE1 | PASS |  |
| Créer un enfant CE2 | PASS |  |
| Créer un enfant CM1 | PASS |  |
| Créer un enfant CM2 | PASS |  |
| Créer un enfant 6e | PASS |  |
| Créer un enfant 5e | PASS |  |
| Limite de 8 profils signalée | PASS | alert: La limite de 8 profils est atteinte. |
| Profils conservés après rechargement | PASS | n=8  |
| Ouvrir son espace CP | PASS |  |
| Continuer le parcours CP | PASS | CYCLE 2 • COURS PRÉPARATOIRE 🌱 Mon parcours CP  E-CP · 0/95 |
| Ouvrir son espace CE1 | PASS |  |
| Continuer le parcours CE1 | PASS | PARCOURS CE1 • 17 SÉQUENCES INITIALES 🌿 Mon parcours CE1  0 |
| Ouvrir son espace CE2 | PASS |  |
| Continuer le parcours CE2 | PASS | PARCOURS CE2 • SÉQUENCES PROGRESSIVES 🌳 Mon parcours CE2  0 |
| Ouvrir son espace CM1 | PASS |  |
| Continuer le parcours CM1 | PASS | PARCOURS CM1 • 84 SÉQUENCES 🌲 Mon parcours CM1  0/84 séquen |
| Ouvrir son espace CM2 | PASS |  |
| Continuer le parcours CM2 | PASS | MATIÈRE SÉLECTIONNÉE 📖 Français 50 missions pour progresser |
| Ouvrir son espace 6e | PASS |  |
| Continuer le parcours 6e | PASS | PARCOURS 6E • 35 SÉQUENCES 🎓 Mon parcours 6e  0/35 séquence |
| Ouvrir son espace 5e | PASS |  |
| Continuer le parcours 5e | PASS | PARCOURS 5E • 40 SÉQUENCES DE DÉMARRAGE 🎓 Mon parcours 5e   |
| Changer le niveau E-CP → 5e | PASS | 5e  |
| Ouvrir son espace 5e (après changement) | PASS |  |
| Continuer le parcours 5e | PASS | PARCOURS 5E • 40 SÉQUENCES DE DÉMARRAGE 🎓 Mon parcours 5e   |
| Changer le niveau E-CE1 → 4e | PASS | 4e  |
| Ouvrir son espace 4e (après changement) | PASS |  |
| Continuer le parcours 4e | PASS | PARCOURS 4E • 40 SÉQUENCES DE DÉMARRAGE 🎓 Mon parcours 4e   |
| Changer le niveau E-CE2 → 3e | PASS | 3e  |
| Ouvrir son espace 3e (après changement) | PASS |  |
| Continuer le parcours 3e | PASS | PARCOURS 3E • 40 SÉQUENCES DE DÉMARRAGE 🎓 Mon parcours 3e   |
| Leçon CM2 terminée et enregistrée | PASS | completed=1  |
| Isolation : seule la fiche de E-CM2 a changé | PASS | modifiés: E-CM2 |
| Isolation : seule la fiche de E-CM1 a changé | PASS | modifiés: E-CM1 |
| Progression conservée après rechargement | PASS |  |
| Rechargement sans modification des données | PASS |  |
| Suppression refusée si mauvais prénom | PASS | prompt: Pour supprimer définitivement l'espace de E-CP, saisis exactement son prénom :;alert: Le prénom ne cor |
| Suppression annulée à la confirmation | PASS |  |
| Supprimer un enfant non actif | PASS |  |
| Supprimer l'enfant actif (E-CM1) | PASS |  |
| Suppressions conservées après rechargement | PASS | n=6 |
| Créer un enfant 4e | PASS |  |
| Ouvrir son espace 4e | PASS |  |
| Continuer le parcours 4e | PASS | PARCOURS 4E • 40 SÉQUENCES DE DÉMARRAGE 🎓 Mon parcours 4e   |
| Créer un enfant 3e | PASS |  |
| Ouvrir son espace 3e | PASS |  |
| Continuer le parcours 3e | PASS | PARCOURS 3E • 40 SÉQUENCES DE DÉMARRAGE 🎓 Mon parcours 3e   |
| Ancienne sauvegarde seule : reprise sans perte | PASS | {"name":"Léa","xp":120,"c":2,"d":"texte","raw":"{\"xp\":120,\"completed\":[\"fr:0\",\"math:1\"],\"best\":{},\" |
| Profils d'une ancienne version : ouverture des 3 espaces sans perte | PASS |  Tom:CE1:45,Lou:CP:10,Max:3e:0 |
| Sauvegarde illisible : non écrasée au chargement | PASS | ["{corrompu","{corrompu"] |
| Bouton Parents | PASS |  |

## 2. Espace parent, carnet de travaux, sauvegardes et restaurations

| Action testée | Résultat | Observation |
|---|---|---|
| Préparation : 3 enfants avec chacun une leçon validée | PASS |  |
| Ouvrir l'espace parent | PASS |  |
| Changer de profil (liste parent) → Bob | PASS |  |
| Renommer l'enfant actif | PASS | Mon enfant,Ana,Robert,Cléo |
| Réinitialiser la progression (enfant actif seulement) | PASS |  |
| Réinitialiser : le niveau scolaire de l'enfant est conservé | PASS | niveau après réinitialisation = CP |
| Pilotage annuel : état et note enregistrés | PASS | {"status":"doing","updatedAt":"2026-12-15T10:22:30.915Z","note":"note test"} |
| Générer le dossier annuel imprimable | PASS | Généré le 15/12/2026 avec Mission CM2 • Dossier personnel de suivi  |
| Carnet de travaux : ajouter un travail avec pièce jointe | PASS | [["Mon enfant",0],["Ana",1],["Robert",0],["Cléo",0]]confirm: Effacer toute la progression de l’enfant actif su |
| Carnet de travaux : télécharger la pièce jointe | PASS | preuve.txt |
| Carnet de travaux : supprimer un travail | PASS | restants=0  |
| Sauvegarde individuelle : exporter puis réimporter (enfant actif seulement) | PASS | alert: Sauvegarde importée.  |
| Sauvegarder tous les enfants (fichier téléchargé) | PASS | profils: Mon enfant,Ana,Robert,Cléo |
| Supprimer Robert avant restauration | PASS |  |
| Restaurer une sauvegarde familiale (données identiques) | PASS | alert: Sauvegarde familiale restaurée : 4 profil(s).  |
| Fichier de restauration invalide : profils conservés | PASS | alert: Fichier familial invalide ou incompatible. Les profils actuels ont été conservés. |
| Bilan familial → Ouvrir cet espace (Cléo) | PASS |  |
| Fiche famille : enregistrer le prénom de l'enfant actif | PASS | Mon enfant,Ana,Robert,Chloé |
| Supprimer tous les enfants puis recharger : pas de réapparition | PASS | après rechargement: Mon enfant xp=0 leçons=0  |
| Recréer un enfant après suppression totale | PASS |  |

## 3. Colonne latérale : « Ta salle de classe », « Défis de révision », « Ateliers spéciaux », Mission du jour, Parents

Un enfant du niveau indiqué est l'enfant actif. Colonnes « famille » : clic depuis l'écran des espaces enfants (la colonne y est visible pour tous les niveaux). Colonne « CM2 espace » : clic depuis l'espace de l'enfant (la colonne n'y est affichée que pour le CM2). ⚠ = refus explicite voulu par l'application (« réservé au profil CM2 »).

| Bouton | CP famille | CE1 famille | CE2 famille | CM1 famille | CM2 famille | 6e famille | 5e famille | 4e famille | 3e famille | CM2 espace |
|---|---|---|---|---|---|---|---|---|---|---|
| Parcours du niveau (bouton unique) | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS | — |
| ⚡ Défi multi-matières | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🧮 Salle de calcul | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🧠 Atelier autonomie : rédaction & problèmes | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🧩 Problèmes à étapes | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🧠 Défis de raisonnement mathématique | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🧭 Diagnostic CM2 | PASS ⚠ | PASS ⚠ | PASS ⚠ | PASS ⚠ | PASS | PASS ⚠ | PASS ⚠ | PASS ⚠ | PASS ⚠ | PASS |
| 🎒 Mission Collège | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 📊 Compétences & progrès | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🗣️ Expliquer pour apprendre | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| ✍️ Atelier réponses libres | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 📝 Examen blanc CM2 | PASS ⚠ | PASS ⚠ | PASS ⚠ | PASS ⚠ | PASS | PASS ⚠ | PASS ⚠ | PASS ⚠ | PASS ⚠ | PASS |
| 🎯 Bilan de compétences CM2 | PASS ⚠ | PASS ⚠ | PASS ⚠ | PASS ⚠ | PASS | PASS ⚠ | PASS ⚠ | PASS ⚠ | PASS ⚠ | PASS |
| 🧭 Parcours adaptatif | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🗓️ Révisions espacées | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 📅 Bilan & recommandations | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🪐 Carte de la galaxie | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🏆 Salle des trophées | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🎒 Parcours Mission 6e | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| ✍️ Dictées | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 📝 Rédaction | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 📚 Lecture & compréhension | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🎓 Bilans trimestriels | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🧠 Révisions ciblées | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 📅 Planning 5 jours | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Commencer ma séance → | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 👨‍👩‍👧 Parents | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 📖 Français ★ | — | — | — | — | PASS | — | — | — | — | PASS |
| ➗ Mathématiques ★ | — | — | — | — | PASS | — | — | — | — | PASS |
| 🏛️ Histoire ★ | — | — | — | — | PASS | — | — | — | — | PASS |
| 🌍 Géographie ★ | — | — | — | — | PASS | — | — | — | — | PASS |
| 🔬 Sciences & technologie ★ | — | — | — | — | PASS | — | — | — | — | PASS |
| 🇬🇧 Anglais ★ | — | — | — | — | PASS | — | — | — | — | PASS |
| 🤝 EMC & citoyenneté ★ | — | — | — | — | PASS | — | — | — | — | PASS |
| 🎨 Arts plastiques ★ | — | — | — | — | PASS | — | — | — | — | PASS |
| 🎵 Éducation musicale ★ | — | — | — | — | PASS | — | — | — | — | PASS |
| ⚽ EPS & sport ★ | — | — | — | — | PASS | — | — | — | — | PASS |
| 💛 Vie affective & relationnelle ★ | — | — | — | — | PASS | — | — | — | — | PASS |

## 4. Leçons : ouverture, clic sur chaque réponse, validation, enregistrement

Toutes les leçons de chaque niveau sont ouvertes une à une ; les réponses sont cliquées dans la page, la mission est validée, puis on vérifie l'enregistrement dans le profil de l'enfant et l'absence de changement dans l'autre profil.

| Niveau | Leçons testées | Enregistrées | Autre profil intact | Résultat |
|---|---|---|---|---|
| CP | 95 | 95 | oui | PASS |
| CE1 | 26 | 26 | oui | PASS |
| CE2 | 43 | 43 | oui | PASS |
| CM1 | 84 | 84 | oui | PASS |
| CM2 | 162 | 162 | oui | PASS |
| 6e | 35 | 35 | oui | PASS |
| 5e | 40 | 40 | oui | PASS |
| 4e | 40 | 40 | oui | PASS |
| 3e | 40 | 40 | oui | PASS |

## 5. Parcours approfondis : enchaînements de clics à l'intérieur de chaque outil

Pour chaque bouton d'entrée, l'outil est ouvert puis des clics réels sont enchaînés sur ses propres boutons, listes et champs (210 clics par outil en CM2, 100 pour les autres niveaux ; séquences reproductibles). Toute erreur console ou message d'erreur fait échouer la ligne.

| Outil | CP | CE1 | CE2 | CM1 | CM2 | 6e | 5e | 4e | 3e |
|---|---|---|---|---|---|---|---|---|---|
| Commencer ma séance → | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Matière : 📖 Français | — | — | — | — | PASS | — | — | — | — |
| Matière : ➗ Mathématiques | — | — | — | — | PASS | — | — | — | — |
| Matière : 🏛️ Histoire | — | — | — | — | PASS | — | — | — | — |
| Matière : 🌍 Géographie | — | — | — | — | PASS | — | — | — | — |
| Matière : 🔬 Sciences & technologie | — | — | — | — | PASS | — | — | — | — |
| Matière : 🇬🇧 Anglais | — | — | — | — | PASS | — | — | — | — |
| Matière : 🤝 EMC & citoyenneté | — | — | — | — | PASS | — | — | — | — |
| Matière : 🎨 Arts plastiques | — | — | — | — | PASS | — | — | — | — |
| Matière : 🎵 Éducation musicale | — | — | — | — | PASS | — | — | — | — |
| Matière : ⚽ EPS & sport | — | — | — | — | PASS | — | — | — | — |
| Matière : 💛 Vie affective & relationnelle | — | — | — | — | PASS | — | — | — | — |
| ⚡ Défi multi-matières | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🧮 Salle de calcul | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🧠 Atelier autonomie : rédaction & problèmes | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🧩 Problèmes à étapes | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🧠 Défis de raisonnement mathématique | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🧭 Diagnostic CM2 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🎒 Mission Collège | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 📊 Compétences & progrès | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🗣️ Expliquer pour apprendre | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| ✍️ Atelier réponses libres | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 📝 Examen blanc CM2 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🎯 Bilan de compétences CM2 | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🧭 Parcours adaptatif | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🗓️ Révisions espacées | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 📅 Bilan & recommandations | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🪐 Carte de la galaxie | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🏆 Salle des trophées | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🎒 Parcours Mission 6e | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| ✍️ Dictées | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 📝 Rédaction | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 📚 Lecture & compréhension | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🎓 Bilans trimestriels | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 🧠 Révisions ciblées | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| 📅 Planning 5 jours | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Mon espace › Continuer le parcours | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Autre profil intact après tous les parcours | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## 6. Exploration systématique des écrans (robot de clics)

Depuis l'écran des espaces enfants, le robot clique chaque bouton, puis chaque bouton de l'écran obtenu, jusqu'à trois niveaux de profondeur (page rechargée avant chaque action, données identiques au départ). Une même action répétée pour plusieurs éléments (par exemple « ouvrir la leçon n° … ») est testée une fois ici ; la section 4 couvre toutes les leçons.

### Zone centrale (espace famille, espace enfant, espace parent)

| Chemin | Bouton / action | CP | CE1 | CE2 | CM1 | CM2 | 6e | 5e | 4e | 3e |
|---|---|---|---|---|---|---|---|---|---|---|
| (écran d'accueil) | Enregistrer le niveau `changeLearnerLevel('ID','familyLevelSelectN')` | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* |
| (écran d'accueil) | Ouvrir son espace → `openLearnerHome('ID')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 🗑 Supprimer cet enfant `deleteLearnerFromFamily('ID')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | ＋ Ajouter un enfant `showAddLearnerForm()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | Espace parent `showParent()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | ⬇ Sauvegarder tous les enfants `exportFamilyProgress()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | Restaurer une sauvegarde familiale `document.getElementById('familyImportFile').click()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Ouvrir son espace → | ← Famille `showFamilyHome()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Ouvrir son espace → | 🗺️ Mon année scolaire `showGradeRoadmap()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Ouvrir son espace → | Mon profil scolaire `showLearnerSchoolProfile()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| ＋ Ajouter un enfant | Créer son espace `createLearnerFromFamilyHome()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Changer de profil `switchLearnerProfile()` | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* |
| Espace parent | Ajouter un enfant `addLearnerProfile()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Enregistrer le prénom `renameLearnerProfile()` | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* |
| Espace parent | Supprimer le profil actif `deleteLearnerProfile()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Voir le parcours de cet enfant `showPersonalLearningPath()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Ouvrir le bilan familial `showFamilyComparison()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Préparer la semaine en famille `showFamilyWeekPlanner()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Ouvrir le tableau de bord enfant `showChildDashboard()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Mettre à jour les observations `showSkillFramework()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Ouvrir le tableau de bord IEF `showIEFPeriodDashboard()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Ouvrir le pilotage annuel `showAnnualPlanner()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Exporter ma sauvegarde JSON `exportProgress()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Ouvrir le tableau de bord familial `showFamilyLearningDashboard()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Préparer le dossier annuel `showIEFReport()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Voir l’évolution des compétences `showSkillEvolutionDashboard()` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent | Ouvrir l’agenda `showSchoolAgenda()` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent | Ouvrir l'emploi du temps `showWeeklySchedule()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Ouvrir le carnet de travaux `showEvidenceJournal()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Ouvrir les évaluations `showDetailedAssessments()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | À travailler Avec de l'aide En autonomie `saveCompetency('fr',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | À travailler Avec de l'aide En autonomie `saveCompetency('math',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | À travailler Avec de l'aide En autonomie `saveCompetency('hist',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | À travailler Avec de l'aide En autonomie `saveCompetency('geo',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | À travailler Avec de l'aide En autonomie `saveCompetency('sci',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | À travailler Avec de l'aide En autonomie `saveCompetency('eng',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | À travailler Avec de l'aide En autonomie `saveCompetency('emc',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | À travailler Avec de l'aide En autonomie `saveCompetency('arts',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | À travailler Avec de l'aide En autonomie `saveCompetency('mus',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | À travailler Avec de l'aide En autonomie `saveCompetency('eps',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | À travailler Avec de l'aide En autonomie `saveCompetency('var',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Enregistrer `saveFamilyProfile()` | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* |
| Espace parent | 🔐 Voir les conseils de confidentialité `showPrivacyGuide()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Importer une sauvegarde `document.getElementById('importFile').click()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent | Réinitialiser la progression `resetProgress()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Ouvrir son espace → › 🗺️ Mon année scolaire | ← Mon espace `showLearnerHome()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Ouvrir son espace → › 🗺️ Mon année scolaire | Enregistrer mon année `saveGradeRoadmap()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Ouvrir son espace → › Mon profil scolaire | Enregistrer le profil scolaire `saveLearnerSchoolProfile()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Ajouter un enfant | 📖 Français ★ `selectSubject('fr')` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent › Ajouter un enfant | ➗ Mathématiques ★ `selectSubject('math')` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent › Ajouter un enfant | 🏛️ Histoire ★ `selectSubject('hist')` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent › Ajouter un enfant | 🌍 Géographie ★ `selectSubject('geo')` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent › Ajouter un enfant | 🔬 Sciences & technologie ★ `selectSubject('sci')` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent › Ajouter un enfant | 🇬🇧 Anglais ★ `selectSubject('eng')` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent › Ajouter un enfant | 🤝 EMC & citoyenneté ★ `selectSubject('emc')` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent › Ajouter un enfant | 🎨 Arts plastiques ★ `selectSubject('arts')` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent › Ajouter un enfant | 🎵 Éducation musicale ★ `selectSubject('mus')` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent › Ajouter un enfant | ⚽ EPS & sport ★ `selectSubject('eps')` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent › Ajouter un enfant | 💛 Vie affective & relationnelle ★ `selectSubject('var')` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent › Voir le parcours de cet enfant | Ouvrir le référentiel de compétences → `showCPOfficialSkills()` | PASS | — | — | — | — | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Tous `période=N;show‹Niveau›Path()` | PASS\* | PASS\* | PASS\* | — | — | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Ouvrir les ateliers pratiques → `showCPFrenchFieldChecks()` | PASS | — | — | — | — | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Ouvrir les ateliers pratiques → `showCPMathFieldChecks()` | PASS | — | — | — | — | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Ouvrir les ateliers pratiques → `showCPCultureFieldChecks()` | PASS | — | — | — | — | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Ouvrir les ateliers pratiques → `showCPDiscoveryFieldChecks()` | PASS | — | — | — | — | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Commencer l’évaluation → `startCPPeriodAssessment(N)` | PASS | — | — | — | — | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Commencer → `open‹Niveau›Lesson(N)` | PASS | PASS | PASS | — | — | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Commencer le positionnement CP `showCPPositioning()` | PASS | — | — | — | — | — | — | — | — |
| Espace parent › Ouvrir le bilan familial | Ouvrir cet espace `activateLearnerFromFamily('ID')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Préparer la semaine en famille | Enregistrer les objectifs `saveFamilyWeekGoals('N-N-N')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir le tableau de bord enfant | Espace parents `openFamilyManagement()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir le tableau de bord enfant | Explorer les matières `renderMain()` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | Toutes les matières Français Mathématiques Hi `showSkillFramework(this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | Préparer une mise en situation `showSkillObservationForm('fr-N')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | À travailler En cours avec aide Presque en au `saveDetailedSkill('fr-N','level',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | PN PN PN PN PN Hors période `saveDetailedSkill('fr-N','period',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('fr-N','date',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('fr-N','evidence',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('fr-N','note',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | Préparer une mise en situation `showSkillObservationForm('math-N')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | À travailler En cours avec aide Presque en au `saveDetailedSkill('math-N','level',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | PN PN PN PN PN Hors période `saveDetailedSkill('math-N','period',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('math-N','date',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('math-N','evidence',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('math-N','note',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | Préparer une mise en situation `showSkillObservationForm('hist-N')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | À travailler En cours avec aide Presque en au `saveDetailedSkill('hist-N','level',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | PN PN PN PN PN Hors période `saveDetailedSkill('hist-N','period',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('hist-N','date',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('hist-N','evidence',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('hist-N','note',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | Préparer une mise en situation `showSkillObservationForm('geo-N')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | À travailler En cours avec aide Presque en au `saveDetailedSkill('geo-N','level',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | PN PN PN PN PN Hors période `saveDetailedSkill('geo-N','period',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('geo-N','date',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('geo-N','evidence',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('geo-N','note',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | Préparer une mise en situation `showSkillObservationForm('sci-N')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | À travailler En cours avec aide Presque en au `saveDetailedSkill('sci-N','level',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | PN PN PN PN PN Hors période `saveDetailedSkill('sci-N','period',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('sci-N','date',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('sci-N','evidence',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('sci-N','note',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | Préparer une mise en situation `showSkillObservationForm('eng-N')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | À travailler En cours avec aide Presque en au `saveDetailedSkill('eng-N','level',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | PN PN PN PN PN Hors période `saveDetailedSkill('eng-N','period',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('eng-N','date',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('eng-N','evidence',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('eng-N','note',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | Préparer une mise en situation `showSkillObservationForm('emc-N')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | À travailler En cours avec aide Presque en au `saveDetailedSkill('emc-N','level',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | PN PN PN PN PN Hors période `saveDetailedSkill('emc-N','period',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('emc-N','date',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('emc-N','evidence',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('emc-N','note',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | Préparer une mise en situation `showSkillObservationForm('arts-N')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | À travailler En cours avec aide Presque en au `saveDetailedSkill('arts-N','level',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | PN PN PN PN PN Hors période `saveDetailedSkill('arts-N','period',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('arts-N','date',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('arts-N','evidence',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('arts-N','note',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | Préparer une mise en situation `showSkillObservationForm('mus-N')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | À travailler En cours avec aide Presque en au `saveDetailedSkill('mus-N','level',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | PN PN PN PN PN Hors période `saveDetailedSkill('mus-N','period',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('mus-N','date',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('mus-N','evidence',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('mus-N','note',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | Préparer une mise en situation `showSkillObservationForm('eps-N')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | À travailler En cours avec aide Presque en au `saveDetailedSkill('eps-N','level',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | PN PN PN PN PN Hors période `saveDetailedSkill('eps-N','period',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('eps-N','date',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('eps-N','evidence',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('eps-N','note',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | Préparer une mise en situation `showSkillObservationForm('var-N')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | À travailler En cours avec aide Presque en au `saveDetailedSkill('var-N','level',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations | PN PN PN PN PN Hors période `saveDetailedSkill('var-N','period',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('var-N','date',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('var-N','evidence',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Mettre à jour les observations |  `saveDetailedSkill('var-N','note',this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir le tableau de bord IEF | Toutes les périodes Période N — Septembre – o `showIEFPeriodDashboard(this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir le tableau de bord IEF | Exporter cette vue en CSV `exportIEFPeriodCSV('all')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir le pilotage annuel | Planification des périodes `showAnnualPlanner('plan')` | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* |
| Espace parent › Ouvrir le pilotage annuel | Évaluations parentales `showAnnualPlanner('assessments')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir le pilotage annuel | Exporter la planification en CSV `exportAnnualReport()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir le pilotage annuel | À programmer En cours Travaillée À reporter `setPlanStatus(PLAN,this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir le pilotage annuel |  `updatePlanNote(PLAN,this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir le tableau de bord familial | Toutes les données N derniers jours N dernier `showFamilyLearningDashboard(this.value)` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir le tableau de bord familial | Exporter la synthèse en CSV `exportFamilyLearningCSV('all')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Préparer le dossier annuel | Générer le dossier imprimable `generateIEFReport()` | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* |
| Espace parent › Voir l’évolution des compétences | Toutes les matières Français Mathématiques Hi `showSkillEvolutionDashboard(this.value)` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent › Voir l’évolution des compétences | Exporter le bilan en CSV `exportSkillEvolutionCSV()` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir l’agenda | Enregistrer le devoir `addHomework()` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir l’agenda | Ajouter à la liste `addBagItem('N-N-N')` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir l'emploi du temps | Voir le bilan du planning `showWeeklyReview()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir l'emploi du temps | Générer une proposition de semaine `generateAdaptiveWeekPlan()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir l'emploi du temps | Ajouter au planning `addWeeklySession()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir le carnet de travaux | Enregistrer dans le carnet `addEvidence()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir le carnet de travaux | Exporter en CSV `exportEvidenceCSV()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Espace parent › Ouvrir les évaluations | Créer l'évaluation → `startDetailedAssessment()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| ＋ Ajouter un enfant › Créer son espace | 🌱 Continuer le parcours CP `show‹Niveau›Path()` | — | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Ouvrir son espace → | 🚀 Continuer le parcours CMN `renderSubjects();renderMain()` | — | — | — | — | PASS | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Commencer cette mission `openRecommendedLesson('fr',N)` | — | — | — | — | PASS | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Commencer cette mission `openRecommendedLesson('math',N)` | — | — | — | — | PASS | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Commencer cette mission `openRecommendedLesson('hist',N)` | — | — | — | — | PASS | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Commencer cette mission `openRecommendedLesson('geo',N)` | — | — | — | — | PASS | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Commencer cette mission `openRecommendedLesson('sci',N)` | — | — | — | — | PASS | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Commencer cette mission `openRecommendedLesson('eng',N)` | — | — | — | — | PASS | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Commencer cette mission `openRecommendedLesson('emc',N)` | — | — | — | — | PASS | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Commencer cette mission `openRecommendedLesson('arts',N)` | — | — | — | — | PASS | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Commencer cette mission `openRecommendedLesson('mus',N)` | — | — | — | — | PASS | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Commencer cette mission `openRecommendedLesson('eps',N)` | — | — | — | — | PASS | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Commencer cette mission `openRecommendedLesson('var',N)` | — | — | — | — | PASS | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | 🔎 Voir l'audit du programme CMN `showCMNCurriculumAudit()` | — | — | — | — | PASS | — | — | — | — |
| Espace parent › Voir le parcours de cet enfant | Ouvrir Mission Ne `showCollegePath()` | — | — | — | — | — | PASS | — | — | — |

### Colonne latérale

| Chemin | Bouton / action | CP | CE1 | CE2 | CM1 | CM2 | 6e | 5e | 4e | 3e |
|---|---|---|---|---|---|---|---|---|---|---|
| (écran d'accueil) | 🌱 Parcours CP `show‹Niveau›Path()` | PASS | PASS | PASS | PASS | — | PASS | PASS | PASS | PASS |
| (écran d'accueil) | ⚡ Défi multi-matières `runAppAction('startMixedChallenge')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 🧮 Salle de calcul `runAppAction('showMathGym')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 🧠 Atelier autonomie : rédaction & problèmes `runAppAction('showVNLab')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 🧩 Problèmes à étapes `runAppAction('showMultiStepLab')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 🧠 Défis de raisonnement mathématique `runAppAction('showMathChallenge')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 🧭 Diagnostic CMN `runAppAction('startDiagnostic')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 🎒 Mission Collège `runAppAction('showCollegeMission')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 📊 Compétences & progrès `runAppAction('showSkillDashboard')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 🗣️ Expliquer pour apprendre `showReflectionWorkshop()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | ✍️ Atelier réponses libres `showPracticeLab()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 📝 Examen blanc CMN `startMockExam()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 🎯 Bilan de compétences CMN `startCompetencyAssessment()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 🧭 Parcours adaptatif `showAdaptivePath()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 🗓️ Révisions espacées `showSpacedReviews()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 📅 Bilan & recommandations `showWeeklyReport()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 🪐 Carte de la galaxie `showGalaxyMap()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 🏆 Salle des trophées `runAppAction('showTrophyRoom')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 🎒 Parcours Mission Ne `runAppAction('showCollegePath')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | ✍️ Dictées `runAppAction('showWorkshop','dictation')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 📝 Rédaction `runAppAction('showWorkshop','writing')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 📚 Lecture & compréhension `runAppAction('showWorkshop','reading')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 🎓 Bilans trimestriels `runAppAction('showWorkshop','tests')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 🧠 Révisions ciblées `runAppAction('showWorkshop','review')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 📅 Planning N jours `runAppAction('showWorkshop','week')` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| (écran d'accueil) | 📖 Français ★ `selectSubject('fr')` | — | — | — | — | PASS | — | — | — | — |
| (écran d'accueil) | ➗ Mathématiques ★ `selectSubject('math')` | — | — | — | — | PASS | — | — | — | — |
| (écran d'accueil) | 🏛️ Histoire ★ `selectSubject('hist')` | — | — | — | — | PASS | — | — | — | — |
| (écran d'accueil) | 🌍 Géographie ★ `selectSubject('geo')` | — | — | — | — | PASS | — | — | — | — |
| (écran d'accueil) | 🔬 Sciences & technologie ★ `selectSubject('sci')` | — | — | — | — | PASS | — | — | — | — |
| (écran d'accueil) | 🇬🇧 Anglais ★ `selectSubject('eng')` | — | — | — | — | PASS | — | — | — | — |
| (écran d'accueil) | 🤝 EMC & citoyenneté ★ `selectSubject('emc')` | — | — | — | — | PASS | — | — | — | — |
| (écran d'accueil) | 🎨 Arts plastiques ★ `selectSubject('arts')` | — | — | — | — | PASS | — | — | — | — |
| (écran d'accueil) | 🎵 Éducation musicale ★ `selectSubject('mus')` | — | — | — | — | PASS | — | — | — | — |
| (écran d'accueil) | ⚽ EPS & sport ★ `selectSubject('eps')` | — | — | — | — | PASS | — | — | — | — |
| (écran d'accueil) | 💛 Vie affective & relationnelle ★ `selectSubject('var')` | — | — | — | — | PASS | — | — | — | — |
| 📖 Français ★ | Commencer → `openLesson(N)` | — | — | — | — | PASS | — | — | — | — |
| ⚡ Défi multi-matières | Quitter `renderMain()` | — | — | — | — | PASS | — | — | — | — |
| ⚡ Défi multi-matières | A. Dormir suffisamment `mixedAnswer(N,N)` | — | — | — | — | PASS | — | — | — | — |
| 🧮 Salle de calcul | Facile – additions et soustractions Moyen – a `newMathRound(this.value)` | — | — | — | — | PASS | — | — | — | — |
| 🧮 Salle de calcul | Valider `saveMathAnswer(N)` | — | — | — | — | PASS | — | — | — | — |
| 🧮 Salle de calcul | Nouvelle série `newMathRound('facile')` | — | — | — | — | PASS | — | — | — | — |
| 🧠 Atelier autonomie : rédaction & problèmes | Raconter un événement Décrire un lieu Donner  `renderWritingPrompt()` | — | — | — | — | PASS | — | — | — | — |
| 🧠 Atelier autonomie : rédaction & problèmes | Vérifier ma méthode `reviewWriting()` | — | — | — | — | PASS | — | — | — | — |
| 🧠 Atelier autonomie : rédaction & problèmes | Vérifier `checkVNProblem()` | — | — | — | — | PASS | — | — | — | — |
| 🧠 Atelier autonomie : rédaction & problèmes | Nouveau problème `newVNProblem()` | — | — | — | — | PASS | — | — | — | — |
| 🧠 Atelier autonomie : rédaction & problèmes | Commencer l'évaluation `startVNEvaluation()` | — | — | — | — | PASS | — | — | — | — |
| 🧩 Problèmes à étapes | Vérifier l'étape N `checkMultiStep(N)` | — | — | — | — | PASS | — | — | — | — |
| 🧩 Problèmes à étapes | Nouveau problème `newMultiStepRound()` | — | — | — | — | PASS | — | — | — | — |
| 🧠 Défis de raisonnement mathématique | Vérifier l'étape N `checkMathChallenge(N)` | — | — | — | — | PASS | — | — | — | — |
| 🧠 Défis de raisonnement mathématique | 💡 Indice étape N `showChallengeHint(N)` | — | — | — | — | PASS | — | — | — | — |
| 🧠 Défis de raisonnement mathématique | Défi suivant → `changeMathChallenge(N)` | — | — | — | — | PASS | — | — | — | — |
| 🧭 Diagnostic CMN | A. N `answerDiagnostic(N,N)` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Mission Collège |  `toggleCollegeTask('method',this.checked)` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Mission Collège |  `toggleCollegeTask('organise',this.checked)` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Mission Collège |  `toggleCollegeTask('plan',this.checked)` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Mission Collège |  `toggleCollegeTask('check',this.checked)` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Mission Collège |  `toggleCollegeTask('explain',this.checked)` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Mission Collège |  `toggleCollegeTask('ask',this.checked)` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Mission Collège | 🚀 `setCollegeAvatar('🚀')` | — | — | — | — | PASS\* | — | — | — | — |
| 🎒 Mission Collège | 🧑‍🚀 `setCollegeAvatar('🧑‍🚀')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Mission Collège | 🤖 `setCollegeAvatar('🤖')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Mission Collège | 🦊 `setCollegeAvatar('🦊')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Mission Collège | 🐼 `setCollegeAvatar('🐼')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Mission Collège | 🦉 `setCollegeAvatar('🦉')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Mission Collège | Enregistrer mes notes `saveCollegeNotes()` | — | — | — | — | PASS | — | — | — | — |
| 📊 Compétences & progrès | Ouvrir le bilan d’évolution `showSkillEvolutionDashboard()` | — | — | — | — | PASS | — | — | — | — |
| 🗣️ Expliquer pour apprendre | Enregistrer ma réponse `saveReflection(N)` | — | — | — | — | PASS | — | — | — | — |
| ✍️ Atelier réponses libres |  `savePracticeRubric(N,N,this.checked)` | — | — | — | — | PASS | — | — | — | — |
| ✍️ Atelier réponses libres | Enregistrer mon travail `saveFreeAnswer(N)` | — | — | — | — | PASS | — | — | — | — |
| 📝 Examen blanc CMN | A. des chevals `answerMockExam(N,N)` | — | — | — | — | PASS | — | — | — | — |
| 🎯 Bilan de compétences CMN | A. I have Léa `answerCompetency(N,N)` | — | — | — | — | PASS | — | — | — | — |
| 🧭 Parcours adaptatif | Commencer cette révision `launchAdaptiveLesson('fr',N)` | — | — | — | — | PASS | — | — | — | — |
| 🧭 Parcours adaptatif | Commencer cette révision `launchAdaptiveLesson('math',N)` | — | — | — | — | PASS | — | — | — | — |
| 🧭 Parcours adaptatif | Commencer cette révision `launchAdaptiveLesson('hist',N)` | — | — | — | — | PASS | — | — | — | — |
| 🧭 Parcours adaptatif | Commencer cette révision `launchAdaptiveLesson('geo',N)` | — | — | — | — | PASS | — | — | — | — |
| 🏆 Salle des trophées | 🚀 `chooseUnlockedAvatar('🚀',N)` | — | — | — | — | PASS\* | — | — | — | — |
| 🎒 Parcours Mission Ne |  `toggleCollegeSkill('bag',this.checked)` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne | Enregistrer l'observation `saveCollegeObservation('bag')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne |  `toggleCollegeSkill('agenda',this.checked)` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne | Enregistrer l'observation `saveCollegeObservation('agenda')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne |  `toggleCollegeSkill('space',this.checked)` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne | Enregistrer l'observation `saveCollegeObservation('space')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne |  `toggleCollegeSkill('read',this.checked)` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne | Enregistrer l'observation `saveCollegeObservation('read')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne |  `toggleCollegeSkill('memorize',this.checked)` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne | Enregistrer l'observation `saveCollegeObservation('memorize')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne |  `toggleCollegeSkill('review',this.checked)` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne | Enregistrer l'observation `saveCollegeObservation('review')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne |  `toggleCollegeSkill('time',this.checked)` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne | Enregistrer l'observation `saveCollegeObservation('time')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne |  `toggleCollegeSkill('proof',this.checked)` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne | Enregistrer l'observation `saveCollegeObservation('proof')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne |  `toggleCollegeSkill('help',this.checked)` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne | Enregistrer l'observation `saveCollegeObservation('help')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne | Ouvrir mon agenda `showSchoolAgenda()` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne | Lancer les simulations interactives `showCollegeSimulations()` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne | Enregistrer ma réflexion `saveCollegeSimulation('timetable')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne | Enregistrer ma réflexion `saveCollegeSimulation('homework')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne | Enregistrer ma réflexion `saveCollegeSimulation('stuck')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne | Enregistrer ma réflexion `saveCollegeSimulation('forgot')` | — | — | — | — | PASS | — | — | — | — |
| ✍️ Dictées | Le jardin après la pluie — Facile Une journée `dictationChanged()` | — | — | — | — | PASS | — | — | — | — |
| ✍️ Dictées | Afficher le texte modèle `revealDictation()` | — | — | — | — | PASS | — | — | — | — |
| ✍️ Dictées | Enregistrer mon travail `saveDictation()` | — | — | — | — | PASS | — | — | — | — |
| ✍️ Dictées | Analyser mes erreurs `analyzeDictation()` | — | — | — | — | PASS | — | — | — | — |
| 📝 Rédaction | Raconter une aventure Décrire un lieu Donner  `writingChanged()` | — | — | — | — | PASS | — | — | — | — |
| 📝 Rédaction | writeInput `updateWordCount()` | — | — | — | — | PASS | — | — | — | — |
| 📝 Rédaction | Enregistrer mon texte `saveWriting()` | — | — | — | — | PASS | — | — | — | — |
| 📝 Rédaction | Enregistrer ma relecture `saveWritingReview()` | — | — | — | — | PASS | — | — | — | — |
| 📚 Lecture & compréhension | A. Dans la cabane de son grand-père `answerReading(N,N)` | — | — | — | — | PASS | — | — | — | — |
| 📚 Lecture & compréhension | Voir un exemple de réponse `showReadingModel()` | — | — | — | — | PASS | — | — | — | — |
| 📚 Lecture & compréhension | Suivant → `changeReading(N)` | — | — | — | — | PASS | — | — | — | — |
| 🎓 Bilans trimestriels | Commencer → `startAssessment(N)` | — | — | — | — | PASS | — | — | — | — |
| 🧮 Salle de calcul › Facile – additions et soustractions Moyen – avec multiplicat | Nouvelle série `newMathRound('moyen')` | — | — | — | — | PASS | — | — | — | — |
| 🧠 Atelier autonomie : rédaction & problèmes › Commencer l'évaluation | A. Deux-points `answerVNEval(N,N)` | — | — | — | — | PASS | — | — | — | — |
| 🧠 Défis de raisonnement mathématique › Défi suivant → | ← Défi précédent `changeMathChallenge(-N)` | — | — | — | — | PASS | — | — | — | — |
| 📊 Compétences & progrès › Ouvrir le bilan d’évolution | Toutes les matières Français Mathématiques Hi `showSkillEvolutionDashboard(this.value)` | — | — | — | — | PASS | — | — | — | — |
| 📊 Compétences & progrès › Ouvrir le bilan d’évolution | Exporter le bilan en CSV `exportSkillEvolutionCSV()` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne › Ouvrir mon agenda | Enregistrer le devoir `addHomework()` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne › Ouvrir mon agenda | Ajouter à la liste `addBagItem('N-N-N')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne › Lancer les simulations interactives | Commencer → `startCollegeScenario('morning')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne › Lancer les simulations interactives | Commencer → `startCollegeScenario('between')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne › Lancer les simulations interactives | Commencer → `startCollegeScenario('homeworkday')` | — | — | — | — | PASS | — | — | — | — |
| 🎒 Parcours Mission Ne › Lancer les simulations interactives | Commencer → `startCollegeScenario('helpday')` | — | — | — | — | PASS | — | — | — | — |
| 📚 Lecture & compréhension › Suivant → | ← Précédent `changeReading(-N)` | — | — | — | — | PASS | — | — | — | — |
| 🎓 Bilans trimestriels › Commencer → | A. Point d'exclamation `assessmentAnswer(N,N)` | — | — | — | — | PASS | — | — | — | — |

### Mission du jour

| Chemin | Bouton / action | CP | CE1 | CE2 | CM1 | CM2 | 6e | 5e | 4e | 3e |
|---|---|---|---|---|---|---|---|---|---|---|
| (écran d'accueil) | Commencer ma séance → `startDaily()` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Commencer ma séance → | ← Retour aux missions `currentLesson=null;renderSubjects();renderMain()` | — | — | — | — | PASS | — | — | — | — |
| Commencer ma séance → | A. voiture `choose(N,N)` | — | — | — | — | PASS | — | — | — | — |
| Commencer ma séance → | 💡 Afficher un indice `toggleHint(N)` | — | — | — | — | PASS | — | — | — | — |
| Commencer ma séance → | Recommencer le quiz `answers={};renderLesson()` | — | — | — | — | PASS\* | — | — | — | — |

### En-tête

| Chemin | Bouton / action | CP | CE1 | CE2 | CM1 | CM2 | 6e | 5e | 4e | 3e |
|---|---|---|---|---|---|---|---|---|---|---|
| (écran d'accueil) | 👨‍👩‍👧 Parents `window.openFamilyManagement()` | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* |

## 7. Non testé

| Élément | Statut | Raison |
|---|---|---|
| Site publié sur GitHub Pages (après déploiement) | **NON TESTÉ** | le robot n'a pas accès à l'adresse publique depuis son environnement ; les tests portent sur le même fichier `index.html` ouvert localement |
| Safari (iPhone, iPad, Mac), Firefox, tablettes Android | **NON TESTÉ** | seul Chromium a été exécuté |
| Navigateur avec des données réelles de la famille | **NON TESTÉ** | aucune sauvegarde réelle fournie ; testé avec des données reconstituées (ancien format, profils incomplets, sauvegarde illisible) |
| Impression du dossier annuel (boîte d'impression du navigateur) | **NON TESTÉ** | la fenêtre du dossier s'ouvre et son contenu est vérifié, l'impression elle-même non |
| Pièces jointes image et PDF du carnet de travaux | **NON TESTÉ** | seule une pièce jointe texte a été testée |
| Écrans au-delà de trois clics de profondeur dans l'espace parent | **NON TESTÉ** | couverts seulement par les parcours approfondis de la section 5 pour les défis et ateliers |
| Stockage plein ou bloqué (navigation privée stricte) | **NON TESTÉ** | non simulé |
