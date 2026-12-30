/* Progression : niveaux, XP, succès, records. Aucun affichage ici. */
const NMAX=30;
const xpNiv=l=>100+25*l;                       // XP pour passer du niveau l au suivant
const seuil=l=>{let s=0;for(let i=1;i<l;i++)s+=xpNiv(i);return s};
const niveau=xp=>{let l=1;while(l<NMAX&&xp>=seuil(l+1))l++;return l};
const TITRES=[[1,'Poussin mouillé'],[3,'Gratte-terre'],[5,'Picoreur confirmé'],[7,'Chef de perchoir'],[10,'Coq de village'],[13,'Ingénieur en fientes'],[16,'Pilote d\'essai'],[19,'Commandant de basse-cour'],[22,'Légende du nid'],[26,'Amiral de la flotte à plumes'],[30,'Empereur de la Lune en fromage']];
const titre=l=>TITRES.filter(t=>t[0]<=l).pop()[1];
/* Succès : f(x) avec x = {p: joueur, w: gagné, pr: profil après la partie, G, o: adversaire} */
const SUCCES={
 un:['Premier envol','Terminer une partie',x=>1],
 lune:['Alunissage','Gagner une partie',x=>x.w],
 cinq:['Abonné à la Lune','Gagner 5 parties',x=>x.pr.w>=5],
 quinze:['Résident lunaire','Gagner 15 parties',x=>x.pr.w>=15],
 fidele:['Pilier du poulailler','Jouer 20 parties',x=>x.pr.n>=20],
 coqs:['Cinq coqs','Réussir 5 questions Coq dans une partie',x=>x.p.c.coq>=5],
 serie:['Inarrêtable','Enchaîner 7 bonnes réponses',x=>x.p.c.serie>=7],
 tete:['Grosse tête','75 % de bonnes réponses sur au moins 12 questions',x=>x.p.tot>=12&&x.p.ok/x.p.tot>=.75],
 voleur:['Pie professionnelle','Chiper 4 questions dans une partie',x=>x.p.c.vol>=4],
 paix:['Colombe','Gagner sans jouer une seule crasse',x=>x.w&&!x.p.c.cr],
 peste:['Petite peste','Jouer 6 crasses dans une partie',x=>x.p.c.cr>=6],
 adroit:['Ergots agiles','Gagner 3 mini-jeux dans une partie',x=>x.p.c.mini>=3],
 maitre:['Maître-chien','Bloquer 2 crasses avec le chien dans une partie',x=>x.p.c.chien>=2],
 elevage:['Élevage intensif','Finir avec 8 poules',x=>x.p.hens.length>=8],
 magot:['Bas de laine','Posséder 250 graines d\'un coup',x=>x.p.c.maxg>=250],
 missions:['Agent très secret','Réussir ses 3 missions',x=>x.p.md.length>=3],
 joueur:['Tête brûlée','Réussir 3 quittes ou doubles dans une partie',x=>x.p.c.dbl>=3],
 savoir:['Encyclopédie à plumes','20 bonnes réponses dans 8 thèmes différents',x=>Object.keys(THEMES).filter(t=>(x.pr.th[t]||[0])[0]>=20).length>=8],
 david:['David et Goliath','Battre un adversaire de niveau supérieur',x=>x.w&&x.o.lv>x.p.lv]};
const XPS=25;
const profil=n=>({id:Math.random().toString(36).slice(2,10),name:n,xp:0,eq:{},te:0,n:0,w:0,th:{},rec:{},ac:[],vs:{},dg:[],ent:['',0]});

