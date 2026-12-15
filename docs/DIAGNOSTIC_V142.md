# Mission École — diagnostic et stabilisation V142

## 0. Ce qui n'a pas pu être consulté

- `mission_scolaire_v141_github.zip` et `PASSATION_CLAUDE_CODE_MISSION_ECOLE_V141.md` n'étaient pas présents dans le dépôt ni joints à la session. Le travail a été fait sur le `index.html` du dépôt (pied de page « V141 », identique à ce que publie la branche `main`). Si le zip contient autre chose que ce fichier, il faut le fournir.
- Le site publié (`sophy200508.github.io`) n'est pas joignable depuis l'environnement de test : tout a été reproduit sur le même fichier ouvert localement dans Chromium.

## 1. Architecture

- Un seul fichier `index.html` (≈ 1,3 Mo) : styles, structure de page et un unique bloc de script (≈ 4 400 lignes). Aucune dépendance, aucun serveur.
- Page : en-tête (XP, bouton Parents), bandeau, « Mission du jour », colonne latérale (`#subjects` = « Ta salle de classe », puis « Défis de révision » et « Ateliers spéciaux » écrits en dur dans la page), zone centrale `#main` où chaque écran est réécrit par une fonction `show…()`.
- Tous les boutons appellent une fonction globale par attribut `onclick`. Certains passent par `runAppAction('nom')`, qui attrape l'erreur et l'affiche dans un encadré.
- Contenus par niveau : `courses` (CM2, leçons identifiées par position `matière:numéro`), `cpCurriculum`, `ce1Curriculum`, `ce2Curriculum`, `cm1Curriculum`, `sixeCurriculum`, `cycle4Curricula` (5e, 4e, 3e), identifiées par `id`.

## 2. Initialisation (ordre d'exécution du script)

