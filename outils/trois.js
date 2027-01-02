/* Équilibre des victoires permises par le format. 3 = Blitz : une seule voie, on lit surtout la durée, l'issue et l'avantage de place. Chaque partie mélange les voies au hasard (au moins deux différentes) ;
   on affiche la part de victoires de chaque voie, rapportée au nombre de joueurs qui la suivent.
   node outils/trois.js joueurs durée niveau parties ; PL et MEF essaient d'autres valeurs de PLUMES et MEFIANCE ; RET, PX et CX celles de RETARD, PRIXF et COUT, PV celle de CHERV, CLE le prix du boulon en Blitz (0 = interdit), MAX la limite de manches du Blitz */
const {partie,R}=require('./coop.js');const [N,len,lv,K]=process.argv.slice(2).map(Number),W=R.FORMATS[len].vic;
if(process.env.PL)R.PLUMES[N][len]=+process.env.PL;if(process.env.MEF)R.MEFIANCE[N][len]=+process.env.MEF;
for(const [e,t] of[['RET','RETARD'],['PX','PRIXF'],['CX','COUT']])if(process.env[e])R[t][N][len]=+process.env[e];
if(process.env.PV)R.CHERV[N]=+process.env.PV;
if(process.env.CLE!=null){const F=R.FORMATS[3],c=+process.env.CLE;if(c)F.crc.cle=c;else F.cr=F.cr.filter(k=>k!='cle')}
if(process.env.PA)R.FORMATS[3].parts[N]=+process.env.PA;
if(process.env.MAX)R.FORMATS[3].max[N]=+process.env.MAX;
if(process.env.INS)R.INSISTE.fill(+process.env.INS);
const g={},n={},via={};let r=0,mn=0;const T=[],pos=Array(N).fill(0);W.forEach(w=>g[w]=n[w]=0);
for(let i=0;i<K;i++){let b;do b=Array.from({length:N},()=>W[Math.random()*3|0]);while(W.length>1&&new Set(b).size<2);
 const G=partie(Array(N).fill(lv),len,b);b.forEach(w=>n[w]++);g[b[G.winner]]++;via[G.via]=(via[G.via]||0)+1;r+=G.round;mn+=G.min;T.push(G.min);pos[G.p[G.winner].pos]++}T.sort((a,b)=>a-b);
const t=W.map(w=>g[w]/n[w]),s=t.reduce((a,b)=>a+b);
console.log(N+'j',['express','normale','longue','blitz'][len],['faciles','moyens','difficiles'][lv],R.PLUMES[N][len]+' plumes, méfiance '+R.MEFIANCE[N][len],'|',W.map((w,k)=>w+' '+(t[k]/s*100).toFixed(0)+'%').join('  '),'| manches',(r/K).toFixed(1),'| minutes',(mn/K).toFixed(1),'(9 sur 10 sous '+T[K*.9|0].toFixed(0)+')','| place',pos.map(x=>(x/K*100).toFixed(0)).join(' '),JSON.stringify(via));
