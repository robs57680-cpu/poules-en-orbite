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
const LONG=[{n:'Express',m:'25 min',k:.25},{n:'Normale',m:'40 min',k:.85},{n:'Longue',m:'50 min',k:1.4}];
const POULES={
 rousse:{n:'Poule rousse',c:30,p:4,t:'Pond 4 graines à chaque tour. Ne pose pas de questions.'},
 savante:{n:'Poule savante',c:50,p:2,t:'Pond 2 graines et ajoute 4 graines à chaque bonne réponse.'},
 ninja:{n:'Poule ninja',c:35,p:3,t:'Pond 3 graines. 15 % de chances d\'esquiver une crasse.'},
 voyante:{n:'Poule voyante',c:40,p:3,t:'Pond 3 graines et propose un quatrième thème au choix.'},
 banquiere:{n:'Poule banquière',c:60,p:1,t:'Pond 1 graine et rapporte 8 % de tes économies par tour (12 au maximum).'},
 disco:{n:'Poule disco',c:65,p:9,t:'Pond 9 graines par tour, en rythme.'},
 doree:{n:'Poule aux œufs d\'or',c:135,p:18,t:'Pond 18 graines par tour. Exige un peignoir.'}};
const NINJA=.15;
const CRASSES={
 renard:{n:'Envoyer Jean-Renard',c:45,t:'Il embarque une poule adverse au hasard.'},
 pie:{n:'Lâcher la pie voleuse',c:20,t:'Elle pique 25 % des graines adverses (60 maximum) et te les rapporte.'},
 dindon:{n:'Inviter le dindon DJ',c:12,t:'Au prochain tour adverse, le chrono est divisé par deux.'},
 envers:{n:'Retourner le poulailler',c:12,t:'Au prochain tour adverse, les réponses s\'affichent à l\'envers.'},
 coq:{n:'Élire un coq dictateur',c:22,t:'Au prochain tour adverse, une question sera forcément de niveau Coq, le plus difficile.'},
 blaireau:{n:'Lâcher le blaireau',c:30,t:'Il mange les boutons : au prochain tour adverse, il faut écrire les réponses. S\'il y a une faute, c\'est toi qui juges.'},
 cle:{n:'Dévisser un boulon',c:40,t:'La fusée adverse est cabossée : à réparer avant de continuer.'}};
const BONUS={
 bec:{n:'Coup de bec',c:12,t:'Joker : retire trois mauvaises réponses, ou donne la première lettre si tu dois écrire.'},
 swap:{n:'Tata Gisèle',c:9,t:'Joker : elle change la question.'},
 cafe:{n:'Café serré',c:20,t:'Ta prochaine bonne réponse du tour rapporte le double.'},
 chien:{n:'Chien de garde',c:25,t:'À la prochaine crasse, tu joues un mini-jeu éclair. Réussi : la crasse est bloquée. Raté : elle passe.'},
 loto:{n:'Loto de la basse-cour',c:15,t:'Une fois par tour. Le règlement tient sur une plume.'}};
const REPARE=30,MAXP=8,PRIMEMISSION=25;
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
const THEMES={geo:'Géographie',hist:'Histoire',sci:'Sciences',nat:'Nature',spo:'Sport',art:'Arts et lettres',pop:'Écrans et musique',mia:'Cuisine'};
const NIV=['Poussin','Poule','Coq'],NIVT=['Facile','Moyen','Difficile'];
const BRAVO=['Cocorico !','Quel jabot !','Les poules applaudissent. Enfin, elles battent des ailes.','Cervelle d\'autruche, version flatteuse.','La NASA prend des notes.','Ponte parfaite !'];
const RATE=['Même le ver le savait.','Une poule vient de soupirer.','Aïe. Plume en moins.','Le coq fait semblant de n\'avoir rien vu.','C\'était courageux.','On dira que c\'était le vent.'];
/* Missions : trois par joueur et par partie. v lit la progression, o est l'objectif */
const MISSIONS={
 coq2:{t:'Réussir 2 questions Coq',o:2,v:p=>p.c.coq},
 serie4:{t:'Enchaîner 4 bonnes réponses',o:4,v:p=>p.c.serie},
 vol2:{t:'Chiper 2 questions',o:2,v:p=>p.c.vol},
 mini1:{t:'Gagner un mini-jeu',o:1,v:p=>p.c.mini},
 duel1:{t:'Gagner un duel',o:1,v:p=>p.c.duel},
 poules5:{t:'Avoir 5 poules en même temps',o:5,v:p=>p.hens.length},
 crasse3:{t:'Jouer 3 crasses',o:3,v:p=>p.c.cr},
 themes5:{t:'Répondre juste dans 5 thèmes',o:5,v:p=>Object.values(p.th).filter(x=>x[0]).length},
 double1:{t:'Réussir un quitte ou double',o:1,v:p=>p.c.dbl},
 riche:{t:'Posséder 150 graines d\'un coup',o:150,v:p=>p.c.maxg}};
