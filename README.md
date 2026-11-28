# Étude EPHEC Bloc 1

Ton app d'étude : fiches, exercices, quiz et révisions pour la compta, les maths financières, le néerlandais et l'anglais.

## Démarrer avec Claude Code (une seule fois)

1. **Installe Claude Code** en suivant la page officielle : https://docs.claude.com/en/docs/claude-code/setup. Elle donne la commande exacte pour Mac, Windows et Linux.
2. **Dézippe ce dossier** où tu veux, par exemple dans `Documents`.
3. **Ouvre un terminal dans le dossier** :
   - Mac : clic droit sur le dossier `etude-ephec`, puis Services > Nouveau terminal au dossier (ou ouvre Terminal, tape `cd `, glisse le dossier dans la fenêtre et appuie sur Entrée).
   - Windows : ouvre le dossier, clique dans la barre d'adresse, tape `cmd` et appuie sur Entrée.
4. **Lance Claude Code** : tape `claude` et appuie sur Entrée. Connecte-toi avec ton compte Claude si on te le demande.
5. **Premier message à écrire** :
   > Lis CLAUDE.md et docs/HANDOFF.md, puis on améliore les exercices et les quiz.

Claude Code lit automatiquement `CLAUDE.md` : il connaît déjà le projet, tes règles (le contenu vient uniquement de tes cours) et ton style.

## Voir l'app
En ligne : https://senymendactms-art.github.io/etude-ephec/
- **Installer sur téléphone ou tablette** : iPhone/iPad, ouvre le lien dans Safari, bouton Partager, « Sur l'écran d'accueil ». Android, Chrome, menu ⋮, « Installer l'application ».
- **Installer sur PC** : Chrome ou Edge, icône d'installation à droite de la barre d'adresse.
- Après une première ouverture, l'app marche sans internet.

En local : double-clique sur `index.html` (sans l'installation ni le mode hors ligne).

## Passer ta progression d'un appareil à l'autre
Onglet « Aujourd'hui », tout en bas : Exporter sur l'appareil A, puis Importer le fichier sur l'appareil B. Les deux progressions sont fusionnées.

## Mettre en ligne une nouvelle version
`python3 build.py`, `node tools/valider.js`, puis `git add -A && git commit -m "…" && git push`. GitHub Pages met le site à jour en une minute environ.

## Après une modification
Claude Code le fait pour toi, mais tu peux aussi le faire toi-même :
```
python3 build.py
node tools/valider.js
```
Il te faut Python 3 et Node.js. Claude Code peut t'aider à les installer s'ils manquent.

## Conseils
- Dépose tes PDF de cours dans `docs/cours/`, pour que Claude s'y réfère au lieu de deviner.
- Demande une chose à la fois, et regarde le résultat dans le navigateur avant de passer à la suite.
- Si tu veux garder un historique de tes versions, demande à Claude Code : « initialise git et fais un premier commit ».
