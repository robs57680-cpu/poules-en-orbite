/* Vérifie les règles cas par cas : plumes, chien, prix, achat de la victoire, classement, avatars, départs, anciennes parties. */
const fs=require('fs'),A=require('assert');globalThis.window=globalThis;eval(fs.readFileSync('questions.js','utf8'));
const R=new Function(fs.readFileSync('engine.js','utf8')+fs.readFileSync('progres.js','utf8')+';return{newGame,act,crCost,henCost,partCost,repCost,decCost,RELANCE,oeufsBoite,REPARE,plumes,casse,retirer,monter,places,CRASSES,POULES,prixV,classement,complet,especes,gagnable,FORMATS,cleTour,distribue,colis,AVATARS,PLACES,temps,income,MALUS,HARD,bonCost,gainFor,bilan,profil}')();
const neuf=(N=2,mode='net',at={},len=1)=>{const G=R.newGame({mode,len,sec:30,pf:Array.from({length:N},(_,i)=>({id:'a'+i,name:'J'+i,lv:30,xp:0,eq:{a:at[i]}}))});for(let i=0;i<N;i++)R.act(G,i,'start');while(G.scr.t!='hub')R.act(G,G.cur,'ok');G.ev=null;G.p.forEach(p=>{p.g=999;p.ms=[];p.hens=['rousse','disco']});return G};
const plein=(G,i)=>{G.p[i].hens=[...Object.keys(R.POULES),...Array(Math.max(0,R.places(G)-7)).fill('rousse')]};
const sans=f=>{const r=Math.random;Math.random=()=>.99;try{f()}finally{Math.random=r}};
const T={
 plume(){sans(()=>{const G=neuf(),i=G.cur,c=1-i,p=G.p[i];A.equal(R.crCost(G,'dindon'),12);R.act(G,i,'cr',{k:'dindon',c});A.deepEqual(p.pl,['dindon']);R.act(G,i,'ok');A.equal(R.crCost(G,'dindon'),15)})},
 pies(){sans(()=>{const G=neuf(),i=G.cur,c=1-i;G.p[c].g=800;const a=G.p[i].g,x=R.crCost(G,'pie');R.act(G,i,'cr',{k:'pie',c});A.equal(G.p[c].g,600);A.equal(G.p[i].g,a-x+200);
  const H=neuf(3),j=H.cur;H.p.forEach((p,k)=>{if(k!=j)p.g=1000});R.act(H,j,'cr',{k:'pies'});H.p.forEach((p,k)=>{if(k!=j)A.equal(p.g,850)})})},
 chien(al){sans(()=>{const G=neuf(),i=G.cur,c=1-i,p=G.p[i];p.pl=['pie','coq'];p.al=al?1:0;G.p[c].dog=1;R.act(G,i,'cr',{k:'dindon',c});A.equal(G.scr.t,'dog');[0,1].forEach(x=>R.act(G,x,'pret'));[0,1].forEach(x=>R.act(G,x,'mini',5));A.equal(p.pl.length,al?2:1);A.equal(G.p[c].dog,0)})},
 alibi(){T.chien(1)},
 parrain(){for(const N of[2,3,6])sans(()=>{const G=neuf(N),i=G.cur,p=G.p[i],c=(i+1)%N;plein(G,c);G.p[c].parts=5;p.pl=['renard','goupil','pie','envers','coq','blaireau','cle','pies','junte'].slice(0,R.plumes(G)-1);R.act(G,i,'cr',{k:'dindon',c});A(R.casse(G,p));R.act(G,i,'ok');A.equal(G.scr.t,'fin');A.equal(G.winner,i);A.equal(G.via,'crasses')})},
 // Le cas de Robin : à trois, un adversaire est lui aussi prêt à gagner plus tard dans la manche ; la partie s'arrête quand même
 achat(){const G=neuf(3),i=G.cur,p=G.p[i],o=(i+1)%3;G.first=i;G.done=0;G.p[o].parts=5;plein(G,o);plein(G,i);const c=R.prixV(G);p.g=c-1;A(!R.act(G,i,'victoire'));A(!R.act(G,o,'victoire'));p.g=c;p.hens.pop();A(!R.act(G,i,'victoire'));p.hens.push('rousse');A(R.act(G,i,'victoire'));A.equal(G.scr.t,'fin');A.equal(G.winner,i);A.equal(G.via,'poules');A.equal(p.g,0);A.deepEqual(R.classement(G),[i,o,(i+2)%3])},
 fusee(){const G=neuf(3),i=G.cur,o=(i+1)%3;G.first=i;G.done=0;plein(G,o);G.p[i].parts=5;G.p[i].b2=9;R.act(G,i,'launch');while(G.scr.t=='q'){R.act(G,i,'rep',G.q.ans.indexOf(G.q.good));R.act(G,i,'suite')}A.equal(G.scr.t,'fin');A.equal(G.winner,i);A.equal(G.via,'fusee')},
 prix(){for(const N of[2,3,4,5,6])for(const len of[0,1,2]){const G=neuf(N,'net',{},len),i=G.cur;G.p[i].hens=Array(R.places(G)-1).fill('rousse');G.ach=0;A(R.prixV(G)>R.henCost(G,'doree'),`${N} ${len}`);A(R.prixV(G)>100)}},
 plein(){const G=neuf(),i=G.cur,p=G.p[i];plein(G,i);p.hens[p.hens.indexOf('ninja')]='disco';p.g=9999;A(!R.complet(G,p));A(!R.act(G,i,'hen','rousse'));const n=p.hens.length;A(R.act(G,i,'hen','ninja'));A.equal(p.hens.length,n);A(R.complet(G,p));A.equal(G.scr.h,'Poulailler complet !')},
 // Tentatives libres : le prix double à chaque essai, réussi ou non ; un échec coûte la moitié et ne ferme rien
 montages(){for(const [N,len] of[[2,1],[2,0],[4,1],[2,3]]){const G=neuf(N,'net',{},len),i=G.cur,p=G.p[i],rep=ok=>{const q=G.q;R.act(G,i,'rep',ok?q.ans.indexOf(q.good):q.ans.findIndex(x=>x!=q.good));while(G.scr.t=='q'&&G.q.ph=='steal')R.act(G,G.q.by,'rep',-1);R.act(G,i,'suite');const m=G.scr.x;R.act(G,i,'ok');return m};
   p.parts=0;p.g=99999;const c=R.partCost(G);let g=p.g;A(R.act(G,i,'build'));A(rep(0).includes('perdues'));A.equal(p.g,g-Math.round(c/2));A.equal(p.parts,0);A(Math.abs(R.partCost(G)-2*c)<2);
   g=p.g;const d=R.partCost(G);A(R.act(G,i,'build'));rep(1);A.equal(p.g,g-d);A.equal(p.parts,1);
   p.bm=1;const e=R.partCost(G);A(R.act(G,i,'build'));rep(1);A.equal(p.bm,0);A.equal(G.built,2);A(R.partCost(G)>4*e);
   while(p.parts<5){A(R.act(G,i,'build'));rep(1)}A(!R.act(G,i,'build'));A(!R.act(G,i,'launch'));G.pose=0;A(R.act(G,i,'launch'));rep(0);if(G.scr.t=='q')rep(0);A.equal(G.scr.t,'hub');
   // Décollage : premier essai gratuit, puis payé d'avance, au prix doublé à chaque fois
   const z=R.RELANCE[N][len];p.g=z-1;A(!R.act(G,i,'launch'));p.g=5*z;A(R.act(G,i,'launch'));A.equal(p.g,4*z);rep(0);if(G.scr.t=='q')rep(0);A.equal(R.decCost(G),2*z);p.g=2*z-1;A(!R.act(G,i,'launch'));p.g=99999;
   p.dent=true;G.built=0;g=p.g;A(R.act(G,i,'repare'));rep(0);A.equal(p.g,g-R.REPARE/2);A(p.dent);A.equal(R.repCost(G),2*R.REPARE);A(R.act(G,i,'repare'));rep(1);A(!p.dent);
   R.act(G,i,'fin');while(G.cur==i&&G.scr.t!='turn')R.act(G,i,'ok');R.act(G,G.cur,'ok');A(!G.built&&!G.lt)}},
 boites(){A.deepEqual([2,3,4,5,6].map(N=>R.oeufsBoite(neuf(N))),[4,8,9,12,15]);A.equal(R.oeufsBoite(neuf(4,'net',{},3)),12);const G=neuf(),i=1-G.cur,p=G.p[i],g=p.g;let n=0;while(R.act(G,i,'boite'))n++;A.equal(n,6);A.equal(p.g,g+63)},
 v11(){for(const b of[1,99]){const G=neuf();G.v=11;G.built=b;const H=R.monter(JSON.parse(JSON.stringify(G)));A.equal(H.v,16);A.equal(H.lt,+(b>9));A.equal(H.built,b>9?0:1)}},
 avatars(){const ref=neuf(2,'net',{0:'hibou',1:'hibou'}),t=(k,f)=>{const G=neuf(2,'net',{0:k,1:k});A.equal(G.p[0].at,k);f(G,G.p[G.cur])};t('castor',G=>A(R.partCost(G)<R.partCost(ref)));t('canard',G=>A(R.henCost(G,'doree')<R.henCost(ref,'doree')));t('renardeau',G=>A(R.crCost(G,'goupil')<R.crCost(ref,'goupil')));t('medor',(G,p)=>A.equal(p.dog,1));t('perroquet',(G,p)=>A.equal(p.bec,3));t('maman',(G,p)=>A.equal(R.income(G,p),R.income(ref,ref.p[0])+3));
  const G=R.newGame({mode:'net',len:1,sec:30,pf:[{id:'a',name:'A',lv:5,xp:0,eq:{a:'licorne'}},{id:'b',name:'B',lv:5,xp:0,eq:{a:'__proto__'}}]});A.deepEqual(G.p.map(p=>p.at),['cocotte','cocotte'])},
 chiper(){const G=neuf();G.q={ph:'steal'};A.equal(R.temps(G),22)},
 depart(){const G=neuf(3),i=G.cur;G.p[(i+1)%3].parts=4;R.retirer(G,(i+1)%3);A.equal(R.classement({...G,winner:i}).at(-1),(i+1)%3);R.retirer(G,(i+2)%3);A.equal(G.scr.t,'fin');A.equal(G.winner,i);A.equal(G.via,'')},
 ancienne(){const m=(f)=>{const G=neuf(3);G.v=7;G.lun=[];G.built=true;G.p.forEach(p=>delete p.at);f(G);const H=R.monter(JSON.parse(JSON.stringify(G)));A.equal(H.v,16);A.equal(H.p[0].at,'cocotte');A(!('lun' in H));return H};
  let H=m(()=>{});A.equal(H.scr.t,'hub');A.equal(H.built,1);H=m(G=>{G.q={mode:'concours',ph:'ask'};G.scr={t:'q'}});A.equal(H.scr.t,'turn');H=m(G=>{G.lun=[0];G.scr={t:'msg',next:'fin'}});A.equal(H.scr.t,'turn');H=m(G=>{G.fd=true;G.d={j:[0,1]};G.scr={t:'duel',ph:'intro'}});A.equal(H.scr.t,'turn');A(R.act(H,H.cur,'ok'))}};
