// Cherche la hausse de prix qui équilibre les deux victoires (moyenne bots moyens / difficiles)
const fs=require('fs');const N=+process.argv[2],len=+process.argv[3];globalThis.window=globalThis;eval(fs.readFileSync('questions.js','utf8'));
let src=['engine.js','bots.js','progres.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n');
const R=new Function(src+';return{newGame,act,botsPlan,profilBot,HAUSSE,COUT,PLACES}')();
function partie(lv,buts){const G=R.newGame({mode:'solo',len,sec:30,pf:buts.map((_,i)=>R.profilBot(lv,i,1))});G.p.forEach((p,i)=>p.voie=buts[i]);R.act(G,0,'start');let t=0,k=0;
 while(G.scr.t!='fin'){if(++k>20000)throw Error('boucle');if(['duel','mini'].includes(G.scr.t)&&G.scr.ph=='res'){R.act(G,0,G.scr.t=='duel'?'dnext':'minis');continue}
  const x=R.botsPlan(G,++t).sort((a,b)=>a.d-b.d)[0];if(!R.act(G,x.i,x.a,x.v)){if(G.scr.t=='hub')R.act(G,x.i,'fin');else throw Error('refus')}}return G}
function part(lv,K){let g=[0,0],n=[0,0],r=0;for(let i=0;i<K;i++){const m=i%(2**N-2)+1,b=Array.from({length:N},(_,j)=>(m>>j)&1?'poules':'fusee');const G=partie(lv,b);b.forEach(x=>n[+(x=='poules')]++);g[+(b[G.winner]=='poules')]++;r+=G.round}const a=g[1]/n[1],f=g[0]/n[0];return[a/(a+f)*100,r/K]}
const av=Math.max(7,[8,10,12][len]-(N>3?2:N>2?1:0)),L=[];for(let n=av;n<=av+3;n++){R.PLACES[N][len]=n;const K=N>4?110:200,a=part(1,K),b=part(2,K);L.push(`${n}: ${a[0].toFixed(0)}/${b[0].toFixed(0)} (${a[1].toFixed(0)} manches)`)}
console.log(N,'joueurs',['express','normale','longue'][len],'|',L.join(' | '));
