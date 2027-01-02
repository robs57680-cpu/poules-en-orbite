/* Moteur de Poules en orbite : les règles, sans aucun affichage.
   L'état complet de la partie tient dans un objet G. act(G, joueur, action, valeur) le fait avancer.
   Sur deux téléphones, un seul appareil exécute ce fichier ; l'autre lui envoie ses actions. */
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- Réglages d'équilibrage : tout se modifie ici ---------- */
const GAIN=[10,22,40];
const PIECES=[
 {n:'Réacteur à fientes',c:45,t:'Carburant 100 % local. Odeur aussi.'},
 {n:'Réservoir à soupe',c:70,t:'Contient 400 litres de velouté.'},
 {n:'Ailerons en planche à repasser',c:95,t:'Aérodynamiques et sans faux plis.'},
 {n:'Cockpit en boîte à œufs',c:125,t:'Six places, dont une fêlée.'},
 {n:'Klaxon intergalactique',c:160,t:'Fait « pouet » jusqu\'à Saturne.'}];
const DUREE={2:[20,30,40,15],3:[22,30,40,15],4:[22,30,40,18],5:[27,30,40],6:[30,30,40]}; // minutes estimées selon le nombre de joueurs
/* Dans tous les tableaux par durée : 0 Express, 1 Normale, 2 Longue, 3 Blitz (ajouté après coup, et réservé à 4 joueurs au plus). Voir FORMATS plus bas. */
const BLITZ=3,BLITZMAX=4;
/* Prix des pièces de fusée, selon le nombre de joueurs et la durée. Autant de tentatives qu'on veut par tour :
   chacune, réussie ou non, multiplie le prix de la suivante par DOUBLE jusqu'à la fin du tour. Ratée, elle coûte la part PERTE du prix. */
const PRIXF={2:[.34,.74,1.27,.33],3:[.16,.42,.8,.42],4:[.14,.32,.56,.4],5:[.15,.21,.38],6:[.13,.16,.26]};
const DOUBLE=2,PERTE=.5;
/* Décollage raté : on peut le retenter dans le même tour, en payant d'avance. RELANCE : graines demandées pour le premier nouvel essai ;
   le prix double ensuite à chaque essai du tour. Robin (v17) le veut cher : en simulation, 5 à 20 % des joueurs qui ratent peuvent se le payer (outils/relance.js). */
const RELANCE={2:[220,240,280,180],3:[170,220,240,180],4:[120,140,150,180],5:[110,110,140],6:[110,110,120]};
/* Poules achetables dans un même tour avant la hausse SURCOTE */
const ACHATS={2:[2,1,1,2],3:[2,2,1,2],4:[2,2,2,2],5:[2,2,2],6:[2,2,2]};
const POULES={
 rousse:{n:'Poule rousse',c:30,p:4,t:'Pond 4 graines à chaque tour. Ne pose pas de questions.'},
 savante:{n:'Poule savante',c:50,p:2,t:'Pond 2 graines et ajoute 4 graines à chaque bonne réponse.'},
 ninja:{n:'Poule ninja',c:35,p:3,t:'Pond 3 graines. 10 % de chances d\'esquiver une crasse.'},
 voyante:{n:'Poule voyante',c:40,p:3,t:'Pond 3 graines et propose un quatrième thème au choix.'},
 banquiere:{n:'Poule banquière',c:60,p:1,t:'Pond 1 graine et rapporte 8 % de tes économies par tour (12 au maximum).'},
 disco:{n:'Poule disco',c:65,p:9,t:'Pond 9 graines par tour, en rythme.'},
 doree:{n:'Poule aux œufs d\'or',c:135,p:18,t:'Pond 18 graines par tour. Exige un peignoir.'}};
const NINJA=.1;
/* z : 'h' victime tirée au sort, 'c' victime choisie, 't' tous les adversaires (à partir de 3 joueurs).
   s : crasse simple dont une crasse collective reprend l'effet et le prix. i : dessin à utiliser. */
const CRASSES={
 renard:{z:'h',n:'Envoyer Jean-Renard',c:45,t:'Il embarque une poule au hasard parmi celles de tous tes adversaires.'},
 goupil:{z:'c',i:'renard',n:'Engager Maître Goupil',c:110,t:'Le renard de luxe va chez la victime de ton choix. Une fois sur deux, il repart avec sa poule la plus chère.'},
 pie:{n:'Lâcher la pie voleuse',c:20,t:'Elle pique 25 % des graines adverses, sans limite, et te les rapporte.'},
 dindon:{n:'Inviter le dindon DJ',c:12,t:'Au prochain tour adverse, le chrono est divisé par deux.'},
 envers:{n:'Retourner le poulailler',c:12,t:'Au prochain tour adverse, les réponses s\'affichent à l\'envers.'},
 coq:{n:'Élire un coq dictateur',c:22,t:'Au prochain tour adverse, une question sera forcément de niveau Coq, le plus difficile.'},
 blaireau:{n:'Lâcher le blaireau',c:30,t:'Il mange les boutons : au prochain tour adverse, il faut écrire les réponses. S\'il y a une faute, c\'est toi qui juges.'},
 cle:{n:'Dévisser un boulon',c:50,t:'La fusée adverse est clouée au sol. Pour la réparer, il faudra payer et réussir une question Poule. La pièce suivante du même tour coûtera le double.'},
 pies:{z:'t',s:'pie',i:'pie',n:'Nuée de pies',t:'Elles piquent 15 % des graines de chaque adversaire, sans limite, et te les rapportent.'},
 dindons:{z:'t',s:'dindon',i:'dindon',n:'Festival des dindons',t:'Au prochain tour de chaque adversaire, le chrono est divisé par deux.'},
 seisme:{z:'t',s:'envers',i:'envers',n:'Séisme au poulailler',t:'Au prochain tour de chaque adversaire, les réponses s\'affichent à l\'envers.'},
 junte:{z:'t',s:'coq',i:'coq',n:'Coup d\'État des coqs',t:'Au prochain tour de chaque adversaire, une question sera forcément de niveau Coq.'}};
/* Ce qui change d'un format à l'autre. vic : victoires possibles (clés de VOIES) ; hens et cr : poules et crasses en vente ;
   q : questions par tour (sinon questionsParTour) ; parts : pièces déjà posées au départ, selon les joueurs (posees0) ; max : nombre de manches selon les joueurs ;
   tour : secondes par tour, hors questions ; duel, mini : manches où ils ont lieu. */
const TOUT={vic:['fusee','poules','filou'],hens:Object.keys(POULES),cr:Object.keys(CRASSES),duel:r=>r>1&&r%3==0,mini:r=>r%3==2};
const FORMATS=[
 {...TOUT,n:'Express',vic:['fusee','poules'],hens:['rousse','savante','ninja','disco','doree'],cr:['renard','pie','dindon','envers','coq','blaireau','cle']},
 {...TOUT,n:'Normale'},{...TOUT,n:'Longue'},
 {n:'Blitz',vic:['fusee'],hens:['rousse','savante','disco'],cr:['pie','dindon','envers','coq','cle'],crc:{cle:80},q:2,parts:{2:2,3:3,4:3},max:{2:6,3:5,4:5},tour:40,duel:()=>false,mini:r=>r==3}];
const posees0=(F,n)=>F.parts?F.parts[n]||0:0;
/* anc : partie Express commencée avant la version 12, terminée avec toutes les règles */
const format=G=>G.anc?TOUT:FORMATS[G.len],gagnable=(G,w)=>format(G).vic.includes(w),manches=G=>format(G).max?format(G).max[G.p.length]:0;
const COLLECTIF=.75; // une crasse collective coûte les trois quarts du prix simple, par adversaire
/* Troisième façon de gagner : le Parrain. Chaque type de crasse réussi rapporte une plume, une seule fois.
   La dernière plume de la collection fait gagner tout de suite.
   PLUMES : plumes différentes à réunir, selon le nombre de joueurs et la durée.
   MEFIANCE : chaque plume déjà prise renchérit d'autant les crasses qui en rapporteraient une nouvelle.
   RAFALE : hausse du prix à chaque crasse tentée dans le même tour, oubliée au tour suivant. */
const PLUMES={2:[6,7,7],3:[6,8,9],4:[6,8,9],5:[5,7,8],6:[5,6,8]};
const MEFIANCE={2:[.65,.5,.78],3:[.29,.34,.6],4:[.18,.09,.21],5:[.74,0,.13],6:[.51,.06,0]};
const RAFALE=.25;
// À deux, les crasses collectives n'existent pas : sept plumes au plus, même si d'autres joueurs sont partis
const plumes=G=>Math.min(PLUMES[G.p.length][G.len],actifs(G).length<3?7:12),casse=(G,p)=>gagnable(G,'filou')&&p.pl.length>=plumes(G);
const CADEAUCR=50;   // une crasse gratuite l'est jusqu'à ce prix ; au-delà, on paie la différence
const BONUS={
 bec:{n:'Coup de bec',c:12,t:'Joker : retire trois mauvaises réponses, ou donne la première lettre si tu dois écrire.'},
 swap:{n:'Tata Gisèle',c:9,t:'Joker : elle change la question.'},
 cafe:{n:'Café serré',c:20,t:'Ta prochaine bonne réponse du tour rapporte le double.'},
 chien:{n:'Chien de garde',c:25,t:'À la prochaine crasse dirigée contre toi, tu affrontes son auteur dans un défi éclair. Gagné ou égalité : elle est bloquée. Chaque chien sert une fois, et le suivant coûte le double.'},
 loto:{n:'Loto de la basse-cour',c:15,t:'Une fois par tour. Le règlement tient sur une plume.'}};
/* Deuxième façon de gagner : un poulailler plein, avec au moins une poule de chaque espèce, puis acheter sa victoire.
   PRIXV : prix de la victoire par place du poulailler, selon le nombre de joueurs. Il dépasse toujours celui d'une dernière poule aux œufs d'or. */