/* Ce que rapporte chaque action, en XP */
const XPA={fin:10,poussin:2,poule:4,coq:8,piece:8,vol:4,dbl:5,mini:8,duel:8,chien:5,mission:15};
const victoire=n=>20+10*n;
/* Contre des bots seulement, l'XP est multipliée selon leur difficulté */
const coefBots=(G,i)=>{const A=G.p.filter((_,k)=>k!=i);return A.some(p=>!p.bot)?1:A.reduce((s,p)=>s+BOTS[p.bot-1].x,0)/A.length};
/* Bilan de fin de partie pour le joueur i ; pr = son profil avant */
function bilan(G,i,pr){const p=G.p[i];if(p.bot)return{L:[],ac:[],xp:0};
 const o=G.p.filter((_,k)=>k!=i).sort((a,b)=>b.lv-a.lv)[0],w=G.winner==i,n=p.c.n||[0,0,0],co=coefBots(G,i),L=[],A=(k,un,pl,x)=>{if(k)L.push([`${k} ${k>1?pl:un}`,k*x])};
 A(n[0],'bonne réponse Poussin','bonnes réponses Poussin',XPA.poussin);A(n[1],'bonne réponse Poule','bonnes réponses Poule',XPA.poule);A(n[2],'bonne réponse Coq','bonnes réponses Coq',XPA.coq);
 A(p.parts,'pièce de fusée posée','pièces de fusée posées',XPA.piece);if(w)L.push(['Décollage réussi',victoire(G.p.length)]);
 A(p.c.vol,'question chipée','questions chipées',XPA.vol);A(p.c.dbl,'quitte ou double réussi','quittes ou doubles réussis',XPA.dbl);A(p.c.mini,'mini-jeu gagné','mini-jeux gagnés',XPA.mini);A(p.c.duel,'duel gagné','duels gagnés',XPA.duel);
 A(p.c.chien,'crasse bloquée','crasses bloquées',XPA.chien);A(p.md.length,'mission réussie','missions réussies',XPA.mission);if(!p.out)L.push(['Partie terminée',XPA.fin]);
 let xp=L.reduce((s,l)=>s+l[1],0);const c=Math.round(co*100);if(c<100){const m=Math.round(xp*co);L.push([`Contre des bots : × ${(c/100).toString().replace('.',',')}`,m-xp]);xp=m}
 const apres={...pr,n:pr.n+1,w:pr.w+(w?1:0),th:ajout(pr.th,p.th)};
 // Pas de succès faciles : ils ne se débloquent pas contre des bots faciles seulement
 const ac=co<.7?[]:Object.keys(SUCCES).filter(k=>!pr.ac.includes(k)&&SUCCES[k][2]({p,o,w,pr:apres,G}));
 if(ac.length){L.push([`${ac.length} succès`,ac.length*XPS]);xp+=ac.length*XPS}return{L,ac,xp}}
const ajout=(a,b)=>{const r={...a};for(const t in b){const x=r[t]||[0,0];r[t]=[x[0]+b[t][0],x[1]+b[t][1]]}return r};
/* Range le résultat dans le profil, une seule fois par partie */
function appliquer(pr,G,i,b){if(pr.dg.includes(G.gid))return pr;const w=G.winner==i,vs={...pr.vs};
 G.p.forEach((o,k)=>{if(k==i||o.bot||!(w||G.winner==k))return;const v=vs[o.id]||[0,0];vs[o.id]=[v[0]+(w?1:0),v[1]+(w?0:1)]});
 return{...pr,xp:pr.xp+b.xp,n:pr.n+1,w:pr.w+(w?1:0),th:ajout(pr.th,G.p[i].th),ac:[...new Set([...pr.ac,...b.ac])],vs,dg:[...pr.dg,G.gid].slice(-12)}}
/* Réunit deux copies d'un même profil (téléphone et mémoire partagée) */
function fusion(a,b){if(!a)return b;if(!b)return a;const [h,l]=a.n>b.n||(a.n==b.n&&a.xp>=b.xp)?[a,b]:[b,a],e=a.te>=b.te?a:b,rec={...l.rec};for(const k in h.rec)rec[k]=Math.max(h.rec[k],rec[k]||0);
 const j=(a.ent[0]||'')>(b.ent[0]||'')?a.ent:(b.ent[0]||'')>(a.ent[0]||'')?b.ent:[a.ent[0],Math.max(a.ent[1],b.ent[1])];
 return{...h,name:e.name,eq:e.eq,te:e.te,xp:Math.max(a.xp,b.xp),rec,ac:[...new Set([...h.ac,...l.ac])],ent:j}}
/* Un profil venu d'ailleurs est vérifié champ par champ */
const N=x=>Number.isFinite(+x)?Math.max(0,Math.floor(+x)):0,net=s=>String(s??'').replace(/[<>"&]/g,'').slice(0,40);
function propre(x){if(!x||typeof x!='object')return null;const p=profil(net(x.name).slice(0,12)||'Poule');p.id=/^[a-z0-9]{4,12}$/.test(x.id)?x.id:p.id;p.xp=N(x.xp);p.n=N(x.n);p.w=N(x.w);p.te=N(x.te);
 for(const k of['d','r','h','f'])if(x.eq&&typeof x.eq[k]=='string')p.eq[k]=net(x.eq[k]);
 for(const t in THEMES)if(Array.isArray(x.th?.[t]))p.th[t]=[N(x.th[t][0]),N(x.th[t][1])];
 for(const k of MINIS)if(x.rec?.[k])p.rec[k]=N(x.rec[k]);
 p.ac=Array.isArray(x.ac)?x.ac.filter(k=>Object.hasOwn(SUCCES,k)):[];p.dg=Array.isArray(x.dg)?x.dg.map(net).slice(-12):[];
 for(const k in x.vs||{})if(/^[a-z0-9]{4,12}$/.test(k)&&Array.isArray(x.vs[k]))p.vs[k]=[N(x.vs[k][0]),N(x.vs[k][1])];
 if(Array.isArray(x.ent))p.ent=[net(x.ent[0]),N(x.ent[1])];return p}
