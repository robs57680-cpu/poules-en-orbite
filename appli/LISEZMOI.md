# L'appli Quiz ma poule (iPhone et Android)

Branche `appli` du dépôt. Le site reste sur `main` et n'est pas touché.

- Le jeu lui-même reste à la racine du dépôt, commun au site et à l'appli.
- `source/` : ce qui est propre à l'appli. `appli.js` (mises à jour par les stores, partage natif, lien collé, bouton retour d'Android, barre d'état) et `appli.css` (encoche, polices embarquées), `compte.js` (connexion et sauvegarde en ligne), `pubs.js` (pubs et consentement), `anonyme.js` et `publics.js` (lobbys publics).
- `outils/www.mjs` fabrique `www/` à partir du jeu et de `source/`. Ne jamais modifier `www/`.
- `outils/icones.mjs` redessine les icônes et l'écran de lancement à partir de `art.js`.
- `ios/` et `android/` : projets Xcode et Android Studio, Capacitor 9.
- Identifiant des deux stores : `fr.robinpiraino.poulesenorbite`. Définitif dès le premier dépôt.

## Après une modification du jeu
Node 24 au minimum (`nvm use` dans ce dossier choisit la 26).

    npm install       # la première fois
    npm run sync      # fabrique www/ et le copie dans les deux projets

Puis lancer depuis Xcode (`npx cap open ios`) ou Android Studio (`npx cap open android`).

## Récupérer une correction du site
    git fetch origin main && git merge origin/main
- Nom sous l'icône et dans le jeu : « Quiz ma poule ». L'identifiant technique et les clés d'enregistrement gardent « poulesenorbite », pour ne perdre aucune progression.

## Fichiers gardés hors du dépôt
Le dépôt est public. Ces fichiers restent sur le Mac :
- `android/app/google-services.json` et `ios/App/App/GoogleService-Info.plist`, à retélécharger depuis la console Firebase si besoin. `outils/www.mjs` y lit la clé Firebase.
- le dossier `cles`, à côté du dossier du dépôt : signature Android (`poules-upload.jks`, `android.properties`).

## Pubs
`node outils/pubs.mjs vraies` ou `test`, puis `npm run sync`. Les essais se font toujours avec `test`.