const MINIS=['taupe','oeufs','saut','pile','intruse','course','reflexe'];
const CHIENS={taupe:7,pile:36,intruse:4,course:26,reflexe:580}; // mini-jeux du chien et score à atteindre

/* ---------- Questions ---------- */
let seen={},onSeen=()=>{};
const lines=(t,l)=>QUESTIONS[t][l].trim().split('\n');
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
const partCost=G=>{const p=G.p[G.cur];return p.parts<5?Math.round(PIECES[p.parts].c*LONG[G.len].k*(G.ev=='soldes'?.75:1)):0};
const henCost=(G,k)=>Math.round(POULES[k].c*(1+.12*G.p[G.cur].hens.length)*(G.ev=='foire'?.7:1));
const crCost=(G,k)=>Math.round(CRASSES[k].c*(G.ev=='carnaval'?.5:1));
const income=(G,p)=>G.ev=='greve'?0:(p.hens.reduce((s,h)=>s+POULES[h].p,0)+(p.hens.includes('banquiere')?Math.min(12,Math.floor(p.g*.08)):0))*(G.ev=='omelette'?2:1);
const evTxt=G=>G.ev?EVENTS[G.ev][1].replace('%',THEMES[G.evT]):'';
function gainFor(G,t,l,p){let g=GAIN[l];if(G.ev=='theme'&&G.evT==t)g*=2;if(G.ev=='lune'&&l==2)g*=1.5;g+=4*p.hens.filter(h=>h=='savante').length;if(p.streak>=2)g+=5;if(p.cafe)g*=2;return Math.round(g*(1-(p.mal||0)/100))}
const prix=G=>Math.min(60,25+G.round*2);
const crNon=(G,k)=>{const o=G.p[1-G.cur];return k=='renard'&&!o.hens.length?'Plus de poule à voler.':k=='pie'&&o.g<4?'Il n\'y a rien à voler.':k=='cle'&&(o.dent||!o.parts)?(o.dent?'Déjà cabossée.':'Pas encore de fusée.'):k=='dindon'&&o.fast||k=='envers'&&o.flip||k=='blaireau'&&o.write||k=='coq'&&o.coq?'Déjà prévu.':''};
const temps=G=>G.q.steal?15:(G.p[G.cur].fast?G.sec/2:G.sec)+(G.q.w?15:0);

/* Malus du joueur de plus haut niveau : 2 % de graines en moins par niveau d'écart sur ses questions, dès 2 niveaux, 20 % au plus */
const malus=d=>d<2?0:Math.min(20,d*2);
/* Coup de pouce au joueur de plus bas niveau */
function handicap(d){if(d<=0)return null;const b={g:Math.min(60,d*8),bec:d>=3?1:0,chien:d>=6,poule:d>=10?'savante':d>=5?'rousse':''};
 b.t=`+${b.g} graines`+(b.bec?', un Coup de bec':'')+(b.poule?`, une ${POULES[b.poule].n.toLowerCase()}`:'')+(b.chien?', un chien de garde':'');return b}

