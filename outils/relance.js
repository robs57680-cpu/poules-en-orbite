/* Décollages ratés : part des joueurs qui peuvent se payer un nouvel essai dans le même tour, et effet sur la partie.
   node outils/relance.js joueurs durée parties [RELANCE] */
const {partie,R}=require('./coop.js');const [N,len,K,x]=process.argv.slice(2).map(Number);if(x)R.RELANCE[N][len]=x;
const W=R.FORMATS[len].vic,act=R.act;let rate=0,peut=0,prix=0,sauve=0,f=0,n=0,min=0;const sous=[];
for(let i=0;i<K;i++){const b=Array.from({length:N},()=>W[Math.random()*W.length|0]);b[0]='fusee';
 const G=partie(Array(N).fill(1+i%2),len,b,null,G=>{if(G.lt==1&&G.scr.t=='msg'&&G.scr.h=='Pschiiit…'&&G.vuL!=G.n){G.vuL=G.n;const g=G.p[G.cur].g;rate++;prix=R.decCost(G);sous.push(g);if(g>=prix)peut++}});
 if(G.via=='fusee'){f++;if(G.lt>1)sauve++}min+=G.min}
sous.sort((a,b)=>a-b);const q=z=>sous[sous.length*z|0];
console.log(`${N}j ${R.FORMATS[len].n} : ${prix} graines | ratés ${rate}, peuvent retenter ${(peut/rate*100).toFixed(0)} % | graines en poche, médiane ${q(.5)}, 70 % ${q(.7)}, 80 % ${q(.8)} | victoires par relance ${(sauve/f*100).toFixed(1)} % | ${(min/K).toFixed(1)} min`);
