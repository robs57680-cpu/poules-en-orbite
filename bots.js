/* Les adversaires joués par le jeu. Un bot choisit ses actions avec les mêmes règles que tout le monde ;
   seules changent sa culture générale, son adresse, sa vitesse et sa stratégie. */
const BOTS=[
 {n:'Bot facile',noms:['Cocotte','Plumeau','Biscotte','Pioupiou','Nugget'],p:[.78,.55,.34],ms:[5000,10500],mini:.68,chien:.7,x:.4,eq:{h:'paille'}},
 {n:'Bot moyen',noms:['Bernadette','Gonzague','Gertrude','Marcel','Huguette'],p:[.88,.71,.5],ms:[3500,8000],mini:.86,chien:.9,x:.7,eq:{h:'viking',d:'automne',f:'pasteque'}},
 {n:'Bot difficile',noms:['Dr Ergot','Einsteck','Mme Plumeau','Général Coq','Pythagoque'],p:[.96,.86,.68],ms:[2300,5200],mini:1,chien:1.06,x:1,eq:{h:'cosmo',d:'galaxie',f:'or',r:'dore'}}];
/* Scores typiques d'un très bon joueur, par mini-jeu */
const FORT={taupe:19,oeufs:31,saut:14,pile:84,intruse:13,course:62,reflexe:2250,memoire:20,tri:18,compte:10,file:22,jet:130,tour:50,lame:140};
/* Même chose pour le défi éclair du chien, en facile, moyen et difficile */
const FORTX={taupe:[9,12,14],oeufs:[12,17,19],saut:[5,6,7],pile:[42,44,46],intruse:[6,6,6],course:[34,37,40],reflexe:[690,690,690],memoire:[9,10,11],tri:[9,10,11],compte:[5,5,5],file:[12,13,13],jet:[55,55,52],tour:[28,27,26],lame:[38,36,36]};
/* Scores qu'un humain ne dépasse guère : [mini-jeu, défi] */
const PLAFOND={saut:[16,7],pile:[97,58],reflexe:[2330,775]};
const scoreBot=(G,s,i)=>{const B=BOTS[G.p[i].bot-1],x=s.t=='dog';return Math.round(Math.min((PLAFOND[s.g]||[1e9,1e9])[+x],x?FORTX[s.g][s.d||0]*B.chien*entre(.82,1.15):FORT[s.g]*B.mini*entre(.78,1.08)))};
const profilBot=(k,rang,lv)=>({id:'bot'+k+'x'+rang,name:BOTS[k].noms[rang%5],eq:BOTS[k].eq,xp:0,lv,bot:k+1});
const entre=(a,b)=>a+Math.random()*(b-a);
const reussite=(G,i)=>{const p=G.p[i],B=BOTS[p.bot-1],q=G.q;let x=B.p[q.l];if(q.ph=='steal')x=x*.8+.05;if(q.out.length||q.hint)x+=(1-x)*.45;if(p.fast)x*=.85;if(p.hd=='sablier')x*=.85;if(q.ph=='ask'&&q.w)x*=.85;return Math.random()<x};
/* Distance entre deux mots, pour que le bot juge une faute d'orthographe */
function fautes(a,b){a=mots(a).join('');b=mots(b).join('');let r=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(r[j]+1,n[j-1]+1,r[j-1]+(a[i-1]!=b[j-1]));r=n}return r[b.length]}

const botNiveau=(G,p,t)=>{const N=p.bot-1,B=BOTS[N];return N==2?[0,1,2].sort((a,b)=>gainFor(G,t,b,p)*B.p[b]-gainFor(G,t,a,p)*B.p[a])[0]:N?pick([0,1,1,2]):pick([0,0,1,1,2])};
const botQuestion=(G,p)=>{const t=[...G.themes].sort((a,b)=>gainFor(G,b,1,p)-gainFor(G,a,1,p))[0];return['ask',{t,l:botNiveau(G,p,t)}]};
/* Retenter un montage dans le même tour, au prix doublé ? Oui s'il reste assez de graines, si un adversaire est sur le point de gagner,
   s'il ne manque qu'une pièce, ou à la dernière manche du Blitz. INSISTE : part de ses graines que le bot accepte d'y mettre. */
