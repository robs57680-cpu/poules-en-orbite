const fs=require('fs');globalThis.window=globalThis;eval(fs.readFileSync('questions.js','utf8'));
const R=(()=>{const src=fs.readFileSync('engine.js','utf8')+`;return {format,actifs,retirer,RETARD,repCost,decCost,newGame,act,owner,ACT,POULES,CRASSES,henCost,crCost,crNon,partCost,rnd,pick,sansFaute}`;return new Function(src)()})();
const {format,newGame,act,owner,POULES,CRASSES,henCost,crCost,crNon,partCost,rnd,pick}=R;
const P=[.85,.62,.42];
function play(len,lv,mode){const G=newGame({mode,len,sec:30,pf:lv.map((l,i)=>({id:'a'+i,name:'J'+i,lv:l,xp:0}))});const first=G.first;const N=lv.length;let k=0,c={q:0,m:0,scr:0,max:0};
 const A=(i,a,v)=>{const r=act(G,i,a,v);if(!r)throw Error('refus '+a+' '+JSON.stringify(G.scr)+JSON.stringify(G.q));c.max=Math.max(c.max,JSON.stringify({...G,deck:0,mb:0}).length)};
 while(G.scr.t!='fin'){if(k++>5000)throw Error('boucle');const s=G.scr,o=owner(G),i=G.cur,p=G.p[i];
  if(s.t=='vs'){A(R.actifs(G).find(x=>!(s.ok||[]).includes(x)),'start');continue}
  if(s.t=='choix'){A(i,'ask',{t:pick(G.themes),l:pick([0,1,1,2])});continue}
  if(s.t=='cadeau'){A(i,'cadeau',pick(s.L));continue}
  if(['ev','turn','msg'].includes(s.t)){c.scr++;A(i,'ok');continue}
  
  if(OUT&&Math.random()<OUT){const z=R.actifs(G);if(z.length>1&&R.retirer(G,pick(z)))continue}
  if(s.t=='mini'||s.t=='dog'){if(s.ph=='intro'){if(mode=='local')A(s.who,'pret');else for(const x of [...s.j])if(!s.ok[x])A(x,'pret')}else if(s.ph=='passe')A(s.who,'passe');else if(s.ph=='play'){c.m+=mode=='local'?1:1/s.j.length;A(s.j.find(x=>s.sc[x]==null),'mini',rnd(20))}else A(s.j[0],'minis');continue}
  if(s.t=='duel'){const J=G.d.j;if(s.ph=='intro'){if(mode=='local')A(J[0],'pret');else for(const x of [...J])if(!s.ok[x])A(x,'pret')}else if(s.ph=='res')A(J[0],'dnext');else{c.q+=1/J.length;const j=pick(J.filter(x=>!G.d.a[x]));A(j,'da',{k:G.d.k,r:Math.random()<.6?G.d.q.ans.indexOf(G.d.q.good):rnd(6),ms:rnd(9000)})}continue}
  if(s.t=='q'){const q=G.q;c.q+=q.ph=='ask'||q.ph=='steal'?1:0;if(q.ph=='done'){if(q.win&&!q.steal&&q.mode=='turn'&&!G.dbl&&Math.random()<.35)A(i,'double');else A(i,'suite');continue}
   if(q.ph=='jury'){A(o,'juge',Math.random()<.5);continue}const ok=Math.random()<P[q.l]*(q.ph=='steal'?.8:1);
   if(q.ph=='ask'&&p.bec&&!q.out.length&&!q.hint&&Math.random()<.2)A(i,'bec');
   if(q.w&&q.ph=='ask')A(i,'txt',ok?q.good:'zzz');else{const w=q.ans.map((_,x)=>x).filter(x=>q.ans[x]!=q.good&&!q.out.includes(x));A(o,'rep',ok?q.ans.indexOf(q.good):w[0])}continue}
  if(Math.random()<.1){const z=pick(R.actifs(G));act(G,z,'boite')}
  if(p.dent&&p.g>=R.repCost(G)){A(i,'repare');continue}
  if(G.qLeft){A(i,'ask',{t:G.themes[0],l:pick([0,1,1,2])});continue}
  if(p.parts==5&&!G.pose&&p.g>=R.decCost(G)&&!p.dent){A(i,'launch');continue}
  if(p.parts<5&&!p.dent&&(!G.built||Math.random()<.5)&&p.g>=partCost(G)){A(i,'build');continue}
  if(G.round<=(N>3?5:7)&&p.hens.length<6&&(G.ach||0)<2&&Math.random()<.7){const h=['doree','disco','savante','banquiere','ninja','rousse'].find(h=>format(G).hens.includes(h)&&p.g>=henCost(G,h)+5);if(h){A(i,'hen',h);continue}}
  if(!p.dog&&p.g>70&&Math.random()<.2){A(i,'bonus','chien');continue}
  if(G.ev!='gentil'&&Math.random()<.5){const t=pick(R.actifs(G).filter(x=>x!=i)),h=Object.keys(CRASSES).filter(h=>p.g>=crCost(G,h)&&!crNon(G,h,t));if(h.length){A(i,'cr',{k:pick(h),c:t});continue}}
  A(i,'fin')}
 return{pos:(G.winner-first+N)%N,r:G.round,...c,w:G.winner,min:(c.q*15+c.m*(mode=='local'?26:20)+G.round*N*(N>3?20:22)+c.scr*5)/60,md:G.p.map(p=>p.md.length)}}
const med=a=>a.sort((x,y)=>x-y)[a.length>>1];let OUT=0;
const cmd=process.argv[2];
if(cmd=='retard')for(const N of[2,3,4,6])for(const x of process.argv.slice(3).map(Number)){R.RETARD[N]=[x,x,x];const K=1200,o=Array.from({length:K},()=>play(1,Array(N).fill(1),'net')),w=Array(N).fill(0);o.forEach(g=>w[g.pos]++);console.log(N,'joueurs, +'+x+' par place :',w.map(y=>(y/K*100).toFixed(1)).join(' | '))}
if(cmd=='duree')for(const mode of['net'])for(const N of[3,4,5,6])console.log(mode,N,[0,1,2].map(l=>{const o=Array.from({length:40},()=>play(l,Array(N).fill(1),mode));return med(o.map(x=>x.r))+' manches '+med(o.map(x=>x.min)).toFixed(0)+' min, '+Math.max(...o.map(x=>x.max))+' o'}).join('  ;  '));
if(cmd=='out'){OUT=.004;for(const N of[2,3,4,6])for(const m of['net'])for(let i=0;i<1500;i++)play(rnd(N>4?3:4),Array(N).fill(0).map(()=>1+rnd(12)),m);console.log('départs ok')}