/* ---------- Création ---------- */
function newGame({mode,len,sec,pf}){
 const J=(f,i)=>({id:f.id,name:f.name,eq:f.eq||{},lv:f.lv,xp0:f.xp,g:20,hens:['rousse'],parts:0,dent:false,dog:false,flip:false,fast:false,write:false,coq:false,cafe:false,streak:0,bec:1,swap:1,ok:0,tot:0,
  c:{coq:0,serie:0,vol:0,mini:0,duel:0,cr:0,dbl:0,maxg:0,chien:0},th:{},ms:shuf(Object.keys(MISSIONS)).slice(0,3),md:[],bo:'',mal:0});
 const G={v:2,gid:Math.random().toString(36).slice(2,9),mode,len,sec,round:0,first:rnd(2),cur:0,ev:null,evT:null,deck:[],p:pf.map(J),winner:null,done:0,n:1,qLeft:0,scr:{t:'vs'},ms:0};
 const d=G.p[0].lv-G.p[1].lv;if(d){const lo=G.p[d>0?1:0],b=handicap(Math.abs(d));lo.g+=b.g;lo.bec+=b.bec;if(b.chien)lo.dog=true;if(b.poule)lo.hens.push(b.poule);lo.bo=b.t;G.p[d>0?0:1].mal=malus(Math.abs(d))}
 return G}

/* Qui a la main ? -1 : les deux joueurs */
function owner(G){const s=G.scr;if(['vs','mini','duel','fin'].includes(s.t))return -1;if(s.t=='dog')return 1-G.cur;if(s.t=='q'&&(G.q.ph=='steal'||G.q.ph=='jury'))return 1-G.cur;return G.cur}

/* ---------- Déroulé ---------- */
const go=(G,t,x)=>{G.scr={t,...x};G.n++};
const msg=(G,ic,h,t,b,next,x)=>go(G,'msg',{ic,h,x:t,b,next,...x});
const me_=G=>G.p[G.cur],yo_=G=>G.p[1-G.cur];
function newRound(G){G.round++;G.done=0;G.cur=G.first;G.ev=null;
 if(G.round>1&&G.round%3==0)return duelIntro(G);
 if(G.round%3==2)return miniIntro(G);
 event(G)}
function event(G){if(!G.deck.length)G.deck=shuf(Object.keys(EVENTS));G.ev=G.round==1?null:G.deck.pop();G.evT=pick(Object.keys(THEMES));G.ev?go(G,'ev'):go(G,'turn')}
function themes(G){const a=Object.keys(THEMES),f=a.filter(t=>[0,1,2].every(l=>left(t,l)>0)),n=me_(G).hens.includes('voyante')?4:3,k=shuf(f.length>=n?f:a).slice(0,n);if(G.ev=='theme'&&!k.includes(G.evT))k[0]=G.evT;G.themes=k}
function endTurn(G){const p=me_(G);p.flip=p.fast=p.write=p.coq=p.cafe=false;G.done++;
 if(G.winner!=null&&G.done>=2)return fin(G);
 if(G.done>=2){G.first=1-G.first;return newRound(G)}G.cur=1-G.cur;go(G,'turn')}
function fin(G){G.cur=G.winner;go(G,'fin')}
function ask(G,t,l,mode,x){const p=me_(G);G.q={...getQ(t,l,p.write),mode,ph:'ask',out:[],bad:-1,w:p.write,gain:mode=='turn'?gainFor(G,t,l,p):0,...x};go(G,'q')}
function solve(G,win,m){const q=G.q;q.ph='done';q.win=win;q.m=m;G.n++}
function good(G,i,note){const q=G.q,p=G.p[i],st=q.steal;
 if(!st){p.ok++;p.streak++;p.c.serie=Math.max(p.c.serie,p.streak);if(q.l==2)p.c.coq++;(p.th[q.t]=p.th[q.t]||[0,0])[0]++;p.th[q.t][1]++;p.tot++}else p.c.vol++;
 if(q.mode=='turn'){p.g+=q.gain;if(!st)p.cafe=false}
 if(q.mode=='double'){p.g+=q.bet;p.c.dbl++}
 solve(G,true,(note||pick(BRAVO))+(q.mode=='double'?` +${q.bet} graines de plus`:q.gain?` +${q.gain} graines`:''))}
