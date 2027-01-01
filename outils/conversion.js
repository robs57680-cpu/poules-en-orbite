/* Passage à la nouvelle échelle d'XP : aucun profil ne perd de niveau, et un téléphone en version 14 lit toujours le bon. */
const fs=require('fs');globalThis.window=globalThis;eval(fs.readFileSync('questions.js','utf8'));
const R=new Function(['engine.js','bots.js','mini.js','progres.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+';return{niveau,xpNiv14,versNouveau,versAncien,propre,profil,fusion,avecXp,seuil,monter,newGame,act,fx,AVATARS}')();
const ok=(c,t)=>{if(!c)throw Error(t)},a14=x=>R.niveau(x,R.xpNiv14);let av=-1;
for(let x=0;x<16000;x++){const n=R.versNouveau(x);ok(R.niveau(n)==a14(x),'niveau '+x);ok(n>=av,'croissant '+x);av=n}
for(let n=0;n<70000;n++){ok(a14(R.versAncien(n))==R.niveau(n),'retour '+n);ok(R.versNouveau(R.versAncien(n))<=n,'inflation '+n)}
const old={...R.profil('a'),xp:1500,n:9};delete old.px;const p=R.propre(old);ok(R.niveau(p.px)==8&&p.xp<=1500,'ancien profil');ok(R.propre(p).px==p.px,'une seule conversion');
// Un téléphone resté en v14 renvoie le profil sans px : rien n'est gagné ni perdu
const v14={...p};delete v14.px;ok(R.fusion(p,R.propre(v14)).px==p.px,'aller-retour v14');
const q=R.fusion(p,R.propre({...v14,xp:v14.xp+300,n:10}));ok(R.niveau(q.px)==a14(v14.xp+300)&&q.n==10,'partie jouée en v14');
const pf=[{id:'aaaa',name:'A',eq:{},lv:8,xp:1500},{id:'bbbb',name:'B',eq:{},lv:1,xp:0}];
for(const len of[1,3]){const G=R.newGame({mode:'local',len,sec:30,pf});ok(!!G.p[0].bz==(len==3),'bz');ok(G.p[0].g-G.p[0].av-20>=(0),'');G.v=10;G.p.forEach(x=>delete x.bz);R.monter(G);ok(G.v==11&&R.niveau(G.p[0].xp0)==8&&!!G.p[0].bz==(len==3),'partie reprise')}
console.log('conversion : tout est bon. Niveau 8 et 1500 XP avant →',p.px,'XP, niveau',R.niveau(p.px));
