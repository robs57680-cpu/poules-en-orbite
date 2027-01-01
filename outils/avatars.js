/* Valeur de chaque avatar : part de victoires contre des adversaires sans avatar (équité : 100 / joueurs).
   node outils/avatars.js avatar parties. La voie suit le goût de l'avatar quand il en a une. */
const {partie,R}=require('./coop.js');const [a,K=3000]=process.argv.slice(2),W=['fusee','poules','filou'],V={castor:'fusee',canard:'poules',renardeau:'filou'}[a];
const o=[];for(const N of[2,3])for(const len of[0,1,2]){let w=0;const k=Math.round(K/6);for(let i=0;i<k;i++){const j=i%N,b=Array.from({length:N},()=>W[Math.random()*3|0]),t=Array(N).fill('neutre');t[j]=a;b[j]=V||W[(i/N|0)%3];if(partie(Array(N).fill(1+i%2),len,b,t).winner==j)w++}o.push(w/k*100*N/2)}
const m=L=>(L.reduce((s,x)=>s+x,0)/L.length).toFixed(1);console.log(a.padEnd(10),V||'toutes','| ramené à 50 %, à deux',m(o.slice(0,3)),'à trois',m(o.slice(3)),'| en tout',m(o));
