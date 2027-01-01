/* Cherche la MEFIANCE qui donne un tiers des victoires au Parrain (moyenne des bots moyens et difficiles).
   node outils/mefiance.js joueurs durée [parties] */
const {partie,R}=require('./coop.js');const [N,len,K=240]=process.argv.slice(2).map(Number),W=['fusee','poules','filou'];
if(process.env.PL)R.PLUMES[N][len]=+process.env.PL;
function part(K){const g=[0,0,0],n=[0,0,0];for(let i=0;i<K;i++){let b;do b=Array.from({length:N},()=>W[Math.random()*3|0]);while(new Set(b).size<2);
 const G=partie(Array(N).fill(1+i%2),len,b);b.forEach(w=>n[W.indexOf(w)]++);g[W.indexOf(b[G.winner])]++}
 const t=g.map((x,k)=>x/n[k]),s=t[0]+t[1]+t[2];return t.map(x=>x/s*100)}
let lo=0,hi=1.6;for(let k=0;k<6;k++){const m=(lo+hi)/2;R.MEFIANCE[N][len]=m;part(K)[2]>33.3?lo=m:hi=m}
const m=R.MEFIANCE[N][len]=Math.round((lo+hi)*50)/100;console.log(N,len,'plumes',R.PLUMES[N][len],'méfiance',m,'| fusée, poules, parrain',part(K*2).map(x=>x.toFixed(0)+'%').join(' '));