const INSISTE=[.35,.6,.8];
const insiste=(G,p,i,c)=>c<=p.g*INSISTE[p.bot-1]||p.bot>1&&(p.parts==4||manches(G)&&G.round>=manches(G)||actifs(G).some(x=>x!=i&&(G.p[x].parts>=4||complet(G,G.p[x]))));
/* Blitz : à quel point chaque niveau de bot pense à dévisser un boulon quand il peut se le payer */
const BOULON=[0,.2,.3];
/* Choix pendant son tour : une action à la fois */
function botTour(G,i){const p=G.p[i],N=p.bot-1,B=BOTS[N],h=G.p.length,tot=G.round;
  if(G.qLeft){if(N&&!p.cafe&&p.g>70&&Math.random()<.25*N)return['bonus','cafe'];
  return botQuestion(G,p)}
 if(complet(G,p)&&p.g>=prixV(G))return['victoire'];
 if(p.dent&&p.g>=repCost(G)&&(!G.built||insiste(G,p,i,repCost(G))))return['repare'];
 // Un poulailler complet en face : à deux, le renard ordinaire suffit ; à plusieurs, mieux vaut celui qui vise
 if(G.ev!='gentil'){const c=actifs(G).find(x=>x!=i&&complet(G,G.p[x])&&!crBloc(G,'goupil',x)),k=c==null?null:(actifs(G).length>2?['goupil','renard']:['renard','goupil']).find(k=>p.g>=crCost(G,k)&&!crNon(G,k,c));
  if(k&&Math.random()<[.5,.85,1][N])return['cr',{k,c}]}
 // La pie vise celui qui économise pour acheter sa victoire ; sinon, le bot ne connaît que ce qui est affiché
 if(N&&G.ev!='gentil'){const vaut=x=>G.p[x].dog&&!p.gv?0:.25*(complet(G,G.p[x])?G.p[x].g:Math.min(G.p[x].g,SECRET+20)),c=actifs(G).filter(x=>x!=i&&!crBloc(G,'pie',x)).sort((a,b)=>vaut(b)-vaut(a))[0];
  if(c!=null&&p.g>=crCost(G,'pie')&&vaut(c)>crCost(G,'pie')*(complet(G,G.p[c])?.7:1.1)&&Math.random()<[0,.5,.8][N])return['cr',{k:'pie',c}]}
 // Blitz : dévisser le boulon d'un rival avant de monter sa propre pièce, sauf si l'on peut décoller
 if(G.len==BLITZ&&G.ev!='gentil'&&p.parts<5&&p.g>=crCost(G,'cle')&&Math.random()<BOULON[N]/(h-1)){const c=actifs(G).filter(x=>x!=i&&!crNon(G,'cle',x)).sort((a,b)=>Math.min(SECRET,G.p[b].g)-Math.min(SECRET,G.p[a].g))[0];
  if(c!=null)return['cr',{k:'cle',c}]}
 if(p.voie=='filou'&&p.parts<5){const x=botFilou(G,p,i);if(x)return x}else if(p.voie=='poules'&&p.parts<5){const x=botPoules(G,p);if(x)return x}else if(!p.dent){if(p.parts==5){if(!G.pose&&p.g>=decCost(G)&&(!G.lt||N||Math.random()<.5))return['launch']}else if(p.g>=partCost(G)&&(!G.built||p.bm||insiste(G,p,i,partCost(G))))return['build']}
 const reste=p.g-(N?0:10);
 if(p.voie!='poules'&&tot<=(h>3?3:4)+G.len%BLITZ&&(G.ach||0)<2&&p.hens.length<[4,5,6][N]&&Math.random()<[.6,.75,.9][N]){const L=N==2?['doree','disco','savante','rousse']:N?['disco','banquiere','savante','ninja','rousse']:['disco','ninja','rousse'],k=L.find(k=>format(G).hens.includes(k)&&reste>=henCost(G,k));if(k)return['hen',k]}
 if(N&&p.dog<N&&p.g>60+bonCost(p,'chien')&&Math.random()<.3*N)return['bonus','chien'];
 if(!G.cn&&p.voie!='filou'&&G.ev!='gentil'&&Math.random()<[.15,.35,.5][N]){const V=actifs(G).filter(x=>x!=i),c=N==2?V.sort((a,b)=>Math.min(2,G.p[b].parts)*60+G.p[b].g-Math.min(2,G.p[a].parts)*60-G.p[a].g)[0]:pick(V),K=Object.keys(CRASSES).filter(k=>p.g>=crCost(G,k)*(k=='goupil'?2:1)&&!crNon(G,k,c));
  if(K.length)return['cr',{k:N==2&&K.includes('cle')?'cle':pick(K),c}]}
 return['fin']}

/* Bot parrain : quelques poules pour les graines, puis une plume après l'autre, en commençant par les plus chères */
function botFilou(G,p,i){const N=p.bot-1;
 if(G.round<=3+G.len%BLITZ&&(G.ach||0)<2&&p.hens.length<[3,4,5][N]){const k=(N?['doree','disco','savante','rousse']:['disco','rousse']).find(k=>p.g>=henCost(G,k));if(k)return['hen',k]}
 if(G.ev=='gentil')return null;
 const V=actifs(G).filter(x=>x!=i).sort((a,b)=>(G.p[a].dog&&!p.gv)-(G.p[b].dog&&!p.gv)||avance(G,b)-avance(G,a)),vise=k=>V.find(c=>!crNon(G,k,c));
 const K=Object.keys(CRASSES).filter(k=>neuve(G,p,k)&&vise(k)!=null).sort((a,b)=>crCost(G,a)-crCost(G,b)).slice(0,plumes(G)-p.pl.length).filter(k=>p.g>=crCost(G,k));
 return K.length&&(G.cn||0)<[1,2,9][N]?['cr',{k:K.at(-1),c:vise(K.at(-1))}]:null}

