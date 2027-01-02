# Quiz ma poule : contexte du projet

À lire en premier dans une nouvelle discussion. État au 2 janvier 2027, version 24.

## Le projet
Quiz de culture générale loufoque, de 2 à 6 joueurs ou contre des bots. Robin y joue surtout avec sa copine, chacun sur son téléphone. Le jeu est en français, et les réponses à Robin aussi, courtes (il lit sur téléphone).

- Site : https://robs57680-cpu.github.io/poules-en-orbite/ (GitHub Pages, branche `main`, racine)
- Dépôt : `robs57680-cpu/poules-en-orbite`
- Synchronisation : Firebase Realtime Database, projet `poules-en-orbite` (adresse dans `config.js`, règles dans `regles-firebase.json`, déjà publiées)
- **Nom (v24)** : « Quiz ma poule », choisi par Robin, remplace « Poules en orbite » partout où le joueur le lit. L'ancien nom reste volontairement dans l'adresse du site, le dépôt, le projet Firebase et les clés de sauvegarde (`KEY` dans `ui.js`, `K` dans `pont.js`) : les changer effacerait les progressions et les poulaillers
- `regles-firebase.json` est recopié de la branche `appli`, qui fait foi
- Une copie existe en artefact Claude privé, intitulé « Poules en orbite »
- Le lien « poulailler » contient un code secret après `#` : ne jamais l'écrire dans le dépôt

## Appli iPhone et Android (branche `appli`)
Projet Capacitor 9 dans `appli/`, mode d'emploi dans `appli/LISEZMOI.md`. Le jeu reste commun au site et à l'appli ; seul ajout dans `ui.js` : le champ pour coller le lien d'un poulailler (`window.APPLI`, absent du site). Le site reste sur `main`.

### En ligne et lobbys privés (branche `appli`)
- L'accueil mène à « Hors ligne » (bots, ou plusieurs joueurs sur un seul téléphone, 4 au maximum) et « En ligne ». « Jouer » reste en premier pour un nouveau profil.
- Lobby privé : code de 6 caractères sans I, L, O, 0 ni 1, rangé dans Firebase sous `poulaillers/lobby<code>`. Seule la présence y est écrite, donc rien ne reste quand tout le monde est parti. `PONT.aller(code)` y entre sans recharger la page, `PONT.aller('')` revient au poulailler. Logique à la fin de `reseau.js` (`LOB`, `lobPublie`, `lobTrouve`, `lobArret`).
- Le chef publie `lb` : version, durée, temps par question, places. Même version obligatoire.
- Les profils des amis d'un lobby restent dans `NET.amis` et ne sont jamais enregistrés sur les autres téléphones ; `fiche(id)` lit les deux.
- Ami absent 60 s : `p.bot=2` et `p.rb=1`, retirés à son retour. Chef absent 120 s : chaque ami calcule lui-même son XP et quitte. Ces règles ne valent que dans un lobby, pas dans le poulailler.

### Compte et sauvegarde en ligne (branche `appli`)
- Facultatif (Robin) : on joue sans compte, puis l'accueil propose une fois de sauvegarder, en reprenant la progression du téléphone. Google et Apple seulement, pas d'adresse mail.
- `appli/source/compte.js`, absent du site. Connexion par le module natif `@capacitor-firebase/authentication`, puis lecture et écriture de `comptes/<uid>` par l'API REST de Firebase. Le téléphone reste la référence ; les copies se réunissent avec `fusion()`.
- Un compte = un profil et ses questions vues. Suppression du compte dans l'écran Profil, exigée par Apple.
- Règles dans `regles-firebase.json` (`comptes`), publiées le 1er janvier 2027. Google et Apple sont activés dans Firebase ; adresse d'assistance visible des joueurs : le groupe `poules-en-orbite@googlegroups.com`.
- Sur Android, Apple est masqué tant que la clé Apple n'existe pas (`ICI` dans `compte.js`).
- Sans `GoogleService-Info.plist`, l'appli iPhone se ferme au démarrage : le module l'exige.