1. Lecture de `localStorage["missionCM2"]` (ancienne sauvegarde d'un seul enfant) et remise en forme.
2. Lecture de `localStorage["missionCM2Profiles"]` : `{activeId, profiles:[{id, name, data}]}` (8 enfants maximum). S'il n'y a aucun profil, un premier profil est créé à partir de l'ancienne sauvegarde.
3. Déclaration des contenus et des fonctions, niveau par niveau.
4. Tout en bas : `renderStats(); renderSubjects(); showFamilyHome(); updateDaily();` — c'est ce qui remplace « Chargement de tes missions… » par l'écran des espaces enfants.

Comme tout est dans un seul bloc, **une erreur à l'étape 3 empêche l'étape 4** et laisse inutilisables toutes les données déclarées après l'erreur.

## 3. Stockage

- `missionCM2Profiles` : source principale. `state` est une copie de travail de l'enfant actif ; `save()` la recopie dans son profil puis écrit le tout.
- `missionCM2` : copie de l'enfant actif, conservée pour compatibilité.
- Changement d'enfant (`openLearnerHome`, `switchLearnerProfile`, `activateLearnerFromFamily`) : l'état courant est rangé dans le profil quitté, puis `state` est remplacé par une copie profonde du profil ouvert. Les tests confirment qu'aucune action d'un enfant ne modifie la fiche d'un autre.

## 4. Erreurs observées dans le navigateur et causes

| Symptôme | Erreur console relevée | Cause dans le code | Correctif |
|---|---|---|---|
| Écran figé sur « Chargement de tes missions… », pas de carte enfant donc pas de « Ouvrir son espace », « Ta salle de classe » vide | `Cannot access 'cpOfficialLessonMap' before initialization` (au chargement) | `Object.assign(cpOfficialLessonMap, …)` exécuté 15 lignes avant `const cpOfficialLessonMap = …` | instruction déplacée après la déclaration |
| Défis et ateliers : rien ou encadré d'erreur | `Cannot access 'dictationBank' / 'mathRound' … before initialization` | conséquence du point précédent : ces données sont déclarées après l'endroit où le script s'arrêtait | réglé par le même correctif |
| Leçons CE2 impossibles à ouvrir | `deepening is not defined` | variable inexistante dans le gabarit CE2 | retirée |
| Leçons CM1 impossibles à ouvrir | `qualityGuide is not defined` | variable inexistante dans le gabarit CM1 | retirée |
| CM2 : 164 leçons annoncées pour 162 réelles, plantage possible de la mission du jour | `Cannot read properties of undefined (reading 'title')` | double virgule dans les listes Français et Mathématiques | comptage et recherche limités aux leçons réelles |
| CP / CM1 : leçons validées sans avoir été faites | (pas d'erreur) | 9 identifiants en double | identifiants rendus uniques |
| Dossier annuel : rien ne s'ouvre | `today is not defined` | variable jamais définie dans `generateIEFReport` | définie |
| Enfant repassé en CM2 après réinitialisation | (pas d'erreur) | `resetProgress` recréait une fiche par défaut | niveau conservé |
| Dernier enfant supprimé qui revient | (pas d'erreur) | `missionCM2` non réécrit quand il ne reste aucun profil | réécrit |

Remarque : avec un navigateur vide, la V141 n'affiche aucun bouton dans « Ta salle de classe ». Le souvenir de boutons qui fonctionnaient à cet endroit correspond probablement à une page restée ouverte ou à une version plus ancienne ; cela ne change pas la cause.

Les problèmes passés de création, de changement de niveau et de suppression des profils s'expliquent par les mêmes causes (écran famille jamais affiché) plus les deux défauts de réinitialisation et de suppression ci-dessus.

## 5. Tests

Dossier `tests/` (Node + Playwright, Chromium). Résultats détaillés : `docs/MATRICE_TESTS_V142.md`.

| Script | Ce qu'il vérifie | Résultat sur V142 |
|---|---|---|
| `profiles.test.js` | création dans les 9 niveaux, « Ouvrir son espace », « Continuer le parcours », changement de niveau, suppression (mauvais prénom, annulation, enfant actif ou non), séparation des données, rechargement, anciennes sauvegardes | 53 / 53 |
| `parent.test.js` | changer / renommer un enfant, réinitialisation, pilotage annuel, dossier annuel, carnet de travaux avec pièce jointe, sauvegarde individuelle et familiale, restauration, fichier invalide, suppression totale | 20 / 20 |
| `sidebar.test.js` | chaque bouton de la colonne latérale, de la mission du jour et le bouton Parents, pour un enfant actif de chaque niveau | 290 / 290 |
| `lessons.test.js` | toutes les leçons des 9 niveaux : ouverture, réponses, validation, enregistrement | 565 leçons, 9 / 9 niveaux |
| `monkey.test.js` | enchaînements de clics à l'intérieur de chaque défi, atelier et parcours | 254 / 254 parcours |
| `crawl.js` | exploration systématique de tous les écrans sur trois clics de profondeur, par niveau | 1 714 actions, 0 échec |

Lancer les tests (Node et Playwright installés) :

```bash
node tests/profiles.test.js
```

```bash
node tests/parent.test.js
```

```bash
node tests/sidebar.test.js
```

```bash
node tests/lessons.test.js
```

```bash
node tests/monkey.test.js CM2 70 3
```

```bash
node tests/crawl.js CM2 3 3
```

```bash
node tests/matrice.js
```

Pour viser le site publié plutôt que le fichier local, faire précéder la commande de `APP_URL=https://sophy200508.github.io/Missions-apprentissages-/`.

## 6. Problèmes restants (non corrigés, à décider)

1. **Colonne latérale sur l'écran famille** : elle reste visible et agit sur l'enfant actif (le dernier ouvert), quel que soit son niveau, avec des contenus CM2. Trois outils refusent proprement (« réservé au profil CM2 »), les autres s'ouvrent. Rien ne fuit vers un autre enfant, mais un enfant de CP peut se retrouver avec une dictée CM2 dans sa fiche. À trancher : masquer la colonne hors CM2, ou adapter les outils par niveau.
2. **Textes encore « CM2 »** pour les autres niveaux : bandeau d'accueil (« Chaque leçon te rapproche de la 6e »), dossier annuel (« Mission CM2 »), plusieurs écrans de l'espace parent (pilotage annuel, bilans) construits sur le catalogue CM2.
3. **Leçons jumelles** (CP et CM1) : contenus proches en double ; seuls les identifiants ont été corrigés. Les correspondances avec le référentiel CP pointent toujours vers la première des deux.
4. **Profil « Mon enfant »** créé automatiquement au premier lancement, et recréé si tous les enfants sont supprimés.
5. **Sauvegarde illisible** : une copie est gardée, mais il n'existe pas d'écran pour la récupérer.
6. **Compteur d'en-tête « leçons »** : hors CP, 5e, 4e et 3e, il affiche le compte CM2 même pour un enfant de CE1, CE2, CM1 ou 6e (zone masquée dans l'espace de ces enfants, visible sur l'écran famille).
7. Non testé : voir la section 7 de la matrice (Safari / iPhone, site publié, données réelles de la famille, impression).

## 7. Déploiement GitHub Pages

1. Avant tout, sur l'appareil de la famille : ouvrir le site, puis « Sauvegarder tous les enfants » si l'écran s'affiche. Sinon, ne rien effacer : les données restent dans le navigateur et seront relues par la V142.
2. Fusionner la demande de fusion de la branche `claude/elegant-turing-x73y2s` dans `main` (ou remplacer `index.html` de `main` par celui de cette branche).
3. Dans le dépôt : *Settings → Pages* doit indiquer la branche `main`, dossier `/ (root)`. La publication prend une à deux minutes (onglet *Actions*, tâche « pages build and deployment »).
4. Ouvrir `https://sophy200508.github.io/Missions-apprentissages-/` et recharger en forçant le cache (Ctrl + Maj + R ; sur iPhone : fermer l'onglet puis rouvrir). Le pied de page doit indiquer **Mission École V142**.
5. Vérification rapide : l'écran « Les espaces des enfants » s'affiche, « Ouvrir son espace » fonctionne, une dictée s'ouvre.

**Retour arrière** : tant que rien n'est fusionné, `main` reste la V141. Après fusion, le bouton *Revert* de la demande de fusion, ou la restauration de `index.html` au commit `6adad20`, remet la V141. Les données des enfants ne sont pas touchées par un retour arrière.
