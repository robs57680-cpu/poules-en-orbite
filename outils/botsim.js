const fs=require('fs');globalThis.window=globalThis;eval(fs.readFileSync('questions.js','utf8'));
const src=['engine.js','bots.js','progres.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+';return{newGame,act,owner,botsPlan,profilBot,bilan,profil,BOTS,seen}';
const R=new Function(src)();
function partie(L,len){const G=R.newGame({mode:'solo',len,sec:30,pf:L.map((k,i)=>R.profilBot(k,i,1))});R.act(G,0,'start');let t=0,k=0,ms=0;
 while(G.scr.t!='fin'){if(++k>9000)throw Error('boucle '+JSON.stringify(G.scr));if(['duel','mini'].includes(G.scr.t)&&G.scr.ph=='res'){R.act(G,0,G.scr.t=='duel'?'dnext':'minis');continue}
  const P=R.botsPlan(G,++t).sort((a,b)=>a.d-b.d);if(!P.length)throw Error('muet '+JSON.stringify(G.scr));const x=P[0];ms+=x.d;if(!R.act(G,x.i,x.a,x.v)){if(G.scr.t=='hub')R.act(G,x.i,'fin');else throw Error('refus '+JSON.stringify(x)+JSON.stringify(G.scr))}}
 return{G,ms}}
for(const [a,b] of[[0,1],[1,2],[0,2]]){let w=0;for(let i=0;i<300;i++)if(partie([a,b],1).G.winner==1)w++;console.log(R.BOTS[b].n,'bat',R.BOTS[a].n,(w/3).toFixed(0)+'%')}
for(const L of[[0,0,0],[2,2,2,2],[0,1,2,0,1,2]]){let r=0;for(let i=0;i<60;i++)r+=partie(L,1).G.round;console.log(L.length,'bots',(r/60).toFixed(1),'manches')}
// XP type d'un humain de niveau moyen, selon l'adversaire
for(const k of[0,1,2]){let x=0;for(let i=0;i<200;i++){const {G}=partie([1,k],1);delete G.p[0].bot;const pr={...R.profil('a'),ac:['un','lune','cinq','quinze','fidele','coqs','serie','tete','voleur','paix','peste','adroit','maitre','elevage','magot','missions','joueur','savoir','david']};const b=R.bilan(G,0,pr);x+=b.xp;if(!i)console.log(JSON.stringify(b.L))}console.log('contre',R.BOTS[k].n,'≈',Math.round(x/200),'XP')}
