/* Blitz : que vaut le boulon dévissé ? Un joueur sur N dévisse dès qu'il le peut, les autres jamais ; puis tous ; puis personne.
   node outils/boulon.js joueurs niveau parties prix */
const {partie,R}=require('./coop.js');const [N,lv,K,c]=process.argv.slice(2).map(Number);R.FORMATS[3].crc.cle=c;
const o=[];for(const [nom,f] of[['un seul',G=>+(G.cur==0)],['tous',()=>1],['personne',()=>0]]){let g=0,m=0,r=0,av=0,pl=0,n=0;
 for(let i=0;i<K;i++){const d={};const G=partie(Array(N).fill(lv),3,Array(N).fill('fusee'),null,G=>{R.BOULON.fill(9*f(G));G.p.forEach((p,j)=>{if(p.dent&&!d[j])n++;d[j]=p.dent})});
  g+=G.winner==0;m+=G.min;r+=G.round;av+=G.via!='fusee';pl+=G.p[G.winner].pos==0}
 o.push(`${nom} : ${nom=='un seul'?`gagne ${(g/K*100).toFixed(0)} %, `:''}${(m/K).toFixed(1)} min, ${(r/K).toFixed(1)} manches, premier ${(pl/K*100).toFixed(0)} %, limite ${(av/K*100).toFixed(0)} %, ${(n/K).toFixed(1)} boulons`)}
console.log(`${N}j ${['faciles','moyens','difficiles'][lv]} à ${c} | `+o.join(' | '));
