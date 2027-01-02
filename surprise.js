/* Œuf surprise : l'écran de l'œuf, la boutique d'objets et les mini-jeux légendaires. Chargé juste avant ui.js, dont il complète les écrans au démarrage.
   Les chances et les prix sont dans progres.js (OEUF), les objets dans objets.js, les mini-jeux dans legendes.js.
   La pub vient de l'appli : APPLI.cadeau() rend 'ok' (vue jusqu'au bout), 'non' (fermée trop tôt) ou 'rien' (pas de pub). Sans elle, comme sur le site, l'œuf n'apparaît pas. */
const oeufActif=()=>!!(window.APPLI&&APPLI.cadeau);
/* Entraînement : neuf = mini-jeu tout juste ouvert, n = tentatives depuis la dernière pub courte, t = son heure, pub = une pub est en cours,
   msg = pourquoi l'essai n'a pas eu lieu. APPLI.pause() montre une pub courte et se termine quand le jeu peut reprendre ; elle rend 'rien' si aucune
   pub n'est passée, et on réessaie alors à la tentative suivante. Absente du site. */
const PAUSE_TOUS=5,PAUSE_MIN=180000,ENT={neuf:1,n:0,t:0,pub:0,msg:''};
const reessai=(k,c)=>oeufActif()?`${ENT.msg?`<p role="status"><b>${ENT.msg}</b></p>`:''}${B(ENT.pub?'La pub arrive…':'Rejouer avec une pub','essai',k,c,ENT.pub)}`:'';
const pc=x=>Math.round(x*100)+' %',plur=(n,t)=>`${n} ${t}${n>1?'s':''}`;
const prixDe=q=>q==2?OEUF.prixl:OEUF.prix;
const prixO=q=>`<span class="prix">${ic(q==2?'fragl':'frag')}${prixDe(q)}</span>`;
const JETON=(n,q)=>`<span class="jeton j${q}">${ic(q==2?'fragl':'frag')}<b>${n}</b></span>`;
const OE_={ph:'',i:0,g:'',coups:0,msg:''}; // i : œuf touché. ph, '' : la boîte, pub : pub en cours, coque : œuf à casser, gain : gain affiché
const nbObj=(p,q)=>Object.values(OBJETS).filter(o=>o.r==q&&(!p||possede(p,o.t,o.k))).length;
const achetable=(p,q)=>solde(p)[q==2?'l':'f']>=prixDe(q)&&nbObj(p,q)<nbObj(null,q);
/* Aperçus animés : relancés seulement quand l'écran a vraiment changé */
const apercus=()=>document.querySelectorAll('#ov [data-ap]:empty,#pan [data-ap]:empty').forEach(e=>apercu(e,e.dataset.ap));
const ovA=(...a)=>{ov(...a);apercus()};

