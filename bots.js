/* Les adversaires joués par le jeu. Un bot choisit ses actions avec les mêmes règles que tout le monde ;
   seules changent sa culture générale, son adresse, sa vitesse et sa stratégie. */
const BOTS=[
 {n:'Bot facile',noms:['Cocotte','Plumeau','Biscotte','Pioupiou','Nugget'],p:[.72,.48,.28],ms:[6000,12000],mini:.62,chien:.4,x:.4,eq:{h:'paille'}},
 {n:'Bot moyen',noms:['Bernadette','Gonzague','Gertrude','Marcel','Huguette'],p:[.8,.58,.36],ms:[4500,9500],mini:.76,chien:.55,x:.7,eq:{h:'viking',d:'automne',f:'pasteque'}},
 {n:'Bot difficile',noms:['Dr Ergot','Einsteck','Mme Plumeau','Général Coq','Pythagoque'],p:[.88,.69,.48],ms:[3200,7000],mini:.9,chien:.7,x:1,eq:{h:'cosmo',d:'galaxie',f:'or',r:'dore'}}];
/* Scores typiques d'un très bon joueur, par mini-jeu */
/* Le mini-jeu du chien est plus ou moins dur selon la difficulté tirée au sort */
const CHIENX=[1.3,1,.65];
const FORT={taupe:19,oeufs:31,saut:14,pile:84,intruse:13,course:62,reflexe:2250};
const profilBot=(k,rang,lv)=>({id:'bot'+k+'x'+rang,name:BOTS[k].noms[rang%5],eq:BOTS[k].eq,xp:0,lv,bot:k+1});
const entre=(a,b)=>a+Math.random()*(b-a);
const reussite=(G,i)=>{const p=G.p[i],B=BOTS[p.bot-1],q=G.q;let x=B.p[q.l];if(q.ph=='steal')x=x*.8+.05;if(q.out.length)x+=(1-x)*.35;if(p.fast)x*=.85;if(q.ph=='ask'&&q.w)x*=.85;return Math.random()<x};
/* Distance entre deux mots, pour que le bot juge une faute d'orthographe */
function fautes(a,b){a=mots(a).join('');b=mots(b).join('');let r=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(r[j]+1,n[j-1]+1,r[j-1]+(a[i-1]!=b[j-1]));r=n}return r[b.length]}

/* Choix pendant son tour : une action à la fois */
function botTour(G,i){const p=G.p[i],N=p.bot-1,B=BOTS[N],h=G.p.length,tot=G.round;
  if(G.qLeft){if(N&&!p.cafe&&p.g>70&&Math.random()<.25*N)return['bonus','cafe'];
  const t=[...G.themes].sort((a,b)=>gainFor(G,b,1,p)-gainFor(G,a,1,p))[0];
  const l=N==2?[0,1,2].sort((a,b)=>gainFor(G,t,b,p)*B.p[b]-gainFor(G,t,a,p)*B.p[a])[0]:N?pick([0,1,1,2]):pick([0,0,1,1,2]);return['ask',{t,l}]}
 if(p.dent&&!G.built&&p.g>=REPARE)return['repare'];
 const menace=G.ev!='gentil'&&!G.nasty&&p.g>=crCost(G,'renard')&&actifs(G).find(x=>x!=i&&complet(G,G.p[x]));
 if(menace!=null&&menace!==false&&Math.random()<[.5,.85,1][N])return['cr',{k:'renard',c:menace}];
 if(p.voie=='poules'&&p.parts<5){const x=botPoules(G,p);if(x)return x}else if(!p.dent&&(!G.built||(p.bm&&p.parts<5))){if(p.parts==5)return['launch'];if(p.g>=partCost(G))return['build']}
 const reste=p.g-(N?0:10);
 if(p.voie!='poules'&&tot<=(h>3?3:4)+G.len&&(G.ach||0)<2&&p.hens.length<[4,5,6][N]&&Math.random()<[.6,.75,.9][N]){const L=N==2?['doree','disco','savante','rousse']:N?['disco','banquiere','savante','ninja','rousse']:['disco','ninja','rousse'],k=L.find(k=>reste>=henCost(G,k));if(k)return['hen',k]}
 if(N&&!p.dog&&p.g>80&&Math.random()<.3*N)return['bonus','chien'];
 if(!G.nasty&&G.ev!='gentil'&&Math.random()<[.15,.35,.5][N]){const V=actifs(G).filter(x=>x!=i),c=N==2?V.sort((a,b)=>Math.min(2,G.p[b].parts)*60+G.p[b].g-Math.min(2,G.p[a].parts)*60-G.p[a].g)[0]:pick(V),K=Object.keys(CRASSES).filter(k=>p.g>=crCost(G,k)&&!crNon(G,k,c));
  if(K.length)return['cr',{k:N==2&&K.includes('cle')?'cle':pick(K),c}]}
 return['fin']}

