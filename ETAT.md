# État du projet — Mission École (1er janvier 2027)

## Fait (V142, fusionnée dans `main` et publiée le 15 décembre 2026)
- Plantage au chargement corrigé (`cpOfficialLessonMap` utilisé avant sa déclaration) : « Ouvrir son espace », défis et ateliers refonctionnent.
- Leçons CE2 et CM1 réparées ; CM2 : emplacements vides fr:19 et math:22 neutralisés sans décaler les numéros (162 leçons réelles).
- 9 identifiants de leçons en double rendus uniques (CP `…-2`, CM1 `cm1-51b` à `cm1-56b`).
- Dossier annuel imprimable, réinitialisation (niveau conservé), suppression du dernier enfant corrigés.
- Tests Playwright (Chromium) : 0 échec sur les 9 niveaux, en local puis sur le site publié.
- Site publié vérifié (V142) et confirmé par la famille sur tablette Samsung : tout fonctionne.

## V143, V144 et V145 publiées (aucune demande en attente)
- V143 : dictée lue à voix haute, lente, passage par passage ; voix validée par la famille sur tablette Samsung.
- V144 : correction des dictées sous code parent ; 5 dictées de 75 à 95 mots.
- V145 (fusionnée le 16 décembre 2026) : mot de secours pour remplacer un code parent oublié. Site publié : dictées 94/94 sur Chromium ; mot de secours et « Code oublié ? » confirmés par la famille sur tablette Samsung le 17 décembre 2026.

## V164 — prête sur la branche, pas encore publiée
- Dossier annuel : bloqué sur le site public depuis le 1er janvier (date de début proposée : 1er septembre 2027). Corrigé : `schoolYearStartV164`. En attendant la publication, il suffit de mettre le 01/09/2026 à la main dans « Début de la période ».
- Dossier imprimé : barres de progression visibles. « Mes erreurs » : tous les points à revérifier sont signalés, pas seulement les trois premiers. CM1 « Arrondir » : correction déjà notée pour la V163.
- Retour des points « à revérifier » contrôlé avec l'horloge avancée, aux quatre niveaux (CP, CE1, CM1, CM2) : rien après deux jours, retour le troisième jour, rien d'oublié après six jours, passage du 30 décembre au 2 janvier correct.
- Aucun champ enregistré ajouté ou changé. Profils de la V163 rouverts sans perte.
- Tests Chromium en local : nouveau `tests/calendrier.test.js` 43/43, et toutes les autres suites sans échec.
- Non vérifié : tablette réelle, impression sur papier (PDF contrôlé).

## V163 — publiée le 31 décembre 2026, essai sur la tablette non confirmé
- CM1 comparé aux programmes officiels du cycle 3 (français, mathématiques, histoire-géographie, sciences et technologie, anglais) : première banque d'exercices (44 notions, 222 séries, 1 776 exercices par passage), 64 leçons de plus (148 en tout, quatre questions chacune), « Mes erreurs », compteur dans l'espace parent.
- Enregistrement : scores au même endroit (`state.practice.conjugation`, identifiants `cm1x-…`) ; erreurs des leçons dans `state.practice.mistakes`, avec des clés `n:<identifiant de la leçon>`. Anciennes leçons : identifiants, ordre et questions gardés, questions ajoutées à la suite.
- Code : leçons juste avant `function showCM1Path` ; tirages (`cm2Gen.c1…`), séries et `exerciseBank()` juste avant le commentaire « Séries fixes : quels tirages permettent de retravailler ». Le CM1 utilise le moteur d'exercices du CM2.
- Tests Chromium en local : nouveau `tests/cm1.test.js` 18/18 (107 tirages refaits à part), et toutes les autres suites sans échec. `tests/verifs.js` : vérificateurs communs à `cm1` et `cm2b`. `tests/erreurs.test.js` adapté : l'outil existe maintenant aussi au CM1. Profils de la V162 (7 niveaux) rouverts sans perte.
- Site public identique au fichier du dépôt ; 13 suites relancées sur le site : 12 sans échec, `cm1` 17/18. Le point en échec : un arrondi déjà fait (« Arrondis 69 000 au millier »), réponse juste mais question inutile, environ une fois sur 2 400.
- Corrigé sur la branche après la publication, à publier avec la prochaine version : 428 000 tirages du CM1 relus ensuite, 0 échec.
- Non vérifié : tablette, relecture par un enseignant. Enseignement moral et civique, arts plastiques, musique et EPS non comparés en détail à leur programme.