/* La boîte du jour : six œufs peints, une alvéole vide à la place de ceux qui sont ouverts */
const PEAUX=[['#8a63c9','#f5b921'],['#e23b32','#fff'],['#2f86c4','#ffe27a'],['#3f9a4c','#ff9ac0'],['#e8892b','#6a3aa8'],['#d6458b','#8fe0e8']];
const MOTIFS=[(a,b)=>`<path d="M8 24L15 19L21 26L27 19L33 26L40 21V32L33 38L27 31L21 38L15 31L8 36Z" fill="${a}"/><circle cx="24" cy="12" r="3" fill="${b}"/>`,(a,b)=>`<path d="M7 20H41V27H7ZM7 33H41V39H7Z" fill="${a}"/><path d="M10 13H38V15.500H10Z" fill="${a}"/>`,(a,b)=>`<g fill="${a}"><circle cx="16" cy="18" r="4"/><circle cx="31" cy="15" r="3.500"/><circle cx="24" cy="28" r="5"/><circle cx="12" cy="33" r="4"/><circle cx="36" cy="32" r="4.500"/><circle cx="23" cy="41" r="4"/></g><circle cx="24" cy="28" r="2" fill="${b}"/>`,(a,b)=>`<path d="M0 30L30-4L36 2L2 40ZM10 50L46 8L50 16L20 52Z" fill="${a}"/><circle cx="27" cy="25" r="3" fill="${b}"/>`,(a,b)=>`<path d="M24 12l3.800 8 8.700 1-6.400 6 1.700 8.600L24 31.300l-7.800 4.300 1.700-8.600-6.400-6 8.700-1z" fill="${a}"/><path d="M7 41H41V48H7Z" fill="${b}"/>`,(a,b)=>`<path d="M6 30Q12 22 18 30T30 30T42 30V50H6Z" fill="${a}"/><path d="M6 21Q12 13 18 21T30 21T42 21V24Q36 32 30 24T18 24T6 24Z" fill="${b}"/>`];
const OVALE='M24 3Q40 16 40 30Q40 46 24 46T8 30Q8 16 24 3Z';
const oeufSVG=(i,n=0)=>`<svg viewBox="0 0 48 48" aria-hidden="true"><clipPath id="ovl${i}"><path d="${OVALE}"/></clipPath><g clip-path="url(#ovl${i})"><path d="M0 0H48V48H0Z" fill="#fff4dc"/>${MOTIFS[i](...PEAUX[i])}<path d="M24 3Q42 16 40 30Q40 46 24 46Q35 40 34 26Q33 12 24 3Z" fill="#2a1a1826"/><ellipse cx="17" cy="16" rx="3" ry="5" fill="#fff9" transform="rotate(24 17 16)"/></g><g stroke="#3a1f14" stroke-width="1.700" fill="none" stroke-linejoin="round">${FENTES.slice(0,n).join('')}</g></svg>`;
const boite=p=>`<div class="carton ${OE_.ph}">${Array.from({length:OEUF.boite},(_,i)=>oeufLa(p,i)?`<button class="alv ${OE_.ph&&OE_.i==i?'choisi':''}" style="--d:${i*.37}s" data-a="oeuf" data-v="${i}" ${OE_.ph?'disabled':''} aria-label="Ouvrir l'œuf ${i+1}"><span class="oeu">${oeufSVG(i)}</span></button>`:`<span class="alv vide"></span>`).join('')}${nbOeufs(p)?'':`<div class="pondent">${['rousse','disco','savante'].map(h=>henI(h)).join('')}</div>`}</div>`;
const DEMAIN='Les poules pondent, reviens demain !';

/* Carte de l'accueil, une fois la première partie finie */
window.oeufCarte=p=>{if(!oeufActif()||!p||!p.n)return'';const n=nbOeufs(p),x=achetable(p,2)?'Tu peux débloquer un mini-jeu légendaire !':achetable(p,1)?'Tu peux débloquer un objet !':n==OEUF.boite?'Ta boîte du jour est prête':n?`Encore ${plur(n,'œuf')} aujourd'hui`:DEMAIN;
 return `<button class="oeufc" data-a="va" data-v="surprise"><span class="${n?'oeu':''}">${ic('oeuf')}</span><span><b class="f">Œufs surprise</b><small>${x}</small></span>${n||achetable(p,1)||achetable(p,2)?'<i class="pastille"></i>':''}${FLECHE}</button>`};