const PRIXV={2:30,3:25,4:20,5:18,6:18},CHERV={2:1.15,3:1.1,4:1.1,5:1.1,6:1.1}; // CHERV : hausse demandée par Robin (v21), un peu moindre à plusieurs pour que les victoires restent équilibrées
const SECRET=100; // au-delà, les autres ne voient plus combien de graines on a
const PLACES={2:[9,11,13,9],3:[8,10,12,8],4:[8,9,10,8],5:[8,8,9],6:[8,8,9]};
const HAUSSE={2:[.12,.165,.2,.12],3:[.15,.17,.19,.15],4:[.11,.1,.12,.11],5:[.1,.1,.1],6:[.1,.09,.08]};
/* À plusieurs, chacun joue moins souvent : les poules coûtent moins cher, surtout en Express */
const COUT={2:[.43,.74,.91,.43],3:[.27,.47,.5,.3],4:[.25,.51,.73,.26],5:[.3,.44,.65],6:[.26,.31,.52]};
const SURCOTE=1; // au-delà des achats prévus dans un tour (ACHATS), la poule suivante coûte le double, puis le triple : on remplit le poulailler au fil des tours
const places=G=>PLACES[G.p.length][G.len];
const prixV=G=>{const N=G.p.length,or=POULES.doree.c*COUT[N][G.len]*(1+HAUSSE[N][G.len]*(places(G)-1));return 10*Math.round(CHERV[N]*Math.max(Math.round(places(G)*PRIXV[N]/10),Math.floor(Math.round(or)/10)+1))};
const especes=p=>new Set(p.hens).size,complet=(G,p)=>gagnable(G,'poules')&&p.hens.length>=places(G)&&format(G).hens.every(h=>p.hens.includes(h));
/* Poulailler plein mais une espèce manque : la nouvelle poule prend la place de la moins chère de celles en double */
const double=p=>p.hens.filter((h,i)=>p.hens.indexOf(h)!=i).sort((a,b)=>POULES[a].c-POULES[b].c)[0];
const accueille=(G,p,k)=>p.hens.length<places(G)||(!p.hens.includes(k)&&!!double(p));
const REPARE=40,JMAX=6;
/* Récolte des œufs pendant le tour des autres : 1, 2, 4, 8, 16 puis 32 graines, six boîtes au plus entre deux de ses tours */
const BOITES=6,BOITEBOT=[.3,.45,.62];
/* La boîte grandit avec l'attente : 4 œufs par adversaire quand chacun répond à deux questions par tour, 3 quand il n'y en a qu'une */
const oeufsBoite=G=>(questionsParTour(G)>1?4:3)*(G.p.length-1);
/* On joue toujours dans le même ordre : graines de départ en plus pour chaque place d'écart avec le premier */
const RETARD={2:[80,70,50,40],3:[30,30,30,30],4:[20,20,16,20],5:[14,14,14],6:[10,12,12]};
/* Avatars : chacun donne un petit avantage. l = niveau requis ; les autres clés sont lues par fx().
   b : valeurs propres au Blitz, où un bonus de départ pèse plus lourd et les autres ont peu de temps pour servir (p.bz).
   Ils sont réglés pour valoir à peu près la même chose (outils/avatars.js). */
const AVATARS={
 cocotte:{n:'Cocotte',l:1,g:20,b:{g:8},t:'Commence avec 20 graines de plus (8 en Blitz).'},
 maman:{n:'Maman poule',l:2,p:3,t:'Gagne 3 graines de plus à chaque tour, quel que soit le nombre de ses poules.'},
 hibou:{n:'Hibou diplômé',l:4,q:2,b:{q:3},t:'Chaque bonne réponse à ses questions rapporte 2 graines de plus (3 en Blitz).'},
 renardeau:{n:'Renardeau',l:6,c:.04,b:{c:.3},t:'Ses crasses coûtent 4 % de moins (30 % en Blitz).'},
 castor:{n:'Castor bricoleur',l:8,f:.05,b:{f:.08},t:'Ses pièces de fusée coûtent 5 % de moins (8 % en Blitz).'},
 canard:{n:'Canard fermier',l:10,h:.04,b:{h:.25},t:'Ses poules coûtent 4 % de moins (25 % en Blitz).'},
 perroquet:{n:'Perroquet bavard',l:12,j:2,s:1,b:{j:1},t:'Commence avec deux Coups de bec (un seul en Blitz) et une Tata Gisèle de plus.'},
 medor:{n:'Médor',l:14,d:1,b:{g:6},t:'Commence avec un chien de garde (et 6 graines de plus en Blitz).'},
 chat:{n:'Chat de gouttière',l:17,e:.1,b:{e:.5},t:'A 10 % de chances d\'esquiver chaque crasse (50 % en Blitz), en plus de ses poules ninja.'},
 chipie:{n:'Pie chipie',l:20,v:.5,b:{v:2},t:'Les questions chipées lui rapportent moitié plus (le triple en Blitz).'},
 champion:{n:'Coq champion',l:23,m:.5,b:{m:1},t:'Les mini-jeux et les duels lui rapportent moitié plus (le double en Blitz).'},
 licorne:{n:'Poule licorne',l:27,k:.5,t:'Un quitte ou double raté ne lui coûte que la moitié de la mise.'}};
/* Mode « poule hard » (Robin) : chaque joueur peut le choisir à l'écran de départ. Un malus est alors tiré au sort pour toute la partie (p.hd),
   et l'XP de la partie augmente de HARDXP. Les réglages sont choisis pour que tous les malus pèsent à peu près autant (outils/malus.js). */
const HARDXP=.25;
/* b : valeurs propres au Blitz, trop court pour que les poules et les économies y pèsent autant */
const HARD={temps:.5,rode:.6,chien:.5,poche:.35,ponte:0,prix:1.3,gain:.5,vol:0,b:{rode:1,vol:.3,poche:.5,prix:1.4,gain:.4}};
const dur=(p,k)=>p.bz&&HARD.b[k]!=null?HARD.b[k]:HARD[k],pct=x=>Math.round(x*100)+'\u00a0%';
const MALUS={
 sablier:{n:'Sablier percé',i:'sablier',t:()=>'Ton temps de réponse est divisé par deux, à toutes les questions.'},
 rodeur:{n:'Renard rôdeur',i:'renard',t:p=>`Avant chacun de tes tours, il ${dur(p,'rode')<1?`a ${pct(dur(p,'rode'))} de chances de te voler`:'te vole'} une poule${dur(p,'vol')?` et ${pct(dur(p,'vol'))} de tes graines`:''}. Un chien de garde l'arrête une fois sur deux ; en avoir plusieurs n'y change rien.`},
 poche:{n:'Poche trouée',i:'grain',t:p=>`Au début de chacun de tes tours, tu perds ${pct(dur(p,'poche'))} de tes graines.`},
 flemme:{si:p=>!p.bz,n:'Poules flemmardes',i:'h:rousse',t:()=>'Tes poules ne pondent plus aucune graine.'},
 inflation:{n:'Prix de touriste',i:'shop',t:p=>`Pièces, poules, crasses et bonus te coûtent ${pct(dur(p,'prix')-1)} de plus.`},
 miettes:{n:'Bec qui fuit',i:'quiz',t:p=>`Tes bonnes réponses rapportent ${pct(1-dur(p,'gain'))} de graines en moins.`},
 plume:{n:'Devoir d\'écriture',i:'mission',t:()=>'Une question sur deux, tu dois écrire la réponse au lieu de la choisir. '+(typeof lobbyPublic=='function'&&lobbyPublic()?'Une petite faute passe quand même.':'En cas de faute, un adversaire juge.')}};
const taxe=p=>p.hd=='inflation'?dur(p,'prix'):1;
const fx=(p,k)=>{const a=AVATARS[p.at];return(a&&(p.bz&&a.b&&a.b[k]!=null?a.b[k]:a[k]))||0};
const esquive=o=>o.hens.filter(x=>x=='ninja').length*NINJA+fx(o,'e');
const questionsParTour=G=>format(G).q||(G.p.length>3?1:2);
const EVENTS={
 soldes:['Soldes chez Brico-Poule','Pièces de fusée à −25 % pendant cette manche.','fusee'],
 greve:['Grève générale des poules','Aucune ponte cette manche. Elles réclament des coussins.','dindon'],
 gentil:['Journée de la gentillesse','Aucune crasse autorisée cette manche. Souriez.','chien'],
 pizza:['Pluie de pizzas','Tout le monde revend les croûtes : +15 graines chacun.','mia'],
 lune:['Pleine lune','Les questions Coq rapportent moitié plus cette manche.','quiz'],
 theme:['Semaine culturelle','Le thème « % » rapporte double cette manche.','art'],
 omelette:['Concours de ponte','Les poules pondent le double cette manche.','grain'],
 impots:['Contrôle fiscal','Le plus riche verse 15 % de ses graines à l\'autre.','pie'],
 ver:['Le ver providentiel','Le plus pauvre déterre un ver de compétition : +25 graines.','nat'],
 foire:['Foire à la volaille','Les poules à vendre sont à −30 % cette manche.','shop'],
 carnaval:['Carnaval des renards','Toutes les crasses sont à moitié prix.','renard'],
 calme:['Rien à signaler','Une poule a regardé un mur pendant six heures.','cafe']};
const THEMES={geo:'Géographie',hist:'Histoire',sci:'Sciences',nat:'Nature',spo:'Sport',art:'Arts et lettres',pop:'Écrans et jeux',mia:'Cuisine',fra:'France',mon:'Monde et cultures',esp:'Espace',cor:'Corps humain',lan:'Langue française',myt:'Mythes et légendes',inv:'Inventions et techno',mus:'Musique'};
const NIV=['Poussin','Poule','Coq'],NIVT=['Facile','Moyen','Difficile'];
const BRAVO=['Cocorico !','Quel jabot !','Les poules applaudissent. Enfin, elles battent des ailes.','Cervelle d\'autruche, version flatteuse.','La NASA prend des notes.','Ponte parfaite !'];
const RATE=['Même le ver le savait.','Une poule vient de soupirer.','Aïe. Plume en moins.','Le coq fait semblant de n\'avoir rien vu.','C\'était courageux.','On dira que c\'était le vent.'];
/* Missions : trois par joueur et par partie, dont deux de la même voie, pour pousser vers une stratégie.
   Chaque voie a sa récompense. v lit la progression, o est l'objectif, oe : réservée aux parties avec récolte d'œufs. */
