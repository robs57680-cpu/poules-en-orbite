// Équilibre : voies mélangées (moitié-moitié en moyenne). Part de victoires d'un joueur « poulailler » rapportée à l'équité.
const {partie}=require('./coop.js');const N=+process.argv[2],K=+process.argv[3]||200,lv=+(process.argv[4]||1);
for(const len of [...(process.argv[5]||"012")].map(Number)){let g=[0,0],n=[0,0],r=0;for(let i=0;i<K;i++){const b=Array.from({length:N},(_,j)=>(i>>j)&1?'poules':'fusee');const m=i%(2**N-2)+1;for(let j=0;j<N;j++)b[j]=(m>>j)&1?'poules':'fusee';
 const G=partie(Array(N).fill(lv),len,b);b.forEach(x=>n[+(x=='poules')]++);g[+(b[G.winner]=='poules')]++;r+=G.round}
 const a=g[1]/n[1],f=g[0]/n[0];console.log(N,['express','normale','longue'][len],'poulailler',(a/(a+f)*100).toFixed(0)+'% / fusée',(f/(a+f)*100).toFixed(0)+'%','manches',(r/K).toFixed(1))}
