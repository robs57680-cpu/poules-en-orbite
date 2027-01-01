/* Récolte des œufs pendant le tour des autres. Tout se passe sur ce téléphone ;
   seule une boîte complète est annoncée au moteur (action « boite »), qui verse 1, 2, 4, 8, 16 puis 32 graines. */
const PONTE={rousse:11,savante:14,ninja:12,voyante:14,banquiere:15,disco:10,doree:17}; // secondes entre deux œufs
const PERIME=.22;                                                                   // part d'œufs périmés
const OE={gid:'',nids:[],main:null,boite:0,eau:0,mot:'',motT:0,greve:0,anim:null};
const GREVE=6000; // œuf frais jeté : toutes les poules arrêtent de pondre, et leur chargement reste figé (Robin, v18)
/* Petites scènes par-dessus la récolte. Elles ne bloquent rien : on peut continuer à trier pendant ce temps. */
const SCENE={
 // La boîte, avec ses œufs et le périmé, bascule dans la poubelle
 boite:{ms:1700,f:n=>{const N=Math.min(6,n+1),x=i=>60-(N-1)*6+i*12;return `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M36 74H84L83 80H37Z" fill="#36434a"/><g class="bte">${Array.from({length:N},(_,i)=>`<ellipse cx="${x(i)}" cy="36" rx="6" ry="8" fill="${i==N-1?'#b9c267':'#f6e3c5'}"/>`).join('')}<path d="M${x(N-1)-3} 24q-3-4 0-8t0-8M${x(N-1)+4} 24q-3-4 0-8t0-8" stroke="#8c9a3a" stroke-width="2" fill="none"/><path d="M20 36H100L94 54H26Z" fill="#9a8f84"/><path d="M20 36H100V41H20Z" fill="#b8ada1"/></g><path d="M37 78H83L79 117H41Z" fill="#6d7f86"/><path d="M50 80L52 111M60 80V111M70 80L68 111" stroke="#4d5c62" stroke-width="3"/><g class="cvc"><path d="M32 68H88V75H32Z" fill="#4d5c62"/><path d="M54 63H66V68H54Z" fill="#4d5c62"/></g></svg>`}},
 // La poule en colère, rouge, avec de la vapeur
 poule:{ms:1700,f:()=>`<svg viewBox="-12 -8 72 60" aria-hidden="true"><g class="vap" fill="#fff" stroke="#c9bdb0" stroke-width="1"><path d="M6 14q-7 2-8-3t5-5q1-5 6-3t3 7zM42 14q7 2 8-3t-5-5q-1-5-6-3t-3 7z"/></g><g class="col">${CRETE+poulette('#d8432a','#a92c1a')}<circle cx="17" cy="24" r="4.600" fill="#fff"/><circle cx="31" cy="24" r="4.600" fill="#fff"/>${OEIL(18,24.5,2.2)+OEIL(30,24.5,2.2)}<path d="M10 16L22 22M38 16L26 22" stroke="#1a1010" stroke-width="3.400" stroke-linecap="round"/>${BARBE+BECF}</g></svg>`}};
const scene=(k,n)=>{OE.anim={k,t:Date.now(),h:SCENE[k].f(n)}};
/* Si l'écran est redessiné en cours de route, la scène reprend là où elle en était */
function scenePeint(z,t){const e=z.querySelector('#oeX'),a=OE.anim;if(a&&t>=a.t+SCENE[a.k].ms)OE.anim=null;if(!OE.anim){if(e.firstChild)e.innerHTML='';return}
 if(e.dataset.t!=a.t||!e.firstChild){e.dataset.t=a.t;e.className=a.k;e.style.setProperty('--d',a.t-t+'ms');e.innerHTML=a.h}}
const coquille=(o,big)=>{const c=['#f6e3c5','#eccda0','#dcae7c','#fbf3e4'][o.c],p=(x,y,r,f)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.8}" fill="${f}"/>`,g=graine(o.s);let d='';
 // Dans le nid, rien ne se voit : il faut prendre l'œuf en main. Taches brunes : frais. Taches verdâtres ou petite fêlure : périmé.
 if(!big);else if(o.p){if(o.f)for(let i=0;i<5;i++)d+=p(15+g()*18,20+g()*20,1+g()*1.2,'#8c9058');else{const x=16+g()*12,y=18+g()*16;d+=`<path d="M${x} ${y}l2 3-1.5 2 3 2.5" stroke="#8b7760" stroke-width=".9" fill="none"/>`;if(o.t)for(let i=0;i<4;i++)d+=p(15+g()*18,20+g()*20,1+g()*1.2,'#a8764a')}}
 else if(o.t)for(let i=0;i<6;i++)d+=p(15+g()*18,20+g()*20,1+g()*1.2,'#a8764a');
 return `<svg viewBox="8 4 32 42" aria-hidden="true"><path d="M24 6C32 6 38 20 38 29A14 14 0 0 1 10 29C10 20 16 6 24 6Z" fill="${c}"/>${d}<ellipse cx="18" cy="18" rx="3" ry="5" fill="#fff8" transform="rotate(20 18 18)"/></svg>`};