const VOIES={
 fusee:{n:'Astronaute',ic:'fusee',r:'ta prochaine pièce de fusée à moitié prix',b:'bf'},
 poules:{n:'Éleveur',ic:'h:rousse',r:'ta prochaine poule à moitié prix',b:'bp'},
 filou:{n:'Parrain',ic:'renard',r:'ta prochaine crasse gratuite, jusqu\'à 50 graines',b:'bc'}};
const MISSIONS={
 coq2:{w:'fusee',t:'Réussir 2 questions Coq',o:2,v:p=>p.c.coq},
 serie4:{w:'fusee',t:'Enchaîner 4 bonnes réponses',o:4,v:p=>p.c.serie},
 double2:{w:'fusee',t:'Réussir 2 quittes ou doubles',o:2,v:p=>p.c.dbl},
 themes5:{w:'fusee',t:'Répondre juste dans 5 thèmes',o:5,v:p=>Object.values(p.th).filter(x=>x[0]).length},
 pieces2:{w:'fusee',si:F=>!F.parts,t:'Poser 2 pièces de fusée',o:2,v:p=>p.parts},
 poules5:{w:'poules',t:'Avoir 5 poules en même temps',o:5,v:p=>p.hens.length},
 espece4:{w:'poules',t:'Réunir 4 espèces de poules',o:4,v:p=>especes(p)},
 boites8:{w:'poules',t:'Remplir 8 boîtes d\'œufs',o:8,oe:1,v:p=>p.c.bo||0},
 garde:{w:'poules',t:'Avoir une poule ninja et un chien de garde ensemble',o:2,v:p=>p.hens.includes('ninja')+(p.dog>0)},
 riche:{w:'poules',t:'Posséder 150 graines d\'un coup',o:150,v:p=>p.c.maxg},
 crasse3:{w:'filou',t:'Jouer 3 crasses',o:3,v:p=>p.c.cr},
 vol2:{w:'filou',t:'Chiper 2 questions',o:2,v:p=>p.c.vol},
 mini1:{w:'filou',t:'Gagner un mini-jeu',o:1,v:p=>p.c.mini},
 duel1:{w:'filou',t:'Gagner un duel',o:1,v:p=>p.c.duel},
 bloque1:{w:'filou',t:'Bloquer une crasse avec ton chien',o:1,v:p=>p.c.chien}};
/* Colis : une manche sur trois, chacun choisit en secret entre trois bonus, un par façon de gagner */
const COLIS={
 bon:{w:'fusee',n:'Bon de réduction',t:'Ta prochaine pièce de fusée est à moitié prix.',f:p=>p.bf=(p.bf||0)+1},
 chance:{w:'fusee',n:'Deuxième chance',t:'Au prochain échec en montage, en réparation ou au décollage, tu as droit à une autre question.',f:p=>p.b2=(p.b2||0)+1},
 equipe:{w:'fusee',n:'Équipe de nuit',t:'Une fois, retente un montage dans le même tour sans que le prix double.',f:p=>p.bm=(p.bm||0)+1},
 soude:{w:'fusee',si:F=>F.cr.includes('cle'),n:'Boulons soudés',t:'Pendant deux manches, personne ne peut dévisser ta fusée.',f:p=>p.neuf=3},
 foire:{w:'poules',n:'Foire privée',t:'Toutes les poules sont à −30 % pendant ce tour.',f:p=>p.fp=1},
 oeuf:{w:'poules',n:'Œuf surprise',t:'Une poule à moins de 60 graines, si possible d\'une espèce qui te manque. Poulailler plein : 40 graines.',f:(p,G)=>{if(p.hens.length>=places(G))return p.g+=40;const L=['rousse','savante','ninja','voyante'].filter(k=>format(G).hens.includes(k)),M=L.filter(k=>!p.hens.includes(k));p.hens.push(pick(M.length?M:L))}},
 cloture:{w:'poules',n:'Clôture électrique',t:'Pendant deux manches, aucun renard ne peut entrer chez toi.',f:p=>p.clo=3},
 couvee:{w:'poules',n:'Couvaison',t:'Tes poules pondent le double à tes deux prochains tours.',f:p=>p.cv=2},
 gants:{w:'filou',n:'Gants de velours',t:'Aucun chien ne flairera ta prochaine crasse contre un seul joueur.',f:p=>p.gv=(p.gv||0)+1},
 gros:{w:'filou',n:'Prix de gros',t:'Toutes les crasses sont à moitié prix pendant ce tour.',f:p=>p.cp=1},
 alibi:{w:'filou',n:'Alibi en béton',t:'La prochaine fois qu\'un chien bloque ta crasse, tu ne perds pas de plume.',f:p=>p.al=(p.al||0)+1}};
/* Un colis par victoire possible ; trois pour la même quand il n'y en a qu'une */
const colis=G=>{const F=format(G),L=w=>shuf(Object.keys(COLIS).filter(k=>COLIS[k].w==w&&(!COLIS[k].si||COLIS[k].si(F))));return F.vic.length>1?F.vic.map(w=>L(w)[0]):L(F.vic[0]).slice(0,3)};
const PLEIN=G=>msg(G,'coupe','Poulailler complet !',`${me_(G).name} a toutes ses poules. Il ne reste qu'à acheter la victoire : ${prixV(G)} graines d'un coup, dans la boutique.${G.p.length>2?' Entre deux de ses tours, un seul renard pourra tenter sa chance.':' Attention aux renards et aux pies.'}`,'Je monte la garde','hub',{snd:'win'});
function distribue(oe,F){const D=w=>shuf(Object.keys(MISSIONS).filter(k=>MISSIONS[k].w==w&&(oe||!MISSIONS[k].oe)&&(!MISSIONS[k].si||MISSIONS[k].si(F)))),[a,b]=shuf(F.vic);return{voie:a,ms:b?[...D(a).slice(0,2),D(b)[0]]:D(a).slice(0,3)}}
const MINIS=['taupe','oeufs','saut','pile','intruse','course','reflexe','memoire','tri','compte','file'];
/* Mini-jeux légendaires (legendes.js). G.lg : ceux qu'un joueur de la partie a débloqués, avec les places de leurs propriétaires. Ils s'ajoutent alors pour tout le monde. */
const LEGS=['jet','tour','lame'],legs=G=>Object.keys(G.lg||{}).filter(k=>LEGS.includes(k));
/* Défi du chien : version éclair d'un mini-jeu, dont la vitesse est tirée au sort (voir mini.js) */
const DIFF=['Facile','Moyen','Difficile'];

/* ---------- Questions ---------- */
let seen={},onSeen=()=>{};
const LUES={},lines=(t,l)=>LUES[t+l]||(LUES[t+l]=QUESTIONS[t][l].trim().split('\n'));
const left=(t,l)=>lines(t,l).filter((_,i)=>!seen[t+l+'-'+i]).length;
const total=f=>Object.keys(THEMES).reduce((s,t)=>s+[0,1,2].reduce((x,l)=>x+f(t,l),0),0);
const freshT=l=>{const k=Object.keys(THEMES),f=k.filter(t=>left(t,l)>0);return pick(f.length?f:k)};
function getQ(t,l,w){const L=lines(t,l),all=L.map((_,i)=>i).filter(i=>!w||L[i][0]!='~');let c=all.filter(i=>!seen[t+l+'-'+i]);
 if(!c.length){all.forEach(i=>delete seen[t+l+'-'+i]);c=all}
 const i=pick(c),id=t+l+'-'+i;seen[id]=1;onSeen();const a=L[i].replace(/^~/,'').split('|');return{id,t,l,q:a[0],good:a[1],ans:shuf(a.slice(1))}}

/* ---------- Réponses écrites : accents et articles ignorés ---------- */
const NB=['zero','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize'],ROM={ii:2,iii:3,iv:4,vi:6,vii:7,viii:8,ix:9,xi:11,xiv:14,xv:15,xvi:16};
const mots=s=>s.toLowerCase().replace(/œ/g,'oe').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/(\d)\s(?=\d{3}\b)/g,'$1').replace(/(\d)[.,](?=\d)/g,'$1v').replace(/[^a-z0-9]+/g,' ').trim().split(' ').map(w=>NB.includes(w)?''+NB.indexOf(w):ROM[w]?''+ROM[w]:w).filter((w,i,a)=>w&&!(/^(le|la|les|l|un|une|des|du|de|d|au|aux|et|en|ier|1er)$/.test(w)&&a.length>1));
function sansFaute(v,rep){const a=mots(v),b=mots(rep),x=a.join('');if(!x)return false;if([...a].sort().join()==[...b].sort().join()||x==b.join(''))return true;
 if(/^-?\d/.test(rep))return a[0]==b[0]&&/^\d/.test(a[0])&&(a.length==1||a[1][0]==(b[1]||'')[0]);
 return b.some((_,k)=>{const z=b.slice(k).join('');return k&&z.length>=4&&!/^\d+$/.test(z)&&x==z})}

