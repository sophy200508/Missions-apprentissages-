# État du projet — Mission École (15 décembre 2026)

## Fait (V142, branche `claude/elegant-turing-x73y2s`, 5 commits locaux)
- Plantage au chargement corrigé (`cpOfficialLessonMap` utilisé avant sa déclaration) : « Ouvrir son espace », défis et ateliers refonctionnent.
- Leçons CE2 et CM1 réparées (variables inexistantes dans le gabarit).
- CM2 : emplacements vides fr:19 et math:22 neutralisés sans décaler les numéros (162 leçons réelles).
- 9 identifiants de leçons en double rendus uniques (CP `…-2`, CM1 `cm1-51b` à `cm1-56b`).
- Dossier annuel imprimable, réinitialisation (niveau conservé), suppression du dernier enfant corrigés.
- Version harmonisée en V142 (`APP_VERSION`).
- Tests Playwright (Chromium) : 0 échec sur les 9 niveaux.

## Non fait
- **Rien n'est publié** : l'envoi sur GitHub est refusé (403, pas d'accès en écriture). `main` est toujours en V141.
- Pas de demande de fusion ouverte.
- Non testé : site publié, Safari / iPhone / iPad, Firefox, vraies données familiales, impression, pièces jointes image/PDF.
- Zip V141 et document de passation jamais reçus (travail fait sur le `index.html` du dépôt).

## Décisions prises
- Aucune nouvelle fonctionnalité, correctifs minimaux uniquement.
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
- `tests/` : scripts Playwright (`profiles`, `parent`, `sidebar`, `lessons`, `monkey`, `crawl`, `matrice`).

## Prochaine étape exacte
1. Reconnecter GitHub (https://claude.ai/connect-github) puis pousser la branche et ouvrir la demande de fusion ;
   **ou** déposer à la main le `index.html` V142 sur `main`.
2. Attendre 1 à 2 minutes, recharger le site en forçant le cache : le pied de page doit afficher « Mission École V142 ».
3. Vérifier sur l'appareil de la famille : écran des enfants, « Ouvrir son espace », une dictée.
Retour arrière : remettre le `index.html` du commit `6adad20`.
