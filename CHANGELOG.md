# Journal des modifications — Mission École

## V142 — stabilisation (15 décembre 2026)

Aucune nouvelle fonctionnalité. Uniquement des réparations, vérifiées dans un navigateur.

### Corrigé

1. **L'application ne démarrait plus** (écran bloqué sur « Chargement de tes missions… », « Ouvrir son espace » introuvable, défis et ateliers en erreur).
   Cause : une instruction utilisait la table `cpOfficialLessonMap` avant sa déclaration ; le script s'arrêtait à cet endroit et tout ce qui suivait (banques de dictées, calcul, ateliers, affichage initial) restait inutilisable. L'instruction a été déplacée juste après la déclaration. Le défaut existait depuis la V129 au moins.
2. **Toutes les leçons CE2 plantaient à l'ouverture** (`deepening is not defined`) et **toutes les leçons CM1** aussi (`qualityGuide is not defined`) : deux variables du gabarit CP avaient été recopiées sans exister dans ces niveaux. Elles ont été retirées des gabarits CE2 et CM1.
3. **CM2 : deux emplacements vides dans les listes de leçons** (Français n° 20, Mathématiques n° 23, dus à une double virgule). Conséquences : total affiché faux (164 au lieu de 162), 100 % impossible à atteindre, et la « Mission du jour » pouvait planter en arrivant sur l'emplacement vide. Les numéros des leçons n'ont pas été décalés (ils servent d'identifiants de progression) ; le code compte et parcourt désormais uniquement les leçons réelles.
4. **Identifiants de leçons en double** : 3 en CP et 6 en CM1. Valider une leçon validait aussi sa « jumelle » sans qu'elle ait été faite. Les jumelles ajoutées en dernier ont reçu un identifiant propre (`…-2` en CP, `cm1-51b` à `cm1-56b` en CM1).
5. **Dossier annuel imprimable** : « Générer le dossier imprimable » plantait (`today is not defined`).
6. **Réinitialiser la progression** remettait l'enfant en CM2 : le niveau scolaire est maintenant conservé.
7. **Suppression du dernier enfant** : il réapparaissait au rechargement de la page (une ancienne copie de sa progression n'était pas effacée).
8. **Reprise d'une très ancienne sauvegarde** : l'historique de positionnement CP était vidé par un filtre mal écrit.
9. **Sauvegarde illisible** : avant qu'elle ne soit remplacée, une copie est maintenant conservée dans le navigateur (`missionCM2_illisible`, `missionCM2Profiles_illisible`).

### Harmonisé

- Version unique **V142** : constante `APP_VERSION` dans le script, en-tête, pied de page et messages de diagnostic (auparavant : 138, 140 et 141 selon l'endroit).

### Données existantes

- Rien n'est effacé ni réinitialisé au chargement. Les clés de stockage (`missionCM2`, `missionCM2Profiles`) et leur format sont inchangés.
- Seul effet visible possible : un enfant qui avait validé l'une des 9 leçons « jumelles » (point 4) verra la seconde repasser à « à faire ».

### Ajouté (hors application)

- `tests/` : tests automatiques Playwright. `docs/DIAGNOSTIC_V142.md` : diagnostic, problèmes restants, déploiement. `docs/MATRICE_TESTS_V142.md` : matrice PASS / FAIL / NON TESTÉ.
