/* Progression : niveaux, XP, succès, records. Aucun affichage ici. */
const NMAX=30;
const xpNiv=l=>l<5?100+25*l:200+150*(l-4);      // XP pour passer du niveau l au suivant : débuts rapides, puis de plus en plus long
const seuil=(l,f=xpNiv)=>{let s=0;for(let i=1;i<l;i++)s+=f(i);return s};
const niveau=(xp,f=xpNiv)=>{let l=1;while(l<NMAX&&xp>=seuil(l+1,f))l++;return l};
/* Jusqu'à la version 14, chaque niveau demandait seulement 25 XP de plus. Un profil garde son niveau et sa position dans la barre.
   L'XP d'aujourd'hui est dans px ; xp reste écrit à l'ancienne échelle, pour qu'un téléphone pas encore à jour lise le bon niveau.
   Un profil sans px vient d'une ancienne version : il est converti. */
const xpNiv14=l=>100+25*l;
const echelle=(x,de,a)=>{const l=niveau(x,de),r=x-seuil(l,de);return seuil(l,a)+(l<NMAX?Math.floor(r*a(l)/de(l)):r)};
const versNouveau=x=>echelle(x,xpNiv14,xpNiv),versAncien=x=>echelle(x,xpNiv,xpNiv14);
const avecXp=(p,px)=>({...p,px,xp:versAncien(px)});
const TITRES=[[1,'Poussin mouillé'],[3,'Gratte-terre'],[5,'Picoreur confirmé'],[7,'Chef de perchoir'],[10,'Coq de village'],[13,'Ingénieur en fientes'],[16,'Pilote d\'essai'],[19,'Commandant de basse-cour'],[22,'Légende du nid'],[26,'Amiral de la flotte à plumes'],[30,'Empereur de la Lune en fromage']];
const titre=l=>TITRES.filter(t=>t[0]<=l).pop()[1];
/* Succès : [nom, texte (% = objectif), compteur du profil, paliers bronze, argent et or]. Tout se cumule de partie en partie. */
const SUCCES={
 fidele:['Pilier du poulailler','Terminer % parties',x=>x.n,[5,25,100]],
 lune:['Abonné à la Lune','Gagner % parties',x=>x.w,[3,15,50]],
 fusee:['Ingénieur en chef','Gagner % parties en décollant',x=>x.cu.vf,[2,10,30]],
 ferme:['Médaille du concours agricole','Gagner % parties en achetant ta victoire',x=>x.cu.vp,[2,8,25]],
 parrain:['Parrain de la basse-cour','Gagner % parties en réunissant toutes les plumes',x=>x.cu.vc,[2,8,25]],
 pieces:['Mécano de basse-cour','Poser % pièces de fusée',x=>x.cu.pf,[12,60,200]],
 poules:['Couveuse industrielle','Acheter % poules',x=>x.cu.po,[25,120,400]],
 coqs:['Cinq cents cocoricos','Réussir % questions Coq',x=>x.cu.coq,[15,100,500]],
 savant:['Puits de science','Donner % bonnes réponses',x=>Object.values(x.th).reduce((s,t)=>s+t[0],0),[75,400,1500]],
 savoir:['Encyclopédie à plumes','Atteindre 20 bonnes réponses dans % thèmes',x=>Object.values(x.th).filter(t=>t[0]>=20).length,[3,8,16]],
 serie:['Inarrêtable','Enchaîner 6 bonnes réponses, dans % parties',x=>x.cu.ser,[3,12,40]],
 tete:['Grosse tête','75 % de réussite sur au moins 12 questions, dans # parties',x=>x.cu.tet,[3,10,30]],
 voleur:['Pie professionnelle','Chiper % questions',x=>x.cu.vol,[12,60,200]],
 adroit:['Ergots agiles','Gagner % mini-jeux',x=>x.cu.mini,[8,35,120]],
 duel:['Bec le plus rapide de l\'Ouest','Gagner % duels',x=>x.cu.duel,[8,30,100]],
 maitre:['Maître-chien','Bloquer % crasses avec le chien',x=>x.cu.chien,[5,20,60]],
 peste:['Petite peste','Jouer % crasses',x=>x.cu.cr,[25,100,300]],
 paix:['Colombe','Gagner % parties sans jouer une seule crasse',x=>x.cu.paix,[2,8,25]],
 joueur:['Tête brûlée','Réussir % quittes ou doubles',x=>x.cu.dbl,[10,40,120]],
 cremier:['Crémier de l\'espace','Remplir % boîtes d\'œufs',x=>x.cu.bo,[100,500,2000]],
 missions:['Agent très secret','Réussir % missions',x=>x.cu.md,[8,40,150]],
 magot:['Bas de laine','Posséder 250 graines d\'un coup, dans % parties',x=>x.cu.mag,[3,12,40]],
 david:['David et Goliath','Battre % fois un joueur de niveau supérieur',x=>x.cu.dav,[2,8,25]],
 robots:['Dompteur de robots','Battre % fois un bot difficile',x=>x.cu.rob,[2,10,40]]};