## V162 — publiée le 28 décembre 2026 (site public : 12 suites sans échec), testée sur la tablette
- CM2 comparé au programme officiel du cycle 3 (français et mathématiques) : 16 notions, 87 séries et 16 leçons de plus (62 notions, 280 séries, 2 240 exercices par passage).
- Notions, séries et leçons ajoutées à la suite : identifiants, numéros et scores existants inchangés, aucun nouveau champ enregistré. Les dessins ne sont jamais enregistrés.
- Code : bloc « V162 » juste avant la ligne qui prépare les séries (`exerciseNotions.forEach(n=>n.series.forEach(s=>{s.items=…`) : `cm2Fig` (dessins), nouveaux tirages dans `cm2Gen`, séries. Leçons ajoutées à la fin de `cm2AdditionalLessons`.
- Tests Chromium en local : nouveau `tests/cm2b.test.js` 9/9 (55 tirages refaits à part, à partir du texte ou du dessin), et toutes les autres suites sans échec. `tests/erreurs.test.js` adapté : une question avec dessin est refaite avec six nouveaux dessins. Profil CM2 de la V161 rouvert sans perte.
- Validée par la famille (« Testé, tout fonctionne »).
- Non vérifié : relecture par un enseignant.

## V161 — publiée le 28 décembre 2026 (site public : 11 suites sans échec), testée sur la tablette
- CP comparé au programme officiel (français et mathématiques) : 125 séries et 14 leçons de plus (426 séries, 109 leçons), 3 nouveaux thèmes.
- Séries et leçons ajoutées à la suite : identifiants, ordre et scores existants inchangés, aucun nouveau champ enregistré.
- Code : bloc « V161 » juste avant `const ce1Notions` ; il réutilise le pavé de chiffres et l'addition posée du CE1. Leçons juste après `cpDiscoveryDeepening`.
- Tests Chromium en local : nouveau `tests/cp3.test.js` 12/12 (58 tirages refaits à part), et toutes les autres suites sans échec. Profil CP de la V160 rouvert sans perte.
- Validée par la famille sur la tablette (« Testé, tout fonctionne »).
- Non vérifié : relecture par un enseignant.

## V160 — publiée le 27 décembre 2026 (site public : 10 suites sans échec), essai sur la tablette non confirmé
- CE1 comparé au programme officiel (français, maths) : 28 thèmes, 215 séries, 1 824 exercices par passage, 51 leçons. Notions du CE2 regroupées dans « Pour aller plus loin ».
- Aucun nouveau champ enregistré ; identifiants des séries et des leçons gardés.
- Tests Chromium en local : ce1 32/32, et toutes les autres suites sans échec. Profil CE1 de la V159 rouvert sans perte.
- Non vérifié : essai sur la tablette, relecture par un enseignant.

## V159 — publiée le 27 décembre 2026, essai sur la tablette non confirmé
- CE1 : 27 thèmes, 181 séries, 1 541 exercices par passage ; 44 leçons à quatre questions ; pavé de chiffres et calcul posé ; « Mes erreurs », « Mon chemin », lecture chronométrée et espace parent étendus au CE1.
- Scores au même endroit (`state.practice.conjugation`, identifiants `ce1x-…`) ; aucun nouveau champ enregistré. Les 26 anciennes leçons gardent leur numéro et leur identifiant.
- Tests Chromium en local : ce1 30/30 (`tests/ce1.test.js`), et toutes les autres suites sans échec. Profil CE1 de la V158 rouvert sans perte.
- Site public identique au fichier du dépôt ; ce1 30/30, cp 23/23, cp2 15/15, erreurs 26/26, exercices 31/31, parent 20/20, ateliers 15/15, profils 53/53, niveaux 17/17 et leçons relancés sur le site : 0 échec.
- Non vérifié : relecture par un enseignant.

