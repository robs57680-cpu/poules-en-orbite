/* Part de victoires selon la place dans l'ordre du tour. node outils/places.js joueurs durée parties [RETARD] */
const {partie,R}=require('./coop.js');const [N,len,K,x]=process.argv.slice(2).map(Number),W=['fusee','poules','filou'];if(x>=0)R.RETARD[N][len]=x;
const w=Array(N).fill(0);for(let i=0;i<K;i++){const G=partie(Array(N).fill(1+i%2),len,Array.from({length:N},()=>W[Math.random()*3|0]));w[G.p[G.winner].pos]++}
console.log(N+'j',len,'+'+R.RETARD[N][len],w.map(v=>(v/K*100).toFixed(0)).join(' | '));
