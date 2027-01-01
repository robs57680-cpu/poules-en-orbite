# Poules en orbite : contexte du projet

À lire en premier dans une nouvelle discussion. État au 1er janvier 2027, version 10.

## Le projet
Quiz de culture générale loufoque, de 2 à 6 joueurs ou contre des bots. Robin y joue surtout avec sa copine, chacun sur son téléphone. Le jeu est en français, et les réponses à Robin aussi, courtes (il lit sur téléphone).

- Site : https://robs57680-cpu.github.io/poules-en-orbite/ (GitHub Pages, branche `main`, racine)
- Dépôt : `robs57680-cpu/poules-en-orbite`
- Synchronisation : Firebase Realtime Database, projet `poules-en-orbite` (adresse dans `config.js`, règles dans `regles-firebase.json`, déjà publiées)
- Une copie existe en artefact Claude privé, intitulé « Poules en orbite »
- Le lien « poulailler » contient un code secret après `#` : ne jamais l'écrire dans le dépôt

## Fichiers
JavaScript simple, sans compilation ; les scripts partagent des variables globales.

- `engine.js` : règles et réglages d'équilibre, tout en haut. L'état complet est l'objet `G` ; `act(G, joueur, action, valeur)` le fait avancer. `G.v` = format de partie (7) ; `monter()` convertit les anciennes sauvegardes
- `bots.js` : trois niveaux de bots, trois stratégies (`p.voie` : `fusee`, `poules`, `filou`, une par victoire)
- `questions.js` : 2017 questions, 16 thèmes, 3 niveaux. Une ligne = `Question|bonne|5 mauvaises` ; `~` en tête = jamais en mode écrit. Ajouter seulement en fin de bloc, car les questions déjà vues sont repérées par leur position
- `mini.js` : 11 mini-jeux, qui servent aussi de défis du chien ; `oeufs.js` : récolte ; `progres.js` : XP, niveaux, succès ; `art.js` : dessins et objets à débloquer
- `reseau.js` : liaison entre téléphones ; `pont.js` : la relie à Firebase ; `ui.js` : affichage ; `version.js` : version et mise à jour
- `outils/` : simulations et tests

Réseau : un téléphone, l'hôte, calcule la partie et publie `G` ; les autres envoient des actions numérotées. Pour les duels, chaque téléphone mesure son propre temps. Dans l'artefact, l'état doit rester sous 4 Ko (3 joueurs à distance au maximum) ; sur le site, 6.

