/* Règle une partie type : cherche PRIXF, COUT et MEFIANCE pour que les victoires du format se valent et que la partie dure DUREE minutes.
   En Blitz, une seule victoire : on règle seulement PRIXF, sur la durée.
   node outils/regler.js joueurs durée [étapes] [parties par étape] ; PL et PLA essaient d'autres valeurs de PLUMES et PLACES, PV un CHERV, MN une autre durée visée, FX un PRIXF imposé (on ne règle alors que l'équilibre, et on lit la durée) */
const {partie,R}=require('./coop.js');const [N,len,E=60,K=150]=process.argv.slice(2).map(Number),W=R.FORMATS[len].vic,V=W.length,e=process.env;
if(e.PV)R.CHERV[N]=+e.PV;if(e.PL)R.PLUMES[N][len]=+e.PL;if(e.PLA)R.PLACES[N][len]=+e.PLA;// Les bots difficiles vont plus vite que des humains qui hésitent entre les voies : on vise 10 % de moins que la durée affichée
const but=+(e.MN||R.DUREE[N][len]*.9);
function lot(K){const g=Array(V).fill(0),n=Array(V).fill(0);let m=0,r=0;for(let i=0;i<K;i++){let b;do b=Array.from({length:N},()=>W[Math.random()*V|0]);while(V>1&&new Set(b).size<2);
 const G=partie(Array(N).fill(1+i%2),len,b);b.forEach(w=>n[W.indexOf(w)]++);g[W.indexOf(b[G.winner])]++;m+=G.min;r+=G.round}
 const t=g.map((x,k)=>x/n[k]),s=t.reduce((a,b)=>a+b);return{p:t.map(x=>x/s),m:m/K,r:r/K}}
const T=[R.PRIXF,R.COUT,R.MEFIANCE].slice(0,V);let x=T.map(t=>t[N][len]);if(e.FX)x[0]=+e.FX;if(V>2)x[2]+=.3;const moy=T.map(()=>0);let nm=0;
const pose=y=>{R.PRIXF[N][len]=y[0];if(V>1)R.COUT[N][len]=y[1];if(V>2)R.MEFIANCE[N][len]=Math.max(0,y[2]-.3)};
for(let k=0;k<E;k++){pose(x);const a=lot(K),p=1/(1+k/12);x=x.map((v,j)=>Math.min(4,Math.max(j==2?.3:.1,v*Math.exp(p*(1.2*(a.p[j]-1/V)*[1,.6,1.4][j]+(e.FX?0:.8)*Math.log(but/a.m))))));if(e.FX)x[0]=+e.FX;if(k>=E/2){nm++;x.forEach((v,j)=>moy[j]+=v)}}
x=moy.map(v=>v/nm);pose(x);const a=lot(1500);
console.log(`${N}j ${len} | PRIXF ${x[0].toFixed(2)}${V>1?` COUT ${x[1].toFixed(2)}`:''}${V>2?` MEFIANCE ${Math.max(0,x[2]-.3).toFixed(2)}`:''} | ${W.join(', ')} ${a.p.map(v=>(v*100).toFixed(0)).join(' ')} | ${a.m.toFixed(0)} min (visé ${but.toFixed(0)}), ${a.r.toFixed(1)} manches | victoire ${R.prixV({p:Array(N).fill(0),len})}`);
