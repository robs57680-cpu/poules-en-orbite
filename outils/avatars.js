/* Valeur de chaque avatar : part de victoires contre des adversaires sans avatar, ramenée à 50 % quel que soit le nombre de joueurs.
   node outils/avatars.js avatar parties [joueurs, par ex. 2,3] ; « parties » est le nombre par case. X='{"p":2}' essaie d'autres valeurs, LEN=3 un seul format.
   Les voies sont celles que le format permet ; un avatar qui aide une voie précise la suit quand elle existe. */
const {partie,R}=require('./coop.js');const [a,K=3000,J='2,3']=process.argv.slice(2),V={castor:'fusee',canard:'poules',renardeau:'filou'}[a]||process.env.V;
if(process.env.X)Object.assign(R.AVATARS[a],JSON.parse(process.env.X));
const F=['Express','Normale','Longue','Blitz'],out=[];
for(const N of J.split(',').map(Number)){const o=[];for(const len of(process.env.LEN||'3,0,1,2').split(',').map(Number)){const W=R.FORMATS[len].vic;let w=0;
 for(let i=0;i<K;i++){const j=i%N,q=i/N|0,b=Array.from({length:N},()=>W[Math.random()*W.length|0]),t=Array(N).fill('neutre');t[j]=a;b[j]=W.includes(V)?V:W[q%W.length];if(partie(Array(N).fill(1+(q/W.length|0)%2),len,b,t).winner==j)w++}
 const p=w/K;o.push(F[len]+' '+(100*p*(N-1)/(p*(N-1)+1-p)).toFixed(1))}out.push(`à ${N} : `+o.join('  '))}
console.log(a.padEnd(10),process.env.X||'','|',out.join(' | '));
