# Poules en orbite : contexte du projet

À lire en premier dans une nouvelle discussion. État au 30 décembre 2026, version 8.

## Le projet
Quiz de culture générale loufoque, de 2 à 6 joueurs ou contre des bots. Robin y joue surtout avec sa copine, chacun sur son téléphone. Le jeu est en français, et les réponses à Robin aussi, courtes (il lit sur téléphone).

- Site : https://robs57680-cpu.github.io/poules-en-orbite/ (GitHub Pages, branche `main`, racine)
- Dépôt : `robs57680-cpu/poules-en-orbite`
- Synchronisation : Firebase Realtime Database, projet `poules-en-orbite` (adresse dans `config.js`, règles dans `regles-firebase.json`, déjà publiées)
- Une copie existe en artefact Claude privé, intitulé « Poules en orbite »
- Le lien « poulailler » contient un code secret après `#` : ne jamais l'écrire dans le dépôt

## Fichiers
JavaScript simple, sans compilation ; les scripts partagent des variables globales.

- `engine.js` : règles et réglages d'équilibre, tout en haut. L'état complet est l'objet `G` ; `act(G, joueur, action, valeur)` le fait avancer. `G.v` = format de partie (5) ; `monter()` convertit les anciennes sauvegardes
- `bots.js` : trois niveaux de bots, deux stratégies (`p.voie` : `fusee`, `poules`, `filou`)
- `questions.js` : 2017 questions, 16 thèmes, 3 niveaux. Une ligne = `Question|bonne|5 mauvaises` ; `~` en tête = jamais en mode écrit. Ajouter seulement en fin de bloc, car les questions déjà vues sont repérées par leur position
- `mini.js` : 7 mini-jeux ; `oeufs.js` : récolte ; `progres.js` : XP, niveaux, succès ; `art.js` : dessins et objets à débloquer
- `reseau.js` : liaison entre téléphones ; `pont.js` : la relie à Firebase ; `ui.js` : affichage ; `version.js` : version et mise à jour
- `outils/` : simulations et tests

Réseau : un téléphone, l'hôte, calcule la partie et publie `G` ; les autres envoient des actions numérotées. Pour les duels, chaque téléphone mesure son propre temps. Dans l'artefact, l'état doit rester sous 4 Ko (3 joueurs à distance au maximum) ; sur le site, 6.

## Règles voulues par Robin
- 6 réponses par question ; difficulté au choix ; parties de 30 minutes ou plus
- Ordre des tours fixe, avec un bonus de graines pour ceux qui jouent après
- Écart de niveau : coup de pouce au plus faible, moins de graines sur les questions pour le plus fort
- **Deux victoires équilibrées entre elles** : la fusée (5 pièces puis décollage), ou le poulailler rempli avec les 7 espèces et gardé complet jusqu'au tour suivant. L'équilibre se règle d'abord par le **nombre de poules à acheter** (`PLACES`), pas par la taille à l'écran
- Le prix des poules monte à chaque achat
- Au-delà de 2 pièces de fusée et de la moitié du poulailler, l'avancée est cachée aux autres. Un poulailler complet est annoncé
- Pendant le tour de l'autre : récolte des œufs, à la place de l'écran de question. 4 œufs par boîte, 1-2-4-8-16 graines, 5 boîtes au maximum, œufs périmés à repérer
- Question ratée : l'adversaire la reçoit avec ses six réponses, sans savoir laquelle a été cliquée
- Crasse « écrire la réponse » : en cas de faute, c'est l'adversaire qui juge
- Boulon dévissé : réparation difficile (question, 40 graines, montage du tour perdu)
- Chien de garde : ne protège que si un mini-jeu est réussi, tiré au sort en facile, moyen ou difficile
- Poule ninja : 15 % d'esquive
- Missions et colis qui orientent vers une victoire ou l'autre
- XP selon les actions ; contre des bots seulement, × 0,4 / 0,7 / 1
- Succès : 23, en bronze, argent et or, jamais débloqués en une seule partie

## Équilibre mesuré
Part de victoires du poulailler à deux, bots moyens puis difficiles (700 parties) : Express 42 et 54 %, Normale 47 et 58 %, Longue 49 et 56 %. Point faible connu : partie longue à six, 31 % entre bots moyens.

## Sortir une version
1. Modifier, puis lancer les tests utiles (voir plus bas)
2. Augmenter le même numéro à trois endroits : `VERSION` et `VDATE` dans `version.js`, `version.txt`, tous les `?v=` d'`index.html`
3. Si le contenu de `G` ou les règles changent, augmenter `G.v` (dans `engine.js` et `reseau.js`) et compléter `monter()`
4. Mettre à jour les règles affichées dans `ui.js` (`regles()`)
5. Pousser sur `main`. Le site suit en une minute environ, et le menu du jeu propose « Mettre à jour »
6. Mettre à jour l'artefact avec les mêmes fichiers communs, mais avec `outils/index-artefact.html` comme `index.html` (sans `config.js`, `pont.js`, `firebase/`)

## Tests
À lancer depuis la racine du dépôt :

- `node outils/eq.js 2 300 1` : équilibre des deux victoires (joueurs, parties, niveau des bots de 0 à 2)
- `node outils/nombre.js 2 1` : essaie plusieurs nombres de poules (joueurs, durée 0 à 2)
- `node outils/suc.js` : rythme des succès ; `node outils/botsim.js` : force des bots
- Les fichiers `.py` jouent des parties complètes dans un navigateur (Playwright). Ils attendent une copie du jeu dans `/home/claude/poules/`, avec `index-artefact.html` renommé en `index.html`. `net4.py` demande en plus `srv.js` et le paquet npm `firebase-server`

## Pas encore vérifié
- Les réponses des 1393 dernières questions n'ont pas été relues une par une
- Le jeu a été testé sur des téléphones simulés ; les retours de vraies parties priment sur les chiffres
- Questions posées à Robin, sans réponse pour l'instant : la limite de 5 boîtes d'œufs entre deux de ses tours à 3 joueurs ou plus, et la difficulté à repérer les œufs périmés
