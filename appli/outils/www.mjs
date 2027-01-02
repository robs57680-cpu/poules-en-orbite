/* Fabrique www/ : les fichiers du jeu (dossier parent), plus ce qui est propre à l'appli. Ne jamais modifier www/ à la main. */
import {cpSync,existsSync,mkdirSync,rmSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const ici=join(dirname(fileURLToPath(import.meta.url)),'..'),jeu=join(ici,'..'),www=join(ici,'www'),nm=join(ici,'node_modules');
rmSync(www,{recursive:true,force:true});mkdirSync(join(www,'polices'),{recursive:true});
let h=readFileSync(join(jeu,'index.html'),'utf8').replace(/\?v=\d+/g,'');
const change=(a,b)=>{const n=h.replace(a,b);if(n===h)throw new Error('index.html a changé, introuvable : '+a);h=n};
change(/<link href="https:\/\/fonts\.googleapis[^>]*>\n/,'');
change('width=device-width,initial-scale=1','width=device-width,initial-scale=1,viewport-fit=cover');
change('<link rel="stylesheet" href="style.css">','<link rel="stylesheet" href="style.css">\n<link rel="stylesheet" href="appli.css">');
change('<script src="config.js">','<script src="capacitor.js"></script>\n<script src="config.js">');
change('<script src="pont.js">','<script src="anonyme.js"></script>\n<script src="pont.js">');
change('<script src="ui.js">','<script src="appli.js"></script>\n<script src="compte.js"></script>\n<script src="moderation.js"></script>\n<script src="pubs.js"></script>\n<script src="publics.js"></script>\n<script src="legal.js"></script>\n<script src="ui.js">');
writeFileSync(join(www,'index.html'),h);
for(const [,f] of h.matchAll(/(?:src|href)="([^":#]+)"/g))if(!/^(capacitor|appli|compte|moderation|pubs|publics|legal|anonyme)\./.test(f))cpSync(join(jeu,f),join(www,f));
for(const f of ['appli.js','compte.js','moderation.js','pubs.js','publics.js','legal.js','anonyme.js','appli.css'])cpSync(join(ici,'source',f),join(www,f));
cpSync(join(nm,'@capacitor/core/dist/capacitor.js'),join(www,'capacitor.js'));
const P=[['lilita-one/files/lilita-one-latin-400-normal','lilita-one'],['nunito/files/nunito-latin-600-normal','nunito-600'],['nunito/files/nunito-latin-800-normal','nunito-800']];
for(const [a,b] of P)cpSync(join(nm,'@fontsource',a+'.woff2'),join(www,'polices',b+'.woff2'));
/* La clé Firebase n'est pas dans le dépôt, qui est public : elle vient du fichier de configuration téléchargé depuis la console Firebase */
const plist=join(ici,'ios/App/App/GoogleService-Info.plist');if(!existsSync(plist))throw new Error('Il manque '+plist+' : le télécharger depuis la console Firebase');
const cle=(readFileSync(plist,'utf8').match(/<key>API_KEY<\/key>\s*<string>([^<]+)</)||[])[1],an=readFileSync(join(www,'anonyme.js'),'utf8');if(!cle||!an.includes('__CLE_FIREBASE__'))throw new Error('Clé Firebase introuvable');
writeFileSync(join(www,'anonyme.js'),an.replace('__CLE_FIREBASE__',cle));
console.log('www/ prêt');
