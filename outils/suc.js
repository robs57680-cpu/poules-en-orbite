const {R,partie}=require('./coop.js');
const S=+process.argv[2]||60;const prem=[],r={};let mx={};
for(let s=0;s<S;s++){let pr=R.profil('a');pr.id='bot1x0';for(let g=1;g<=60;g++){const N=[2,2,3,4][g%4],len=[1,2,1,0][(g>>2)%4],L=[1,...Array(N-1).fill(1+(g%2))];const G=partie(L,len,L.map(()=>['fusee','poules','filou'][Math.random()*3|0]));G.gid='g'+g;
 const b0=G.p[0].bot;delete G.p[0].bot;if(N==2)delete G.p[1].bot;const b=R.bilan(G,0,pr);const a=R.appliquer(pr,G,0,b);if(g==1){prem.push(b.ac.length);for(const k in a.cu)mx[k]=Math.max(mx[k]||0,a.cu[k])}b.ac.forEach(k=>(r[k]=r[k]||[]).push(g));pr=a}}
console.log('succès à la 1re partie',Math.max(...prem),'max compteurs',JSON.stringify(mx));
for(const k in R.SUCCES)console.log(k,[0,1,2].map(n=>{const x=(r[k+'-'+n]||[]).sort((a,b)=>a-b);return x.length?`${x.length}/${S} vers partie ${x[x.length>>1]} (min ${x[0]})`:'plus de 60'}).join(' | '));