### Lobbys publics (branche `appli`)
- `appli/source/publics.js` (liste, recherche, partie rapide, niveau minimum, prénoms filtrés, signaler, bloquer) et `appli/source/anonyme.js` (identité anonyme Firebase, créée seulement à la première ouverture). Absents du site.
- Nom interne d'un lobby public : `@` + identité du chef. Annonce dans `liste/<chef>`, effacée au lancement ou au départ ; partie dans `publics/<chef>/presence/<joueur>`, où chacun n'écrit que sa place.
- Réponse écrite : corrigée par le jeu, sans jury, dans un lobby public seulement.
- Signalements dans `signalements`, à lire dans la console Firebase. Pour bannir : ajouter `bannis/<identité>` = `true` à la main.
- Connexion « Anonyme » activée et règles de `regles-firebase.json` publiées dans Firebase le 1er janvier 2027. Elles ne changent rien aux poulaillers du site.
- L'appli et le site jouent ensemble dans le poulailler tant que `VERSION` et `G.v` sont les mêmes (testé en version 20, dans les deux sens).

### Pubs (branche `appli`)
- Décision de Robin : toutes les questions sont libres, et pas de pub pour gagner plus d'XP en fin de partie. La seule pub récompensée ouvre un œuf surprise, 6 par jour au maximum (Robin, 1er janvier 2027).
- `APPLI.cadeau()` montre cette pub et rend `'ok'`, `'non'` (fermée trop tôt) ou `'rien'` (aucune disponible). Absent du site : n'afficher le bouton que si elle existe.
- `appli/source/pubs.js`, absent du site, avec `@capacitor-community/admob`. Une pub en quittant les scores (l'XP est déjà enregistrée), une au lancement à partir du niveau 3. Jamais d'attente si la pub n'est pas prête.
- Consentement européen puis suivi Apple posés en quittant les scores de la première partie, qui n'a donc pas de pub. Bouton « Mes choix pour les pubs » en bas des règles, exigé par Google.
- Identifiants de test de Google pour l'instant. Avant la sortie : ceux du compte AdMob de Robin dans `pubs.js` (et `TEST=false`), `Info.plist` et `AndroidManifest.xml`, plus la liste `SKAdNetworkItems` complète de Google.
- `APPLI.pause()` : pub courte de l'entraînement, même pub plein écran que les scores, chargée dès l'onglet des mini-jeux. Rend `'rien'` tout de suite si aucune n'est prête.
- iOS perd les marges de l'encoche après une pub plein écran : `pubs.js` garde les dernières valeurs (`--h0`, `--b0`).

## Fichiers
JavaScript simple, sans compilation ; les scripts partagent des variables globales.

- `engine.js` : règles et réglages d'équilibre, tout en haut. L'état complet est l'objet `G` ; `act(G, joueur, action, valeur)` le fait avancer. `G.v` = format de partie (16) ; `monter()` convertit les anciennes sauvegardes
- `bots.js` : trois niveaux de bots, trois stratégies (`p.voie` : `fusee`, `poules`, `filou`, une par victoire)
- `questions.js` : 2017 questions, 16 thèmes, 3 niveaux. Une ligne = `Question|bonne|5 mauvaises` ; `~` en tête = jamais en mode écrit. Ajouter seulement en fin de bloc, car les questions déjà vues sont repérées par leur position
- `mini.js` : 11 mini-jeux, qui servent aussi de défis du chien ; `oeufs.js` : récolte ; `progres.js` : XP, niveaux, succès ; `art.js` : dessins et objets à débloquer
- `reseau.js` : liaison entre téléphones ; `pont.js` : la relie à Firebase ; `ui.js` : affichage ; `version.js` : version et mise à jour ; `tuto.js` : explications en cours de partie, chargé après `ui.js`
- `objets.js` : les 49 objets décoratifs et les 3 légendaires (chapeaux, accessoires, fusées, toits, décors, lunes) ; `legendes.js` : les 3 mini-jeux légendaires ; `surprise.js` et `surprise.css` : boîte d'œufs, écran des objets, aperçus animés
- `outils/` : simulations et tests

Profils partagés (v23) : chaque profil d'un poulailler porte une date `t`, mise par Firebase à chaque enregistrement et une fois à l'ouverture du poulailler, pour le profil choisi sur ce téléphone (`DB.vu`). Un enregistrement fait par un téléphone resté en v22 efface la date, remise à l'ouverture suivante en v23

Réseau : un téléphone, l'hôte, calcule la partie et publie `G` ; les autres envoient des actions numérotées. Pour les duels, chaque téléphone mesure son propre temps. Dans l'artefact, l'état doit rester sous 4 Ko (3 joueurs à distance au maximum) ; sur le site, 6.

## Règles voulues par Robin
- 6 réponses par question ; difficulté au choix ; durées voulues : Blitz 10 minutes, Express 20, Normale 30, Longue 40 (annoncé : Blitz 15 à 18 selon les joueurs depuis la v21, Express 22 à trois et quatre, 27 à cinq et 30 à six, depuis la v20)
- **Quatre formats (v12, `FORMATS` dans `engine.js`)**, lus par `format(G)`. Indices : 0 Express, 1 Normale, 2 Longue, 3 Blitz. Blitz : fusée seulement, 3 poules, 5 crasses. Express : fusée et poulailler, 5 poules, 7 crasses. Normale et Longue : tout. Demandé par Robin : victoires par format, moins de types dans les formats courts. Choisi par Claude, à confirmer : la liste exacte des poules et des crasses
- **Blitz** : 2 à 4 joueurs, 2 questions par tour (Robin, v16 : une seule ralentissait la progression), un seul mini-jeu (manche 3), pas de duel ordinaire. Limite de manches : 6 à deux, 5 à trois ou quatre (Robin, v13). Pièces déjà posées au départ (`parts`, `posees0`) : 2 à deux, 3 à trois ou quatre depuis la v20 : choix de Claude, pour tenir la durée. Chrono de 40 s par tour, arrêté pendant les questions (`chrono` dans `ui.js`, action `temps`, mesuré sur le téléphone de celui qui joue)
- **Boulon en Blitz** (v21, Robin : « à un prix assez cher (80 ? »)) : `crc` d'un format remplace le prix de certaines crasses (`crBase`). Réparation au prix normal (40). Les bots moyens et difficiles s'en servent avant de monter leur pièce (`BOULON` dans `bots.js`)
- **Fin du Blitz** (`limite`, `rangBlitz`), règle de Robin : à deux, pas de duel, le plus avancé gagne : pièces de fusée, puis valeur des poules, puis graines. La valeur des poules est leur prix de base, le même pour tous. À trois ou quatre : duel final entre les deux premiers (`G.fd`)
- Les deux questions du tour s'enchaînent sans retour au poulailler, avec un choix de thème puis de niveau pour chacune, parmi de nouveaux thèmes (Robin, v19 ; il a préféré cela au thème unique de la v13). Écran « choix » (`G.scr.t`), action `ask`
- Même téléphone : 4 joueurs au plus (`MEME`), pas de récolte, mini-jeux chacun son tour avec scores secrets jusqu'à la fin
- `G.anc` : partie Express commencée avant la v12, qui se termine avec toutes les règles
- **Accueil (v14)** : un gros bouton unique, selon la situation : rejoindre, reprendre, entrer dans le poulailler (lien reçu, aucun profil) ou « Jouer ». Pour un nouveau profil, « Jouer » demande le prénom puis lance un Blitz contre un bot facile, sans réglages (`A.debut`, `demande`) ; il commence alors la partie (`premier` dans `newGame`)
- **Tutos (v14, `TUTOS` dans `tuto.js`)**, demandés par Robin : chaque élément est expliqué la première fois que le joueur le rencontre, quel que soit le format. Retenu par profil sur le téléphone (`cfg.tu`). Le temps s'arrête pour celui qui lit, sans bloquer les autres téléphones. Un profil qui a déjà fini une partie ne les voit pas, sauf avec « Revoir les explications en jouant » dans les règles
- Ordre des tours fixe, avec un bonus de graines pour ceux qui jouent après
- Écart de niveau : coup de pouce au plus faible, moins de graines sur les questions pour le plus fort
- **Trois victoires équilibrées entre elles** : la fusée (5 pièces puis décollage), le poulailler (rempli avec toutes les espèces du format, puis victoire achetée d'un coup, action `victoire`), le Parrain (toutes les plumes). **La première arrête la partie tout de suite** (`gagne`) : plus de dernière chance pour les suivants, ni question du jury, ni duel du Grand Casse, ni duel final. Les autres sont classés selon leur objectif le plus avancé (`avances`, `classement`)
- Ponte doublée (`income`) : « Concours de ponte » et « Couvaison » ensemble donnent × 2, pas × 4 (v21, accord de Robin), sinon la victoire se payait en un seul tour
- Prix de la victoire (`prixV`) : places du poulailler × `PRIXV`, et toujours plus qu'une poule aux œufs d'or achetée en dernier, le tout × `CHERV` (v21, Robin : « un peu plus cher » ; + 15 % à deux, + 10 % au-delà, choix de Claude). À deux : 310, 380 et 480 graines en Express, Normale et Longue. Un seul renard peut viser un poulailler complet entre deux tours de son propriétaire (`p.jr`) ; les pies ne sont pas limitées
- Poulailler plein sans toutes les espèces : une espèce manquante remplace une poule en double (`accueille`)
- **Fusée (v16, Robin)**, dans tous les formats : autant de montages qu'on veut par tour. Chaque essai, réussi ou non, double le prix du suivant jusqu'à la fin du tour (`DOUBLE`, compteur `G.built`). Raté, il coûte la moitié du prix (`PERTE`). Choix de Claude, à confirmer : la réparation d'un boulon suit la même règle et compte comme un essai ;  « Équipe de nuit » annule une fois le doublement
- **Décollage** : jamais le tour où la dernière pièce est posée, il faut attendre le suivant (`G.pose`, Robin, v20). Ensuite (v17, Robin), premier essai du tour gratuit. Raté, on peut le retenter dans le même tour en payant d'avance, assez cher pour que ce ne soit pas une formalité : `RELANCE`, de 110 à 280 graines selon la partie (relevé en v20, car le tour d'attente laisse le temps d'économiser), doublé à chaque essai (`decCost`, compteur `G.lt`). Graines perdues en entier en cas de nouvel échec (choix de Claude). En simulation, environ 1 joueur sur 6 qui rate peut retenter
- `ACHATS` : une ou deux poules par tour avant la surcote, selon les joueurs et la durée
- Avatars (v11, `AVATARS` et `fx` dans `engine.js`, dessins `AVD` dans `art.js`) : douze, débloqués du niveau 1 au niveau 27, un seul actif (`p.at`, choisi dans `eq.a`), chacun avec un bonus léger. En Blitz, la clé `b` remplace certaines valeurs (`p.bz`), car un bonus de départ y pèse trop lourd et les autres trop peu. Les bots en tirent un de leur niveau
- Le Parrain : chaque type de crasse réussi donne une plume, une seule fois (`p.pl`). Avec `PLUMES` plumes, la partie est gagnée. Crasse bloquée par un chien : une plume en moins. Esquive ninja : ni gagnée ni perdue. Crasse collective : une seule plume
- Nombre de crasses libre par tour, +25 % à chaque crasse du même tour (`RAFALE`, compteur `G.cn`). Les crasses qui rapporteraient une nouvelle plume coûtent plus cher à chaque plume déjà prise (`MEFIANCE`, levier d'équilibre)
- Le prix des poules monte à chaque achat ; dans un même tour, la 2e coûte le double, la 3e le triple (`SURCOTE`), sauf si `ACHATS` vaut 2 : la hausse part alors de la 3e
- Au-delà de 100 graines (`SECRET`), de 2 pièces de fusée, de la moitié du poulailler ou de la moitié des plumes, l'avancée est cachée aux autres. Seul un poulailler complet est annoncé
- Pendant le tour de l'autre : récolte des œufs, à la place de l'écran de question. six boîtes au maximum (`BOITES`), 1-2-4-8-16-32 graines, œufs périmés à repérer. Taille des boîtes (`oeufsBoite`) : 4 œufs par adversaire quand on répond à deux questions par tour, 3 sinon, soit 4, 8, 9, 12 et 15 de deux à six joueurs, et 12 en Blitz à quatre. Ponte ralentie d'environ 25 % en v16 (`PONTE`). Œuf frais jeté : poule en colère animée, et toutes les poules arrêtent de pondre pendant 6 secondes, chargement figé (`GREVE`, Robin, v18). Œuf périmé rangé : la boîte part à la poubelle en animation (`SCENE` dans `oeufs.js`)
- Question ratée : l'adversaire la reçoit avec ses six réponses, sans savoir laquelle a été cliquée
- Crasse « écrire la réponse » : en cas de faute, c'est l'adversaire qui juge
- Boulon dévissé : réparation difficile (question, 40 graines, la pièce suivante du tour coûte le double)
- Chien de garde : l'auteur de la crasse et la victime jouent le même défi éclair ; la crasse passe si l'auteur fait strictement mieux. Plusieurs chiens possibles (`p.dog` est un nombre), un seul sert par crasse, le prix double par chien déjà possédé
- Jean-Renard : une poule au hasard chez tous les adversaires. Maître Goupil (`goupil`, 110) : victime choisie, 50 % de chances de prendre la plus chère
- Crasses collectives à partir de 3 joueurs (`z:'t'`), 75 % du prix simple par adversaire ; les chiens n'y peuvent rien, la ninja esquive
- Une crasse gratuite l'est jusqu'à 50 graines
- Bots jugés trop faciles par Robin en version 8, renforcés en version 9
- Poule ninja : 10 % d'esquive. Pies : 25 % des graines (15 % pour la nuée), sans plafond
- Question à chiper ou réponse à juger : l'écran ne réagit pas pendant 2 secondes pour une question à chiper (`PAUSE`, `gelMs`), une demi-seconde pour une réponse à juger, et seulement si on récoltait des œufs. Robin (v20) ne veut pas d'attente inutile. Une boîte d'œufs en route vers l'hôte ne bloque plus les autres boutons (`LIBRES`, `attente`)
- Missions et colis qui orientent vers l'une des trois victoires
- XP selon les actions ; contre des bots seulement, × 0,4 / 0,7 / 1
- **Niveaux (v15)**, étalés à la demande de Robin : 125 à 200 XP par niveau jusqu'au 5, puis 150 de plus à chaque niveau (`xpNiv`). L'XP du profil est dans `px` ; `xp` garde l'équivalent à l'ancienne échelle pour les téléphones pas à jour, et un profil sans `px` est converti (`propre`, `avecXp`). Personne n'a perdu de niveau. Ne jamais modifier `px` sans passer par `avecXp`
- Succès : 24, en bronze, argent et or, jamais débloqués en une seule partie

## Œuf surprise et salle d'attente (en ligne depuis la v21, objets à 5 fragments et enclos depuis la v22)
- Demandé par Robin : 6 œufs par jour, une pub récompensée par œuf ; un œuf ouvert quitte la boîte ; boîte vide = « les poules pondent, reviens demain ». 5 fragments normaux = 1 objet décoratif (3 jusqu'à la v21 ; les anciens achats restent comptés 3, ceux à 5 ont une marque `x-…` dans `su.o`), 3 légendaires = 1 objet qui ouvre un mini-jeu
- Taux d'obtention : réglages `OEUF` en haut de `progres.js` (60 % fragment, 35 % de 10 XP, 5 % légendaire, légendaire garanti au 25e œuf ; validés par Robin le 01/01/2027). Choix de Claude, à confirmer avec Robin : un mini-jeu débloqué est joué par toute la partie ; carte au menu après la première partie finie
- Demandé par Robin : un mini-jeu légendaire pas encore débloqué s'essaie une fois gratuitement, puis contre une pub récompensée par essai (`APPLI.cadeau()`, hors des 6 œufs). À l'entraînement, jamais en partie : une pub courte après la première tentative d'un mini-jeu (une fois le score affiché, jamais à l'appui sur « Jouer », que Google déconseille), puis toutes les 5 tentatives, avec 3 minutes au moins entre deux (`APPLI.pause()`, promesse qui se termine quand le jeu peut reprendre et rend `'rien'` si aucune pub n'est passée ; absente, ou sans pub, l'entraînement continue)
- Un mini-jeu débloqué sort en premier dans la partie qui suit, puis au hasard comme les autres (Robin). `G.ln` : ceux à faire passer en premier ; `p.su.d` : ceux déjà sortis, noté en fin de partie
- Salle d'attente (`enclos.js`), demandée par Robin : une seule scène, l'intérieur du poulailler, où les poules de 1 à 6 joueurs sont ensemble sur la paille avec chapeau, accessoire et prénom. Décor, lune, poulailler et fusée de chacun sont dans un cadre au mur, à sa couleur. Une poule entre quand un joueur rejoint. Sert à l'attente à distance (`volee` chez l'invité, `voleeH` chez l'hôte) et à « Prêts au décollage ? » (`enclosG`). Rien de nouveau n'est envoyé : chaque téléphone publiait déjà son profil (`pf`), et l'hôte la liste `inv`. Compatible avec un téléphone en v21. Test : `outils/volee.py`
- La tour infernale dure 25 s (30 au départ, un peu long selon Robin), les deux autres 30 s
- La pub vient de l'appli : `APPLI.cadeau()` renvoie une promesse, `'ok'` (regardée), `'non'` (fermée avant la fin) ou `'rien'` (pas de pub). Sans elle, donc sur le site, l'œuf ne s'affiche pas
- Le profil garde des compteurs qui ne font que monter (`p.su`) ; le solde de fragments s'en déduit, pour fusionner deux téléphones sans perte ni triche. Le gain est enregistré avant l'animation
- `G.lg` : mini-jeux légendaires de la partie et leurs propriétaires. Pas de changement de `G.v` : il reste vide si un téléphone relié a une version sans ces jeux (`lg:1` dans la présence, `NET.vieux`)

## Mode « poule hard » (branche `poule-hard`, partie de `oeuf-surprise`)
- Demandé par Robin (01/01/2027), pour que sa copine puisse gagner même avec moins de culture : avant le départ, chacun choisit « Normal » ou « Poule hard ». Un malus tiré au sort gêne toute la partie celui qui l'a choisi, contre 25 % d'XP en plus (`HARDXP`, hors succès). Idées de Robin : temps de réponse divisé par deux ; renard rôdeur, qu'un chien arrête une fois sur deux, sans mini-jeu et quel que soit le nombre de chiens
- Sept malus (`MALUS`, réglages `HARD`, `b` pour le Blitz) : sablier, rodeur, poche, flemme (absent du Blitz), inflation, miettes, plume. Les cinq autres sont des choix de Claude, comme les points suivants, à confirmer avec Robin : malus visible par tous (écran de tirage et flamme près du nom) ; le chien n'est pas usé par le renard rôdeur ; choix remis à « Normal » à chaque partie ; pas proposé pour la toute première partie d'un profil ; en Blitz, le renard prend aussi 30 % des graines
- `p.hd` : '?' une fois choisi, puis le nom du malus. Actions `hard` (choisir) et `start` (être prêt). À distance, la partie démarre quand tous les humains sont prêts, pour le choix puis après le tirage (`G.scr.ph=='tir'`)
- En ligne, un joueur absent remplacé par un bot ne bloque plus l'écran de départ. Dans un lobby public, un inconnu inactif non plus : départ 45 s après que le chef est prêt
- Réuni à `appli` en version 21, `G.v` 16. L'appli et le site doivent sortir ensemble : la version 20 et la 21 ne jouent pas l'une avec l'autre
- Le renard rôdeur et la poche trouée frappent dans `debutTour(G)`, appelé à chaque début de tour ; le texte est dans `G.scr.rx`
- Poids mesuré à deux (`outils/malus.js`, environ 1000 parties par malus, marge de 3 points), part de victoires de celui qui subit le malus :
  - entre bots moyens, 50 % sans malus : sablier 34, rodeur 33, poche 28, flemme 22 (sans Blitz), inflation 24, miettes 24, plume 36
  - bot difficile contre moyen, 91 % sans malus : sablier 77, rodeur 80, poche 84, flemme 82, inflation 80, miettes 73, plume 82
  - même écart, niveaux 12 et 6, donc avec le coup de pouce habituel, 77 % sans malus : sablier 62, rodeur 62, inflation 61, miettes 52. Les deux aides se cumulent
  - pour « plume », on a supposé qu'écrire la réponse fait réussir 45 % de questions en moins ; le bot du jeu, lui, n'en perd que 15 %

## Équilibre mesuré
**Version 21** (victoire plus chère, boulon en Blitz ; 400 à 900 parties par case). À deux : poulailler 46 et 49 % en Express (bots difficiles et moyens), 29 et 33 % en Normale, 29 et 36 % en Longue, sans retoucher les autres prix. Au-delà, de 25 à 35 % en Normale et Longue ; point faible : Express à trois entre bots moyens, 39 %. Boulon en Blitz à deux (`outils/boulon.js`), victoires de celui qui dévisse dès qu'il peut contre un rival qui ne le fait jamais, bots moyens puis difficiles : 60 et 53 % à 50 graines, 51 et 51 % à 80, 46 et 45 % à 110. À trois ou quatre, dévisser sans réfléchir fait perdre : le coup sert à arrêter celui qui va décoller. Blitz entre bots moyens puis difficiles : 17 et 14 minutes à deux, 17 et 14 à trois, 20 et 16 à quatre ; premier de la manche à deux : 54 et 56 %.

**Version 20** (décollage au tour suivant, prix tous recalculés) : au réglage, de 31 à 36 % par victoire en Normale et Longue (un peu moins précis à six), de 48 à 52 % en Express à deux, de 39 à 61 % en Express à trois et plus selon le niveau des bots. Blitz, bots moyens puis difficiles : 15 et 12 minutes à deux, 16 et 12 à trois, 20 et 15 à quatre ; le premier de la manche gagne 57 à 60 % à deux. Avatars à deux : de 51 à 56 %. En Express et en Blitz, des pièces encore moins chères tiendraient la durée, mais ne vaudraient presque plus rien.

**Version 16** (prix de la fusée, des poules et méfiance tous recalculés par `regler.js`, bots moyens et difficiles mêlés, 1500 parties par case) : chaque victoire gagne de 31 à 35 % du temps en Normale et Longue, de 48 à 52 % en Express, de 2 à 6 joueurs. Durées : 10 % sous la durée annoncée. Blitz, bots moyens puis difficiles : 14 et 10 minutes à deux, 16 et 11 à trois, 19 et 13 à quatre. Avatars remesurés à deux, pour tous en Blitz et pour quatre d'entre eux ailleurs : de 50 à 55 %. Point faible : en Blitz entre bots difficiles, le premier de la manche garde un avantage net (environ 60 % à deux), car la partie ne dure que 3 manches.

Versions précédentes, pour mémoire :

Version 13, bots moyens puis difficiles, 500 parties par case. Blitz : 11 et 9 minutes à deux, 12 et 10 à trois, 14 et 12 à quatre ; les bots décollent presque toujours avant la limite de manches (elle décide 3 % des parties à deux, aucune au-delà). Version 12, non remesuré en détail depuis. Express : 17 à 23 minutes de deux à quatre ; la fusée gagne 50 à 61 % entre bots moyens, 44 à 62 % entre bots difficiles (équité : 50 %). Normale et Longue : règles inchangées.

Version 11, trois voies mélangées au hasard, bots moyens et difficiles mêlés, 1500 parties par case : chaque voie gagne de 30 à 36 % du temps (équité : 33 %), pour toutes les durées et de 2 à 6 joueurs. Entre bots moyens seulement, à deux et à trois : de 22 à 42 %, le plus bas étant le Parrain en Express à trois. Parties estimées à 20, 29 et 40 minutes à deux, 22, 31 et 39 à trois ; bots difficiles : environ 6 minutes de moins

Durées : estimées par `coop.js` (15 s par question, 20 s par tour, etc.), pas mesurées sur de vraies parties. Un joueur qui ne suit aucune voie met plus longtemps (`node outils/bal.js duree`).

Avatars (v15, `outils/avatars.js`, à deux et à trois, environ 4000 parties par case, marge de 1 à 2 points) : de 50 à 55 % contre un adversaire sans avatar, Blitz compris. Avant la v15, Cocotte montait à 58 % en Blitz et la plupart des autres n'y servaient à rien. Castor et Canard se comparent à leur voie : la fusée seule gagne déjà 56 % en Express à deux, le poulailler 46 %.

Niveaux (v15, `outils/niveaux.js`), en parties Normales à deux : niveau 5 en 3 parties, 8 en 8, 10 en 14, 14 en 33, 20 en 80, 27 en 168, 30 en 214. Avant : 3, 5, 8, 13, 25, 42, 51. Un Blitz rapporte moitié moins d'XP.

Point faible : à 3 joueurs, le premier de la manche gagne un peu plus souvent que le dernier, malgré `RETARD`.

## Sortir une version
1. Modifier, puis lancer les tests utiles (voir plus bas)
2. Augmenter le même numéro à trois endroits : `VERSION` et `VDATE` dans `version.js`, `version.txt`, tous les `?v=` d'`index.html`
3. Si le contenu de `G` ou les règles changent, augmenter `G.v` (dans `engine.js` et `reseau.js`) et compléter `monter()`
4. Mettre à jour les règles affichées dans `ui.js` (`regles()`, l'essentiel puis le détail replié) et, si besoin, `tuto.js`
5. Pousser sur `main`. Le site suit en une minute environ, et le menu du jeu propose « Mettre à jour »
6. Mettre à jour l'artefact avec les mêmes fichiers communs, mais avec `outils/index-artefact.html` comme `index.html` (sans `config.js`, `pont.js`, `firebase/`)

## Tests
À lancer depuis la racine du dépôt :

- `node outils/victoires.js` : vérifie les règles cas par cas
- `node outils/regler.js 2 1` : cherche les prix (`PRIXF`, `COUT`, `MEFIANCE`) qui équilibrent les trois victoires et donnent la bonne durée (joueurs, durée 1 ou 2, celles où les trois victoires existent). À relancer pour chaque case après un changement de règles
- `node outils/trois.js 2 1 1 250` : mesure seule des victoires, de la durée et de l'avantage de place (joueurs, durée 0 à 3, niveau des bots, parties)
- `python3 outils/formats.py` : les quatre formats dans un navigateur, avec le chrono et le duel final du Blitz
- `python3 outils/tuto.py` : tutos à deux téléphones et sur un téléphone partagé. Les autres tests les coupent avec `window.SANS_TUTO`
- `python3 outils/attente.py` : boutons figés, décollage au tour suivant
- `python3 outils/colere.py` : erreurs de récolte (boîte jetée, poules en colère, ponte figée)
- `node outils/relance.js 2 3 900` : part des joueurs qui peuvent retenter un décollage raté
- `node outils/avatars.js hibou 4000` : valeur d'un avatar par format ; `node outils/niveaux.js 8 250 1` : parties par niveau ; `node outils/conversion.js` : conversion des anciens profils
- `node outils/places.js 3 1 1500` : avantage selon l'ordre du tour
- `node outils/bal.js out` : départs de joueurs en cours de partie
- `node outils/suc.js` : rythme des succès ; `node outils/botsim.js` : force des bots
- Les fichiers `.py` jouent des parties complètes dans un navigateur (Playwright). La variable `CHROME` donne le navigateur à utiliser. Ils attendent une copie du jeu dans `/home/claude/poules/`, avec `index-artefact.html` renommé en `index.html`. `net4.py` demande en plus `srv.js` et le paquet npm `firebase-server` (avec `firebase` bloqué en 7.24.0)

- `node outils/boulon.js 2 1 600 80` : ce que vaut le boulon dévissé en Blitz (joueurs, niveau, parties, prix)
- `node outils/malus.js 300 2 1 3,1 sablier` : poids d'un malus « poule hard » ; `outils/hard.py [dossier]` : choix, tirage et parties complètes avec chaque malus
- `outils/oeuf.py [dossier]` : œufs, achats, essais, fusion, parties avec un mini-jeu légendaire ; `outils/legendes.py [dossier]` : scores des mini-jeux légendaires en pilote automatique (images si un dossier est donné)
- `node outils/conversion.js` échoue sur « partie reprise » depuis la v20 au moins, avant l'œuf surprise

## Pas encore vérifié
- Questions relues une par une par Claude le 02/01/2027 (les 2017) : 20 lignes corrigées, aucune bonne réponse changée. Seuls les points douteux ou susceptibles d'avoir changé ont été vérifiés en ligne
- Le jeu a été testé sur des téléphones simulés ; les retours de vraies parties priment sur les chiffres
- La taille des boîtes d'œufs et la vitesse de ponte sont estimées, pas mesurées sur de vraies parties
- Questions posées à Robin, sans réponse pour l'instant : la difficulté à repérer les œufs périmés