/* ---------- Calculs ---------- */
/* Hausse due aux tentatives déjà faites ce tour-ci (montages et réparations). « Équipe de nuit » (p.bm) l'annule une fois. */
const hausseT=G=>DOUBLE**(+G.built||0);
const partCost=G=>{const p=G.p[G.cur];return p.parts<5?Math.round(PIECES[p.parts].c*taxe(p)*PRIXF[G.p.length][G.len]*(1-fx(p,'f'))*(G.ev=='soldes'?.75:1)*(p.bf?.5:1)*(p.bm?1:hausseT(G))):0};
/* Essais de décollage déjà faits ce tour-ci : G.lt. Le premier est gratuit. */
const decCost=G=>G.lt?RELANCE[G.p.length][G.len]*DOUBLE**(G.lt-1):0;
const repCost=G=>REPARE*hausseT(G);
const henCost=(G,k)=>Math.round(POULES[k].c*taxe(G.p[G.cur])*(1-fx(G.p[G.cur],'h'))*COUT[G.p.length][G.len]*(1+HAUSSE[G.p.length][G.len]*G.p[G.cur].hens.length)*(1+SURCOTE*Math.max(0,(G.ach||0)+1-ACHATS[G.p.length][G.len]))*(G.ev=='foire'?.7:1)*(G.p[G.cur].bp?.5:1)*(G.p[G.cur].fp?.7:1));
/* Prix de base d'une crasse : `crc` d'un format en remplace certains */
const crBase=(G,k)=>(format(G).crc||{})[k]||CRASSES[k].c;
const crCost=(G,k)=>{const o=CRASSES[k],p=G.p[G.cur],c=o.z=='t'?crBase(G,o.s)*COLLECTIF*(actifs(G).length-1):crBase(G,k);return Math.max(0,Math.round(c*taxe(p)*(1-fx(p,'c'))*(1+RAFALE*(G.cn||0))*(neuve(G,p,k)?1+MEFIANCE[G.p.length][G.len]*p.pl.length:1)*(G.ev=='carnaval'?.5:1)*(p.cp?.5:1))-(p.bc?CADEAUCR:0))};
/* Cette crasse peut-elle rapporter une plume ? */
const neuve=(G,p,k)=>gagnable(G,'filou')&&!casse(G,p)&&!p.pl.includes(k);
const bonCost=(p,k)=>Math.round(BONUS[k].c*taxe(p)*(k=='chien'?2**p.dog:1));
const estRenard=k=>k=='renard'||k=='goupil';
// Concours de ponte et couvaison ne se multiplient pas : × 2 au plus (Robin, v21)
const income=(G,p)=>G.ev=='greve'?0:Math.round((p.hens.reduce((s,h)=>s+POULES[h].p,0)+fx(p,'p')+(p.hens.includes('banquiere')?Math.min(12,Math.floor(p.g*.08)):0))*(G.ev=='omelette'||p.cv?2:1)*(p.hd=='flemme'?dur(p,'ponte'):1));
const evTxt=G=>G.ev?EVENTS[G.ev][1].replace('%',THEMES[G.evT]):'';
function gainFor(G,t,l,p){let g=GAIN[l];if(G.ev=='theme'&&G.evT==t)g*=2;if(G.ev=='lune'&&l==2)g*=1.5;g+=4*p.hens.filter(h=>h=='savante').length;if(p.streak>=2)g+=5;g+=fx(p,'q');if(p.cafe)g*=2;return Math.round(g*(1-(p.mal||0)/100)*(p.hd=='miettes'?dur(p,'gain'):1))}
const prix=G=>Math.min(60,25+G.round*2);
/* Pourquoi une crasse est impossible : contre un joueur précis, puis en général */
const crBloc=(G,k,c)=>{const o=G.p[c];return estRenard(k)&&(!o.hens.length||o.clo||(o.jr&&complet(G,o)))?(o.clo?'Clôture électrique !':o.hens.length?'Un renard est déjà passé : le garde-chasse veille.':'Plus de poule à voler.'):k=='pie'&&o.g<4?'Il n\'y a rien à voler.':k=='cle'&&(o.dent||!o.parts||o.neuf)?(o.dent?'Déjà cabossée.':o.neuf?'Boulons tout neufs.':'Pas encore de fusée.'):k=='dindon'&&o.fast||k=='envers'&&o.flip||k=='blaireau'&&o.write||k=='coq'&&o.coq?'Déjà prévu.':''};
const cibles=(G,k)=>actifs(G).filter(i=>i!=G.cur&&!crBloc(G,CRASSES[k].s||k,i));
const crNon=(G,k,c)=>{if(!format(G).cr.includes(k))return'Absente de ce format.';const z=CRASSES[k].z;if(z=='t'&&actifs(G).length<3)return'À partir de trois joueurs.';return z=='h'||z=='t'?(cibles(G,k).length?'':z=='h'?'Aucune poule à voler en ce moment.':'Personne à embêter.'):crBloc(G,k,c)};
const PAUSE=2; // secondes sans pouvoir toucher quand une question à chiper s'ouvre en pleine récolte
const presse=p=>p&&p.hd=='sablier'?HARD.temps:1;
const temps=G=>G.q.ph=='steal'?20*presse(G.p[G.q.by])+PAUSE:(G.p[G.cur].fast?G.sec/2:G.sec)*presse(G.p[G.cur])+(G.q.w?15:0);

/* Malus au-dessus du niveau moyen des autres : 2 % de graines en moins par niveau d'écart sur ses questions, dès 2 niveaux, 20 % au plus */
const malus=d=>d<2?0:Math.min(20,d*2);
/* Coup de pouce en dessous du niveau moyen des autres */
function handicap(d){if(d<=0)return null;const b={g:Math.min(60,d*8),bec:d>=3?1:0,chien:d>=6,poule:d>=10?'savante':d>=5?'rousse':''};
 b.t=`+${b.g} graines`+(b.bec?', un Coup de bec':'')+(b.poule?`, une ${POULES[b.poule].n.toLowerCase()}`:'')+(b.chien?', un chien de garde':'');return b}

/* ---------- Création ---------- */
const actifs=G=>G.p.map((_,i)=>i).filter(i=>!G.p[i].out);
/* premier : place de celui qui commence (première partie contre des bots) ; sinon, tirage au sort */
function newGame({mode,len,sec,pf,dids,premier=-1,lg,ln}){const N=pf.length;if(!FORMATS[len]||(len==BLITZ&&N>BLITZMAX))len=0;const F=FORMATS[len],first=premier>=0?premier:rnd(N),oe=mode=='net'||pf.filter(f=>!f.bot).length<2;
 const J=(f,i)=>{const pos=(i-first+N)%N;return{id:f.id,name:f.name,eq:f.eq||{},lv:f.lv,xp0:f.xp,g:20+pos*RETARD[N][len],av:pos*RETARD[N][len],pos,hens:['rousse'],parts:posees0(F,N),dent:false,dog:0,flip:false,fast:false,write:false,coq:false,cafe:false,streak:0,bec:1,swap:1,ok:0,tot:0,
  c:{coq:0,serie:0,vol:0,mini:0,duel:0,cr:0,dbl:0,maxg:0,chien:0,bo:0,n:[0,0,0]},th:{},...(f.bot?{bot:f.bot}:{}),bt:0,...distribue(oe,F),md:[],bo:'',mal:0,pl:[],at:avatar(f),...(len==BLITZ?{bz:1}:{})}};
 const G={v:16,oe,gid:Math.random().toString(36).slice(2,9),mode,len,sec,round:0,first,cur:first,ev:null,evT:null,deck:[],p:pf.map(J),winner:null,vol:rnd(N),done:0,n:1,qLeft:0,scr:{t:'vs',ok:[]},ms:0};
 if(dids)G.dids=dids;if(lg&&Object.keys(lg).length){G.lg=lg;if(ln&&ln.length)G.ln=ln}
 G.p.forEach((p,i)=>{p.g+=fx(p,'g');p.dog+=fx(p,'d');p.bec+=fx(p,'j');p.swap+=fx(p,'s');const e=ecart(pf,i);p.mal=malus(e);const b=handicap(-e);if(b){p.g+=b.g;p.bec+=b.bec;if(b.chien)p.dog++;if(b.poule)p.hens.push(b.poule);p.bo=b.t}});
 return G}
/* L'avatar choisi, s'il est débloqué. Un bot en tire un au hasard parmi ceux de son niveau. */
const avatar=f=>{const a=f.eq&&f.eq.a;if(a&&Object.hasOwn(AVATARS,a)&&(AVATARS[a].l<=f.lv||f.test))return a;return f.bot?pick(Object.keys(AVATARS).filter(k=>AVATARS[k].l<=f.lv)):'cocotte'};
/* Écart entre le niveau d'un joueur et le niveau moyen des autres */
const ecart=(L,i)=>Math.round(L[i].lv-L.reduce((s,p,j)=>s+(j==i?0:p.lv),0)/(L.length-1));

/* Qui a la main ? -1 : plusieurs joueurs à la fois */
function owner(G){const s=G.scr;if(['vs','mini','dog','duel','fin'].includes(s.t))return -1;if(s.t=='q'){if(G.q.ph=='steal')return G.q.by;if(G.q.ph=='jury')return G.q.jy}return G.cur}

/* ---------- Déroulé ---------- */
const go=(G,t,x)=>{G.scr={t,...x};G.n++};
const msg=(G,ic,h,t,b,next,x)=>go(G,'msg',{ic,h,x:t,b,next,...x});
const me_=G=>G.p[G.cur];
/* Place suivante dans la manche */
function place(G,pos){const N=G.p.length;for(;pos<N;pos++){const i=(G.first+pos)%N;if(!G.p[i].out){G.done=pos;G.cur=i;return true}}return false}
function newRound(G){if(manches(G)&&G.round>=manches(G))return limite(G);G.round++;G.ev=null;place(G,0);
 if(format(G).duel(G.round))return duelIntro(G);
 if(format(G).mini(G.round))return miniIntro(G);
 event(G)}
