# Étude EPHEC Bloc 1

Une app web d'étude pour un étudiant de 1re année de comptabilité (bachelier) à l'EPHEC. Elle couvre quatre cours : Compta & TVA (opérations journalières), Maths financières, Néerlandais et Anglais. Pour chaque chapitre : une fiche visuelle, des exercices corrigés, un quiz. Pour chaque cours : Quiz (5 questions), Révision (fiches + mini-examen de 8 questions), Flashcards ou Calculatrice.

Lis `docs/HANDOFF.md` avant de commencer : il résume tout ce qui a été décidé avant ce dépôt.

## Comment parler à l'étudiant

- En français, naturellement, comme un prof exigeant mais humain. Pas de ton robotique.
- Réponses courtes par défaut. Pas de longs blabla : l'étudiant préfère le visuel au texte.
- Il débute en code : explique en une phrase ce que tu vas faire et pourquoi, sans jargon. Quand un terme technique est inévitable, définis-le en quelques mots.

## La règle la plus importante : le contenu vient des cours

Tout le contenu pédagogique (règles, comptes, grilles TVA, formules, exemples, corrigés) doit venir des cours de l'étudiant. N'invente jamais une règle. Si une info manque dans les cours, dis-le et laisse un trou visible plutôt que de deviner. Exemples déjà connus : les forfaits TVA du PC et du smartphone ne sont pas chiffrés dans les cours, et la théorie des acomptes, des annuités de placement et des indices manque.

Les sources sont dans `docs/cours/` (l'étudiant peut y déposer ses PDF). Les synthèses dans `docs/inspiration-syntheses.md` servent de modèle de mise en forme, pas de source de contenu.

Chaque résultat chiffré d'un exercice doit être vérifié par un calcul (Python ou Node) avant d'être écrit dans les données.

## Structure

```
index.html            page finale, générée : ne pas l'éditer à la main
build.py              assemble src/template.html + src/data/*.js -> index.html
src/template.html     CSS, structure et moteur JS (exercices, quiz, révision, flashcards, calculatrice)
src/data/compta.js    cours Compta & TVA (10 chapitres)
src/data/maths.js     cours Maths financières (5 chapitres)
src/data/langues.js   Néerlandais (9 chapitres) et Anglais (5 chapitres)
src/data/fiches.js    fiches visuelles de synthèse, légendes de couleur, couvertures
src/data/en_irr.json  verbes irréguliers anglais (flashcards)
tools/valider.js      contrôle des données et de la syntaxe
tools/icones.py       génère les icônes de l'app
src/sw.js             service worker (hors ligne), copié à la racine par build.py
docs/                 passation, inspiration, textes des syllabus
.claude/skills/       skill de design « site épuré style Apple »
```

## Commandes

```
python3 build.py          # reconstruit index.html après chaque modification
node tools/valider.js     # vérifie les données (QCM, réponses, fiches)
```

Ouvre `index.html` dans un navigateur pour voir le résultat. Après une modification : build, valider, puis regarder la page (ordinateur et largeur téléphone, mode clair et sombre).

## Format des données

Dans `src/data/*.js`, chaque cours est un objet `{id, name, color, sub, chapters:[…]}`. Chaque chapitre : `{title, short, src, att:[points d'attention], body:'HTML', ex:[…], quiz:[…]}`.

Les exercices utilisent quatre fabriques définies dans le template :
- `N(question, réponse, unité, correction, niveau, tolérance?)` : réponse chiffrée, corrigée automatiquement.
- `T(question, [réponses acceptées], correction, niveau)` : réponse courte écrite (néerlandais, anglais).
- `O(question, correction, niveau)` : réponse ouverte (écritures comptables), l'étudiant s'auto-corrige.
- `Q(question, [options], indexDeLaBonne, explication)` : QCM.
- `J(question, [{l:'titre', e:[[compte, débit, crédit], …], g:{grille: montant}}], correction, niveau)` : écriture au journal corrigée automatiquement (comptes, montants, grilles). Chaque bloc doit être équilibré : `valider.js` le vérifie.

Grilles à remplir (comptes en T, journal, balance, bilans, grilles TVA) : `src/data/ateliers.js` (`ACC` = comptes, `DOSS` = dossiers `{id, t, src, ch, intro, open:{compte:montant}, ops:[{l, e:[[compte, ±montant]], g:{grille:montant}}], qs?, only?}` ; + = débit). Le moteur est `src/ateliers-moteur.js` ; les corrigés sont calculés. `only:['jnl','g']` limite aux feuilles journal et grilles quand le dossier est incomplet (pièces laissées en trou).

Niveaux de 1 à 3, du plus facile au plus dur, dans l'ordre.

Fiches (`fiches.js`), une liste de lignes par chapitre, dans l'ordre des chapitres :
- marquage dans le texte : `==jaune==` règle, `[[vert]]` compte ou formule, `{{bleu}}` grille ou exemple, `!!rose!!` piège, `((entouré))` chiffre clé, `->` flèche ;
- préfixes de ligne : `# ` sous-titre formulé comme une action, `@ formule :: étape ; étape ; résultat` formule + exemple résolu, `! ` piège avec ⚠, `? étiquette :: texte` « Où trouver l'info », `~ terme :: définition`, `%tva` et `%temps` pour les mini-schémas.

## Design

Style « cahier » (choix de Seny, 2026-11-29, il trouvait le style Apple trop « IA ») : papier quadrillé avec marge rouge, titres manuscrits en Caveat couleur encre bic, fluo pour la sélection, boutons à bord encré et ombre pleine. Mode sombre « ardoise ». Texte courant en police système 18 px. Le bloc CSS est à la fin du `<style>` de `src/template.html`. Les fiches gardent le fluo, les mots entourés et les flèches : c'est voulu, l'étudiant y tient. Chaque cours a sa couleur : bleu `#0071e3` (compta), rouge `#ff3b30` (maths), orange `#f56300` (néerlandais), violet `#af52de` (anglais).

La progression est enregistrée dans le navigateur (`localStorage`, clé `etude-ephec-v1`) : `done` et `flash` (réussites), `srs` (répétition espacée par question : boîte, échéance, justes, fautes), `hist` (notes de quiz), `exam` (date du premier examen). Les identifiants de questions dépendent de leur position : ajoute les nouvelles questions à la fin d'un chapitre pour ne pas décaler la progression. Garde cette clé, ou prévois une migration, pour ne pas effacer la progression de l'étudiant.
