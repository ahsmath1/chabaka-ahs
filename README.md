# شبكات مسهمة — تطبيق مستقل

Application web autonome, utilisable hors ligne après son premier chargement. Elle ne dépend pas de la PWA Sudoku. Servir ce dossier en HTTP local (par exemple `npx serve .`), ouvrir la page dans un navigateur récent, régler les paramètres et choisir **إنشاء الشبكات**. Le service worker met l'application en cache pour les usages suivants et le navigateur peut l'installer comme PWA.

## Jeu et références

Les PDF 02 et 03 montrent une grille intégrée dense, proche de 13 × 13 cellules, avec définitions dans certaines cellules, flèche vers la gauche pour les réponses horizontales et vers le bas pour les verticales. Les réponses traversent les cellules blanches et partagent leurs lettres. Les documents ne donnent pas de niveau mesuré. Cette première version génère des réseaux plus petits (4 à 8 réponses reliées), et affiche ses critères réglables; elle ne prétend pas reproduire la densité exacte des pages sources.

Le dictionnaire `data/lexicon.json` est un petit jeu original rédigé pour ce projet; il ne reprend pas les définitions des exemples. Les définitions sont des formulations pédagogiques originales, pas des citations de dictionnaire ni des faits externes certifiés. Le dictionnaire peut être modifié depuis l’interface (ajout, correction, retrait) ou en éditant le JSON. Les données locales sont enregistrées dans le navigateur.

## Critères de génération

- Longueur: réponses de 3 à 7 lettres arabes (réglable).
- Vocabulaire: catégories et taille du dictionnaire local.
- Définition: une définition courte, conçue pour une réponse exacte; sélection aléatoire parmi les entrées compatibles.
- Croisements: chaque nouvelle réponse doit partager au moins une lettre exacte avec le réseau et ne peut contredire aucune lettre déjà posée.
- Structure: 10 réponses par grille par défaut, réglables entre 8 et 12; la page A4 bascule en portrait ou paysage pour agrandir la grille selon ses proportions. Génération refusée si un réseau complet validé n’est pas trouvé.
- Validation: toutes les entrées ont une réponse de la longueur attendue; toutes les cellules communes ont la même lettre; aucun indice n’est orphelin.

Le nombre de grilles est réglable. Les réponses restent dans l’état interne/local pour validation, et ne sont jamais affichées dans le PDF. Exporter via le bouton PDF ou la boîte d’impression du navigateur: papier A4, portrait. Chaque puzzle est une page; seule la mention exacte `générer par Ahb` apparaît sous la grille. Le numéro de page est omis.

## Arabe et impression

L’interface est RTL avec police système arabe et solutions conservées en Unicode NFC. Le moteur parcourt les réponses en sens de grille: horizontales de droite à gauche et verticales de haut en bas. L’impression utilise du texte HTML lié, des cases assez larges et un SVG pour les flèches. Vérifier le réglage « arrière-plans » de l’imprimante si les cases noires sont absentes.

