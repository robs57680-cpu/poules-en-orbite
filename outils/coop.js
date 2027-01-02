/* Base des simulations : une partie complète entre bots, avec les réglages du jeu (R). */
const fs=require('fs');globalThis.window=globalThis;eval(fs.readFileSync('questions.js','utf8'));
const src=['engine.js','bots.js','progres.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n');
const R=new Function(src+';return{niveau,seuil,newGame,act,owner,botsPlan,profilBot,bilan,profil,BOTS,SUCCES,appliquer,propre,PLUMES,MEFIANCE,PLACES,HAUSSE,COUT,PRIXF,ACHATS,DUREE,RETARD,AVATARS,prixV,CHERV,classement,places,FORMATS,BLITZ,BLITZMAX,INSISTE,BOULON,BOITEBOT,RELANCE,decCost,pick,MALUS,HARD}')();
R.AVATARS.neutre={l:1}; // avatar sans effet, pour comparer
/* Secondes qu'aurait pris chaque action entre humains ; G.min donne la durée estimée de la partie, hors duels et mini-jeux joués à plusieurs en même temps */
const SEC={ask:15,double:15,build:15,repare:15,launch:5,rep:5,fin:20,ok:5,cadeau:8,cr:3,hen:3,bonus:3};
/* L : niveau des bots, buts : leur voie, ats : leur avatar (aucun effet si absent), hards : leur malus « poule hard », niv : leur niveau */
function partie(L,len,buts,ats,voir,hards,niv){const G=R.newGame({mode:'solo',len,sec:30,pf:L.map((k,i)=>({...R.profilBot(k,i,niv?niv[i]:1),test:1,eq:{a:ats&&ats[i]||'neutre'}}))});G.p.forEach((p,i)=>{if(buts)p.voie=buts[i]});R.act(G,0,'start');/* malus imposés : ceux que le tirage aurait donnés */if(hards)G.p.forEach((p,i)=>{if(hards[i])p.hd=hards[i]});let t=0,k=0,s=0;
 while(G.scr.t!='fin'){voir&&voir(G);if(++k>20000)throw Error('boucle '+JSON.stringify(G));if(['duel','mini'].includes(G.scr.t)&&G.scr.ph=='res'){s+=G.scr.t=='duel'?10:30;R.act(G,0,G.scr.t=='duel'?'dnext':'minis');continue}
  const P=R.botsPlan(G,++t).sort((a,b)=>a.d-b.d);const x=P[0];if(G.scr.t=='dog'&&G.scr.sc.every(y=>y==null))s+=20;s+=SEC[x.a]||0;if(!R.act(G,x.i,x.a,x.v)){if(G.scr.t=='hub')R.act(G,x.i,'fin');else throw Error('refus '+JSON.stringify(x)+JSON.stringify(G.scr))}}
 G.min=s/60;return G}
module.exports={R,partie};