/* ---------- Les joueurs avant la partie : chacun sa poule, devant son décor, avec tout ce qu'il porte ---------- */
const PLUMAGE=['rousse','savante','banquiere','doree','voyante','disco']; // couleurs des plumes, sans leurs accessoires
PLUMAGE.forEach((k,i)=>HC['j'+i]=HC[k]);
const poseJ=(p,i)=>`<svg class="posej" viewBox="26 8 348 334" preserveAspectRatio="xMidYMid slice" role="img" aria-label="La poule de ${esc(p.name)}">${sceneSVG({hens:[],parts:5,eq:p.eq||{}},i)}${hen('j'+i%6,202,340,2.75,0,i,eqOf(p.eq,'h'),eqOf(p.eq,'g'))}</svg>`;
/* L : [{p:profil, t:ligne sous le prénom, x:bouton}] ; attend : une place vide à la fin */
const joueursV=(L,attend)=>`<div class="duo volee n${L.length+(attend?1:0)}">${L.map(({p,t,x},i)=>`<div class="carte c${i%6}">${poseJ(p,i%6)}<span class="qui2">${p.eq&&!p.bot?av(p):''}<span><b class="f">${esc(p.name)}</b><span class="sm">${t}</span></span></span>${x||''}</div>`).join('')}${attend?`<div class="carte plus"><b class="f">${attend}</b></div>`:''}</div>`;
/* Côté invité : chaque téléphone publie déjà son profil, et l'hôte la liste de ceux qu'il a acceptés (inv). Une version plus ancienne envoie la même chose. */
function volee(v,moi){const L=[],la=NET.voisins.filter(x=>x.st=='join'&&x.to===v.did&&x.did!==cfg.did).map(x=>propre(x.pf)).filter(Boolean),h=propre(v.pf),lv=p=>'Niveau '+niveau(p.px);let vu=false;
 L.push(h?{p:{...h,name:net(v.nm)},t:`${lv(h)}, chef`}:{p:{name:net(v.nm),bot:1},t:'chef'});
 for(const n of(Array.isArray(v.inv)?v.inv:[]).slice(0,5).map(net)){const k=la.findIndex(p=>p.name==n);if(k>=0){const[p]=la.splice(k,1);L.push({p,t:lv(p)})}else if(moi&&!vu){vu=true;L.push({p:moi,t:'C\'est toi'})}else L.push({p:{name:n,bot:1},t:''})}
 if(moi&&!vu)L.push({p:moi,t:'C\'est toi'});
 /* Dans un lobby de l'appli, le chef annonce aussi le nombre total : le reste, ce sont des bots */
 for(let b=Math.min(JMAX,+(v.lb&&v.lb.n)||0)-L.length;b>0;b--)L.push({p:{name:'Bot',bot:1},t:''});return joueursV(L)}
/* Côté hôte : lui, ceux qui l'ont rejoint, puis les bots */
const voleeH=(p,S,B_)=>joueursV([{p,t:`Niveau ${niveau(p.px)}, chef`},...S.map(x=>({p:x.pf,t:'Niveau '+niveau(x.pf.px)})),...B_.map((k,i)=>({p:{name:BOTS[k].n,eq:BOTS[k].eq,bot:1},t:'',x:`<button class="btn alt pt" data-a="netmoins" data-v="${i}">Enlever</button>`}))],S.length||B_.length?'':'On attend les autres…');