## V158 — publiée le 27 décembre 2026, testée sur la tablette
- CP : 19 thèmes, 301 séries, 2 232 exercices par passage ; lecture à voix haute chronométrée ; tracé des chiffres au doigt.
- Donnée ajoutée, facultative : `state.practice.fluence` (10 mesures au plus par texte). Aucune autre clé changée.
- Tests Chromium en local : cp 23/23, cp2 15/15 (`tests/cp2.test.js`), erreurs 26/26, et toutes les autres suites sans échec. Profil CP de la V157 rouvert sans perte.
- Site public identique au fichier du dépôt ; cp 23/23, cp2 15/15, erreurs 26/26, exercices 31/31, parent 20/20, ateliers 15/15, profils 53/53 et leçons relancés sur le site : 0 échec.
- Validée par la famille sur la tablette (« Testé, tout fonctionne »).
- Non vérifié : relecture par un enseignant.

## V157 — publiée le 27 décembre 2026, testée sur la tablette
- « Mes erreurs » (CP et CM2) : erreurs notées avec leur cause probable, autres exercices ciblés, vérification au moins trois jours plus tard, résumé dans l'espace parent.
- Donnée ajoutée, facultative : `state.practice.mistakes` (80 fiches au plus par enfant). Aucune autre clé changée. Afficher les erreurs ne modifie pas le profil.
- Tests Chromium en local : erreurs 26/26 (`tests/erreurs.test.js`), et toutes les autres suites sans échec. Profil CM2 de la V156 rouvert sans perte.
- Site public identique au fichier du dépôt ; erreurs 26/26, exercices 31/31, cp 23/23, parent 20/20, ateliers 15/15, profils 53/53 et leçons relancés sur le site : 0 échec.
- Validée par la famille sur la tablette (« Testé, tout fonctionne »).
- Non vérifié : vérification à trois jours en usage réel, relecture par un enseignant. Autres niveaux non couverts.

## V156 — publiée le 27 décembre 2026, testée sur la tablette
- CM2 : 46 séries tirées au hasard, 9 séries sur documents, écoute et méthodes, « Pour aujourd'hui », troisième question ajoutée à 26 leçons. Total : 46 notions, 193 séries, 1 544 exercices par passage.
- Scores au même endroit (`state.practice.conjugation`, identifiants `lib-…`, `docu-…`, `eco-…`, `met-…`) ; aucun nouveau champ enregistré.
- Tests Chromium en local : exercices 31/31, cp 23/23, ateliers 15/15, lecture 11/11, dictées 72/72 pour chacune des 4 parties, profils 53/53, parent 20/20, niveaux 17/17, leçons, colonne (9 niveaux), parcours aléatoires CP et CM2 : 0 échec. Profil CM2 de la V155 rouvert sans perte.
- Site public identique au fichier du dépôt ; exercices 31/31, cp 23/23, ateliers 15/15, profils 53/53 et leçons relancés sur le site : 0 échec.
- Validée par la famille sur la tablette (« Testé, tout fonctionne »).
- Non vérifié : relecture par un enseignant.

## V155 — publiée le 27 décembre 2026 (site public : cp 23/23, ateliers 15/15, profils 53/53, leçons sans échec), testée par la famille sur tablette : tout fonctionne
- Parcours CP : « Tous » réparé, période choisie visible (tous les niveaux), leçons juste sous le choix de la période.
- Origine : signalé par la famille sur tablette (« impossible de sélectionner »).
- Tests Chromium en local : cp 23/23, autres tests sans échec. Profil CP de la V154 rouvert sans perte.

## V154 — publiée le 26 décembre 2026 (site public : cp 22/22, ateliers 15/15, profils 53/53, leçons sans échec), essayée sur tablette avec la V155 : tout fonctionne
- CP : 18 thèmes, 179 séries, 1 320 exercices par passage ; mots et phrases à écrire avec des étiquettes ; « Mon chemin » ; leçons et bilans lus à voix haute ; quatre questions par leçon.
- Scores au même endroit que la V153 ; aucun nouveau champ enregistré.
- Tests Chromium en local : cp 22/22, ateliers 15/15, lecture 11/11, exercices 26/26, dictées 72/72 pour chacune des 4 parties, profils 53/53, parent 20/20, niveaux 17/17, leçons, colonne (9 niveaux), parcours aléatoires CP et CM2 : 0 échec. Profil CP de la V153 rouvert sans perte.
- Non vérifié : nouveaux textes avec la vraie voix, relecture par un enseignant.