function wrong(G,k){const q=G.q,p=me_(G);
 if(!q.steal){p.tot++;p.streak=0;(p.th[q.t]=p.th[q.t]||[0,0])[1]++;
  if(q.mode=='turn'&&k!=-2){if(k>=0)q.out.push(k);q.steal=true;q.ph='steal';q.gain=Math.round(GAIN[q.l]/2*(1-(yo_(G).mal||0)/100));G.n++;return}}
 if(k>=0)q.bad=k;let t='';if(q.mode=='double'){const x=Math.min(p.g,q.bet);p.g-=x;t=` −${x} graines`}
 solve(G,false,(k==-1?(q.steal?'Personne n\'ose. La réponse était pourtant là.':'Trop tard ! La poule s\'est endormie.'):k==-2?`Refusé par ${yo_(G).name}. Le jury est intraitable.`:pick(RATE))+t)}
function suite(G){const q=G.q,p=me_(G);G.q=null;
 if(q.mode=='turn'||q.mode=='double'){themes(G);return go(G,'hub')}
 if(q.mode=='build'){if(!q.win)return msg(G,'cle','La pièce a roulé dans le fossé','Montage raté. Les graines sont gardées, et on réessaie au prochain tour.','Tant pis','hub',{snd:'bad'});
  p.g-=G.bill;const x=PIECES[p.parts++];return msg(G,'rocket',x.n+' : posé !',x.t+(p.parts==5?' La fusée est complète : décollage possible dès maintenant !':''),'Admirer','hub',{snd:'win'})}
 G.cd.n++;if(q.win)G.cd.ok++;if(G.cd.ok>=2)return launched(G);if(G.cd.ok+3-G.cd.n>=2)return cdNext(G);
 msg(G,'fusee','Pschiiit…','La fusée a fait trois mètres et un petit bruit gênant. Nouvel essai au prochain tour.','Retour au poulailler','hub',{snd:'bad'})}
const cdNext=G=>ask(G,freshT(G.cd.n),G.cd.n,'launch',{title:`Compte à rebours : ${3-G.cd.n}`});
function launched(G){const w=G.cur,o=yo_(G);
 if(G.winner==null&&G.done==0&&o.parts==5){G.winner=w;return msg(G,'fusee',me_(G).name+' décolle !',`Mais la fusée de ${o.name} est prête aussi. Dernière chance : un décollage à ce tour, et la partie se joue au duel !`,'Suspense','fin',{snd:'win'})}
 if(G.winner!=null&&G.winner!=w){G.fd=true;return duelIntro(G)}
 G.winner=w;fin(G)}

/* ---------- Crasses et chien de garde ---------- */
function crasse(G,k){const p=me_(G),o=yo_(G);p.g-=crCost(G,k);p.c.cr++;G.nasty=true;
 const nj=o.hens.filter(x=>x=='ninja').length;
 if(nj&&Math.random()<nj*NINJA)return msg(G,'h:ninja','Hi-yaaa !',`Une poule ninja de ${o.name} esquive la crasse sans même se retourner.`,'Impressionnant','hub',{snd:'cluck'});
 if(o.dog){const g=pick(Object.keys(CHIENS));return go(G,'dog',{k,g,seed:rnd(1e9)})}
 frappe(G,k)}
function frappe(G,k,pre){const p=me_(G),o=yo_(G),n=o.name;let t;
 if(k=='renard'){const x=o.hens.length?o.hens.splice(rnd(o.hens.length),1)[0]:null;t=x?`Jean-Renard repart bras dessus, bras dessous avec une ${POULES[x].n.toLowerCase()}.`:'Jean-Renard repart bredouille.'}
 if(k=='pie'){const x=Math.min(60,Math.round(o.g*.25));o.g-=x;p.g+=x;t=`La pie rapporte ${x} graines et un bouton de manteau.`}
 if(k=='dindon'){o.fast=true;t=`DJ Glouglou s'installe chez ${n}. Chrono divisé par deux au prochain tour.`}
 if(k=='envers'){o.flip=true;t=`Tout est sens dessus dessous chez ${n} jusqu'à la fin de son prochain tour.`}
 if(k=='coq'){o.coq=true;t=`Élu à 100 % des voix, le coq dictateur interdit les questions faciles à ${n} pour sa prochaine question.`}
 if(k=='blaireau'){o.write=true;t=`Le blaireau a mangé tous les boutons. Au prochain tour, ${n} devra écrire ses réponses.`}
 if(k=='cle'){o.dent=true;t=`Un boulon a disparu. La fusée de ${n} penche avec dignité.`}
 msg(G,k,pre||CRASSES[k].n,t,'Ni vu ni connu','hub',{snd:'bad'})}

