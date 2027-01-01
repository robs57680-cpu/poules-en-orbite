/* Équilibre des trois victoires. Chaque partie mélange les voies au hasard (au moins deux différentes) ;
   on affiche la part de victoires de chaque voie, rapportée au nombre de joueurs qui la suivent.
   node outils/trois.js joueurs durée niveau parties ; PL et MEF essaient d'autres valeurs de PLUMES et MEFIANCE */
const {partie,R}=require('./coop.js');const [N,len,lv,K]=process.argv.slice(2).map(Number),W=['fusee','poules','filou'];
if(process.env.PL)R.PLUMES[N][len]=+process.env.PL;if(process.env.MEF)R.MEFIANCE[N][len]=+process.env.MEF;
const g={},n={},via={};let r=0,mn=0;W.forEach(w=>g[w]=n[w]=0);
for(let i=0;i<K;i++){let b;do b=Array.from({length:N},()=>W[Math.random()*3|0]);while(new Set(b).size<2);
 const G=partie(Array(N).fill(lv),len,b);b.forEach(w=>n[w]++);g[b[G.winner]]++;via[G.via]=(via[G.via]||0)+1;r+=G.round;mn+=G.min}
const t=W.map(w=>g[w]/n[w]),s=t[0]+t[1]+t[2];
console.log(N+'j',['express','normale','longue'][len],['faciles','moyens','difficiles'][lv],R.PLUMES[N][len]+' plumes, méfiance '+R.MEFIANCE[N][len],'|',W.map((w,k)=>w+' '+(t[k]/s*100).toFixed(0)+'%').join('  '),'| manches',(r/K).toFixed(1),'| minutes',(mn/K).toFixed(0),JSON.stringify(via));