/* Une carte par mini-jeu légendaire, avec le jeu qui tourne tout seul */
const legCarte=(p,k)=>{const a=aLeg(p,k),q=solde(p).l,M=MINI[k],r=p&&p.rec[k];return `<button class="legc ${a?'a':''}" data-a="legende" data-v="${k}"><span class="ap" data-ap="${k}"></span><b class="f">${M.n}</b>${a?`<small>${r?`Record : ${r}`:'Débloqué !'}</small>`:`<span class="trois3">${[0,1,2].map(i=>`<i class="${i<q?'':'non'}">${ic('fragl')}</i>`).join('')}</span>`}</button>`};
const legCartes=p=>`<div class="legs"><div class="row sp"><h3>Mini-jeux légendaires</h3><span class="sm">${LEGS.filter(k=>aLeg(p,k)).length} sur 3</span></div><div class="leg3">${LEGS.map(k=>legCarte(p,k)).join('')}</div></div>`;
window.legStade=p=>p&&(oeufActif()||LEGS.some(k=>aLeg(p,k)))?legCartes(p):'';
/* Fin d'un essai ou d'une partie en solo d'un mini-jeu légendaire */
window.legFin=(p,k)=>aLeg(p,k)?B('Rejouer','jouer',k)+B('Retour','legende',k,'alt'):`<p>Débloque-le pour y rejouer quand tu veux, et pour l'ajouter à toutes tes parties.</p>${solde(p).l>=OEUF.prixl?B('Débloquer maintenant','legende',k,'or'):B('Ouvrir un œuf surprise','va','surprise','or')}${reessai(k,'vert')}${B('Retour','legende',k,'alt')}`;
const oeufRegles=()=>[`Chaque jour, une boîte de ${OEUF.boite} œufs. Touche un œuf : une pub passe, et il s'ouvre si tu la regardes jusqu'au bout.`,`Dans un œuf : ${pc(OEUF.frag)} de chances d'avoir un fragment normal, ${pc(1-OEUF.frag-OEUF.leg)} d'avoir ${OEUF.xp} XP, ${pc(OEUF.leg)} d'avoir un fragment légendaire.`,`Après ${OEUF.garanti-1} œufs sans fragment légendaire, le suivant en contient un à coup sûr.`,`${OEUF.prix} fragments normaux = un objet au choix. ${OEUF.prixl} fragments légendaires = un objet qui ouvre un mini-jeu.`,'Un mini-jeu débloqué rejoint toutes tes parties, et tout le monde y joue. Il sort en premier dans ta partie suivante, puis au hasard comme les autres.','Un mini-jeu légendaire s\'essaie une fois gratuitement, puis une pub par essai tant qu\'il n\'est pas débloqué.','Les objets décorent seulement : ils ne donnent aucun avantage.',...(APPLI.pause?[`À l'entraînement, une pub courte passe à l'ouverture d'un mini-jeu, puis toutes les ${PAUSE_TOUS} tentatives, avec ${PAUSE_MIN/60000} minutes au moins entre deux.`]:[])];
/* Œuf fendu en trois coups */
const FENTES=['<path d="M22 20L27 27L21 31L26 38" />','<path d="M9 27L16 30L21 26M39 26L33 30L27 27"/>','<path d="M14 15L20 21L26 15L32 21M12 38L20 34L30 39L37 35"/>'];
const rayons=q=>`<span class="rayons r${q}"></span>`,confettis=(n,L)=>E_SOBRE()?'':`<span class="confs">${Array.from({length:n},(_,i)=>`<i style="--a:${Math.round(i*360/n+i*13%20)}deg;--d:${90+i*37%90}px;--c:${L[i%L.length]}"></i>`).join('')}</span>`,E_SOBRE=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

