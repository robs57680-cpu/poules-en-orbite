/* Rythme des niveaux : parties nécessaires pour atteindre les niveaux clés, à deux humains (bots moyens qui jouent comme eux).
   node outils/niveaux.js profils parties format (0 Express, 1 Normale, 2 Longue, 3 Blitz) [ancien] */
const {R,partie}=require('./coop.js');const [S=20,K=150,len=1,anc]=process.argv.slice(2),C=[2,3,5,8,10,14,20,27,30],r=C.map(()=>[]),x=[];let t=0;
const niv=anc?xp=>{let l=1;while(l<30&&xp>=(l)*(100+25*(l+1)/2))l++;return l}:R.niveau;
for(let s=0;s<S;s++){let p=R.profil('a'),y=0;p.id='bot1x0';for(let g=1;g<=K;g++){const W=R.FORMATS[len].vic,G=partie([1,1],+len,[0,0].map(()=>W[Math.random()*W.length|0]));G.gid='g'+g;t+=G.min;G.p.forEach(q=>delete q.bot);const b=R.bilan(G,0,p);const a=b.ac.reduce((s,k)=>s+[25,60,120][+k.at(-1)],0);y+=b.xp-a;p=R.appliquer(p,G,0,b);C.forEach((l,i)=>{if(r[i].length<=s&&niv(p.px)>=l)r[i][s]=g})}x.push([y/K,p.px/K])}
const m=L=>L.reduce((a,b)=>a+b,0)/L.length;
console.log(['Express','Normale','Longue','Blitz'][len],anc||'nouveau','| XP par partie',m(x.map(q=>q[0])).toFixed(0),'+ succès',m(x.map(q=>q[1]-q[0])).toFixed(0),'| minutes',(t/S/K).toFixed(0),'|',C.map((l,i)=>{const L=r[i].filter(Boolean).sort((a,b)=>a-b);return `niv ${l} : ${L.length>S/2?L[L.length>>1]:'plus de '+K}`}).join(', '));
