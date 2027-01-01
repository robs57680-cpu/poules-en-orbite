/* Récolte des œufs pendant le tour des autres. Tout se passe sur ce téléphone ;
   seule une boîte complète est annoncée au moteur (action « boite »), qui verse 1, 2, 4, 8, 16 puis 32 graines. */
const PONTE={rousse:11,savante:14,ninja:12,voyante:14,banquiere:15,disco:10,doree:17}; // secondes entre deux œufs
const PERIME=.22;                                                                   // part d'œufs périmés
const OE={gid:'',nids:[],main:null,boite:0,eau:0,mot:'',motT:0};
const FACHE=10000; // une poule dont on jette un œuf frais boude dix secondes
const coquille=(o,big)=>{const c=['#f6e3c5','#eccda0','#dcae7c','#fbf3e4'][o.c],p=(x,y,r,f)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.8}" fill="${f}"/>`,g=graine(o.s);let d='';
 // Dans le nid, rien ne se voit : il faut prendre l'œuf en main. Taches brunes : frais. Taches verdâtres ou petite fêlure : périmé.
 if(!big);else if(o.p){if(o.f)for(let i=0;i<5;i++)d+=p(15+g()*18,20+g()*20,1+g()*1.2,'#8c9058');else{const x=16+g()*12,y=18+g()*16;d+=`<path d="M${x} ${y}l2 3-1.5 2 3 2.5" stroke="#8b7760" stroke-width=".9" fill="none"/>`;if(o.t)for(let i=0;i<4;i++)d+=p(15+g()*18,20+g()*20,1+g()*1.2,'#a8764a')}}
 else if(o.t)for(let i=0;i<6;i++)d+=p(15+g()*18,20+g()*20,1+g()*1.2,'#a8764a');
 return `<svg viewBox="8 4 32 42" aria-hidden="true"><path d="M24 6C32 6 38 20 38 29A14 14 0 0 1 10 29C10 20 16 6 24 6Z" fill="${c}"/>${d}<ellipse cx="18" cy="18" rx="3" ry="5" fill="#fff8" transform="rotate(20 18 18)"/></svg>`};

/* La récolte est possible à distance, ou quand on est le seul humain sur ce téléphone */
const recolte=()=>!!(G&&G.oe);
function oeufsMaj(p){const t=Date.now();if(OE.gid!=G.gid)Object.assign(OE,{gid:G.gid,nids:[],main:null,src:null,boite:0,eau:0,mot:''});
 // Un nid par poule ; un nid occupé ne se remplit pas
 const N=[];const reste=[...OE.nids];for(const h of p.hens){const k=reste.findIndex(n=>n.h==h);N.push(k<0?{h,t:t+PONTE[h]*1000*(.35+Math.random()*.5),d:PONTE[h]*1000}:reste.splice(k,1)[0])}OE.nids=N;
 for(const n of N)if(!n.o&&t>=n.t){const pe=Math.random()<PERIME;n.o={p:pe,f:Math.random()<.6,t:Math.random()<.6,c:rnd(4),s:rnd(1e9)}}
 if(OE.eau&&OE.eau!=1&&t>=OE.eau){OE.eau=1;snd(OE.main&&OE.main.p?'no':'tap');mot(OE.main&&OE.main.p?'Il flotte : périmé !':'Il coule : il est frais.')}}
const mot=t=>{OE.mot=t;OE.motT=Date.now()+2600};
function oeufsPeint(){const z=$('#oeufs');if(!z||!G)return;const p=G.p[moi()];if(!p)return;oeufsMaj(p);
 if(!z.firstChild){z.innerHTML='<div class="row sp oh" id="oeA"></div><div id="oeB"></div><div id="oeC"></div><p class="om" id="oeD"></p>';for(const k of'ABCD')delete VU['oe'+k]}
 const t=Date.now(),bt=p.bt||0,plein=bt>=BOITES,m=OE.main,n=p.hens.length,att=OE.eau>1;
 peint('oeA',`<b class="f">Récolte des œufs</b><span class="bts" role="img" aria-label="${bt} boîtes sur ${BOITES}">${Array.from({length:BOITES},(_,k)=>`<i class="${k<bt?'on':k==bt?'cur':''}">${2**k}</i>`).join('')}</span>`);
 peint('oeB',plein?'':`<div class="nids n${n>8?6:n>4||n==4?4:3}">${OE.nids.map((x,k)=>`<button data-o="nid" data-k="${k}" class="${x.f>t?'grr':''}" ${x.o&&!m?'':'disabled'} aria-label="${x.o?'Ramasser un œuf':x.f>t?'Poule en colère':'Nid vide'}">${x.o?coquille(x.o):`<span class="po">${henI(x.h)}</span>`}${x.f>t?`<b>Grrr ${Math.ceil((x.f-t)/1000)} s</b>`:''}<u style="width:${x.o?100:Math.max(0,Math.min(100,Math.round((1-(x.t-t)/x.d)*20)*5))}%"></u></button>`).join('')}</div>`);
 peint('oeC',plein?'':`<div class="mainoe ${OE.eau?'eau':''} ${OE.eau==1&&m?m.p?'flotte':'coule':''}"><div class="verre">${m?coquille(m,1):'<small>Touche un œuf</small>'}</div><div class="acts"><button data-o="boite" ${m&&!att?'':'disabled'}><b>Boîte ${OE.boite}/${oeufsBoite(G)}</b></button><button data-o="eau" ${m&&!OE.eau?'':'disabled'}><b>Eau</b></button><button data-o="jeter" ${m&&!att?'':'disabled'}><b>Poubelle</b></button></div></div>`);
 peint('oeD',OE.motT>t?OE.mot:plein?'Six boîtes : le crémier est débordé. Suite après ton tour.':'Taches verdâtres ou fêlure : périmé. Un doute ? Dans l\'eau, il flotte.')}
/* La pondeuse se fâche ; si le renard l'a emportée entre-temps, une autre prend sa défense */
function colere(){const n=OE.nids.includes(OE.src)?OE.src:pick(OE.nids);if(!n)return;const t=Date.now();n.t+=t+FACHE-Math.max(t,n.f||0);n.f=t+FACHE}
function oeufsTap(a,k){const p=G&&G.p[moi()];if(!p||!$('#oeufs'))return;const m=OE.main;
 if(a=='nid'){const n=OE.nids[k];if(m||!n||!n.o)return;OE.main=n.o;OE.src=n;OE.eau=0;n.o=null;n.t=Math.max(Date.now(),n.f||0)+n.d;snd('tap')}
 else if(!m||OE.eau>1)return;
 else if(a=='eau'){if(OE.eau)return;OE.eau=Date.now()+1100;mot('Plouf…')}
 else{OE.main=null;OE.eau=0;
  if(a=='jeter'){if(!m.p)colere();mot(m.p?'Bien vu, il était périmé.':'Il était frais ! La poule est vexée : plus d\'œuf pendant 10 secondes.');snd(m.p?'tap':'no')}
  else if(m.p){OE.boite=0;mot('Œuf périmé ! Toute la boîte part à la poubelle.');snd('bad')}
  else if(++OE.boite>=oeufsBoite(G)){OE.boite=0;const g=2**(p.bt||0);mot(`Boîte complète : +${g} graine${g>1?'s':''} !`);snd('win');jeu('boite',null,moi())}else snd('cluck')}
 oeufsPeint()}
document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-o]');if(!b||b.disabled)return;e.preventDefault();oeufsTap(b.dataset.o,+b.dataset.k)});
setInterval(oeufsPeint,120);
