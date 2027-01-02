/* Icônes et écrans de lancement, redessinés à partir des dessins du jeu (art.js). À relancer si la poule change. */
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
import sharp from 'sharp';
const ici=join(dirname(fileURLToPath(import.meta.url)),'..'),c=vm.createContext({});
vm.runInContext(readFileSync(join(ici,'../art.js'),'utf8')+';this.hen=hen',c);
const ciel='<path d="M0 0H512V512H0Z" fill="#0f5560"/>',pre='<path d="M0 420Q256 366 512 430V512H0Z" fill="#559443"/>',lune='<circle cx="348" cy="174" r="123" fill="#ffdf8a"/><circle cx="317" cy="138" r="26" fill="#d69b33"/><circle cx="394" cy="204" r="31" fill="#d69b33"/>',poule=c.hen('rousse',204.6,461,7.4);
const svg=(d,v='0 0 512 512')=>Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}" width="1024" height="1024">${d}</svg>`);
const png=(d,t,f,v,rond)=>{let s=sharp(svg(d,v),{density:144}).resize(t,t);if(rond)s=s.composite([{input:Buffer.from(`<svg width="${t}" height="${t}"><circle cx="${t/2}" cy="${t/2}" r="${t/2}"/></svg>`),blend:'dest-in'}]);else if(d.startsWith(ciel))s=s.flatten({background:'#0f5560'});return s.png().toFile(f)};
const tout=ciel+lune+pre+poule,ios=join(ici,'ios/App/App/Assets.xcassets'),res=join(ici,'android/app/src/main/res'),seule=`<g>${lune}${poule}</g>`;
await png(tout,1024,join(ici,'source/icone-1024.png'));
if(existsSync(ios)){await png(tout,1024,join(ios,'AppIcon.appiconset/AppIcon-512@2x.png'));
 for(const s of ['','-1','-2'])await png(ciel+`<g transform="translate(206 206) scale(.2)">${lune}${poule}</g>`,2732,join(ios,`Splash.imageset/splash-2732x2732${s}.png`))}
if(existsSync(res))for(const [n,k] of [['mdpi',1],['hdpi',1.5],['xhdpi',2],['xxhdpi',3],['xxxhdpi',4]]){const d=join(res,'mipmap-'+n);
 await png(tout,48*k,join(d,'ic_launcher.png'));await png(tout,48*k,join(d,'ic_launcher_round.png'),undefined,true);
 // Icône adaptative : le dessin tient dans les 2/3 centraux, le reste peut être rogné
 await png(seule,108*k,join(d,'ic_launcher_foreground.png'),'-170 -152 840 840')}
console.log('icônes prêtes');