/* Bot éleveur : vise le poulailler complet plutôt que la fusée */
function botPoules(G,p){const L=places(G)-p.hens.length,M=format(G).hens.filter(k=>!p.hens.includes(k)).sort((a,b)=>POULES[b].c-POULES[a].c);
 // Complet : deux chiens au plus pour protéger poules et économies, puis tout pour la victoire
 if(complet(G,p))return p.dog<N&&p.g>=bonCost(p,'chien')?['bonus','chien']:['fin'];
 const C=L>M.length?[...M,...(G.round<6?['disco']:[]),'rousse']:M,k=C.find(k=>p.g>=henCost(G,k));if(!k)return null;
 if(L<=1&&!p.dog){if(p.g<henCost(G,k)+BONUS.chien.c)return null;return['bonus','chien']}
 return['hen',k]}

/* Ce que les bots ont à faire maintenant : liste de {cle, i, a, v, d}, d étant le délai en millisecondes */
function botsPlan(G,tour){const s=G.scr,o=owner(G),L=[],bot=i=>G.p[i]&&!G.p[i].out&&G.p[i].bot;
 if(o>=0&&bot(o)){const B=BOTS[bot(o)-1],q=G.q;let a,v=null,d=entre(1100,2000);
  if(s.t=='ev'){a='ok';d=3200}else if(s.t=='turn'){a='ok';d=1300}else if(s.t=='msg'){a='ok';d=3600}
  else if(s.t=='cadeau'){a='cadeau';v=s.L.find(k=>COLIS[k].w==G.p[o].voie)||s.L[0];d=1800}
  else if(s.t=='hub')[a,v=null]=botTour(G,o);
  else if(s.t=='choix')[a,v]=botQuestion(G,G.p[o]);
  else if(s.t=='q'){
   if(q.ph=='done'){const N=bot(o)-1;d=2600;a=q.win&&!q.steal&&q.mode=='turn'&&!G.dbl&&N&&Math.random()<(B.p[q.l]>.6?[0,.5,.85][N]:.1)?'double':'suite'}
   else if(q.ph=='jury'){a='juge';v=fautes(q.jury,q.good)<=(q.good.length>8?2:1);d=2500}
   // Joker : gardé en priorité pour les questions qui font gagner
   else if(q.ph=='ask'&&bot(o)>1&&G.p[o].bec&&!q.out.length&&!q.hint&&(q.mode!='turn'||(G.p[o].bec>1&&q.l))&&Math.random()<[0,.6,.95][bot(o)-1]){a='bec';d=entre(1200,2200)}
   else{const ok=reussite(G,o);d=Math.min(entre(...B.ms),temps(G)*700);
    if(q.ph=='ask'&&q.w){a='txt';v=ok?q.good:''}else{a='rep';const F=q.ans.map((_,k)=>k).filter(k=>q.ans[k]!=q.good&&!q.out.includes(k));v=ok?q.ans.indexOf(q.good):q.ph=='steal'&&Math.random()<.5?-1:pick(F)}}}
  if(a)L.push({cle:'t'+tour,i:o,a,v,d})}
 if(s.t=='mini'||s.t=='dog')for(const i of s.j)if(bot(i)){if(s.ph=='intro'&&!s.ok[i]&&G.mode!='local')L.push({cle:'mi'+s.seed+i,i,a:'pret',v:null,d:900});
  if(s.ph!='intro'&&s.ph!='res'&&s.sc[i]==null)L.push({cle:'mj'+s.seed+i,i,a:'mini',v:scoreBot(G,s,i),d:s.t=='dog'?2600:1200})}
 if(s.t=='duel'){const u=G.d;for(const i of u.j)if(bot(i)){const B=BOTS[bot(i)-1];if(s.ph=='intro'&&!s.ok[i]&&G.mode!='local')L.push({cle:'di'+u.s+i,i,a:'pret',v:null,d:900});
  if(s.ph=='play'&&!u.a[i]){const ms=entre(...B.ms)*.85,ok=Math.random()<B.p[u.q.l];const F=[0,1,2,3,4,5].filter(k=>u.q.ans[k]!=u.q.good);L.push({cle:'dq'+u.s+'-'+u.k+'-'+i,i,a:'da',v:{k:u.k,r:ok?u.q.ans.indexOf(u.q.good):pick(F),ms:Math.round(ms)},d:1500+ms})}}}
 return L}