/* Bot éleveur : vise le poulailler complet plutôt que la fusée */
function botPoules(G,p){const L=places(G)-p.hens.length,M=Object.keys(POULES).filter(k=>!p.hens.includes(k)).sort((a,b)=>POULES[b].c-POULES[a].c);
 if(L<1){if(!p.dog&&p.g>=BONUS.chien.c)return['bonus','chien'];return p.dent||G.built||p.g<partCost(G)+40?null:['build']}
 const C=L>M.length?[...M,...(G.round<6?['disco']:[]),'rousse']:M,k=C.find(k=>p.g>=henCost(G,k));if(!k)return null;
 if(L==1&&!p.dog){if(p.g<henCost(G,k)+BONUS.chien.c)return null;return['bonus','chien']}
 return['hen',k]}

/* Ce que les bots ont à faire maintenant : liste de {cle, i, a, v, d}, d étant le délai en millisecondes */
function botsPlan(G,tour){const s=G.scr,o=owner(G),L=[],bot=i=>G.p[i]&&!G.p[i].out&&G.p[i].bot;
 if(o>=0&&bot(o)){const B=BOTS[bot(o)-1],q=G.q;let a,v=null,d=entre(1100,2000);
  if(s.t=='ev'){a='ok';d=3200}else if(s.t=='turn'){a='ok';d=1300}else if(s.t=='msg'){a='ok';d=3600}
  else if(s.t=='cadeau'){a='cadeau';v=s.L.find(k=>COLIS[k].w==(G.p[o].voie=='poules'?'poules':'fusee'));d=1800}
  else if(s.t=='hub')[a,v=null]=botTour(G,o);
  else if(s.t=='dog'){a='dog';v=Math.random()<B.chien*CHIENX[s.d||0]?9999:0;d=entre(3500,5500)}
  else if(s.t=='q'){
   if(q.ph=='done'){const N=bot(o)-1;d=2600;a=q.win&&!q.steal&&q.mode=='turn'&&!G.dbl&&N&&Math.random()<(B.p[q.l]>.6?.5:.1)?'double':'suite'}
   else if(q.ph=='jury'){a='juge';v=fautes(q.jury,q.good)<=(q.good.length>8?2:1);d=2500}
   else{const ok=reussite(G,o);d=Math.min(entre(...B.ms),temps(G)*700);
    if(q.ph=='ask'&&q.w){a='txt';v=ok?q.good:''}else{a='rep';const F=q.ans.map((_,k)=>k).filter(k=>q.ans[k]!=q.good&&!q.out.includes(k));v=ok?q.ans.indexOf(q.good):q.ph=='steal'&&Math.random()<.5?-1:pick(F)}}}
  if(a)L.push({cle:'t'+tour,i:o,a,v,d})}
 if(s.t=='mini')for(const i of s.j)if(bot(i)){if(s.ph=='intro'&&!s.ok[i]&&G.mode!='local')L.push({cle:'mi'+s.seed+i,i,a:'pret',v:null,d:900});
  if(s.ph!='intro'&&s.ph!='res'&&s.sc[i]==null)L.push({cle:'mj'+s.seed+i,i,a:'mini',v:Math.round(FORT[s.g]*BOTS[bot(i)-1].mini*entre(.78,1.08)),d:1200})}
 if(s.t=='duel'){const u=G.d;for(const i of u.j)if(bot(i)){const B=BOTS[bot(i)-1];if(s.ph=='intro'&&!s.ok[i]&&G.mode!='local')L.push({cle:'di'+u.s+i,i,a:'pret',v:null,d:900});
  if(s.ph=='play'&&!u.a[i]){const ms=entre(...B.ms)*.85,ok=Math.random()<B.p[u.q.l];const F=[0,1,2,3,4,5].filter(k=>u.q.ans[k]!=u.q.good);L.push({cle:'dq'+u.s+'-'+u.k+'-'+i,i,a:'da',v:{k:u.k,r:ok?u.q.ans.indexOf(u.q.good):pick(F),ms:Math.round(ms)},d:1500+ms})}}}
 return L}
