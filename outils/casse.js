/* Vérifie le Parrain cas par cas : plumes, chien, ninja, prix, alibi, duel gagné ou perdu, départ d'un joueur, anciennes parties. */
const fs=require('fs'),A=require('assert');globalThis.window=globalThis;eval(fs.readFileSync('questions.js','utf8'));
const R=new Function(fs.readFileSync('engine.js','utf8')+';return{newGame,act,crCost,plumes,casse,retirer,monter,places,CRASSES,RAFALE,POULES,defiFin}')();
const neuf=(N=2,mode='net')=>{const G=R.newGame({mode,len:1,sec:30,pf:Array.from({length:N},(_,i)=>({id:'a'+i,name:'J'+i,lv:1,xp:0}))});R.act(G,0,'start');while(G.scr.t!='hub')R.act(G,G.cur,'ok');G.ev=null;G.p.forEach(p=>{p.g=999;p.ms=[];p.hens=['rousse','disco']});return G};
const T={
 plume(){const G=neuf(),i=G.cur,c=1-i,p=G.p[i];A.equal(R.crCost(G,'dindon'),12);R.act(G,i,'cr',{k:'dindon',c});A.deepEqual(p.pl,['dindon']);R.act(G,i,'ok');A.equal(G.scr.t,'hub');
  A(R.crCost(G,'dindon')==15);A(R.crCost(G,'envers')>15);G.p[c].fast=false;A(R.act(G,i,'cr',{k:'dindon',c}));A.equal(p.pl.length,1);R.act(G,i,'ok');R.act(G,i,'fin');A(G.cn==2);while(G.scr.t!='hub'){if(['mini','duel'].includes(G.scr.t))return;R.act(G,G.cur,'ok')}A.equal(G.cn,0)},
 ninja(){const G=neuf(),i=G.cur,c=1-i;G.p[i].pl=['pie'];G.p[c].hens=Array(8).fill('ninja');R.act(G,i,'cr',{k:'dindon',c});A.deepEqual(G.p[i].pl,['pie'])},
 chien(al){const G=neuf(),i=G.cur,c=1-i,p=G.p[i];p.pl=['pie','coq'];p.al=al?1:0;G.p[c].dog=1;R.act(G,i,'cr',{k:'dindon',c});A.equal(G.scr.t,'dog');[0,1].forEach(x=>R.act(G,x,'pret'));[0,1].forEach(x=>R.act(G,x,'mini',5));A.equal(p.pl.length,al?2:1);A.equal(G.p[c].dog,0)},
 alibi(){T.chien(1)},
 gants(){const G=neuf(),i=G.cur,c=1-i,p=G.p[i];p.gv=1;G.p[c].dog=1;R.act(G,i,'cr',{k:'dindon',c});A.equal(p.pl.length,1);A.equal(G.p[c].dog,1);A.equal(p.gv,0)},
 duel(gagne,N=2,mode='net',part){const G=neuf(N,mode),i=G.cur,p=G.p[i],c=(i+1)%N;p.pl=['renard','goupil','pie','envers','coq','blaireau','cle','pies','dindons','junte'].slice(0,R.plumes(G)-1);R.act(G,i,'cr',{k:'dindon',c});A(R.casse(G,p));R.act(G,i,'ok');A(/Grand Casse/.test(G.scr.h));R.act(G,i,'ok');A.equal(G.scr.t,'hub');
  G.p[(i+1)%N].parts=3;G.scr={t:'turn'};R.act(G,i,'ok');A.equal(G.scr.t,'duel');A.deepEqual(G.d.j,[i,(i+1)%N]);
  if(part!=null){A(R.retirer(G,part=='moi'?i:(i+1)%N));if(part!='moi'){A.equal(G.cur,i);A.equal(G.scr.t,'turn')}else A.notEqual(G.cur,i);return}
  for(const x of[...G.d.j])R.act(G,x,'pret');let k=0;while(G.scr.t=='duel'&&k++<9){const ok=G.d.q.ans.indexOf(G.d.q.good);for(const x of[...G.d.j])if(G.scr.ph=='play'&&!G.d.a[x]){const bon=gagne==null?false:(x==i)==gagne;R.act(G,x,'da',{k:G.d.k,r:bon?ok:-1,ms:9})}R.act(G,0,'dnext')}
  if(gagne){A.equal(G.scr.t,'fin');A.equal(G.winner,i);A.equal(G.via,'crasses')}else{A.equal(G.scr.t,'msg');A.equal(p.pl.length,R.plumes(G)-2);R.act(G,i,'ok');R.act(G,i,'ok');A(['hub','cadeau'].includes(G.scr.t))}},
 gagne(){T.duel(true);T.duel(true,2,'local');T.duel(true,4)},perdu(){T.duel(false);T.duel(false,3,'local');T.duel(false,5)},egal(){T.duel(null)},depart(){T.duel(0,3,'net','moi');T.duel(0,3,'net','autre')},
 sept(){const G=neuf(3);A.equal(R.plumes(G),8);R.retirer(G,(G.cur+1)%3);A.equal(R.plumes(G),7)},
 double(){const G=neuf(3);const i=G.cur,o=(i+1)%3;G.first=i;G.done=0;G.lun=[i];G.p[o].pl=Object.keys(R.CRASSES).slice(0,8);R.act(G,i,'fin');A.equal(G.cur,o);R.act(G,o,'ok');A.deepEqual(G.d.j,[o,i])},
 ancienne(){const G=neuf();G.v=6;G.nasty=true;G.p.forEach(p=>delete p.pl);const H=R.monter(JSON.parse(JSON.stringify(G)));A.equal(H.v,7);A.equal(H.cn,1);A.deepEqual(H.p[0].pl,[]);A(!('nasty' in H))}};
for(const k in T)if(k!='duel'){for(let i=0;i<(k=='ninja'?1:20);i++){if(k=='ninja'){const r=Math.random;Math.random=()=>.01;T.ninja();Math.random=r}else T[k]()}console.log('ok',k)}
