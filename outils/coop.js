const fs=require('fs');globalThis.window=globalThis;eval(fs.readFileSync('questions.js','utf8'));
let src=['engine.js','bots.js','progres.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n');
if(process.env.K)src=src.replace(/k:\.25\}(.*?)k:\.85\}(.*?)k:1\.4\}/,(m,a,b)=>{const k=JSON.parse(process.env.K);return 'k:'+k[0]+'}'+a+'k:'+k[1]+'}'+b+'k:'+k[2]+'}'});
if(process.env.OE)src=src.replace('BOITEBOT=[.35,.5,.65]','BOITEBOT='+process.env.OE);
const R=new Function(src+';return{newGame,act,owner,botsPlan,profilBot,bilan,profil,BOTS,SUCCES,appliquer,propre,PLUMES,MEFIANCE}')();
function partie(L,len,buts){const G=R.newGame({mode:'solo',len,sec:30,pf:L.map((k,i)=>R.profilBot(k,i,1))});G.p.forEach((p,i)=>{if(buts)p.voie=buts[i]});R.act(G,0,'start');let t=0,k=0;
 while(G.scr.t!='fin'){if(++k>20000)throw Error('boucle '+JSON.stringify(G));if(['duel','mini'].includes(G.scr.t)&&G.scr.ph=='res'){R.act(G,0,G.scr.t=='duel'?'dnext':'minis');continue}
  const P=R.botsPlan(G,++t).sort((a,b)=>a.d-b.d);const x=P[0];if(!R.act(G,x.i,x.a,x.v)){if(G.scr.t=='hub')R.act(G,x.i,'fin');else throw Error('refus '+JSON.stringify(x)+JSON.stringify(G.scr))}}
 return G}
module.exports={R,partie};
if(require.main===module)for(const N of[2,3,4,6])for(const len of[0,1,2]){let w=0,v=0,r=0,rf=0;const K=300;for(let i=0;i<K;i++){const b=Array(N).fill('fusee');b[i%N]='poules';const G=partie(Array(N).fill(1),len,b);if(G.winner==i%N)w++;if(G.via=='poules')v++;r+=G.round;rf+=partie(Array(N).fill(1),len,Array(N).fill('fusee')).round}
 console.log(N,'j',['exp','nor','lon'][len],'éleveur gagne',(w/K*100).toFixed(0)+'% (équité '+(100/N).toFixed(0)+')','via poules',(v/K*100).toFixed(0)+'%','manches',(r/K).toFixed(1),'fusées seules',(rf/K).toFixed(1))}