const PALIERS=['bronze','argent','or'],XPS=[25,60,120];
const CUMUL=['bo','vf','vp','vc','pf','po','coq','ser','tet','vol','mini','duel','chien','cr','paix','dbl','md','mag','dav','rob'];
const cumul0=()=>Object.fromEntries(CUMUL.map(k=>[k,0]));
const succesTxt=(k,n)=>SUCCES[k][1].replace(/# |%(?= [^d])|%$/,m=>m=='# '?SUCCES[k][3][n]+' ':SUCCES[k][3][n]);
/* Un palier obtenu se note « nom-0 », « nom-1 » ou « nom-2 » */
const palier=(p,k)=>[0,1,2].filter(n=>p.ac.includes(k+'-'+n)).length;
const nbSucces=p=>Object.keys(SUCCES).reduce((s,k)=>s+palier(p,k),0),NBS=Object.keys(SUCCES).length*3;
const profil=n=>({id:Math.random().toString(36).slice(2,10),name:n,xp:0,px:0,eq:{},te:0,n:0,w:0,th:{},rec:{},ac:[],vs:{},dg:[],ent:['',0],cu:cumul0()});

/* Ce que rapporte chaque action, en XP */
const XPA={fin:10,poussin:2,poule:4,coq:8,piece:8,espece:3,plume:5,boite:1,vol:4,dbl:5,mini:8,duel:8,chien:5,mission:15};
/* Les pièces offertes au départ du Blitz ne comptent pas */
const posees=(G,p)=>Math.max(0,p.parts-posees0(format(G),G.p.length));
const victoire=n=>20+10*n;
/* Contre des bots seulement, l'XP est multipliée selon leur difficulté */
const coefBots=(G,i)=>{const A=G.p.filter((_,k)=>k!=i);return A.some(p=>!p.bot)?1:A.reduce((s,p)=>s+BOTS[p.bot-1].x,0)/A.length};
/* Bilan de fin de partie pour le joueur i ; pr = son profil avant */
function bilan(G,i,pr){const p=G.p[i];if(p.bot)return{L:[],ac:[],xp:0};
 const o=G.p.filter((_,k)=>k!=i).sort((a,b)=>b.lv-a.lv)[0],w=G.winner==i,n=p.c.n||[0,0,0],co=coefBots(G,i),L=[],A=(k,un,pl,x)=>{if(k)L.push([`${k} ${k>1?pl:un}`,k*x])};
 A(n[0],'bonne réponse Poussin','bonnes réponses Poussin',XPA.poussin);A(n[1],'bonne réponse Poule','bonnes réponses Poule',XPA.poule);A(n[2],'bonne réponse Coq','bonnes réponses Coq',XPA.coq);
 A(posees(G,p),'pièce de fusée posée','pièces de fusée posées',XPA.piece);A(especes(p),'espèce de poule au poulailler','espèces de poules au poulailler',XPA.espece);A(p.pl.length,'plume volée','plumes volées',XPA.plume);if(w)L.push([G.via=='poules'?'Victoire achetée':G.via=='crasses'?'Parrain de la basse-cour':G.via=='fusee'?'Décollage réussi':G.via=='duel'?'Duel final gagné':G.via=='avance'?'Le plus avancé':'Victoire',victoire(G.p.length)]);
 A(p.c.bo,'boîte d\'œufs','boîtes d\'œufs',XPA.boite);A(p.c.vol,'question chipée','questions chipées',XPA.vol);A(p.c.dbl,'quitte ou double réussi','quittes ou doubles réussis',XPA.dbl);A(p.c.mini,'mini-jeu gagné','mini-jeux gagnés',XPA.mini);A(p.c.duel,'duel gagné','duels gagnés',XPA.duel);
 A(p.c.chien,'crasse bloquée','crasses bloquées',XPA.chien);A(p.md.length,'mission réussie','missions réussies',XPA.mission);if(!p.out)L.push(['Partie terminée',XPA.fin]);
 let xp=L.reduce((s,l)=>s+l[1],0);const c=Math.round(co*100);if(c<100){const m=Math.round(xp*co);L.push([`Contre des bots : × ${(c/100).toString().replace('.',',')}`,m-xp]);xp=m}
 // Pas de succès contre des bots faciles seulement
 const ap=apres(pr,G,i),ac=co<.7?[]:Object.keys(SUCCES).flatMap(k=>[0,1,2].filter(n=>!pr.ac.includes(k+'-'+n)&&SUCCES[k][2](ap)>=SUCCES[k][3][n]).map(n=>k+'-'+n));
 if(ac.length){const x=ac.reduce((t,k)=>t+XPS[+k.at(-1)],0);L.push([ac.length+(ac.length>1?' succès débloqués':' succès débloqué'),x]);xp+=x}return{L,ac,xp}}
/* Compteurs du profil une fois la partie ajoutée. Contre des bots faciles seulement, les cumuls des succès n'avancent pas. */
function apres(pr,G,i){const p=G.p[i],w=G.winner==i,cu={...cumul0(),...pr.cu},c=p.c,o=G.p.filter((_,k)=>k!=i),plus=(k,x)=>cu[k]+=+x||0;
 if(coefBots(G,i)>=.7){plus('vf',w&&G.via=='fusee');plus('vp',w&&G.via=='poules');plus('vc',w&&G.via=='crasses');plus('pf',posees(G,p));plus('po',c.po);plus('bo',c.bo);plus('coq',c.coq);plus('ser',c.serie>=6);plus('tet',p.tot>=12&&p.ok/p.tot>=.75);plus('paix',w&&!c.cr);plus('md',p.md.length);plus('mag',c.maxg>=250);
  plus('dav',w&&o.some(x=>!x.bot&&x.lv>p.lv));plus('rob',w&&o.some(x=>x.bot==3));for(const k of['vol','mini','duel','chien','cr','dbl'])plus(k,c[k])}
 return{...pr,n:pr.n+1,w:pr.w+(w?1:0),th:ajout(pr.th,p.th),cu}}
const ajout=(a,b)=>{const r={...a};for(const t in b){const x=r[t]||[0,0];r[t]=[x[0]+b[t][0],x[1]+b[t][1]]}return r};
/* Range le résultat dans le profil, une seule fois par partie */
function appliquer(pr,G,i,b){if(pr.dg.includes(G.gid))return pr;const w=G.winner==i,vs={...pr.vs};
 G.p.forEach((o,k)=>{if(k==i||o.bot||!(w||G.winner==k))return;const v=vs[o.id]||[0,0];vs[o.id]=[v[0]+(w?1:0),v[1]+(w?0:1)]});
 return{...avecXp(apres(pr,G,i),pr.px+b.xp),ac:[...new Set([...pr.ac,...b.ac])],vs,dg:[...pr.dg,G.gid].slice(-12)}}
/* Réunit deux copies d'un même profil (téléphone et mémoire partagée) */
function fusion(a,b){if(!a)return b;if(!b)return a;const [h,l]=a.n>b.n||(a.n==b.n&&a.px>=b.px)?[a,b]:[b,a],e=a.te>=b.te?a:b,rec={...l.rec};for(const k in h.rec)rec[k]=Math.max(h.rec[k],rec[k]||0);
 const j=(a.ent[0]||'')>(b.ent[0]||'')?a.ent:(b.ent[0]||'')>(a.ent[0]||'')?b.ent:[a.ent[0],Math.max(a.ent[1],b.ent[1])];
 const cu=cumul0();for(const k of CUMUL)cu[k]=Math.max(a.cu[k],b.cu[k]);
 return{...avecXp(h,Math.max(a.px,b.px)),cu,name:e.name,eq:e.eq,te:e.te,rec,ac:[...new Set([...h.ac,...l.ac])],ent:j}}
/* Un profil venu d'ailleurs est vérifié champ par champ */
const N=x=>Number.isFinite(+x)?Math.max(0,Math.floor(+x)):0,net=s=>String(s??'').replace(/[<>"&]/g,'').slice(0,40);
function propre(x){if(!x||typeof x!='object')return null;const p=profil(net(x.name).slice(0,12)||'Poule');p.id=/^[a-z0-9]{4,12}$/.test(x.id)?x.id:p.id;p.px=x.px==null?versNouveau(N(x.xp)):N(x.px);p.xp=versAncien(p.px);p.n=N(x.n);p.w=N(x.w);p.te=N(x.te);
 for(const k of['a','d','r','h','f'])if(x.eq&&typeof x.eq[k]=='string')p.eq[k]=net(x.eq[k]);
 for(const t in THEMES)if(Array.isArray(x.th?.[t]))p.th[t]=[N(x.th[t][0]),N(x.th[t][1])];
 for(const k of MINIS)if(x.rec?.[k])p.rec[k]=N(x.rec[k]);
 p.ac=Array.isArray(x.ac)?x.ac.filter(k=>typeof k=='string'&&/-[012]$/.test(k)&&Object.hasOwn(SUCCES,k.slice(0,-2))):[];for(const k of CUMUL)p.cu[k]=N(x.cu?.[k]);p.dg=Array.isArray(x.dg)?x.dg.map(net).slice(-12):[];
 for(const k in x.vs||{})if(/^[a-z0-9]{4,12}$/.test(k)&&Array.isArray(x.vs[k]))p.vs[k]=[N(x.vs[k][0]),N(x.vs[k][1])];
 if(Array.isArray(x.ent))p.ent=[net(x.ent[0]),N(x.ent[1])];return p}
