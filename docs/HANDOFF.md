# Passation : ce qui a été fait avant Claude Code

Travail fait le 23/11/2026 avec Claude sur claude.ai, dans le projet « prof particulier ». L'app y est publiée comme page privée : https://claude.ai/artifact/BQ3xY42E21ZixPwGS1Z4Uy. Ce dossier en contient le code exact.

## L'étudiant
- 1re année de bachelier en comptabilité à l'EPHEC, année 2026-2027.
- Il veut un prof strict mais humain, des réponses courtes, et uniquement le contenu de ses cours.
- Il préfère des supports visuels et épurés avec peu de texte : surlignage fluo, mots entourés, flèches, un code couleur par matière.
- Il débute en code.

## Les sources utilisées
- **Compta** : fardes théoriques OJ I à VI (énoncés et quelques corrections), TP fardes 1 à 4 (Concepts de base, Analyse de factures, Les greniers de Manon, ProSystem), dossier EVENTS.
- **Maths financières** : théorie des chapitres 1 à 4 (pourcentages, intérêts simples, intérêts composés, annuités de remboursement), fascicule d'exercices 2026-2027 avec son formulaire.
- **Néerlandais** : grammaire Q1 (théorie et exercices du syllabus), vocabulaire général, liste des verbes irréguliers.
- **Anglais** : syllabus Q1 (grammar notes), Pronunciation help, Gen Z in the workplace, Small talk.

Les PDF originaux sont dans le projet claude.ai. Dépose-les dans `docs/cours/` pour que Claude Code les lise. Les textes extraits des deux syllabus de langues y sont déjà.

## Ce qui manque dans les cours (ne pas inventer)
- Les forfaits TVA du PC et du smartphone mixtes. Celui de la voiture (35 %) est confirmé par la facture STEVENY.
- La théorie des factures d'acompte : la farde IV partie 3 ne contient que des énoncés.
- La théorie des annuités de placement et des indices : seul le formulaire est disponible, et le tableau IPC n'existe qu'en PDF.
- Le corrigé des exercices intracommunautaires. Les grilles affichées se déduisent des écritures de la farde V et du formulaire de déclaration.
- Les dates limites de dépôt et de paiement de la déclaration TVA.

## Ce qui a été construit, dans l'ordre
1. L'app : 4 cours, 29 chapitres, 169 exercices et 131 questions de quiz. Tous les résultats chiffrés ont été recalculés.
2. Les fiches visuelles avec un code couleur par matière : jaune = règle ou définition, vert = compte ou formule, bleu = grille TVA ou exemple, rose = piège, entouré = chiffre ou mot-clé, flèche = donc. Le même code est dans une feuille de calcul séparée, « Code couleur des fiches ».
3. La refonte au style Apple, puis la création du skill `site-epure-style-apple`.
4. Les fiches inspirées des synthèses modèles : couverture par matière, titres sur bande colorée, sous-titres formulés comme des actions, formule et exemple côte à côte, ⚠ pour les pièges, « Où trouver l'info », mini-schémas.
5. L'effet verre translucide et le relief léger.

## Prochaine étape demandée par l'étudiant
Améliorer les **exercices** et les **quiz**. Commence par lui demander ce qui le gêne : la difficulté, la clarté des corrections, la formulation des questions, ce qui manque. Pistes possibles, à valider avec lui avant de les faire :
- un mode « je ne capte pas » qui réexplique autrement, avec un exemple concret ;
- des exercices de compta où l'on remplit les écritures ligne par ligne (compte, libellé, débit, crédit, grilles) et qui sont corrigés automatiquement ;
- plus d'exercices tirés des fardes TP (Les greniers de Manon, ProSystem, EVENTS) ;
- un historique des notes de quiz et des points faibles dans le temps.

## Comment vérifier une modification
1. `python3 build.py`
2. `node tools/valider.js`
3. Ouvrir `index.html` et tester à environ 1280 px puis 390 px de large, en mode clair et en mode sombre.