const ECRO={
 surprise(p){if(!p){ecran='menu';return menus()}
  if(OE_.ph=='coque')return ov(`<div class="coque nuit"><p class="f" style="font-size:26px">${['Touche l\'œuf !','Encore !','Plus qu\'un coup !'][OE_.coups]}</p><button class="gros-oeuf c${OE_.coups}" data-a="casse" aria-label="Casser l'œuf">${oeufSVG(OE_.i,OE_.coups)}</button></div>`,null,1,'coque');
  const q=solde(p),L=resteA(p);
  if(OE_.ph=='gain'){const t=OE_.g,leg=t=='l',n=nbOeufs(p),k=leg?q.l:q.f,plein=k>=prixDe(leg?2:1)&&t!='x';return ov(`<div class="coque">${rayons(leg?2:1)}${confettis(leg?36:16,leg?['#ffe27a','#f5a91e','#fff','#e2261c']:t=='f'?['#62d0de','#a8ecf4','#fff']:['#ffdf8a','#9ff0b0','#fff'])}<div class="lot pop">${t=='x'?`<b class="f">+${OEUF.xp} XP</b>`:ic(leg?'fragl':'frag')}</div><h2 style="font-size:${leg?34:29}px">${leg?'FRAGMENT LÉGENDAIRE !':t=='f'?'Un fragment !':'Un peu d\'expérience !'}</h2>${t=='x'?`<div style="width:100%;max-width:300px">${barreXp(p.px)}<p class="sm">Niveau ${niveau(p.px)}</p></div>`:`<div class="trois3 g">${Array.from({length:prixDe(leg?2:1)},(_,i)=>i).map(i=>`<i class="${i<k?'':'non'}">${ic(leg?'fragl':'frag')}</i>`).join('')}</div><p>${plein?leg?'Tu peux débloquer un mini-jeu légendaire !':'Tu peux débloquer un objet !':`Encore ${plur(prixDe(leg?2:1)-k,'fragment')}${leg?' légendaire'+(OEUF.prixl-k>1?'s':''):''} pour ${leg?'un mini-jeu':'un objet'}.`}</p>`}</div>${plein?B(leg?'Choisir mon mini-jeu':'Choisir un objet',leg?'finoeuf':'versboutique',null,'or'):''}${B(n?`Choisir un autre œuf (${n})`:'Continuer','finoeuf',null,plein?'alt':'vert')}`,null,1,'gain')}
  const reste=OEUF.garanti-(p.su?p.su.s:0),pub=OE_.ph=='pub';
  ovA(tete('Œuf surprise','menu',`<span class="row">${JETON(q.f,1)}${JETON(q.l,2)}</span>`)+`${boite(p)}<p class="f dit" role="status">${pub?'La pub arrive…':OE_.msg||(nbOeufs(p)?'Touche un œuf pour l\'ouvrir':DEMAIN)}</p>${nbOeufs(p)&&!pub?'<p class="sm" style="text-align:center;margin-top:-8px">Une courte pub, et il s\'ouvre.</p>':''}
  <div class="chances"><span>${ic('frag')}<b>${pc(OEUF.frag)}</b>fragment</span><span class="xpi"><em>XP</em><b>${pc(1-OEUF.frag-OEUF.leg)}</b>+${OEUF.xp} XP</span><span class="or">${ic('fragl')}<b>${pc(OEUF.leg)}</b>légendaire</span></div>
  ${L.l>0?`<div><div class="xp"><i style="width:${(OEUF.garanti-reste)/OEUF.garanti*100}%"></i></div><p class="sm" style="text-align:center;margin-top:4px">${reste<=1?'<b>Fragment légendaire garanti dans le prochain œuf !</b>':`Fragment légendaire garanti dans ${reste} œufs au plus`}</p></div>`:''}
  ${legCartes(p)}${B(`Tous les objets (${nbObj(p,1)} sur ${nbObj(null,1)})`,'va','boutique',achetable(p,1)?'or':'alt')}<details class="carte reg"><summary>${ic('mission')}<b class="f">Comment ça marche</b></summary><ul>${oeufRegles().map(x=>`<li>${x}</li>`).join('')}</ul></details>`,null,0,'surprise')},
 boutique(p){if(!p){ecran='menu';return menus()}const q=solde(p);ov(tete('Objets','surprise',`<span class="row">${JETON(q.f,1)}${JETON(q.l,2)}</span>`)+`<p>${OEUF.prix} fragments, un objet au choix. Touche un objet pour l'essayer.</p>${['h','g','f','r','m','d'].map(t=>{const L=Object.values(OBJETS).filter(o=>o.t==t);return `<h3 style="font-size:20px">${COS[t].n} <span class="sm">${L.filter(o=>possede(p,o.t,o.k)).length} sur ${L.length}</span></h3><div class="cosm" style="margin-top:0">${L.map(o=>{const a=possede(p,t,o.k);return `<button data-a="objet" data-v="${t}-${o.k}" class="${a?'pris':'off'+o.r}">${vitrine(t,o.k)}${o.n}<br>${a?eqOf(p.eq,t)==o.k?'<b class="ok">Porté</b>':'<b class="ok">À toi</b>':prixO(o.r)}</button>`}).join('')}</div>`}).join('')}`,null,0,'boutique')},
 /* Un objet, essayé dans la vraie basse-cour du joueur */
 objet(p){const o=OBJETS[cible];if(!p||!o){ecran='menu';return menus()}const a=possede(p,o.t,o.k),q=solde(p).f,porte=a&&eqOf(p.eq,o.t)==o.k;
  ov(tete(o.n,'boutique')+`<div class="essai"><svg viewBox="${{h:'60 262 200 110',g:'60 262 200 110',f:'236 96 152 236',r:'10 150 172 176',m:'110 10 190 140',d:'0 0 400 360'}[o.t]}" preserveAspectRatio="xMidYMid slice">${sceneSVG({hens:['disco','savante','rousse','ninja'],parts:5,eq:{...p.eq,[o.t]:o.k}},0)}</svg></div><p style="text-align:center">${COS[o.t].n} · ${a?'à toi':`tu as ${plur(q,'fragment')}`}</p>${a?B(porte?'Enlever':'Porter','porter',cible,porte?'alt':'vert'):q>=OEUF.prix?B(`Débloquer pour ${OEUF.prix} fragments`,'acheter',cible,'or'):`${B(`Il te manque ${plur(OEUF.prix-q,'fragment')}`,'',null,'alt',true)}${oeufActif()?B('Ouvrir un œuf surprise','va','surprise','vert'):''}`}`,null,0,'objet'+cible)},
 legende(p){const k=cible;if(!p||!LEGS.includes(k)){ecran='menu';return menus()}const M=MINI[k],o=OBJETS[LEGO[k]],a=aLeg(p,k),q=solde(p).l,essai=!p.su.e.includes(k),porte=eqOf(p.eq,o.t)==o.k;
  ovA(tete(M.n,OE_.de||'surprise')+`<div class="apg" data-ap="${k}"></div><p>${M.t}</p><div class="carte row legob"><span class="vit">${vitrine(o.t,o.k)}</span><span style="flex:1"><b class="f" style="font-size:19px">${o.n}</b><br><span class="sm">${COS[o.t].n} légendaire. ${a?'À toi pour toujours.':'Il ouvre ce mini-jeu, pour toi et pour ceux qui jouent avec toi.'}</span></span></div>
  ${a?B('Jouer','jouer',k,'vert')+B(porte?'Enlever l\'objet':'Porter l\'objet','porter',LEGO[k],'alt')+(p.rec[k]?`<p style="text-align:center">Ton record : <b>${p.rec[k]} ${M.u}</b></p>`:''):`${q>=OEUF.prixl?B(`Débloquer pour ${OEUF.prixl} fragments légendaires`,'acheter',LEGO[k],'or'):`<div class="trois3 g">${[0,1,2].map(i=>`<i class="${i<q?'':'non'}">${ic('fragl')}</i>`).join('')}</div>${B('Gagner des fragments','va','surprise',essai?'alt':'or')}`}${essai?B('Essayer une fois, c\'est offert','essai',k,'vert'):reessai(k,'vert')}`}`,null,0,'legende'+k)},
 obtenu(p){const o=OBJETS[cible];if(!p||!o){ecran='menu';return menus()}ov(`<div class="coque">${rayons(o.r)}${confettis(o.r==2?36:20,['#ffe27a','#62d0de','#fff','#e84f8a'])}<div class="lot gr pop">${vitrine(o.t,o.k)}</div><h2 style="font-size:31px">${o.n}</h2><p>${o.leg?`<b>${MINI[o.leg].n}</b> rejoint tous tes mini-jeux et toutes tes prochaines parties.`:'C\'est à toi, et tu le portes déjà.'}</p></div>${o.leg?B(`Jouer à ${MINI[o.leg].n}`,'jouerleg',o.leg,'or'):''}${B('Continuer',o.leg?'legende':'va',o.leg||'boutique',o.leg?'alt':'vert')}`,null,1,'obtenu')}};