## V153 — publiée le 26 décembre 2026 (site public : cp 18/18, ateliers 15/15, profils 53/53, leçons sans échec), testée par la famille sur tablette : tout fonctionne
- « Mes exercices CP » : 17 thèmes, 142 séries, 1 080 exercices par passage, consignes lues à voix haute ; 70 activités réelles ; 25 leçons CP réparties dans les périodes.
- Scores rangés dans `state.practice.conjugation` (identifiants `cpx-…`), réglage de la voix dans `state.practice.cpVoiceOff`.
- Tests Chromium en local : cp 18/18, ateliers 15/15, lecture 11/11, exercices 26/26, dictées 72/72 pour chacune des 4 parties, profils 53/53, parent 20/20, niveaux 17/17, leçons, colonne (9 niveaux), parcours aléatoires CP et CM2 : 0 échec. Profil CP de la V152 rouvert sans perte.
- Non vérifié : relecture par un enseignant.

## V152 — publiée le 26 décembre 2026 (site public : ateliers 15/15, lecture 11/11, exercices 26/26, leçons sans échec), testée par la famille sur tablette : tout fonctionne
- Ateliers du CM2 : 24 défis, 12 modèles de problèmes à étapes, 21 textes de lecture, 20 consignes de réflexion, 12 travaux libres, 8 simulations 6e, calcul avec des nombres à virgule.
- Deux anciens défis de maths refusaient la bonne réponse : corrigés.
- Tests Chromium en local : ateliers 15/15, lecture 11/11, exercices 26/26, dictées 72/72 pour chacune des 4 parties, profils 53/53, parent 20/20, niveaux 17/17, leçons, colonne (9 niveaux), parcours aléatoires CM2 : 0 échec. Profil de la V151 rouvert sans perte.
- Non vérifié : relecture par un enseignant.

## V151 — publiée le 26 décembre 2026 (site public : exercices 26/26, lecture 11/11, leçons sans échec), testée par la famille : tout fonctionne
- CM2 : 20 leçons ajoutées en fin de matière (182 en tout) et 328 exercices (1 104 en tout, 36 notions, dont des bilans de français et de mathématiques).
- Tests Chromium en local : exercices 26/26, lecture 11/11, dictées 72/72 pour chacune des 4 parties, profils 53/53, parent 20/20, niveaux 17/17, leçons, colonne (9 niveaux), parcours aléatoires CM2 : 0 échec. Profil de la V150 rouvert sans perte.
- Non vérifié : relecture par un enseignant.

## V150 — publiée le 23 décembre 2026 (site public : exercices 26/26, lecture 11/11, dictées 4 à 12 sans échec), testée par la famille : tout fonctionne
- CM2 enrichi partout : 776 exercices (34 notions, toutes les matières), 12 dictées, 12 sujets d'écriture, 15 textes de lecture.
- Tests Chromium en local : exercices 26/26, lecture 11/11, dictées 72/72 pour chacune des 4 parties, profils 53/53, parent 20/20, niveaux 17/17, leçons, colonne (9 niveaux), parcours aléatoires CM2 : 0 échec.
- Non vérifié : relecture par un enseignant.

## V149 — publiée le 23 décembre 2026 (site public : lecture 11/11, exercices 26/26), validée par la famille sur tablette
- Lecture CM2 : 12 textes ajoutés (15 en tout), écran de choix par niveau ; la réponse rédigée n'est plus effacée quand on répond aux questions.
- Tests Chromium en local : lecture 11/11, exercices 26/26, profils 53/53, parent 20/20, dictées 94/94, niveaux 17/17, leçons, colonne, parcours aléatoires CM2 : 0 échec.
- Non vérifié : relecture par un enseignant.

