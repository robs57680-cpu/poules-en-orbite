// Cherche la hausse de prix qui équilibre les deux victoires (moyenne bots moyens / difficiles)
const fs=require('fs');const N=+process.argv[2],len=+process.argv[3];globalThis.window=globalThis;eval(fs.readFileSync('questions.js','utf8'));
let src=['engine.js','bots.js','progres.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n');
const R=new Function(src+';return{newGame,act,botsPlan,profilBot,HAUSSE,COUT,PLACES}')();
function partie(lv,buts){const G=R.newGame({mode:'solo',len,sec:30,pf:buts.map((_,i)=>R.profilBot(lv,i,1))});G.p.forEach((p,i)=>p.voie=buts[i]);R.act(G,0,'start');let t=0,k=0;
 while(G.scr.t!='fin'){if(++k>20000)throw Error('boucle');if(['duel','mini'].includes(G.scr.t)&&G.scr.ph=='res'){R.act(G,0,G.scr.t=='duel'?'dnext':'minis');continue}
  const x=R.botsPlan(G,++t).sort((a,b)=>a.d-b.d)[0];if(!R.act(G,x.i,x.a,x.v)){if(G.scr.t=='hub')R.act(G,x.i,'fin');else throw Error('refus')}}return G}
function part(lv,K){let g=[0,0],n=[0,0],r=0;for(let i=0;i<K;i++){const m=i%(2**N-2)+1,b=Array.from({length:N},(_,j)=>(m>>j)&1?'poules':'fusee');const G=partie(lv,b);b.forEach(x=>n[+(x=='poules')]++);g[+(b[G.winner]=='poules')]++;r+=G.round}const a=g[1]/n[1],f=g[0]/n[0];return[a/(a+f)*100,r/K]}
let lo=0,hi=.4;const K=N>4?70:130;for(let k=0;k<6;k++){const h=(lo+hi)/2;R.HAUSSE[N][len]=h;const m=(part(1,K)[0]+part(2,K)[0])/2;m>50?lo=h:hi=h}
const h=Math.round((lo+hi)*50)/100;R.HAUSSE[N][len]=h;const a=part(1,300),b=part(2,300);
console.log(N,len,'places',R.PLACES[N][len],'hausse',h,'moyens',a[0].toFixed(0)+'%','difficiles',b[0].toFixed(0)+'%','manches',a[1].toFixed(1),b[1].toFixed(1));