function event(G){if(!G.deck.length)G.deck=shuf(Object.keys(EVENTS));G.ev=G.round==1?null:G.deck.pop();G.evT=pick(Object.keys(THEMES));G.ev?go(G,'ev'):debutTour(G)}
/* Début du tour d'un joueur : c'est là que la poche trouée et le renard rôdeur du mode « poule hard » frappent. rx : ce qui s'est passé, écrit sur l'écran. */
function debutTour(G){const p=me_(G);let rx='';
 if(p.hd=='poche'){const x=Math.round(p.g*dur(p,'poche'));p.g-=x;if(x)rx=`Poche trouée : ${x} graines semées en route.`}
 if(p.hd=='rodeur'&&p.hens.length&&Math.random()<dur(p,'rode')){
  if(p.clo)rx='Le renard rôdeur s\'est pris la clôture électrique.';else if(p.dog&&Math.random()<HARD.chien)rx='Le renard rôdeur est passé, mais le chien l\'a fait fuir.';
  else{const h=p.hens.splice(rnd(p.hens.length),1)[0],x=Math.round(p.g*dur(p,'vol'));p.g-=x;rx=`Le renard rôdeur a emporté une ${POULES[h].n.toLowerCase()}${x?` et ${x} graines`:''}.`}}
 go(G,'turn',rx?{rx}:{})}
/* Écran de départ : chacun choisit son mode, puis se dit prêt. À distance, la partie attend tous les téléphones. */
const attendus=G=>G.mode=='net'?actifs(G).filter(i=>!G.p[i].bot):[];
function partir(G){if(!attendus(G).every(i=>(G.scr.ok||[]).includes(i)))return G.n++;
 if(G.scr.ph!='tir'&&G.p.some(p=>p.hd&&!p.out)){G.p.forEach(p=>{if(p.hd)p.hd=pick(Object.keys(MALUS).filter(k=>!MALUS[k].si||MALUS[k].si(p)))});return go(G,'vs',{ph:'tir',ok:[]})}
 newRound(G)}
function themes(G){const a=Object.keys(THEMES),f=a.filter(t=>[0,1,2].every(l=>left(t,l)>0)),n=me_(G).hens.includes('voyante')?4:3,k=shuf(f.length>=n?f:a).slice(0,n);if(G.ev=='theme'&&!k.includes(G.evT))k[0]=G.evT;G.themes=k}
function endTurn(G){const p=me_(G);p.flip=p.fast=p.write=p.coq=p.cafe=false;p.bt=0;p.fp=p.cp=0;if(p.neuf)p.neuf--;if(p.clo)p.clo--;
 if(place(G,G.done+1))return debutTour(G);newRound(G)}
/* Une victoire arrête la partie tout de suite. via : fusee, poules ou crasses ; vide si les autres sont partis. */
function gagne(G,w,via=''){G.winner=G.cur=w;G.via=via;G.q=G.d=null;go(G,'fin')}
/* Blitz : ce qui départage les joueurs à la dernière manche. Les pièces de fusée, puis la valeur des poules, puis les graines.
   Les poules comptent à leur prix de base, le même pour tous : ni la hausse à l'achat ni l'écart de niveau ne jouent. */
const valeurPoules=p=>p.hens.reduce((s,h)=>s+POULES[h].c,0),rangBlitz=p=>[p.parts,valeurPoules(p),p.g];
const parBlitz=G=>(a,b)=>{const x=rangBlitz(G.p[a]),y=rangBlitz(G.p[b]);return y[0]-x[0]||y[1]-x[1]||y[2]-x[2]};
/* Limite de manches atteinte : à deux, le plus avancé gagne ; à trois ou quatre, duel final entre les deux premiers */
function limite(G){const L=actifs(G).sort(parBlitz(G));G.ev=null;if(L.length<3)return gagne(G,L[0],'avance');G.fd=1;duelIntro(G,L.slice(0,2))}
/* Avancée vers chaque victoire, de 0 à 1. Dans le poulailler, on ne compte pas les places dont il faudra encore se servir pour les espèces manquantes. */
const avances=(G,i)=>{const p=G.p[i],n=places(G),u=Math.min(p.hens.length,n-format(G).hens.length+especes(p)),A={fusee:p.parts/6};if(gagnable(G,'poules'))A.poules=.7*u/n+.3*Math.min(1,p.g/prixV(G));if(gagnable(G,'filou'))A.crasses=Math.min(1,p.pl.length/plumes(G));return A};
const avance=(G,i)=>{const L=Object.values(avances(G,i)).sort((a,b)=>b-a);return L[0]+(L[1]||0)/1e2+(L[2]||0)/1e4};
/* Classement final : le vainqueur, puis les autres selon leur objectif le plus avancé ; ceux qui sont partis ferment la marche */
const classement=G=>G.p.map((_,i)=>i).sort((a,b)=>(b==G.winner)-(a==G.winner)||!!G.p[a].out-!!G.p[b].out||(manches(G)?parBlitz(G)(a,b):avance(G,b)-avance(G,a)));
function ask(G,t,l,mode,x){const p=me_(G),w=p.write||(p.hd=='plume'&&mode=='turn'&&(p.hq=(p.hq||0)+1)%2==1);G.q={...getQ(t,l,w),mode,ph:'ask',out:[],bad:-1,w,gain:mode=='turn'?gainFor(G,t,l,p):0,...x};go(G,'q')}
function solve(G,win,m){const q=G.q;q.ph='done';q.win=win;q.m=m;G.n++}
function good(G,i,note){const q=G.q,p=G.p[i],st=q.steal;
 if(!st){p.ok++;p.streak++;p.c.serie=Math.max(p.c.serie,p.streak);if(q.l==2)p.c.coq++;p.c.n=p.c.n||[0,0,0];p.c.n[q.l]++;(p.th[q.t]=p.th[q.t]||[0,0])[0]++;p.th[q.t][1]++;p.tot++}else p.c.vol++;
 if(q.mode=='turn'){p.g+=q.gain;if(!st)p.cafe=false}
 if(q.mode=='double'){p.g+=q.bet;p.c.dbl++}
 solve(G,true,(note||pick(BRAVO))+(q.mode=='double'?` +${q.bet} graines de plus`:q.gain?` +${q.gain} graines${st?' pour '+p.name:''}`:''))}
/* Désigne à tour de rôle celui qui peut chiper ; s'il passe, le suivant tente sa chance */
function voleur(G){const q=G.q,N=G.p.length;for(let k=1;k<=N;k++){const i=(G.vol+k)%N;if(i==G.cur||G.p[i].out||q.vus.includes(i))continue;G.vol=q.by=i;q.vus.push(i);q.ph='steal';q.steal=true;q.gain=Math.round(GAIN[q.l]/2*(1+fx(G.p[i],'v'))*(1-(G.p[i].mal||0)/100)*(G.p[i].hd=='miettes'?dur(G.p[i],'gain'):1));G.n++;return true}return false}
function wrong(G,k){const q=G.q,p=me_(G);
 if(!q.steal){p.tot++;p.streak=0;(p.th[q.t]=p.th[q.t]||[0,0])[1]++;
  if(q.mode=='turn'&&k!=-2){q.vus=[];q.out=[];if(voleur(G))return}}
 else if(k==-1&&voleur(G))return;
 if(k>=0)q.bad=k;let t='';if(q.mode=='double'){const x=Math.min(p.g,Math.round(q.bet*(1-fx(p,'k'))));p.g-=x;t=` −${x} graines`}
 solve(G,false,(k==-1?(q.steal?'Personne n\'ose. La réponse était pourtant là.':'Trop tard ! La poule s\'est endormie.'):k==-2?`Refusé par ${G.p[q.jy].name}. Le jury est intraitable.`:pick(RATE))+t)}
function suite(G){const q=G.q,p=me_(G);G.q=null;
 if(q.mode=='turn'||q.mode=='double'){themes(G);return go(G,G.qLeft>0?'choix':'hub')} // il reste une question : on choisit tout de suite son thème et son niveau (Robin, v19)
 if(!q.win&&p.b2){p.b2--;return q.mode=='launch'?cdNext(G):ask(G,freshT(1),1,q.mode,{title:'Deuxième chance'})}
 if(q.mode=='build'||q.mode=='repare'){const b=q.mode=='build',x=q.win?G.bill:Math.min(p.g,Math.round(G.bill*PERTE));p.g-=x;
  if(!q.win)return msg(G,'cle',b?'La pièce a roulé dans le fossé':'Le boulon ne rentre pas',`${b?'Montage raté':'Réparation ratée'} : ${x} graines perdues. Tu peux réessayer tout de suite pour ${b?partCost(G):repCost(G)} graines, ou attendre le prochain tour, au prix normal.`,'Tant pis','hub',{snd:'bad',sec:1});
  if(b){if(p.bf)p.bf--;const y=PIECES[p.parts++];if(p.parts==5)G.pose=1;return msg(G,'rocket',y.n+' : posé !',y.t+(p.parts==5?' La fusée est complète ! Le temps que la colle sèche, le décollage se tente à ton prochain tour.':''),'Admirer','hub',{snd:'win',sec:1})}
  p.dent=false;p.neuf=2;return msg(G,'cle','Fusée réparée !','Les boulons sont tout neufs : personne ne pourra les dévisser avant la fin de ton prochain tour.','Ouf','hub',{snd:'win'})}
 G.cd.n++;if(q.win)G.cd.ok++;if(G.cd.ok>=2)return gagne(G,G.cur,'fusee');if(G.cd.ok+3-G.cd.n>=2)return cdNext(G);
 msg(G,'fusee','Pschiiit…','La fusée a fait trois mètres et un petit bruit gênant. Tu peux retenter tout de suite en refaisant le plein, pour '+decCost(G)+' graines, ou attendre le prochain tour : ce sera gratuit.','Retour au poulailler','hub',{snd:'bad'})}
const cdNext=G=>ask(G,freshT(G.cd.n),G.cd.n,'launch',{title:`Compte à rebours : ${3-G.cd.n}`});
const liste=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' et '+L.at(-1);

