/* Tutos : chaque élément du jeu est expliqué la première fois que le joueur le rencontre, quel que soit le format.
   Ce qui a été vu est retenu par profil, sur ce téléphone (cfg.tu). Rien ne passe par le réseau : les autres ne sont jamais bloqués.
   Pendant une bulle, le chrono et le temps de la question s'arrêtent, et les bots attendent si on joue seul. */
let TUTO=!window.SANS_TUTO; // les tests automatiques le coupent
const TU={k:'',ids:[],t:0,visite:'',raf:0};
/* Un profil qui a déjà terminé une partie connaît le jeu : rien à expliquer, sauf s'il l'a demandé */
if(!cfg.tu||typeof cfg.tu!='object'||Array.isArray(cfg.tu))cfg.tu={};
const tuVu=(id,k)=>{const v=cfg.tu[id];return v===1||(v?!!v[k]:!!(P[id]&&P[id].n))};
const BUTT={fusee:['fusee','La fusée','Monte ses 5 pièces, puis décolle.'],poules:['h:rousse','Le poulailler','Remplis-le avec toutes les espèces, puis achète ta victoire.'],filou:['plume','Le Parrain','Joue des crasses variées : chaque type réussi donne une plume. Réunis-les toutes.']};
/* L'ordre compte : la première bulle possible est montrée, une seule par passage sur un écran.
   si : quand la montrer ; vers : l'élément éclairé ; i : dessin ; h, t : titre et texte */
const TUTOS={
 but:{si:s=>s.t=='vs',i:()=>'coupe',h:()=>format(G).vic.length>1?`${format(G).vic.length} façons de gagner`:'Ton but : la Lune',
  t:()=>format(G).vic.length>1?format(G).vic.map(w=>`<span class="tl">${ic(BUTT[w][0])}<span><b>${BUTT[w][1]}.</b> ${BUTT[w][2]}</span></span>`).join('')+'<b>La première réussie gagne la partie.</b>'
   :`Monte les ${PIECES.length} pièces de ta fusée, puis décolle. ${format(G).parts?`${posees0(format(G),G.p.length)} pièces sont déjà posées. `:''}<b>Le premier qui décolle gagne.</b>`},
 oeufs:{si:()=>recolte()&&!main()&&!!$('#oeufs')&&!$('#ov.on'),vers:'#oeufs',i:()=>'h:rousse',h:()=>'Ramasse des œufs en attendant',t:()=>`Pendant le tour des autres, touche un œuf puis « Boîte ». Une boîte pleine rapporte des graines, et chaque boîte vaut le double de la précédente. <b>Taches vertes ou fêlure : à la poubelle</b>, sinon tu perds la boîte.`},
 tour:{si:s=>s.t=='hub'&&main()&&!sub&&G.qLeft,vers:'[data-v=choix]',i:()=>'quiz',h:()=>'Commence par répondre',t:()=>'Les bonnes réponses rapportent des graines. Les graines paient tout le reste : fusée, poules et crasses.'},
 niveau:{si:s=>s.t=='hub'&&main()&&sub=='choix',vers:'.lv',i:()=>'quiz',h:()=>'Thème, puis niveau',t:()=>`Choisis un thème en haut, puis touche un niveau. Plus c'est dur, plus ça rapporte. Tu auras ${esc(G.sec)} secondes. En cas d'erreur, un adversaire peut chiper la moitié.`},
 jokers:{si:s=>s.t=='q'&&main()&&G.q.ph=='ask'&&!G.q.w&&!!$('.jk'),vers:'.jk',i:()=>'quiz',h:()=>'Deux jokers pour t\'aider',t:()=>`<b>Coup de bec</b> retire trois mauvaises réponses. <b>Tata Gisèle</b> change la question. Le temps est arrêté pendant que tu lis.`},
 chiper:{si:s=>s.t=='q'&&main()&&G.q.ph=='steal',i:()=>'pie',h:()=>`Erreur de ${esc(G.p[G.cur].name)} !`,t:()=>'Trouve la bonne réponse et tu gagnes la moitié des graines. Si tu rates, tu ne perds rien.'},
 decollage:{si:(s,p)=>s.t=='hub'&&main()&&!sub&&p.parts>=5&&!p.dent&&!G.pose,vers:'[data-v=fusee]',i:()=>'fusee',h:()=>'Ta fusée est complète !',t:()=>'Touche « Décollage ! » : trois questions, deux bonnes réponses, et <b>tu gagnes la partie</b>. Le premier essai du tour est gratuit, les suivants coûtent cher.'},
 piece:{si:(s,p)=>s.t=='hub'&&main()&&!sub&&p.tot>0&&p.parts<5&&!p.dent&&p.g>=partCost(G)&&!G.built,vers:'[data-v=fusee]',i:()=>'fusee',h:()=>'Tu peux payer une pièce',t:()=>`Elle coûte ${partCost(G)} graines. Il faut aussi réussir une question. Si tu rates, tu perds la moitié du prix. Tu peux réessayer dans le même tour, mais <b>le prix double à chaque essai</b>.`},
 chrono:{si:(s,p)=>s.t=='hub'&&main()&&!sub&&!!format(G).tour&&p.tot>0,vers:'.chr',i:()=>'quiz',h:()=>`${format(G).tour} secondes par tour`,t:()=>'Ce compteur tourne quand tu choisis, et s\'arrête pendant les questions. À zéro, ton tour est fini.'},
 poules:{si:s=>s.t=='hub'&&main()&&(sub=='shop'||(!sub&&G.round>1)),vers:()=>sub?'.it[data-g=hen]':'[data-v=shop]',i:()=>'h:rousse',h:()=>'Des poules qui rapportent',t:()=>'Chaque poule achetée pond des graines à chacun de tes tours, et certaines ont un pouvoir en plus. <b>Plus tu en achètes, plus elles coûtent cher.</b>'},
 poulailler:{si:s=>s.t=='hub'&&main()&&sub=='shop'&&eleveur(),i:()=>'h:doree',h:()=>'Gagner avec les poules',t:()=>`Remplis tes ${places(G)} places, avec au moins une poule de chacune des ${nbe()} espèces. Le bouton « Acheter ma victoire » apparaît alors : ${prixV(G)} graines, et c'est gagné.`},
 missions:{si:s=>s.t=='hub'&&main()&&!sub&&G.round>1,vers:'[data-v=missions]',i:()=>'mission',h:()=>'Tes trois missions',t:()=>'Chaque mission réussie te donne un bonus tout de suite, comme une pièce à moitié prix. Regarde-les avant de dépenser.'},
 crasses:{si:s=>s.t=='hub'&&main()&&G.ev!='gentil'&&(sub=='crasses'||(!sub&&G.round>1)),vers:()=>sub?'.it[data-g=cr]':'[data-v=crasses]',i:()=>'renard',h:()=>'Ralentir les autres',t:()=>'Une crasse coûte des graines et gêne un adversaire. Ils peuvent t\'en faire aussi : un <b>chien de garde</b>, en boutique, peut les bloquer.'},
 parrain:{si:s=>s.t=='hub'&&main()&&sub=='crasses'&&parrain(),i:()=>'plume',h:()=>'Gagner avec les crasses',t:()=>`Chaque type de crasse réussi donne une plume, une seule fois. Varie les coups : avec ${plumes(G)} plumes, tu gagnes.`}};