/* La récolte est possible à distance, ou quand on est le seul humain sur ce téléphone */
const recolte=()=>!!(G&&G.oe);
function oeufsMaj(p){const t=Date.now();if(OE.gid!=G.gid)Object.assign(OE,{gid:G.gid,nids:[],main:null,boite:0,eau:0,mot:'',greve:0,anim:null});
 // Un nid par poule ; un nid occupé ne se remplit pas
 const N=[];const reste=[...OE.nids];for(const h of p.hens){const k=reste.findIndex(n=>n.h==h);N.push(k<0?{h,t:Math.max(t,OE.greve)+PONTE[h]*1000*(.35+Math.random()*.5),d:PONTE[h]*1000}:reste.splice(k,1)[0])}OE.nids=N;
 for(const n of N)if(!n.o&&t>=n.t){const pe=Math.random()<PERIME;n.o={p:pe,f:Math.random()<.6,t:Math.random()<.6,c:rnd(4),s:rnd(1e9)}}
 if(OE.eau&&OE.eau!=1&&t>=OE.eau){OE.eau=1;snd(OE.main&&OE.main.p?'no':'tap');mot(OE.main&&OE.main.p?'Il flotte : périmé !':'Il coule : il est frais.')}}
const mot=t=>{OE.mot=t;OE.motT=Date.now()+2600};
function oeufsPeint(){const z=$('#oeufs');if(!z||!G)return;const p=G.p[moi()];if(!p)return;oeufsMaj(p);
 if(!z.firstChild){z.innerHTML='<div class="row sp oh" id="oeA"></div><div id="oeB"></div><div id="oeC"></div><p class="om" id="oeD"></p><div id="oeX"></div>';for(const k of'ABCD')delete VU['oe'+k]}
 const t=Date.now(),bt=p.bt||0,plein=bt>=BOITES,m=OE.main,n=p.hens.length,att=OE.eau>1,gr=OE.greve>t,ref=Math.max(t,OE.greve);
 peint('oeA',`<b class="f">Récolte des œufs</b><span class="bts" role="img" aria-label="${bt} boîtes sur ${BOITES}">${Array.from({length:BOITES},(_,k)=>`<i class="${k<bt?'on':k==bt?'cur':''}">${2**k}</i>`).join('')}</span>`);
 peint('oeB',plein?'':`<div class="nids n${n>8?6:n>4||n==4?4:3}">${OE.nids.map((x,k)=>`<button data-o="nid" data-k="${k}" class="${gr?'grr':''}" ${x.o&&!m?'':'disabled'} aria-label="${x.o?'Ramasser un œuf':gr?'Poule en colère, elle ne pond plus':'Nid vide'}">${x.o?coquille(x.o):`<span class="po">${henI(x.h)}</span>`}${gr&&!x.o?`<b>Grrr ${Math.ceil((OE.greve-t)/1000)} s</b>`:''}<u style="width:${x.o?100:Math.max(0,Math.min(100,Math.round((1-(x.t-ref)/x.d)*20)*5))}%"></u></button>`).join('')}</div>`);
 peint('oeC',plein?'':`<div class="mainoe ${OE.eau?'eau':''} ${OE.eau==1&&m?m.p?'flotte':'coule':''}"><div class="verre">${m?coquille(m,1):'<small>Touche un œuf</small>'}</div><div class="acts"><button data-o="boite" ${m&&!att?'':'disabled'}><b>Boîte ${OE.boite}/${oeufsBoite(G)}</b></button><button data-o="eau" ${m&&!OE.eau?'':'disabled'}><b>Eau</b></button><button data-o="jeter" ${m&&!att?'':'disabled'}><b>Poubelle</b></button></div></div>`);
 peint('oeD',OE.motT>t?OE.mot:plein?'Six boîtes : le crémier est débordé. Suite après ton tour.':'Taches verdâtres ou fêlure : périmé. Un doute ? Dans l\'eau, il flotte.');
 scenePeint(z,t)}
/* Tout le poulailler se fâche : chaque ponte en cours est repoussée d'autant, donc rien n'avance */
function colere(){const t=Date.now(),f=t+GREVE,d=f-Math.max(t,OE.greve);for(const n of OE.nids)if(!n.o)n.t+=d;OE.greve=f;scene('poule')}
function oeufsTap(a,k){const p=G&&G.p[moi()];if(!p||!$('#oeufs'))return;const m=OE.main;
 if(a=='nid'){const n=OE.nids[k];if(m||!n||!n.o)return;OE.main=n.o;OE.eau=0;n.o=null;n.t=Math.max(Date.now(),OE.greve)+n.d;snd('tap')}
 else if(!m||OE.eau>1)return;
 else if(a=='eau'){if(OE.eau)return;OE.eau=Date.now()+1100;mot('Plouf…')}
 else{OE.main=null;OE.eau=0;
  if(a=='jeter'){if(!m.p)colere();mot(m.p?'Bien vu, il était périmé.':'Il était frais ! Les poules sont furieuses : plus de ponte pendant 6 secondes.');snd(m.p?'tap':'no')}
  else if(m.p){scene('boite',OE.boite);OE.boite=0;mot('Œuf périmé ! Toute la boîte part à la poubelle.');snd('bad')}
  else if(++OE.boite>=oeufsBoite(G)){OE.boite=0;const g=2**(p.bt||0);mot(`Boîte complète : +${g} graine${g>1?'s':''} !`);snd('win');jeu('boite',null,moi())}else snd('cluck')}
 oeufsPeint()}
document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-o]');if(!b||b.disabled)return;e.preventDefault();oeufsTap(b.dataset.o,+b.dataset.k)});
setInterval(oeufsPeint,120);
