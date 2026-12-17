# État du projet — Mission École (17 décembre 2026)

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
- V145 (fusionnée le 16 décembre 2026) : mot de secours pour remplacer un code parent oublié. Site publié : dictées 94/94 sur Chromium ; confirmé par la famille sur tablette Samsung le 17 décembre 2026 (mot de secours ajouté, « Code oublié ? » fonctionne).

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
- Textes et écrans parent encore « CM2 » pour les autres niveaux.
- Profil « Mon enfant » créé automatiquement.

## Fichiers importants
- `index.html` : toute l'application.
- `CHANGELOG.md` : détail des changements ; `docs/DIAGNOSTIC_V142.md` : diagnostic, déploiement.
- `docs/MATRICE_TESTS_V142.md` : matrice PASS / FAIL / NON TESTÉ.
- `tests/` : scripts Playwright (`profiles`, `parent`, `sidebar`, `lessons`, `monkey`, `dictation`, `crawl`, `matrice`).

## Prochaine étape exacte
Aucune action en attente. Deux points ouverts, à trancher par la famille :
1. Écran « Code oublié ? » sans mot de secours : le message ne dit pas quoi faire (saisir le code, puis « Ajouter un mot de secours »). Texte à clarifier si accord.
2. Code oublié sans mot de secours enregistré : aucune sortie dans l'application. À décider (toute sortie simple affaiblit le verrou).
Puis les points « À décider » ci-dessus.
Retour arrière : `index.html` du commit de la V144 sur `main` ; les données des enfants ne sont pas touchées.