/* Branchement sur ui.js, une fois tous les scripts lus */
addEventListener('DOMContentLoaded',()=>{Object.assign(ECR,ECRO);
 const stade0=ECR.stade;ECR.stade=p=>{stade0(p);apercus()};
 const garde=p=>{P[p.id]=p;sauverP();DB.ecrire(p.id)},va0=A.va,menu0=A.menu,net_=()=>{if(OE_.ph!='pub')OE_.ph='';OE_.msg=ENT.msg='';ENT.neuf=1};
 Object.assign(A,{
  va(v){if(v=='surprise'||v=='stade')OE_.de=v;net_();va0(v)},menu(){net_();menu0()},
  async oeuf(v){const p=P[cfg.me],i=+v;if(!p||!oeufActif()||OE_.ph||!oeufLa(p,i))return;OE_.ph='pub';OE_.i=i;OE_.msg='';render();let r='rien';try{r=await APPLI.cadeau()}catch(e){}
   OE_.ph='';const q=P[p.id];if(r=='ok'&&q){/* le gain est enregistré avant l'animation : fermer l'appli ne fait rien perdre */const x=ouvrirOeuf(q,i);if(x){garde(x.p);OE_.g=x.g;OE_.coups=0;OE_.ph='coque'}}
   else OE_.msg=r=='non'?'Il faut regarder la pub jusqu\'au bout pour ouvrir l\'œuf.':'Pas de pub disponible pour l\'instant. Réessaie dans un moment.';if(!G){if(r=='ok')ecran='surprise';render()}},
  casse(){if(OE_.ph!='coque')return;OE_.coups++;snd('tap');if(navigator.vibrate)navigator.vibrate(18);if(OE_.coups>2){OE_.ph='gain';snd(OE_.g=='l'?'win':'ok')}render()},
  surprise(){A.va('surprise')},boutique(){A.va('boutique')},stade(){A.va('stade')},/* boutons Retour */finoeuf(){A.va('surprise')},versboutique(){A.va('boutique')},
  objet(k){const o=Object.hasOwn(OBJETS,k)&&OBJETS[k];if(!o)return;if(o.leg)return A.legende(o.leg);cfg.me=ecran=='perso'&&P[cible]?cible:cfg.me;cible=k;ecran='objet';net_();render()},
  legende(k){cible=k;rapportFin=null;ecran='legende';net_();render()},
  acheter(k){const p=P[cfg.me],o=Object.hasOwn(OBJETS,k)&&OBJETS[k];if(!p||!o||possede(p,o.t,o.k)||solde(p)[o.r==2?'l':'f']<prixDe(o.r))return;garde({...p,su:{...p.su,o:[...p.su.o,k,...(o.r==2?[]:[marque(k)])]},eq:{...p.eq,[o.t]:o.k},te:Date.now()});snd('win');cible=k;ecran='obtenu';render()},
  porter(k){const p=P[cfg.me],o=Object.hasOwn(OBJETS,k)&&OBJETS[k];if(!p||!o||!possede(p,o.t,o.k))return;const eq={...p.eq};if(eqOf(eq,o.t)==o.k)delete eq[o.t];else eq[o.t]=o.k;garde({...p,eq,te:Date.now()});snd('tap');render()},
  jouerleg(k){cible=k;ecran='train';rapportFin=null;A.jouer()},
  /* Le premier essai d'un mini-jeu pas encore débloqué est offert, les suivants demandent une pub vue jusqu'au bout */
  async essai(k){const p=P[cfg.me];if(!p||!LEGS.includes(k)||aLeg(p,k)||ENT.pub)return;
   if(p.su.e.includes(k)){if(!oeufActif())return;ENT.pub=1;ENT.msg='';render();let r='rien';try{r=await APPLI.cadeau()}catch(e){}ENT.pub=0;if(G)return;
    if(r!='ok'){ENT.msg=r=='non'?'Il faut regarder la pub jusqu\'au bout pour rejouer.':'Pas de pub disponible pour l\'instant. Réessaie dans un moment.';return render()}}
   else garde({...p,su:{...p.su,e:[...p.su.e,k]}});
   cible=k;ecran='train';rapportFin={id:alea(),s:null,essai:1};render()}});
 const jouer0=A.jouer,train0=A.train;A.train=k=>{ENT.neuf=1;train0(k)};
 /* Une pub courte à l'ouverture d'un mini-jeu, puis toutes les 5 tentatives, avec 3 minutes au moins entre deux. Jamais pendant une partie. */
 A.jouer=async()=>{const k=cible;if(ENT.pub||G||MINI[k]&&MINI[k].leg&&!aLeg(P[cfg.me],k))return;
  if(window.APPLI&&APPLI.pause&&(ENT.neuf||ENT.n>=PAUSE_TOUS)&&Math.abs(Date.now()-ENT.t)>=PAUSE_MIN){const e=ecran;let x='rien';ENT.pub=1;try{x=await APPLI.pause()}catch(_){}ENT.pub=0;if(x!='rien'){ENT.n=0;ENT.t=Date.now()}if(G||cible!=k||ecran!=e)return}
  ENT.neuf=0;ENT.n++;if(ecran=='legende')ecran='train';jouer0()};
 if(!G)render()});
