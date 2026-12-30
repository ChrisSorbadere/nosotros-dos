# PIEGES — Nosotros Dos

## À retenir
- [2026-12-30] Chris tient à son icône violette néon (deux cœurs, liste, crayon) — Faire plutôt : ne pas la remplacer, même si le design change.
- [2026-12-30] Dépôt et site publics — Faire plutôt : jamais de photo en clair. Seul `fotos/fotos.bin` (chiffré AES-GCM) y est, à la demande de Chris ; la clé ne doit jamais entrer dans le dépôt. Les autres photos s'ajoutent dans l'appli et restent sur le téléphone.
- [2026-12-30] Avant tout nouvel APK, publier la version web et faire faire la « Copia en texto » à Chris (une réinstallation peut effacer les données).

## Pièges rencontrés
- [2026-12-30] Téléphone de Chris : écran de 317 px de large, textes agrandis d'environ 25 % et mode sombre. Tout nouvel écran se teste ainsi. `--z` et `--k` (fonction `measure()`) compensent l'agrandissement ; la classe `dentro` évite de compter deux fois les barres d'Android.
- [2026-12-30] Export muet dans l'APK : le WebView ne télécharge pas les fichiers. Partage natif (Filesystem + Share), sinon copie en texte.
- [2026-12-30] `history.back()` à la fermeture d'une carte, suivi d'une réouverture rapide, faisait quitter la page. L'entrée d'historique reste donc en place.
- [2026-12-30] Page Comodín : le grand « & » décoratif débordait sur les boutons et bloquait les clics. Tout décor doit avoir `pointer-events: none` et un parent en `overflow: hidden`.