/* ---------- Crasses et chien de garde ---------- */
function crasse(G,k,c){const p=me_(G),z=CRASSES[k].z;p.g-=crCost(G,k);if(p.bc)p.bc--;p.c.cr++;G.cn=(G.cn||0)+1;
 if(z=='t')return tous(G,k);
 if(z=='h')c=pick(cibles(G,k).flatMap(i=>G.p[i].hens.map(()=>i))); // chaque poule adverse a la même chance d'être visée
 const o=G.p[c];if(estRenard(k)&&complet(G,o))o.jr=1; // un seul renard entre deux tours du propriétaire, qu'il réussisse ou non
 if(Math.random()<esquive(o))return msg(G,'h:ninja','Hi-yaaa !',`${o.hens.includes('ninja')?'Une poule ninja de '+o.name:o.name+', agile comme un chat,'} esquive la crasse sans même se retourner.`,'Impressionnant','hub',{snd:'cluck'});
 if(o.dog&&!p.gv)return defi(G,k,c);
 if(p.gv)p.gv--;
 frappe(G,k,c)}
/* Le chien aboie : l'auteur et la victime jouent la même version éclair d'un mini-jeu. À égalité, le chien gagne. */
function defi(G,k,c){const j=[c,G.cur],H=j.filter(i=>!G.p[i].bot);go(G,'dog',{ph:H.length?'intro':'play',k,c,g:pick([...MINIS,...legs(G)]),d:rnd(3),seed:rnd(1e9),j,sc:G.p.map(()=>null),ok:G.p.map(()=>false),who:H[0]??c})}
function defiFin(G){const s=G.scr,o=G.p[s.c],p=me_(G),a=s.sc[s.c],b=s.sc[G.cur],t=`${o.name} ${a}, ${p.name} ${b}.`;let u='';o.dog--;
 if(a<b)return frappe(G,s.k,s.c,'Le chien s\'incline',t+' ');o.c.chien++;
 if(p.pl.length){if(p.al){p.al--;u=` L'alibi de ${p.name} tient : aucune plume perdue.`}else{p.pl.splice(rnd(p.pl.length),1);u=` ${p.name} y laisse une plume.`}}
 msg(G,'chien','Ouaf !',`${t} Le chien de ${o.name} a tout fait capoter.${u} Il part maintenant en RTT, la tête haute.`,'Zut','hub',{snd:'cluck'})}
/* Range la plume d'une crasse réussie. Renvoie le texte à ajouter et l'écran qui suit : la dernière plume mène à la victoire. */
function plume(G,k){const p=me_(G);if(!neuve(G,p,k))return['','hub'];p.pl.push(k);return[` ${p.name} gagne une plume.`,casse(G,p)?'casse':'hub']}
/* Crasse collective : trop de monde pour les chiens, mais une poule ninja peut toujours esquiver */
function tous(G,k){const p=me_(G),s=CRASSES[k].s,oui=[],non=[];let x=0;
 for(const i of cibles(G,k)){const o=G.p[i];if(Math.random()<esquive(o)){non.push(o.name);continue}oui.push(o.name);
  if(s=='pie'){const v=Math.round(o.g*.15);o.g-=v;x+=v}if(s=='dindon')o.fast=true;if(s=='envers')o.flip=true;if(s=='coq')o.coq=true}
 p.g+=x;const [pt,nx]=oui.length?plume(G,k):['','hub'],E={pie:`Les pies rapportent ${x} graines en tout.`,dindon:'Chrono divisé par deux à leur prochain tour.',envers:'Réponses à l\'envers à leur prochain tour.',coq:'Leur prochaine question sera de niveau Coq.'}[s];
 msg(G,CRASSES[k].i,CRASSES[k].n,(oui.length?`Dans la mélasse : ${liste(oui)}. ${E}`:'Tout le monde a esquivé !')+(non.length&&oui.length?` Esquive ninja pour ${liste(non)}.`:'')+pt,'Ni vu ni connu',nx,{snd:'bad'})}
function frappe(G,k,c,pre,note=''){const p=me_(G),o=G.p[c],n=o.name;let t;
 if(k=='renard'){const x=o.hens.length?o.hens.splice(rnd(o.hens.length),1)[0]:null;t=x?`Jean-Renard quitte ${n} bras dessus, bras dessous avec une ${POULES[x].n.toLowerCase()}.`:'Jean-Renard repart bredouille.'}
 if(k=='goupil'){const H=o.hens,m=H.reduce((a,h,i)=>POULES[h].c>POULES[H[a]].c?i:a,0),R=H.map((_,i)=>i).filter(i=>i!=m),x=H.length?H.splice(Math.random()<.5||!R.length?m:pick(R),1)[0]:null;t=x?`Maître Goupil fait le baisemain et repart de chez ${n} avec une ${POULES[x].n.toLowerCase()}.`:'Maître Goupil trouve porte close.'}
 if(k=='pie'){const x=Math.round(o.g*.25);o.g-=x;p.g+=x;t=`La pie rapporte ${x} graines de chez ${n}, et un bouton de manteau.`}
 if(k=='dindon'){o.fast=true;t=`DJ Glouglou s'installe chez ${n}. Chrono divisé par deux au prochain tour.`}
 if(k=='envers'){o.flip=true;t=`Tout est sens dessus dessous chez ${n} jusqu'à la fin de son prochain tour.`}
 if(k=='coq'){o.coq=true;t=`Élu à 100 % des voix, le coq dictateur interdit les questions faciles à ${n} pour sa prochaine question.`}
 if(k=='blaireau'){o.write=true;o.wby=G.cur;t=`Le blaireau a mangé tous les boutons. Au prochain tour, ${n} devra écrire ses réponses, et ${p.name} jugera les fautes.`}
 if(k=='cle'){o.dent=true;t=`Un boulon a disparu. La fusée de ${n} penche avec dignité.`}
 const [pt,nx]=plume(G,k);msg(G,CRASSES[k].i||k,pre||CRASSES[k].n,note+t+pt,'Ni vu ni connu',nx,{snd:'bad'})}

/* ---------- Mini-jeux et duels ---------- */
/* s.j : joueurs qui participent */
function miniIntro(G){const L=legs(G),g=G.mb&&G.mb.length?G.mb:shuf([...MINIS,...L]);G.mb=g;
 /* Un mini-jeu légendaire tout juste débloqué (G.ln) passe en premier ; ensuite, il est tiré au hasard comme les autres */
 const k0=G.ln&&G.ln.shift();if(k0){if(g.includes(k0))g.splice(g.indexOf(k0),1);g.push(k0)}const k=g.pop(),j=ordreJeu(G);go(G,'mini',{ph:'intro',g:k,seed:rnd(1e9),j,sc:G.p.map(()=>null),ok:G.p.map(()=>false),who:j.find(i=>!G.p[i].bot)??j[0]})}
const ordreJeu=G=>G.p.map((_,k)=>(G.first+k)%G.p.length).filter(i=>!G.p[i].out);
const PRIMES=[1,.65,.5,.4,.35,.35];
function miniFin(G){const s=G.scr;if(s.t=='dog')return defiFin(G);const g=prix(G),rang=i=>s.j.filter(k=>s.sc[k]>s.sc[i]).length,top=s.j.filter(i=>!rang(i));
 s.r=G.p.map((_,i)=>!s.j.includes(i)?0:Math.round(g*(rang(i)?(s.j.length==2?.35:PRIMES[rang(i)]):top.length>1?.7:1)*(1+fx(G.p[i],'m'))));
 s.r.forEach((x,i)=>G.p[i].g+=x);s.w=top.length==1?top[0]:-1;if(s.w>=0)G.p[s.w].c.mini++;s.ph='res';G.n++}
/* Duel : tout le monde à la fois à distance, deux joueurs à tour de rôle sur un seul téléphone */
function duelIntro(G,j){if(!j){j=ordreJeu(G);if(G.mode=='local'&&j.length>2){if(!G.dp||!G.dp.length){G.dp=[];for(let a=0;a<j.length;a++)for(let b=a+1;b<j.length;b++)if(!G.p[j[a]].bot||!G.p[j[b]].bot)G.dp.push([j[a],j[b]]);G.dp=shuf(G.dp)}
   const n=i=>(G.du&&G.du[i])||0;G.dp.sort((x,y)=>n(x[0])+n(x[1])-n(y[0])-n(y[1]));j=G.dp.shift();G.du=G.du||{};j.forEach(i=>G.du[i]=n(i)+1)}}
 G.d={j:[...j],pts:G.p.map(()=>0),k:0,s:rnd(1e6)};go(G,'duel',{ph:'intro',ok:G.p.map(()=>false)})}
function duelQ(G){const d=G.d,l=d.k%2;d.k++;d.q=getQ(freshT(l),l);d.a=G.p.map(()=>null);d.w=null;G.scr={t:'duel',ph:'play'};G.n++}
function duelFin(G,w){const d=G.d;d.w=w;if(w>=0)d.pts[w]++;G.scr.ph='res';G.n++}
function duelNext(G){const d=G.d,mx=Math.max(...d.j.map(i=>d.pts[i])),top=d.j.filter(i=>mx&&d.pts[i]==mx);
 if(mx<2&&d.k<(G.fd?9:d.j.length>2?7:5))return duelQ(G);
 if(G.fd){const w=top.length==1?top[0]:d.j[0];G.p[w].c.duel++;return gagne(G,w,'duel')} // toujours à égalité : le mieux placé des deux l'emporte
 const g=prix(G),L=top.length?top:d.j,x=L.map(i=>Math.round(g/L.length*(1+fx(G.p[i],'m'))));G.d=null;L.forEach((i,k)=>G.p[i].g+=x[k]);if(L.length==1)G.p[L[0]].c.duel++;
 msg(G,'h:coq',L.length==1?G.p[L[0]].name+' gagne le duel !':'Match nul',L.length==1?`${x[0]} graines tombent dans son panier.`:`${liste(L.map((i,k)=>`${G.p[i].name} (+${x[k]})`))} repartent avec leurs graines et leur fierté.`,'Au suivant','event',{snd:'win'})}
