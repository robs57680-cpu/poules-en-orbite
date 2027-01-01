/* Poids de chaque malus du mode « poule hard », à deux : part de victoires de celui qui le subit.
   node outils/malus.js parties niveauHard niveauAdverse [formats, par ex. 3,1] [malus,...] ; X='{"rode":0.4}' essaie d'autres valeurs de HARD. NIV=12,6 : niveaux des deux joueurs, avec coup de pouce et handicap.
   Le niveau des bots (0 à 2) représente la culture : 2 contre 1 = un joueur nettement plus cultivé que l'autre. */
const {partie,R}=require('./coop.js');const [K=1000,a=1,b=1]=process.argv.slice(2,5).map(Number),F=(process.argv[5]||'3,0,1,2').split(',').map(Number),L=process.argv[6]?process.argv[6].split(','):['aucun',...Object.keys(R.MALUS)];
const NIV=process.env.NIV?process.env.NIV.split(',').map(Number):null;
if(process.env.X)Object.assign(R.HARD,JSON.parse(process.env.X));
console.log('hard :',R.BOTS[a].n,'contre',R.BOTS[b].n,process.env.X||'');
for(const m of L){const o=[];let T=0;for(const len of F){const W=R.FORMATS[len].vic;let w=0;for(let i=0;i<K;i++){const v=()=>W[Math.random()*W.length|0];if(partie([a,b],len,[v(),v()],null,null,[m=='aucun'?'':m],NIV).winner==0)w++}T+=w/K;o.push(R.FORMATS[len].n+' '+(w/K*100).toFixed(0)+' %')}
 console.log(m.padEnd(10),o.join('  '),' moyenne',(T/F.length*100).toFixed(0)+' %')}
