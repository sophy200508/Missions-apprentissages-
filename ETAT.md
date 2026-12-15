# État du projet — Mission École (15 décembre 2026)

## Fait (V142, fusionnée dans `main` et publiée le 15 décembre 2026)
- Plantage au chargement corrigé (`cpOfficialLessonMap` utilisé avant sa déclaration) : « Ouvrir son espace », défis et ateliers refonctionnent.
- Leçons CE2 et CM1 réparées (variables inexistantes dans le gabarit).
- CM2 : emplacements vides fr:19 et math:22 neutralisés sans décaler les numéros (162 leçons réelles).
- 9 identifiants de leçons en double rendus uniques (CP `…-2`, CM1 `cm1-51b` à `cm1-56b`).
- Dossier annuel imprimable, réinitialisation (niveau conservé), suppression du dernier enfant corrigés.
- Version harmonisée en V142 (`APP_VERSION`).
- Tests Playwright (Chromium) : 0 échec sur les 9 niveaux, en local puis sur le site publié.
- Site publié vérifié (V142) et confirmé par la famille sur tablette Samsung : tout fonctionne.

## En attente de fusion (V143, branche `claude/elegant-turing-x73y2s`)
- Atelier Dictées : lecture à voix haute, lente par défaut, passage par passage (dit deux fois, ponctuation annoncée).
- Testé dans Chromium avec une voix simulée (47/47) ; voix réelle non vérifiée.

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
- `CHANGELOG.md` : détail des correctifs.
- `docs/DIAGNOSTIC_V142.md` : diagnostic, problèmes restants, déploiement.
- `docs/MATRICE_TESTS_V142.md` : matrice PASS / FAIL / NON TESTÉ.
- `tests/` : scripts Playwright (`profiles`, `parent`, `sidebar`, `lessons`, `monkey`, `dictation`, `crawl`, `matrice`).

## Prochaine étape exacte
1. Fusionner la demande V143 sur GitHub, puis recharger le site sur la tablette (pied de page « V143 »).
2. Ateliers → Dictées : essayer « Écouter tout le texte » puis « Commencer la dictée » ; juger la voix et la vitesse.
3. En cas de souci : capture d'écran + message affiché sous les boutons.
Retour arrière : `index.html` du commit `e77189a` (V142) ; les données des enfants ne sont pas touchées.
