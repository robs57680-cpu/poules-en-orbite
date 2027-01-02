/* Passe des pubs de test aux vraies, ou l'inverse : node outils/pubs.mjs vraies | test. Lancer npm run sync ensuite. */
import {readFileSync,writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const ici=join(dirname(fileURLToPath(import.meta.url)),'..'),mode=process.argv[2];if(!['vraies','test'].includes(mode)){console.error('Choisir : vraies ou test');process.exit(1)}
const V=mode=='vraies',T='ca-app-pub-3940256099942544~',R='ca-app-pub-3298314917823396~';
const change=(f,a,b)=>{const p=join(ici,f),s=readFileSync(p,'utf8');if(!a.test(s))throw new Error(f+' a changé');writeFileSync(p,s.replace(a,b))};
change('source/pubs.js',/const TEST=(true|false)/,`const TEST=${!V}`);
change('ios/App/App/Info.plist',/ca-app-pub-\d+~\d+/,V?R+'9231933548':T+'1458002511');
change('android/app/src/main/AndroidManifest.xml',/ca-app-pub-\d+~\d+/,V?R+'7275377719':T+'3347511713');
console.log('Pubs :',mode);