## V148 — publiée le 23 décembre 2026 (site public : 26/26), validée par la famille sur tablette
- « Exercices par notion » CM2 : 544 exercices, 68 séries, 25 notions ; accès par la colonne, les matières et les leçons.
- Tests Chromium en local : exercices 26/26 ; leçons, colonne, profils 53/53, parent 20/20, dictées 94/94, niveaux 17/17, parcours aléatoires CM2 : 0 échec.
- Non vérifié : relecture par un enseignant.

## V147 — publiée le 23 décembre 2026 (site public : 27/27)
- 48 exercices de passé composé en six séries (choix et réponses écrites, indices, reprise des erreurs), depuis la leçon CM2 et la colonne.
- Tests Chromium en local : passé composé 27/27 ; leçons, colonne, profils 53/53, parent 20/20, dictées 94/94, niveaux 17/17, parcours aléatoires CM2 et CE1 : 0 échec.
- Validée sur tablette avec la V148.

## V146 — publiée (site public vérifié : pied de page « V146 » le 23 décembre 2026)
- Textes et progression selon le niveau de l'enfant : dossier annuel, espace parent, écran famille, profil scolaire.
- Encadré « Outil construit pour le CM2 » hors CM2 (espace parent, référentiel, pilotage annuel).
- Tests Chromium en local : niveaux 17/17, profils 53/53, parent 20/20, dictées 94/94, 0 échec ailleurs.
- Non vérifié : tablette, impression du dossier.

## Non fait
- Non testé : Safari / iPhone / iPad, Firefox, vraies données familiales, impression.
- Zip V141 et passation jamais reçus (travail fait sur le `index.html` du dépôt).

## Décisions prises
- V142 : correctifs uniquement. V143 : une seule nouveauté, demandée (dictée lue à voix haute).
- Clés et format du stockage inchangés ; aucun effacement automatique.
- Numéros de leçons CM2 conservés (ils servent d'identifiants de progression).
- Sauvegarde illisible : copie conservée dans `…_illisible` avant remplacement.

## À décider (non corrigé)
- Colonne latérale visible sur l'écran famille : outils CM2 appliqués à l'enfant actif quel que soit son niveau.
- Référentiel, bilans, audit et pilotage annuel de l'espace parent : toujours ceux du CM2 pour tous (signalé par un encadré depuis la V146) ; les adapter par niveau est un chantier de contenu.
- Boutons « Mission 6e » et « Retour Mission 6e » affichés à tous les niveaux ; compteur d'en-tête « leçons ».
- Profil « Mon enfant » créé automatiquement.
- CM2, série des arrondis d'entiers : environ 4 questions sur 100 portent sur un nombre déjà rond (réponse juste, question trop facile).

## Fichiers importants
- `index.html` : toute l'application.
- `CHANGELOG.md` : détail des changements ; `docs/DIAGNOSTIC_V142.md` : diagnostic, déploiement.
- `docs/MATRICE_TESTS_V142.md` : matrice PASS / FAIL / NON TESTÉ.
- `tests/` : scripts Playwright (`profiles`, `parent`, `sidebar`, `lessons`, `monkey`, `dictation`, `niveaux`, `exercices`, `lecture`, `ateliers`, `cp`, `cp2`, `cp3`, `ce1`, `cm1`, `cm2b`, `erreurs`, `calendrier`, `crawl`, `matrice`, `audit-niveau`).

## Prochaine étape exacte
1. Publier la V164 après accord, puis sur la tablette : ouvrir le dossier annuel d'un enfant qui n'est pas en CM2, et vérifier que les points réussis reviennent « à revérifier » trois jours après.
2. Après quelques jours d'usage, voir si les causes repérées et les exercices proposés sont justes, et ajuster.
3. « Mes erreurs » pour les autres niveaux (CE2, collège) : seulement sur demande (il faudrait d'abord y créer des exercices).
4. Essayer la V163 sur la tablette avec un profil CM1 (exercices, dessins, textes à écouter, « Mes erreurs »). Comparer les autres matières et les autres niveaux au programme : seulement sur demande.
Retour arrière : `index.html` de la V163 (commit c136cf1 sur `main`) ; les données des enfants ne sont pas touchées.
