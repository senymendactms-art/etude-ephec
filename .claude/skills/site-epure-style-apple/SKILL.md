---
name: site-epure-style-apple
description: Concevoir ou redessiner un site, une page web, une app ou une interface au style épuré d'Apple (apple.com) - beaucoup de blanc, grande typographie, sections calmes, boutons en pilule, barre de navigation givrée. À utiliser dès que l'utilisateur demande un site « style Apple », « épuré », « minimaliste », « clean », « premium », « sobre », ou veut rendre une interface existante plus propre et plus élégante, même s'il ne cite pas Apple.
---

# Site épuré style Apple

Le but : une page qui donne la même impression qu'apple.com. Calme, aérée, sûre d'elle. Le contenu passe avant la décoration, et chaque écran ne dit qu'une chose.

Ce style tient sur peu d'ingrédients, appliqués avec rigueur. Une page devient « Apple » parce qu'elle est disciplinée, pas parce qu'elle ajoute des effets.

## 1. Les principes

- **Un message par section.** Un grand titre court, une phrase sous le titre, puis le contenu ou l'objet. Si une section a besoin de trois paragraphes pour se justifier, coupe-la en deux.
- **Le vide est un matériau.** Grandes marges, beaucoup d'air entre les sections (80 à 120 px sur ordinateur, 48 à 64 px sur téléphone). Ne remplis pas les espaces « parce qu'il reste de la place ».
- **La typographie fait le design.** Pas d'ornements, pas d'icônes décoratives, pas de dégradés violets. Le contraste vient des tailles et des graisses.
- **Une seule couleur d'accent** pour ce qui est cliquable : liens, boutons, état actif. Tout le reste est en noir, blanc et gris.
- **Des surfaces, pas des bordures.** On sépare les blocs par un fond légèrement différent et des coins arrondis, rarement par des traits.

## 2. Les valeurs de référence

```css
:root{
  color-scheme:light dark;
  --bg:light-dark(#f5f5f7,#000);        /* fond de page */
  --surface:light-dark(#fff,#1c1c1e);   /* cartes, sections claires */
  --ink:light-dark(#1d1d1f,#f5f5f7);    /* texte principal */
  --soft:light-dark(#6e6e73,#a1a1a6);   /* texte secondaire */
  --line:light-dark(#d2d2d7,#38383a);   /* séparateurs fins, rares */
  --accent:#0071e3;                     /* liens et boutons */
}
body{font:17px/1.47 -apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Helvetica Neue",Arial,sans-serif;
     -webkit-font-smoothing:antialiased;background:var(--bg);color:var(--ink)}
h1,h2,h3{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter","Helvetica Neue",sans-serif;
     font-weight:600;letter-spacing:-.022em;line-height:1.07}
```

- **Échelle des titres** : héros 48 à 80 px (`clamp(40px,6vw,80px)`), titre de section 32 à 48 px, sous-titre 21 à 28 px en gris ou en graisse 400, texte 17 px. Quatre tailles au maximum sur une page.
- **Polices** : la police système d'Apple d'abord, puis Inter (Google Fonts) comme repli sur les autres appareils. N'utilise ni police à empattements ni police fantaisie pour l'interface.
- **Couleurs d'accent possibles** (couleurs système d'Apple) : bleu `#0071e3`, rouge `#ff3b30`, orange `#ff9500`, vert `#34c759`, violet `#af52de`, rose `#ff2d55`. Si le site a plusieurs rubriques, chacune peut avoir sa couleur, mais une seule par écran. Un bouton orange `#ff9500` avec du texte blanc se lit mal : prends `#f56300` pour les boutons et garde `#ff9500` pour les grands chiffres.

## 3. Les composants

- **Barre de navigation** : fixe en haut, 48 à 52 px de haut, fond translucide givré (`background:color-mix(in srgb,var(--bg) 72%,transparent);backdrop-filter:saturate(180%) blur(20px)`), texte de 13 à 14 px, une fine ligne en dessous. Le nom à gauche, les liens au centre ou à droite.
- **Héros** : centré ou aligné à gauche, grand titre, une phrase en gris, un ou deux boutons. Rien d'autre.
- **Boutons** : en pilule (`border-radius:980px`), 44 px de haut au minimum, accent plein avec texte blanc pour l'action principale, contour ou simple lien « En savoir plus › » pour l'action secondaire.
- **Cartes et tuiles** : fond `--surface`, coins de 18 à 28 px, pas de bordure, ombre absente ou très douce (`0 2px 12px rgba(0,0,0,.04)`). Une grille de tuiles de tailles variées rappelle la page d'accueil d'Apple.
- **Listes** : comme les Réglages d'iOS. Un groupe de lignes dans une carte arrondie, séparées par des traits fins qui ne touchent pas le bord gauche, avec un chevron › ou une valeur grise à droite.
- **Contrôle segmenté** pour choisir entre deux à cinq vues : une pilule grise qui contient des boutons, l'option active sur fond blanc avec une ombre légère.
- **Formulaires** : champs de 44 px ou plus, coins de 12 px, police à 17 px (16 px au minimum, sinon l'iPhone zoome), fond légèrement gris, pas de bordure épaisse.

## 4. Le mouvement

Un seul effet, discret : une légère apparition (opacité + 12 px de glissement) ou une transition de 200 à 300 ms sur l'état actif. On le désactive sous `prefers-reduced-motion`. Évite les parallaxes, les rebonds et les animations en boucle.

## 5. Mode sombre

Même mise en page, fond noir pur `#000`, surfaces `#1c1c1e`, texte `#f5f5f7`. L'accent ne change pas. Teste les deux modes : un texte gris clair sur blanc ou un gris foncé sur noir sont les erreurs les plus fréquentes.

## 6. Garder ce qui sert l'utilisateur

« Épuré » veut dire enlever le bruit, pas enlever le sens. Si la page contient des éléments fonctionnels voulus par l'utilisateur, garde-les et range-les proprement : un code couleur, des surlignages, des graphiques, des données. Exemple : des fiches de révision avec du surlignage fluo, des mots entourés et des flèches. Le fluo reste dans les fiches, et c'est l'interface autour qui devient sobre. En cas de doute sur un élément fort de l'existant, demande avant de le supprimer.

## 7. Le texte

Le style Apple, c'est aussi la façon d'écrire : des titres de deux à six mots, des phrases courtes, aucun jargon, aucune majuscule décorative, pas de point d'exclamation. Le titre affirme (« Tout ton cours. Sur une page. »), la phrase en dessous précise. Écris dans la langue de l'utilisateur.

## 8. Vérifications avant de livrer

- À 390 px de large : rien ne déborde, les titres passent sur deux lignes au maximum, les boutons font 44 px ou plus.
- À 720 px (une page affichée à côté d'une conversation) : la navigation tient sur une ligne ou défile horizontalement, sans retour à la ligne disgracieux.
- Pas de bordures en pointillé, pas de dégradés criards, pas d'emojis en guise d'icônes, pas de texte en majuscules espacées.
- Une seule couleur d'accent visible par écran (hors contenu fonctionnel comme un code couleur).
- Contraste suffisant en mode clair et en mode sombre.
- Les interactions existantes fonctionnent toujours après une refonte. Garde les identifiants et les classes que le script utilise, ou mets le script à jour.
