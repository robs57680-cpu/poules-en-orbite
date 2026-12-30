# Poules en orbite

Quiz de culture générale de 2 à 6 joueurs, sur un seul téléphone ou chacun sur le sien.

## 1. Base Firebase : déjà faite

Projet `poules-en-orbite`, Realtime Database en Belgique, règles publiées, adresse déjà dans `config.js`. Le fichier `regles-firebase.json` garde une copie des règles.

## 2. En ligne

Le jeu est publié par GitHub Pages depuis la branche `main` : https://robs57680-cpu.github.io/poules-en-orbite/

## 3. Jouer

1. Ouvre le jeu et touche **Chacun son téléphone**, puis **Créer notre poulailler**.
2. Crée ton profil, puis touche **Envoyer le lien**. L'autre joueur ouvre ce lien : aucun compte n'est nécessaire.
3. L'un crée la partie, l'autre la rejoint.

Le lien contient le code secret de votre poulailler : ne le mets pas dans le dépôt. Pour garder le jeu sur l'écran d'accueil, ajoute la page depuis ce lien.

## Modifier le jeu

- `questions.js` : les questions
- `engine.js` : règles, prix et équilibrage
- `bots.js` : force et stratégie des trois bots
- `mini.js` : mini-jeux
- `oeufs.js` : récolte des œufs pendant le tour des autres
- `progres.js` : XP, niveaux et succès
- `art.js` : dessins et objets à débloquer

## Sortir une nouvelle version

Augmente le même numéro à trois endroits : `VERSION` dans `version.js`, `version.txt`, et tous les `?v=` d'`index.html`. Les téléphones proposeront alors un bouton « Mettre à jour » dans le menu.