/* Les profils concernés : celui qui tient le téléphone, ou tous les humains à l'écran de départ d'un téléphone partagé */
function tuQui(){if(loc()&&G.scr.t=='vs')return G.p.filter(p=>!p.bot);const p=G.p[loc()?vuPar():moi()];return p&&!p.bot?[p]:[]}
/* « but » dépend des victoires du format : une nouvelle victoire le fait revenir */
const tuCle=k=>k=='but'?format(G).vic.map(w=>'but-'+w):[k];
function tutoVoir(){if(!TUTO||!G||G.scr.t=='fin'){if(TU.k)tutoFerme();return}
 if(TU.k)return tutoPlace();
 const s=G.scr,L=tuQui(),visite=[G.gid,G.n,s.t,sub||'',main()].join();if(!L.length||visite==TU.visite)return;
 const k=Object.keys(TUTOS).find(k=>L.some(p=>tuCle(k).some(c=>!tuVu(p.id,c)))&&TUTOS[k].si(s,L[0]));if(!k)return;
 const o=TUTOS[k];TU.k=k;TU.ids=L.map(p=>p.id);TU.t=Date.now();TU.visite=visite;
 const e=$('#tuto');e.innerHTML=`<i class="trou"></i><div class="bulle" role="dialog" aria-modal="true" aria-labelledby="tuH"><div class="row"><span class="td">${ic(o.i())}</span><h2 id="tuH">${o.h()}</h2></div><div class="tt">${o.t()}</div><button class="btn" data-a="tutook">Compris</button><button class="lienb" data-a="tutonon">Passer les explications</button></div>`;
 e.className='on';tutoPlace();e.querySelector('.btn').focus({preventScroll:true})}
/* Éclaire l'élément dont on parle et met la bulle du côté libre */
function tutoPlace(){const e=$('#tuto'),o=TUTOS[TU.k],v=typeof o.vers=='function'?o.vers():o.vers,b=e.querySelector('.bulle'),t=e.querySelector('.trou'),x=v&&document.querySelector(v),A=$('#app').getBoundingClientRect();
 const r=x&&x.getBoundingClientRect();if(!r||!r.width||r.top>A.bottom-20){t.className='trou non';b.style.cssText='top:50%;transform:translateY(-50%)';return}
 const top=Math.max(4,r.top-A.top-6),bas=Math.min(A.height-4,r.bottom-A.top+6);t.className='trou';t.style.cssText=`left:${r.left-A.left-6}px;top:${top}px;width:${r.width+12}px;height:${bas-top}px`;
 const h=b.offsetHeight,sous=A.height-bas-h-14,sur=top-h-14;b.style.cssText=sur>=0&&sur>=sous?`top:${top-h-12}px`:sous>=0?`top:${bas+12}px`:sur>sous?'top:8px':'bottom:8px'}
function tutoFerme(){const d=Date.now()-TU.t;TU.k='';const e=$('#tuto');e.className='';e.innerHTML='';
 if(T.t0&&T.k)T.lu=1,T.t0+=Math.min(d,Date.now()-T.t0);if(G){gele();if(G.mode=='solo')faireJouer()}}
const tutoOuvert=()=>!!TU.k;
Object.assign(A,{
 tutook(){if(!TU.k)return;for(const id of TU.ids){const v=cfg.tu[id];if(v!==1&&(v||!(P[id]&&P[id].n)))cfg.tu[id]={...v,...Object.fromEntries(tuCle(TU.k).map(c=>[c,1]))}}sauverC();snd('tap');tutoFerme()},
 tutonon(){if(!TU.k)return;for(const id of TU.ids)cfg.tu[id]=1;sauverC();tutoFerme();bulle('Explications coupées. Tu peux les revoir depuis les règles.')},
 tutorevoir(){const p=P[cfg.me];if(!p)return;cfg.tu[p.id]={};sauverC();bulle('C\'est noté : les explications reviendront pendant ta prochaine partie.')}});
addEventListener('resize',()=>{if(TU.k)tutoPlace()});