/* ---------- Mini-jeux et duels ---------- */
function miniIntro(G){const g=G.mb&&G.mb.length?G.mb:shuf(MINIS);G.mb=g;const k=g.pop();go(G,'mini',{ph:'intro',g:k,seed:rnd(1e9),sc:[null,null],ok:[false,false],who:G.first})}
function miniFin(G){const s=G.scr,[a,b]=s.sc,tie=a==b,w=a>b?0:1,g=prix(G),r=[0,0];
 if(tie)r[0]=r[1]=Math.round(g*.7);else{r[w]=g;r[1-w]=Math.round(g*.35);G.p[w].c.mini++}
 G.p.forEach((p,i)=>p.g+=r[i]);s.ph='res';s.w=tie?-1:w;s.r=r;G.n++}
function duelIntro(G){G.d={pts:[0,0],k:0,s:rnd(1e6)};go(G,'duel',{ph:'intro',ok:[false,false]})}
function duelQ(G){const d=G.d,l=d.k%2;d.k++;d.q=getQ(freshT(l),l);d.a=[null,null];d.w=null;G.scr={t:'duel',ph:'play'};G.n++}
function duelFin(G,w){const d=G.d;d.w=w;if(w>=0)d.pts[w]++;G.scr.ph='res';G.n++}
function duelNext(G){const d=G.d,tie=d.pts[0]==d.pts[1],m=d.pts[0]>d.pts[1]?0:1;
 if(Math.max(...d.pts)<2&&(d.k<5||(G.fd&&tie)))return duelQ(G);
 G.d=null;if(G.fd){G.winner=m;return fin(G)}
 const g=prix(G);if(tie)G.p.forEach(p=>p.g+=Math.round(g/2));else{G.p[m].g+=g;G.p[m].c.duel++}
 msg(G,'h:coq',tie?'Match nul':G.p[m].name+' gagne le duel !',tie?`Chacun repart avec ${Math.round(g/2)} graines et sa fierté.`:`${g} graines tombent dans son panier.`,'Au suivant','event',{snd:'win'})}
function duelRep(G,i,v){const d=G.d,s=G.scr;if(s.ph!='play'||v.k!==d.k||d.a[i])return false;
 d.a[i]={ok:v.r>=0&&d.q.ans[v.r]==d.q.good,ms:Math.max(0,+v.ms||0),r:v.r};
 const [a,b]=d.a;
 if(G.mode=='local'){if(d.a[i].ok)duelFin(G,i);else if(a&&b)duelFin(G,-1);else G.n++;return true}
 // À distance : on compare les temps mesurés sur chaque téléphone, une fois les deux réponses connues
 if(a&&b)duelFin(G,a.ok&&b.ok?(a.ms<=b.ms?0:1):a.ok?0:b.ok?1:-1);return true}

function loto(G){const p=me_(G);G.loto=true;const r=pick(['rien','rien','dix','dix','trente','trente','poule','joker','soixante']);let t;
 if(r=='rien')t='Perdu. Le lot de consolation est une pierre.';if(r=='dix'){p.g+=10;t='Dix graines. Presque remboursé.'}if(r=='trente'){p.g+=30;t='Trente graines ! La foule caquette.'}if(r=='soixante'){p.g+=60;t='Jackpot ! Soixante graines !'}
 if(r=='joker'){p.bec++;t='Un Coup de bec gratuit.'}if(r=='poule'){if(p.hens.length<MAXP){p.hens.push('rousse');t='Une poule rousse ! Elle a déjà défait sa valise.'}else{p.g+=30;t='Une poule… mais c\'est complet. Elle paie 30 graines pour l\'excuse.'}}
 msg(G,'loto','Et le résultat est…',t,'Merci le hasard','hub',{snd:r=='rien'?'bad':'win'})}