## Règles voulues par Robin
- 6 réponses par question ; difficulté au choix ; parties de 30 minutes ou plus
- Ordre des tours fixe, avec un bonus de graines pour ceux qui jouent après
- Écart de niveau : coup de pouce au plus faible, moins de graines sur les questions pour le plus fort
- **Trois victoires équilibrées entre elles** : le Parrain (ligne suivante), la fusée (5 pièces puis décollage), ou le poulailler rempli avec les 7 espèces gardé complet jusqu'au tour suivant, puis question du jury réussie (ratée : une poule au hasard s'en va). Un seul renard peut viser un poulailler complet entre deux passages du jury (`p.jr`). L'équilibre se règle d'abord par le **nombre de poules à acheter** (`PLACES`), pas par la taille à l'écran
- Le Parrain (v10) : chaque type de crasse réussi donne une plume, une seule fois (`p.pl`). Avec `PLUMES` plumes, le Grand Casse est annoncé ; au tour suivant, duel contre le joueur le mieux placé (`casseDuel`). Gagné : victoire. Perdu ou égalité : 2 plumes en moins (`AMENDE`). Crasse bloquée par un chien : une plume en moins. Esquive ninja : ni gagnée ni perdue. Crasse collective : une seule plume
- Nombre de crasses libre par tour, +25 % à chaque crasse du même tour (`RAFALE`, compteur `G.cn`). Les crasses qui rapporteraient une nouvelle plume coûtent plus cher à chaque plume déjà prise (`MEFIANCE`, levier d'équilibre)
- Le prix des poules monte à chaque achat ; dans un même tour, la 2e coûte le double, la 3e le triple (`SURCOTE`)
- Au-delà de 2 pièces de fusée, de la moitié du poulailler ou de la moitié des plumes, l'avancée est cachée aux autres. Un poulailler complet et un Grand Casse sont annoncés
- Pendant le tour de l'autre : récolte des œufs, à la place de l'écran de question. 4 œufs par boîte à deux, puis 6, 8, 10 et 12 à six joueurs, 1-2-4-8-16 graines, 5 boîtes au maximum, œufs périmés à repérer. Œuf frais jeté : la poule boude 10 secondes
- Question ratée : l'adversaire la reçoit avec ses six réponses, sans savoir laquelle a été cliquée
- Crasse « écrire la réponse » : en cas de faute, c'est l'adversaire qui juge
- Boulon dévissé : réparation difficile (question, 40 graines, montage du tour perdu)
- Chien de garde : l'auteur de la crasse et la victime jouent le même défi éclair ; la crasse passe si l'auteur fait strictement mieux. Plusieurs chiens possibles (`p.dog` est un nombre), un seul sert par crasse, le prix double par chien déjà possédé
- Jean-Renard : une poule au hasard chez tous les adversaires. Maître Goupil (`goupil`, 110) : victime choisie, 50 % de chances de prendre la plus chère
- Crasses collectives à partir de 3 joueurs (`z:'t'`), 75 % du prix simple par adversaire ; les chiens n'y peuvent rien, la ninja esquive
- Une crasse gratuite l'est jusqu'à 50 graines
- Bots jugés trop faciles par Robin en version 8, renforcés en version 9
- Poule ninja : 15 % d'esquive
- Missions et colis qui orientent vers l'une des trois victoires
- XP selon les actions ; contre des bots seulement, × 0,4 / 0,7 / 1
- Succès : 24, en bronze, argent et or, jamais débloqués en une seule partie

## Équilibre mesuré
Part de victoires du poulailler, bots moyens puis difficiles, 260 parties par case, version 9 : à deux, Express 40 et 58 %, Normale 43 et 46 %, Longue 55 et 52 %. De 3 à 6 joueurs : Normale 41 à 48 % puis 59 à 68 %, Longue 44 à 57 % puis 54 à 69 %. Point faible connu : Express à 3 joueurs ou plus entre bots difficiles, 70 à 78 %.

Version 10, trois voies mélangées au hasard, 150 à 250 parties par case, part de chaque voie (équité : 33 %), bots moyens puis difficiles. À deux : Parrain 31 et 34 % en Express, 40 et 36 % en Normale, 35 et 35 % en Longue. De 3 à 6 joueurs : Parrain de 24 à 38 %. Points faibles : Express à 3 joueurs ou plus entre bots difficiles, la fusée ne fait que 15 à 21 % et le poulailler 45 à 48 %. Les chiffres de la version 9 ci-dessus ne comptent que deux voies.

## Sortir une version
1. Modifier, puis lancer les tests utiles (voir plus bas)
2. Augmenter le même numéro à trois endroits : `VERSION` et `VDATE` dans `version.js`, `version.txt`, tous les `?v=` d'`index.html`
3. Si le contenu de `G` ou les règles changent, augmenter `G.v` (dans `engine.js` et `reseau.js`) et compléter `monter()`
4. Mettre à jour les règles affichées dans `ui.js` (`regles()`)
5. Pousser sur `main`. Le site suit en une minute environ, et le menu du jeu propose « Mettre à jour »
6. Mettre à jour l'artefact avec les mêmes fichiers communs, mais avec `outils/index-artefact.html` comme `index.html` (sans `config.js`, `pont.js`, `firebase/`)

## Tests
À lancer depuis la racine du dépôt :

- `node outils/eq.js 2 300 1` : équilibre des deux victoires (joueurs, parties, niveau des bots de 0 à 2, puis durées au choix, par exemple `02`)
- `node outils/trois.js 2 1 1 250` : équilibre des trois victoires (joueurs, durée, niveau des bots, parties) ; `node outils/mefiance.js 2 1` : cherche la `MEFIANCE` qui convient
- `node outils/casse.js` : vérifie les règles du Parrain cas par cas
- `node outils/nombre.js 2 1` : essaie plusieurs nombres de poules (joueurs, durée 0 à 2)
- `node outils/suc.js` : rythme des succès ; `node outils/botsim.js` : force des bots
- Les fichiers `.py` jouent des parties complètes dans un navigateur (Playwright). Ils attendent une copie du jeu dans `/home/claude/poules/`, avec `index-artefact.html` renommé en `index.html`. `net4.py` demande en plus `srv.js` et le paquet npm `firebase-server` (avec `firebase` bloqué en 7.24.0)

## Pas encore vérifié
- Les réponses des 1393 dernières questions n'ont pas été relues une par une
- Le jeu a été testé sur des téléphones simulés ; les retours de vraies parties priment sur les chiffres
- Questions posées à Robin, sans réponse pour l'instant : la limite de 5 boîtes d'œufs entre deux de ses tours à 3 joueurs ou plus, et la difficulté à repérer les œufs périmés