Object.assign(T,{
 // v21 : boulon à 80 graines en Blitz, 50 ailleurs ; victoire plus chère
 boulon(){for(const [len,x] of[[0,50],[3,80]]){const G=neuf(2,'net',{},len),i=G.cur,o=G.p[1-i];G.ev=null;G.qLeft=0;o.parts=3;o.neuf=0;o.dog=0;o.hens=[];G.p[i].g=x-1;A.equal(R.crCost(G,'cle'),x);A(!R.act(G,i,'cr',{k:'cle',c:1-i}));G.p[i].g=x;A(R.act(G,i,'cr',{k:'cle',c:1-i}));A(o.dent);A.equal(G.p[i].g,0)}},
 ponte(){const G=neuf(2,'net',{},1),p=G.p[0];p.hens=['rousse','disco','doree'];G.ev=null;p.cv=0;const x=R.income(G,p);p.cv=2;A.equal(R.income(G,p),2*x);G.ev='omelette';A.equal(R.income(G,p),2*x);p.cv=0;A.equal(R.income(G,p),2*x)},
 prixVictoire(){A.deepEqual([0,1,2].map(len=>R.prixV({p:[0,0],len})),[310,380,480])},
 formats(){for(const len of[0,1,2,3])for(const N of[2,3,4]){const G=neuf(N,'net',{},len),F=R.FORMATS[len],i=G.cur,c=(i+1)%N,p=G.p[i];p.g=99999;
   A.equal(G.qLeft,F.q||(N>3?1:2));A.equal(p.parts,F.parts?F.parts[N]:0);
   for(const k in R.POULES){const n=JSON.stringify(G);p.hens=['rousse'];if(!F.hens.includes(k))A(!R.act(G,i,'hen',k))}
   for(const k in R.CRASSES)if(!F.cr.includes(k))A(!R.act(G,i,'cr',{k,c}));
   for(let x=0;x<5;x++){const d=R.distribue(true,F);A.equal(new Set(d.ms).size,3);A(F.vic.includes(d.voie));const L=R.colis(G);A(L.length>1&&L.every(Boolean)&&new Set(L).size==L.length)}}},
 express(){sans(()=>{const G=neuf(2,'net',{},0),i=G.cur,p=G.p[i];p.hens=['rousse','savante','ninja','disco',...Array(R.places(G)-4).fill('rousse')];A(!R.complet(G,p));A(R.act(G,i,'hen','doree'));A(R.complet(G,p));R.act(G,i,'ok');
   G.ev=null;A(R.act(G,i,'cr',{k:'dindon',c:1-i}));A.deepEqual(p.pl,[]);R.act(G,i,'ok');p.g=9999;A(R.act(G,i,'victoire'));A.equal(G.via,'poules')})},
 blitzCinq(){const G=R.newGame({mode:'net',len:3,sec:30,pf:Array.from({length:5},(_,i)=>({id:'a'+i,name:'J'+i,lv:1,xp:0,eq:{}}))});A.equal(G.len,0)},
 // À deux : pièces, puis valeur des poules au prix de base, puis graines ; jamais de duel
 blitzDeux(){for(const [a,b,w] of[[[4,['rousse'],0],[3,['disco','disco'],900],0],[[3,['rousse','rousse','rousse'],0],[3,['disco'],900],0],[[3,['disco'],50],[3,['disco'],51],1]])for(const lv of[1,30]){const G=neuf(2,'net',{},3);G.p[0].lv=lv;G.p[0].mal=lv>1?20:0;
   G.round=R.FORMATS[3].max[2];G.cur=G.first;G.done=0;G.scr={t:'hub'};[a,b].forEach((x,i)=>Object.assign(G.p[i],{parts:x[0],hens:x[1],g:x[2]}));R.act(G,G.cur,'fin');A.equal(G.scr.t,'turn');G.p[G.cur].hens=[...G.p[G.cur].hens];G.scr={t:'hub'};R.act(G,G.cur,'fin');A.equal(G.scr.t,'fin');A.equal(G.winner,w);A.equal(G.via,'avance');A.equal(R.classement(G)[0],w)}},
 blitzTrois(){for(const N of[3,4])for(const part of[0,1]){const G=neuf(N,'net',{},3);G.round=R.FORMATS[3].max[N];G.done=N-1;G.cur=(G.first+N-1)%N;G.scr={t:'hub'};G.p.forEach((p,i)=>p.parts=2+(i<2));R.act(G,G.cur,'fin');A.equal(G.scr.t,'duel');A.deepEqual([...G.d.j].sort(),[0,1]);
   if(part){R.retirer(G,0);A.equal(G.winner,1);continue}
   R.act(G,0,'pret');R.act(G,1,'pret');let k=0;while(G.scr.t=='duel'){if(G.scr.ph=='res'){R.act(G,0,'dnext');continue}R.act(G,0,'da',{k:G.d.k,r:-1,ms:9});R.act(G,1,'da',{k:G.d.k,r:G.d.q.ans.indexOf(G.d.q.good),ms:99});A(++k<9)}A.equal(G.scr.t,'fin');A.equal(G.winner,1);A.equal(G.via,'duel')}},
 blitzDuelNul(){const G=neuf(3,'net',{},3);G.round=R.FORMATS[3].max[3];G.done=2;G.cur=(G.first+2)%3;G.scr={t:'hub'};G.p[2].parts=4;R.act(G,G.cur,'fin');const j=G.d.j;A.equal(j[0],2);j.forEach(i=>R.act(G,i,'pret'));let k=0;while(G.scr.t=='duel'){A(++k<40);if(G.scr.ph=='res')R.act(G,j[0],'dnext');else j.forEach(i=>R.act(G,i,'da',{k:G.d.k,r:-1,ms:9}))}A.equal(G.winner,2)},
 temps(){const G=neuf(2,'net',{},3),i=G.cur,k=R.cleTour(G);A(!R.act(G,i,'temps','x'));A(!R.act(G,1-i,'temps',k));R.act(G,i,'ask',{t:G.themes[0],l:0});A(!R.act(G,i,'temps',k));R.act(G,i,'rep',G.q.ans.indexOf(G.q.good));R.act(G,i,'suite');A(R.act(G,i,'temps',k));A(G.cur!=i||G.round>1);A(!R.act(G,G.cur,'temps',k));
   const H=neuf(2);A(!R.act(H,H.cur,'temps',R.cleTour(H)))},
 // Deux questions à la suite, chacune avec son thème ; rien d'autre n'est possible entre les deux
 suivante(){for(const dbl of[0,1]){const G=neuf(),i=G.cur,ok=()=>R.act(G,i,'rep',G.q.ans.indexOf(G.q.good));R.act(G,i,'ask',{t:G.themes[0],l:0});ok();if(dbl){A(R.act(G,i,'double'));ok()}A(R.act(G,i,'suite'));A.equal(G.scr.t,'choix');
   for(const [a,v] of[['fin'],['build'],['hen','rousse'],['bonus','cafe'],['suite'],['ask',{t:'zzz',l:0}]])A(!R.act(G,i,a,v));G.p[i].coq=true;const t=G.themes[1];A(!R.act(G,1-i,'ask',{t,l:0}));A(R.act(G,i,'ask',{t,l:0}));A.equal(G.q.t,t);A.equal(G.q.l,2);A.equal(G.qLeft,0);ok();R.act(G,i,'suite');A.equal(G.scr.t,'hub')}
  const H=neuf(4);R.act(H,H.cur,'ask',{t:H.themes[0],l:0});R.act(H,H.cur,'rep',H.q.ans.indexOf(H.q.good));R.act(H,H.cur,'suite');A.equal(H.scr.t,'hub')},
 // Une partie Express commencée en version 11 garde ses trois victoires et ses sept espèces
 v8(){const G=neuf(2,'net',{},0);G.v=8;const H=R.monter(JSON.parse(JSON.stringify(G)));A.equal(H.v,16);A(R.gagnable(H,'filou'));H.p[H.cur].hens=['rousse'];H.p[H.cur].g=999;A(R.act(H,H.cur,'hen','voyante'))}});