/* À distance : on compare les temps mesurés sur chaque téléphone, une fois toutes les réponses connues */
function duelBilan(G){const d=G.d;if(!d.j.every(i=>d.a[i]))return false;const B=d.j.filter(i=>d.a[i].ok).sort((x,y)=>d.a[x].ms-d.a[y].ms);duelFin(G,B.length?B[0]:-1);return true}
function duelRep(G,i,v){const d=G.d,s=G.scr;if(s.ph!='play'||v.k!==d.k||d.a[i]||!d.j.includes(i))return false;
 d.a[i]={ok:v.r>=0&&d.q.ans[v.r]==d.q.good,ms:Math.max(0,+v.ms||0),r:v.r};
 if(G.mode=='local'&&d.a[i].ok)duelFin(G,i);else if(!duelBilan(G))G.n++;return true}

function loto(G){const p=me_(G);G.loto=true;const r=pick(['rien','rien','dix','dix','trente','trente','poule','joker','soixante']);let t;
 if(r=='rien')t='Perdu. Le lot de consolation est une pierre.';if(r=='dix'){p.g+=10;t='Dix graines. Presque remboursé.'}if(r=='trente'){p.g+=30;t='Trente graines ! La foule caquette.'}if(r=='soixante'){p.g+=60;t='Jackpot ! Soixante graines !'}
 if(r=='joker'){p.bec++;t='Un Coup de bec gratuit.'}if(r=='poule'){if(p.hens.length<places(G)){p.hens.push('rousse');t='Une poule rousse ! Elle a déjà défait sa valise.'}else{p.g+=30;t='Une poule… mais c\'est complet. Elle paie 30 graines pour l\'excuse.'}}
 msg(G,'loto','Et le résultat est…',t,'Merci le hasard','hub',{snd:r=='rien'?'bad':'win'})}

/* ---------- Un joueur quitte la partie, ou y revient ---------- */
function retirer(G,i){const p=G.p[i];if(!p||p.out||G.scr.t=='fin')return false;p.out=true;const A=actifs(G),s=G.scr;G.n++;
 if(A.length==1){gagne(G,A[0]);return true}
 if(s.t=='vs'){partir(G);return true}
 if(s.t=='mini'){s.j=s.j.filter(x=>x!=i);if(s.ph=='intro'&&s.j.every(x=>s.ok[x]))s.ph='play';else if(s.ph=='play'&&s.j.every(x=>s.sc[x]!=null))miniFin(G);if(G.cur==i)place(G,0);return true}
 if(s.t=='duel'){const d=G.d;d.j=d.j.filter(x=>x!=i);if(G.cur==i)place(G,0);
  if(d.j.length<2)G.fd?gagne(G,d.j[0],'duel'):event(G);else if(s.ph=='intro'){if(d.j.every(x=>s.ok[x]))duelQ(G)}else if(s.ph=='play')duelBilan(G);return true}
 if(G.cur==i){if(s.t=='ev'||(s.t=='msg'&&s.next=='event')){place(G,G.done+1)||place(G,0);return true}G.q=null;endTurn(G);return true}
 if(s.t=='q'&&G.q.ph=='steal'&&G.q.by==i)wrong(G,-1);else if(s.t=='q'&&G.q.ph=='jury'&&G.q.jy==i)good(G,G.cur);else if(s.t=='dog'&&s.c==i)frappe(G,s.k,i);return true}

