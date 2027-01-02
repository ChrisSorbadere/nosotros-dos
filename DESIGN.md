# DESIGN — Nosotros Dos : « Portada »

Direction choisie par Chris le 30/12/2026 : Blanca et Chris font la une d'un magazine ; chaque velada terminée devient un numéro de la collection.

- **Fond** : pastel au choix dans Ajustes (rosa `#FDEEEA` par défaut, cielo, menta, vainilla) via `data-fondo` ; barre du bas et feuilles en blanc.
- **Lista** : mêmes tuiles et dessins que Barajas ; les onglets sont trois tuiles avec leur compteur.
- **Palette** : blanc `#FFFFFF`, encre marine `#14233F`, texte secondaire `#56627A`, filets `#DFE5EE`, rouge `#C4173A` (action, titre, comodín), nuit `#0B1020` (portada finale). Tout passe par les variables `--c-*`.
- **Polices** (OFL, dans `fonts/`) : Bodoni Moda 400/600 pour les titres et les questions, Figtree 400/600 pour le reste.
- **Signature** : le titre « Nosotros Dos » en très grand sur la photo ; la portada de fin, numérotée et partageable.
- **Barajas** : une tuile colorée et illustrée par paquet (SVG à plat, constante `ART`), la première de chaque thème en pleine largeur. Tons tirés de leurs photos : vert de la robe, ciel, soleil, rose, menthe. Recuerdos montre une de leurs photos.
- **Corazones al viento** : petits cœurs translucides qui tombent comme des feuilles sur tous les écrans (calque `#viento`, `z-index: 40`, sans clics). Opacité de 13 à 36 % pour garder le texte lisible ; désactivables dans Ajustes.
- **Vocabulaire** : « página », « portada », « número », « Entrevista a Blanca ».
- **Photos** : cadrées sur le point `fx/fy` placé entre les deux visages ; le titre et la date sont sur une bande à part, au-dessus de la photo : noir sur blanc (photo claire) ou blanc sur noir (photo sombre), jamais sur les visages. Sans photo : aplat rouge et grand « & ».
- **Interdits** : emojis comme icônes, dégradés décoratifs, cartes flottantes ombrées, troisième police, texte sur les visages.