// Un seul numéro de version partout, sinon le bouton « Mettre à jour » n'apparaît pas
T.version=()=>{const v=fs.readFileSync('version.js','utf8').match(/VERSION=(\d+)/)[1];A.equal(fs.readFileSync('version.txt','utf8').trim(),v);const L=fs.readFileSync('index.html','utf8').match(/\?v=\d+/g);A(L.length>5&&L.every(x=>x=='?v='+v))};
// Mode « poule hard » : choix avant le départ, tirage, puis effet de chaque malus sur celui qui l'a choisi seulement
T.hard=()=>{const N=(n,mode,len=1)=>R.newGame({mode,len,sec:30,pf:Array.from({length:n},(_,i)=>({id:'a'+i,name:'J'+i,lv:5,xp:0,eq:{}}))});
 let G=N(3,'net');A(R.act(G,1,'hard',{h:1}));A(!R.act(G,1,'hard',{h:1}));A(R.act(G,1,'hard',{h:0}));A(!('hd' in G.p[1]));A(R.act(G,1,'hard',{h:1,i:0}));A(!G.p[0].hd&&G.p[1].hd=='?');
 A(R.act(G,1,'start'));A(!R.act(G,1,'start'));A(!R.act(G,1,'hard',{h:0}));A(R.act(G,0,'start'));A.equal(G.scr.t,'vs');A(!G.scr.ph);R.retirer(G,2);A.equal(G.scr.ph,'tir');A(R.MALUS[G.p[1].hd]);A(!R.act(G,0,'hard',{h:1}));R.act(G,0,'start');A.equal(G.scr.ph,'tir');R.act(G,1,'start');A.equal(G.scr.t,'turn');
 G=N(2,'local',3);A(R.act(G,0,'hard',{i:1,h:1}));R.act(G,0,'start');A(G.p[1].hd!='flemme'&&R.MALUS[G.p[1].hd]);R.act(G,0,'start');A.equal(G.scr.t,'turn');
 G=N(2,'local');R.act(G,0,'start');A.equal(G.scr.t,'turn');
 const jeu=(k,f,len)=>{const G=neuf(2,'net',{},len),i=G.cur,ref=JSON.parse(JSON.stringify(G));G.p[i].hd=k;f(G,G.p[i],i,ref)},tourne=(G,i)=>{R.act(G,i,'fin');while(!(G.cur==i&&G.scr.t=='turn')){if(G.scr.t=='hub')R.act(G,G.cur,'fin');else if(G.scr.t=='mini'){if(G.scr.ph=='res')R.act(G,0,'minis');else{[0,1].forEach(x=>R.act(G,x,'pret'));[0,1].forEach(x=>R.act(G,x,'mini',5))}}else if(G.scr.t=='cadeau')R.act(G,G.cur,'cadeau',G.scr.L[0]);else R.act(G,G.cur,'ok')}};
 jeu('sablier',(G,p,i)=>{G.q={ph:'ask'};A.equal(R.temps(G),15);G.q={ph:'steal',by:i};A.equal(R.temps(G),12);G.q.by=1-i;A.equal(R.temps(G),22)});
 jeu('inflation',(G,p,i,o)=>{for(const f of[R.partCost,G=>R.henCost(G,'doree'),G=>R.crCost(G,'goupil'),G=>R.bonCost(G.p[i],'chien')])A(f(G)>f(o))});
 jeu('miettes',(G,p,i,o)=>A(R.gainFor(G,'geo',2,p)<R.gainFor(o,'geo',2,o.p[i])));
 jeu('flemme',(G,p)=>A.equal(R.income(G,p),0));
 jeu('plume',(G,p,i)=>{const w=[];for(let k=0;k<2;k++){R.act(G,i,'ask',{t:G.themes[0],l:0});w.push(!!G.q.w);R.act(G,i,G.q.w?'txt':'rep',G.q.w?G.q.good:G.q.ans.indexOf(G.q.good));A(G.q.win);R.act(G,i,'suite')}A.deepEqual(w,[true,false])});
 sans(()=>jeu('poche',(G,p,i)=>{p.g=200;tourne(G,i);A(/Poche/.test(G.scr.rx))}));
 const r=Math.random;try{for(const [x,y,n,dog,clo] of[[.1,.1,2,1],[.1,.9,1,3],[.1,.9,1,0],[.95,.9,2,0],[.1,.9,2,0,9]])jeu('rodeur',(G,p,i)=>{p.dog=dog;p.clo=clo;let k=0;R.act(G,i,'fin');while(G.scr.t!='turn')R.act(G,G.cur,'ok');R.act(G,G.cur,'ok');if(G.cur==i)return;G.round=1;G.ev=null;G.deck=['calme','calme'];G.done=1;G.first=i;
   Math.random=()=>k++?y:x;R.act(G,G.cur,'fin');while(!(G.scr.t=='turn'&&G.cur==i)){k=0;if(['mini','duel'].includes(G.scr.t)){[0,1].forEach(z=>R.act(G,z,'pret'));[0,1].forEach(z=>R.act(G,z,'mini',5));k=0;R.act(G,0,'minis')}else R.act(G,G.cur,'ok')}Math.random=r;A.equal(p.hens.length,n);A.equal(p.dog,dog)})}finally{Math.random=r}
 jeu('sablier',(G,p,i)=>{for(const q of G.p)q.hens=['rousse'];G.winner=i;const a=R.bilan(G,i,R.profil('a'));delete p.hd;const b=R.bilan(G,i,R.profil('a'));A.equal(a.xp-b.xp,Math.round(b.L.filter(l=>!/succès/.test(l[0])).reduce((s,l)=>s+l[1],0)*.25))})};
for(const k in T){for(let i=0;i<20;i++)T[k]();console.log('ok',k)}