/* ---------- Actions ---------- */
const cleTour=G=>G.gid+'-'+G.round+'-'+G.cur;
const ACT={
 start(G,i){const s=G.scr;if(s.t!='vs')return;if(attendus(G).length){s.ok=s.ok||[];if(s.ok.includes(i))return;s.ok.push(i)}partir(G);return 1},
 /* Choix du mode « poule hard » avant le départ. Sur un téléphone partagé, v.i dit pour qui. Le malus n'est tiré qu'une fois tout le monde prêt. */
 hard(G,i,v){const s=G.scr,j=G.mode=='net'?i:v&&v.i,p=G.p[j];if(s.t!='vs'||s.ph||!v||!p||p.bot||p.out||(s.ok||[]).includes(j)||!!p.hd==!!v.h)return;if(v.h)p.hd='?';else delete p.hd;G.n++;return 1},
 ok(G){const s=G.scr;
  if(s.t=='ev'){const L=actifs(G).map(i=>G.p[i]).sort((a,b)=>b.g-a.g),rich=L[0],poor=L.at(-1);
   if(G.ev=='pizza')L.forEach(p=>p.g+=15);if(G.ev=='impots'&&rich.g!=poor.g){const x=Math.round(rich.g*.15);rich.g-=x;poor.g+=x}if(G.ev=='ver')poor.g+=25;debutTour(G);return 1}
  if(s.t=='turn'){const p=me_(G);p.jr=0;if(casse(G,p)){gagne(G,G.cur,'crasses');return 1}p.g+=income(G,p);if(p.cv)p.cv--;if(p.bot&&G.oe){const n=Math.min(BOITES,Math.round(p.hens.length*BOITEBOT[p.bot-1]*(.6+Math.random()*.8)));p.g+=2**n-1;p.c.bo+=n}G.qLeft=questionsParTour(G);G.cn=0;G.built=G.lt=G.pose=0;G.loto=G.dbl=false;G.ach=0;themes(G);G.round>1&&G.round%3==1?go(G,'cadeau',{L:colis(G)}):go(G,'hub');return 1}
  if(s.t=='msg'){s.next=='event'?event(G):s.next=='casse'?gagne(G,G.cur,'crasses'):go(G,'hub');return 1}},
 ask(G,i,v){const p=me_(G);if(!['hub','choix'].includes(G.scr.t)||G.qLeft<1||!v||!G.themes.includes(v.t)||![0,1,2].includes(v.l))return;G.qLeft--;const l=p.coq?2:v.l;p.coq=false;ask(G,v.t,l,'turn');return 1},
 rep(G,i,v){const q=G.q;if(G.scr.t!='q'||!['ask','steal'].includes(q.ph)||q.out.includes(v)||(q.w&&q.ph=='ask'))return;v>=0&&q.ans[v]==q.good?good(G,i):wrong(G,v>=0&&v<6?v:-1);return 1},
 txt(G,i,v){const q=G.q;v=String(v||'').trim().slice(0,60);if(G.scr.t!='q'||q.ph!='ask'||!q.w)return;if(!v)wrong(G,-1);else if(sansFaute(v,q.good))good(G,i);
  /* Dans un lobby public, le jeu corrige lui-même : personne ne lit ni ne juge le texte d'un inconnu */
  else if(typeof lobbyPublic=='function'&&lobbyPublic())fautes(v,q.good)<=(q.good.length>8?2:1)?good(G,i):wrong(G,-3);
  else{const w=me_(G).wby;q.jury=v;q.jy=Number.isInteger(w)&&w!=G.cur&&G.p[w]&&!G.p[w].out?w:actifs(G).find(x=>x!=G.cur);q.ph='jury';G.n++}return 1},
 juge(G,i,v){if(G.scr.t!='q'||G.q.ph!='jury')return;v?good(G,G.cur,`Validé par ${G.p[i].name}, quelle élégance !`):wrong(G,-2);return 1},
 bec(G){const q=G.q,p=me_(G);if(G.scr.t!='q'||q.ph!='ask'||!p.bec||q.out.length||q.hint)return;p.bec--;
  if(q.w){const g=q.good.replace(/^(les? |la |l'|une? |des |du |de la |de l'|d')/i,'');q.hint=`commence par « ${g[0].toUpperCase()} », ${g.length} caractères`}else q.out=shuf(q.ans.map((_,k)=>k).filter(k=>q.ans[k]!=q.good)).slice(0,3);return 1},
 swap(G){const q=G.q,p=me_(G);if(G.scr.t!='q'||q.ph!='ask'||!p.swap)return;p.swap--;Object.assign(q,getQ(q.t,q.l,q.w),{out:[],hint:null});G.n++;return 1},
 suite:G=>G.scr.t=='q'&&G.q.ph=='done'&&(suite(G),1),
 double(G){const q=G.q;if(G.scr.t!='q'||q.ph!='done'||!q.win||q.steal||q.mode!='turn'||G.dbl)return;G.dbl=true;ask(G,freshT(q.l),q.l,'double',{bet:q.gain,title:'Quitte ou double'});return 1},
 hen(G,i,k){const p=me_(G);if(G.scr.t!='hub'||!format(G).hens.includes(k)||!accueille(G,p,k))return;const c=henCost(G,k);if(p.g<c)return;p.g-=c;G.ach=(G.ach||0)+1; // payer avant de compter l'achat, sinon la surcote suivante est débitée
  if(p.bp)p.bp--;if(p.hens.length>=places(G))p.hens.splice(p.hens.lastIndexOf(double(p)),1);p.hens.push(k);p.c.po=(p.c.po||0)+1;
  if(complet(G,p))PLEIN(G);return 1},
 cadeau(G,i,v){const s=G.scr,p=me_(G);if(s.t!='cadeau'||!s.L.includes(v))return;COLIS[v].f(p,G);complet(G,p)?PLEIN(G):go(G,'hub');return 1},
 bonus(G,i,k){const p=me_(G),o=BONUS[k];if(G.scr.t!='hub'||!o||p.g<bonCost(p,k)||(k=='cafe'&&(p.cafe||!G.qLeft))||(k=='loto'&&G.loto))return;p.g-=bonCost(p,k);
  if(k=='bec'||k=='swap')p[k]++;if(k=='chien')p.dog++;if(k=='cafe')p.cafe=true;if(k=='loto')loto(G);return 1},
 cr(G,i,v){if(G.scr.t!='hub'||!v||!Object.hasOwn(CRASSES,v.k)||(CRASSES[v.k].z||'c')=='c'&&(!actifs(G).includes(v.c)||v.c==G.cur)||G.ev=='gentil'||me_(G).g<crCost(G,v.k)||crNon(G,v.k,v.c))return;crasse(G,v.k,v.c);return 1},
 repare(G){const p=me_(G);if(G.scr.t!='hub'||!p.dent||p.g<repCost(G))return;G.bill=repCost(G);G.built=(+G.built||0)+1;ask(G,freshT(1),1,'repare',{title:'Réparation d\'urgence'});return 1},
 boite(G,i){const p=G.p[i];if(!G.oe||p.bot||p.bt>=BOITES||['vs','fin'].includes(G.scr.t))return;p.g+=2**p.bt;p.bt=(p.bt||0)+1;p.c.bo=(p.c.bo||0)+1;return 1},
 build(G){const p=me_(G);if(G.scr.t!='hub'||p.dent||p.parts>4||p.g<partCost(G))return;G.bill=partCost(G);if(G.built&&p.bm)p.bm--;else G.built=(+G.built||0)+1;ask(G,freshT(1),1,'build',{title:'Épreuve de montage'});return 1},
 launch(G){const p=me_(G);if(G.scr.t!='hub'||p.dent||p.parts<5||G.pose||p.g<decCost(G))return; // pose : dernière pièce montée ce tour-ci, il faut attendre le suivant (Robin, v20)
 p.g-=decCost(G);G.lt=(+G.lt||0)+1;G.cd={n:0,ok:0};cdNext(G);return 1},
 /* Le poulailler complet ne suffit pas : il faut aussi payer la victoire, d'un seul coup */
 victoire(G){const p=me_(G),c=prixV(G);if(G.scr.t!='hub'||!complet(G,p)||p.g<c)return;p.g-=c;gagne(G,G.cur,'poules');return 1},
 fin:G=>G.scr.t=='hub'&&(endTurn(G),1),
 /* Blitz : temps du tour écoulé. Ponte et colis sont acquis, puis le tour s'arrête. v désigne le tour, pour ne pas couper le suivant. */
 temps(G,i,v){const s=G.scr,p=me_(G);if(!format(G).tour||v!==cleTour(G)||!['turn','cadeau','hub','choix','msg'].includes(s.t)||(s.t=='msg'&&s.next!='hub'))return;
  if(s.t=='turn')ACT.ok(G);if(G.scr.t=='cadeau')COLIS[pick(G.scr.L)].f(p,G);endTurn(G);return 1},
 pret(G,i){const s=G.scr,j=s.t=='duel'?G.d.j:s.j;if(s.ph!='intro'||s.ok[i]||(G.mode!='local'&&!j.includes(i)))return;s.ok[i]=true;if(G.mode=='local'||j.every(x=>s.ok[x])){s.t=='duel'?duelQ(G):(s.ph='play',G.n++)}else G.n++;return 1},
 mini(G,i,v){const s=G.scr;if(!['mini','dog'].includes(s.t)||(s.ph!='play'&&!(G.p[i].bot&&s.ph=='passe'))||s.sc[i]!=null||!s.j.includes(i))return;s.sc[i]=Math.round(+v)||0;const r=s.j.find(x=>s.sc[x]==null&&!G.p[x].bot);if(s.j.every(x=>s.sc[x]!=null))miniFin(G);else if(r==null||G.p[i].bot)G.n++;else{s.who=r;if(G.mode=='local')s.ph='passe';G.n++}return 1},
 passe:G=>['mini','dog'].includes(G.scr.t)&&G.scr.ph=='passe'&&(G.scr.ph='play',G.n++,1),
 minis:G=>G.scr.t=='mini'&&G.scr.ph=='res'&&(event(G),1),
 da:(G,i,v)=>G.scr.t=='duel'&&!!v&&duelRep(G,i,v),
 dnext:G=>G.scr.t=='duel'&&G.scr.ph=='res'&&(duelNext(G),1)};

/* i : joueur qui agit. Renvoie true si l'état a changé. */
function act(G,i,a,v){if(!Object.hasOwn(ACT,a)||!Number.isInteger(i)||!G.p[i]||G.p[i].out)return false;const o=owner(G);if(o>=0&&o!=i&&a!='boite')return false;
 if(!ACT[a](G,i,v))return false;
 G.toast=null;G.p.forEach((p,j)=>{p.c.maxg=Math.max(p.c.maxg,p.g);
  for(const m of p.ms)if(MISSIONS[m]&&!p.md.includes(m)&&MISSIONS[m].v(p)>=MISSIONS[m].o){const V=VOIES[MISSIONS[m].w];p.md.push(m);p[V.b]=(p[V.b]||0)+1;G.toast={i:j,x:1,t:`Mission accomplie : ${MISSIONS[m].t.toLowerCase()}. Gagné : ${V.r} !`,n:G.gid+j+m}}});
 return true}

/* Partie sauvegardée par la première version du jeu */
function convertir(S,ids){const st=S.stage;if(st=='end'||S.over)return null;
 const N=newGame({mode:'local',len:S.len,sec:S.sec,pf:S.p.map((p,i)=>({id:ids[i].id,name:p.name,lv:1,xp:ids[i].px,eq:{}}))});
 const G={...N,round:S.round||1,first:S.first,cur:S.cur,ev:S.ev,evT:S.evT||'geo',deck:S.deck||[],done:S.done||0,ms:S.ms||0,qLeft:S.qLeft||0,cn:S.nasty?1:0,built:!!S.built,loto:!!S.loto,themes:S.themes};
 G.p=N.p.map((n,i)=>{const o=S.p[i];return{...n,...Object.fromEntries(['g','hens','parts','dent','dog','flip','fast','write','coq','cafe','streak','bec','swap','ok','tot'].map(k=>[k,o[k]??n[k]])),dog:o.dog?1:0,c:{...n.c,cr:o.cr||0}}});
 if(st=='hub'&&G.themes)go(G,'hub');else if(st=='event'&&G.ev)go(G,'ev');else if(st=='duel')duelIntro(G);else if(st=='duelok')event(G);else go(G,'turn');return G}
/* Partie commencée avec une version précédente du jeu */
/* v16 : mode « poule hard », choisi à l'écran de départ. Rien à convertir : sans p.hd, la partie est normale. */
function monter(G,did,gt){G=monter15(G,did,gt);if(!G||G.v!==15)return G;G.v=16;return G}
/* v15 : pas de décollage le tour où la dernière pièce est posée */
function monter15(G,did,gt){G=monter14(G,did,gt);if(!G||G.v!==14)return G;G.v=15;G.pose=0;return G}
/* v14 : deux questions enchaînées, avec un choix de thème entre les deux (écran « choix ») */
function monter14(G,did,gt){G=monter13(G,did,gt);if(!G||G.v!==13)return G;G.v=14;delete G.tq;return G}
/* v13 : décollage à retenter en payant ; G.lt devient un compteur */
function monter13(G,did,gt){G=monter12(G,did,gt);if(!G||G.v!==12)return G;G.v=13;G.lt=+G.lt||0;return G}
/* v12 : tentatives de montage libres ; 99 voulait dire « décollage déjà tenté ce tour-ci » */
function monter12(G,did,gt){G=monter11(G,did,gt);if(!G||G.v!==11)return G;G.v=12;G.lt=G.built>=99?1:0;if(G.lt)G.built=0;return G}
function monter11(G,did,gt){G=monter10(G,did,gt);if(!G||G.v!==10)return G;G.v=11;G.p.forEach(p=>{p.xp0=versNouveau(+p.xp0||0);if(G.len==BLITZ)p.bz=1});return G}
function monter10(G,did,gt){G=monter9(G,did,gt);if(!G||G.v!==9)return G;G.v=10;return G}
function monter9(G,did,gt){G=monter8(G,did,gt);if(!G||G.v!==8)return G;G.v=9;if(G.len==0)G.anc=1;return G}
function monter8(G,did,gt){G=monter7(G,did,gt);if(!G||G.v!==7)return G;G.v=8;G.built=+!!G.built;G.p.forEach(p=>p.at='cocotte');const s=G.scr,f=s.t=='fin';delete G.lun;delete G.fr;
 // Concours, Grand Casse et duel final n'existent plus : le tour reprend normalement
 if(!f&&(G.fd||(s.t=='duel'&&G.d&&G.d.cs)||(s.t=='q'&&G.q&&G.q.mode=='concours')||(s.t=='msg'&&['fin','turn','casse'].includes(s.next)))){G.q=G.d=null;go(G,'turn')}delete G.fd;return G}
function monter7(G,did,gt){G=monter6(G,did,gt);if(!G||G.v!==6)return G;G.v=7;G.cn=G.nasty?1:0;delete G.nasty;G.p.forEach(p=>p.pl=[]);return G}
function monter6(G,did,gt){G=monter5(G,did,gt);if(!G||G.v!==5)return G;G.v=6;G.p.forEach(p=>p.dog=p.dog?1:0);if(G.scr.t=='dog'){G.q=null;G.nasty=false;go(G,'hub')}return G}
function monter5(G,did,gt){if(G&&G.v===4)G.v=5;if(G&&G.v===3){G.v=5;G.oe=G.mode=='net'||G.p.filter(p=>!p.bot).length<2;G.p.forEach(p=>{Object.assign(p,distribue(G.oe,TOUT),{md:[],bt:0});p.c.bo=0})}if(!G||G.v!==2)return G;const t=G.scr.t;G.v=5;G.oe=G.mode=='net';G.p.forEach(p=>{Object.assign(p,distribue(G.oe,TOUT),{md:[],bt:0});p.c.bo=0});if(t!='fin')G.winner=null;G.vol=0;G.p.forEach((p,i)=>{if(p.write)p.wby=1-i});if(G.mode=='net')G.dids=[did,gt];
 if(t=='duel')duelIntro(G);else if(t=='mini')miniIntro(G);else if(t=='dog'||t=='q'){G.q=null;themes(G);go(G,'hub')}return G}