/* ---------- Actions ---------- */
const ACT={
 start:G=>G.scr.t=='vs'&&(newRound(G),1),
 ok(G){const s=G.scr;
  if(s.t=='ev'){const [a,b]=G.p,rich=a.g>=b.g?a:b,poor=rich==a?b:a;
   if(G.ev=='pizza'){a.g+=15;b.g+=15}if(G.ev=='impots'&&a.g!=b.g){const x=Math.round(rich.g*.15);rich.g-=x;poor.g+=x}if(G.ev=='ver')poor.g+=25;go(G,'turn');return 1}
  if(s.t=='turn'){const p=me_(G);p.g+=income(G,p);G.qLeft=2;G.nasty=G.built=G.loto=G.dbl=false;themes(G);go(G,'hub');return 1}
  if(s.t=='msg'){s.next=='event'?event(G):s.next=='fin'?endTurn(G):go(G,'hub');return 1}},
 ask(G,i,v){const p=me_(G);if(G.scr.t!='hub'||G.qLeft<1||!G.themes.includes(v.t)||![0,1,2].includes(v.l))return;G.qLeft--;const l=p.coq?2:v.l;p.coq=false;ask(G,v.t,l,'turn');return 1},
 rep(G,i,v){const q=G.q;if(G.scr.t!='q'||!['ask','steal'].includes(q.ph)||q.out.includes(v)||(q.w&&q.ph=='ask'))return;v>=0&&q.ans[v]==q.good?good(G,i):wrong(G,v>=0&&v<6?v:-1);return 1},
 txt(G,i,v){const q=G.q;v=String(v||'').trim().slice(0,60);if(G.scr.t!='q'||q.ph!='ask'||!q.w)return;if(!v)wrong(G,-1);else if(sansFaute(v,q.good))good(G,i);else{q.jury=v;q.ph='jury';G.n++}return 1},
 juge(G,i,v){if(G.scr.t!='q'||G.q.ph!='jury')return;v?good(G,G.cur,`Validé par ${yo_(G).name}, quelle élégance !`):wrong(G,-2);return 1},
 bec(G){const q=G.q,p=me_(G);if(G.scr.t!='q'||q.ph!='ask'||!p.bec||q.out.length||q.hint)return;p.bec--;
  if(q.w){const g=q.good.replace(/^(les? |la |l'|une? |des |du |de la |de l'|d')/i,'');q.hint=`commence par « ${g[0].toUpperCase()} », ${g.length} caractères`}else q.out=shuf(q.ans.map((_,k)=>k).filter(k=>q.ans[k]!=q.good)).slice(0,3);return 1},
 swap(G){const q=G.q,p=me_(G);if(G.scr.t!='q'||q.ph!='ask'||!p.swap)return;p.swap--;Object.assign(q,getQ(q.t,q.l,q.w),{out:[],hint:null});G.n++;return 1},
 suite:G=>G.scr.t=='q'&&G.q.ph=='done'&&(suite(G),1),
 double(G){const q=G.q;if(G.scr.t!='q'||q.ph!='done'||!q.win||q.steal||q.mode!='turn'||G.dbl)return;G.dbl=true;ask(G,freshT(q.l),q.l,'double',{bet:q.gain,title:'Quitte ou double'});return 1},
 hen(G,i,k){const p=me_(G);if(G.scr.t!='hub'||!POULES[k]||p.g<henCost(G,k)||p.hens.length>=MAXP)return;p.g-=henCost(G,k);p.hens.push(k);return 1},
 bonus(G,i,k){const p=me_(G),o=BONUS[k];if(G.scr.t!='hub'||!o||p.g<o.c||(k=='chien'&&p.dog)||(k=='cafe'&&(p.cafe||!G.qLeft))||(k=='loto'&&G.loto))return;p.g-=o.c;
  if(k=='bec'||k=='swap')p[k]++;if(k=='chien')p.dog=true;if(k=='cafe')p.cafe=true;if(k=='loto')loto(G);return 1},
 cr(G,i,k){if(G.scr.t!='hub'||!CRASSES[k]||G.nasty||G.ev=='gentil'||me_(G).g<crCost(G,k)||crNon(G,k))return;crasse(G,k);return 1},
 dog(G,i,v){const s=G.scr,o=yo_(G);if(s.t!='dog')return;o.dog=false;if(v>=CHIENS[s.g]){o.c.chien++;msg(G,'chien','Ouaf !',`Le chien de ${o.name} a tout fait capoter. Il part maintenant en RTT, la tête haute.`,'Zut','hub',{snd:'cluck'})}else frappe(G,s.k,'Le chien dormait');return 1},
 repare(G){const p=me_(G);if(G.scr.t!='hub'||!p.dent||p.g<REPARE)return;p.g-=REPARE;p.dent=false;return 1},
 build(G){const p=me_(G);if(G.scr.t!='hub'||p.dent||G.built||p.parts>4||p.g<partCost(G))return;G.built=true;G.bill=partCost(G);ask(G,freshT(1),1,'build',{title:'Épreuve de montage'});return 1},
 launch(G){const p=me_(G);if(G.scr.t!='hub'||p.dent||G.built||p.parts<5)return;G.built=true;G.cd={n:0,ok:0};cdNext(G);return 1},
 fin:G=>G.scr.t=='hub'&&(endTurn(G),1),
 pret(G,i){const s=G.scr;if(s.ph!='intro'||s.ok[i])return;s.ok[i]=true;if(G.mode=='local'||(s.ok[0]&&s.ok[1])){s.t=='duel'?duelQ(G):(s.ph='play',G.n++)}else G.n++;return 1},
 mini(G,i,v){const s=G.scr;if(s.t!='mini'||s.ph!='play'||s.sc[i]!=null)return;s.sc[i]=Math.round(+v)||0;if(s.sc[1-i]!=null)miniFin(G);else{s.who=1-i;if(G.mode=='local')s.ph='passe';G.n++}return 1},
 passe:G=>G.scr.t=='mini'&&G.scr.ph=='passe'&&(G.scr.ph='play',G.n++,1),
 minis:G=>G.scr.t=='mini'&&G.scr.ph=='res'&&(event(G),1),
 da:(G,i,v)=>G.scr.t=='duel'&&duelRep(G,i,v),
 dnext:G=>G.scr.t=='duel'&&G.scr.ph=='res'&&(duelNext(G),1)};

/* i : joueur qui agit. Renvoie true si l'état a changé. */
function act(G,i,a,v){if(!Object.hasOwn(ACT,a)||(i!==0&&i!==1))return false;const o=owner(G);if(o>=0&&o!=i)return false;
 if(!ACT[a](G,i,v))return false;
 G.toast=null;G.p.forEach((p,j)=>{p.c.maxg=Math.max(p.c.maxg,p.g);
  for(const m of p.ms)if(!p.md.includes(m)&&MISSIONS[m].v(p)>=MISSIONS[m].o){p.md.push(m);p.g+=PRIMEMISSION;G.toast={i:j,t:`Mission accomplie : ${MISSIONS[m].t.toLowerCase()} (+${PRIMEMISSION} graines)`,n:G.gid+j+m}}});
 return true}

/* Partie sauvegardée par la première version du jeu */
function convertir(S,ids){const st=S.stage;if(st=='end'||S.over)return null;
 const N=newGame({mode:'local',len:S.len,sec:S.sec,pf:S.p.map((p,i)=>({id:ids[i].id,name:p.name,lv:1,xp:ids[i].xp,eq:{}}))});
 const G={...N,round:S.round||1,first:S.first,cur:S.cur,ev:S.ev,evT:S.evT||'geo',deck:S.deck||[],done:S.done||0,winner:S.winner??null,ms:S.ms||0,qLeft:S.qLeft||0,nasty:!!S.nasty,built:!!S.built,loto:!!S.loto,themes:S.themes};
 G.p=N.p.map((n,i)=>{const o=S.p[i];return{...n,...Object.fromEntries(['g','hens','parts','dent','dog','flip','fast','write','coq','cafe','streak','bec','swap','ok','tot'].map(k=>[k,o[k]??n[k]])),c:{...n.c,cr:o.cr||0}}});
 if(st=='hub'&&G.themes)go(G,'hub');else if(st=='event'&&G.ev)go(G,'ev');else if(st=='duel')duelIntro(G);else if(st=='final'){G.fd=true;duelIntro(G)}else if(st=='duelok')event(G);else go(G,'turn');return G}
