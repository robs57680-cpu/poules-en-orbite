/* Mini-jeux d'adresse et de vitesse. Chaque jeu : run(el, r, dur, api) ; api.pts(n) affiche, api.fin(score) termine.
   r est un hasard à graine : les deux joueurs affrontent exactement la même partie. */
const graine=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hs=(k,s)=>`<svg viewBox="-24 -62 52 64" aria-hidden="true">${hen(k,0,0,s||1)}</svg>`;
const tap=(el,sel,f)=>el.addEventListener('pointerdown',e=>{const b=e.target.closest(sel);if(b&&el.contains(b)){e.preventDefault();f(b,e)}});
/* court : 0 en partie normale ; 1, 2 ou 3 pour le chien de garde en facile, moyen, difficile. Plus c'est haut, plus ça va vite. */
const allure=c=>[1,1,.85,.7][c||0];
const MINI={
 taupe:{n:'Tape-renard',t:'Tape les renards qui sortent des trous. Touche une poule et tu perds un point.',u:'pts',dur:15,cd:8,
  run(el,r,dur,api,court){const v=allure(court);let s=0,on=true;el.innerHTML=`<div class="trous">${Array.from({length:9},(_,i)=>`<button data-h="${i}" aria-label="Trou ${i+1}"><i></i></button>`).join('')}</div>`;
   const H=[...el.querySelectorAll('[data-h]')],plan=[];let t=250,dh=[];/* Pour le chien : trois renards sur quatre et jamais deux fois le même trou de suite, pour que l'objectif reste toujours atteignable */
   while(t<dur*1000-500){let h=Math.floor(r()*9),f=r()<.72;if(court){while(dh.includes(h))h=(h+1)%9;dh=[...dh,h].slice(-3);f=plan.length%4!=2}plan.push({t,h,f,d:(1050-t/dur*.35)*v});t+=(620-t/dur*.2)*v}
   const T=plan.map(p=>setTimeout(()=>{const b=H[p.h];if(!on||b.dataset.k)return;b.dataset.k=p.f?'f':'p';b.firstChild.innerHTML=p.f?ic('renard'):hs(['rousse','savante','disco'][p.h%3]);b.classList.add('up');
    const id=b._=Symbol();setTimeout(()=>{if(b._==id){b.classList.remove('up');delete b.dataset.k}},p.d)},p.t));
   tap(el,'[data-h]',b=>{if(!b.dataset.k||!on)return;const f=b.dataset.k=='f';s=Math.max(0,s+(f?1:-1));snd(f?'tap':'no');b.classList.remove('up');b.classList.add(f?'hit':'aie');delete b.dataset.k;b._=null;setTimeout(()=>b.classList.remove('hit','aie'),180);api.pts(s)});
   api.apres(dur,()=>{on=false;T.forEach(clearTimeout);api.fin(s)})}},
 oeufs:{n:'Pluie d\'œufs',t:'Glisse le panier pour attraper les œufs. Un œuf doré vaut 3 points, un œuf pourri en retire 2.',u:'pts',dur:16,cd:9,
  run(el,r,dur,api,court){const vi=allure(court);let s=0,x=.5;el.innerHTML='<div class="ciel"><div class="panier"><svg viewBox="0 0 80 44"><path d="M6 12Q40-16 74 12" stroke="#8a5a34" stroke-width="5" fill="none"/><path d="M4 12H76L66 42H14Z" fill="#c98a4b"/><path d="M7 21H73M10 31H70" stroke="#8a5a34" stroke-width="3"/></svg></div></div>';
   const c=el.firstChild,b=c.firstChild,E=[];let t=.2;while(t<dur-1.7){const k=r();E.push({t,x:.07+r()*.86,v:(1.9-t/dur*.65)*vi,k:court?['n','p','n','n','d','n','p'][E.length%7]:k<.12?'d':k<.34?'p':'n'});t+=(.52-t/dur*.16)*vi}
   const mv=e=>{const q=c.getBoundingClientRect();x=Math.min(.93,Math.max(.07,(e.clientX-q.left)/q.width));b.style.left=x*100+'%'};
   c.addEventListener('pointerdown',mv);c.addEventListener('pointermove',mv);b.style.left='50%';
   api.boucle(now=>{const h=c.clientHeight;for(const e of E){if(e.z)continue;const a=(now-e.t)/e.v;if(a<0)break;
     if(!e.el){e.el=document.createElement('div');e.el.className='oeuf '+e.k;e.el.style.left=e.x*100+'%';c.append(e.el)}
     const y=a*a*.55+a*.45;e.el.style.transform=`translate(-50%,${y*(h-34)-30}px)`;
     if(y>=.9&&y<1.02&&Math.abs(e.x-x)<.13){e.z=1;e.el.remove();s=Math.max(0,s+(e.k=='d'?3:e.k=='p'?-2:1));snd(e.k=='p'?'no':'tap');api.pts(s)}else if(a>1.08){e.z=1;e.el.remove()}}});
   api.apres(dur,()=>api.fin(s))}},
 saut:{n:'Poule de haies',t:'Touche l\'écran pour sauter. Chaque haie franchie vaut 1 point, chaque chute en retire 1.',u:'haies',dur:18,cd:9,
  run(el,r,dur,api,court){const vi=allure(court);let s=0,y=0,v=0,last=0,aie=0;el.innerHTML='<div class="piste"><div class="coureuse">'+hs('rousse')+'</div></div>';const c=el.firstChild,h=c.firstChild,O=[];let t=1.4;while(t<dur-.4){O.push({t});t+=(.95+r()*.75-t/dur*.28)*(vi<1?vi+.08:1)}
   c.addEventListener('pointerdown',e=>{e.preventDefault();if(y<=.01){v=4.7;snd('tap')}});
   api.boucle(now=>{const d=Math.min(.05,now-last);last=now;v-=14.5*d;y=Math.max(0,y+v*d);if(y==0&&v<0)v=0;const W=c.clientWidth;h.style.transform=`translateY(${-y*105}px) rotate(${y>0?-10:0}deg)`;h.style.opacity=now<aie?.45:1;
    for(const o of O){if(o.z)continue;const dx=(o.t-now)/(1.5*vi);if(dx>1.1)break;if(!o.el){o.el=document.createElement('div');o.el.className='haie';c.append(o.el)}
     const X=62+dx*(W-30);o.el.style.transform=`translateX(${X}px)`;
     if(!o.j&&X<74&&X>28&&y<.36){o.j=1;aie=now+.5;s=Math.max(0,s-1);o.el.classList.add('cassee');snd('no');api.pts(s)}
     if(X<26&&!o.j){o.j=1;s++;api.pts(s)}if(X<-20){o.z=1;o.el.remove()}}});
   api.apres(dur,()=>api.fin(s))}},
 pile:{n:'Dans le nid',t:'Arrête l\'œuf le plus près possible du centre du nid. Cinq essais, 20 points au maximum à chaque fois.',u:'pts',dur:0,n1:5,cd:0,n2:3,
  run(el,r,dur,api,court){const N=court?3:5;let k=0,s=0,pos=0,stop=false,ph=r()*2,t0=0;el.innerHTML='<div class="jauge"><div class="nid"></div><div class="nid c"></div><div class="oeuf n"></div></div><p class="f jn" style="font-size:26px;text-align:center">Touche !</p>';
   const j=el.firstChild,o=j.lastChild,m=el.lastChild,go=()=>{j.querySelectorAll('.nid').forEach(n=>n.style.left=j.c*100+'%')};j.c=.3+r()*.4;go();
   api.boucle(now=>{if(stop)return;const a=((now-t0)*(.85+k*.16)/(court>2?.62:court>1?.78:1)+ph)%2;pos=a<1?a:2-a;o.style.left=pos*100+'%'});
   el.addEventListener('pointerdown',e=>{e.preventDefault();if(stop||k>=N)return;stop=true;const d=Math.abs(pos-j.c),g=Math.max(0,Math.round(20*(1-Math.max(0,d-.012)/.2)));s+=g;k++;api.pts(s);snd(g>13?'ok':g?'tap':'no');m.textContent=g==20?'Parfait ! +20':g?'+'+g:'À côté…';
    setTimeout(()=>{if(k>=N)return api.fin(s);j.c=.2+r()*.6;go();m.textContent=`Essai ${k+1} sur ${N}`;stop=false},750)})}},
 intruse:{n:'L\'intruse',t:'Une seule poule n\'est pas comme les autres. Trouve-la, encore et encore. Une erreur retire 1 point.',u:'trouvées',dur:16,cd:9,
  run(el,r,dur,api,court){let s=0,k=[0,0,3,6][court||0],bon=0,on=true;const D=[['rousse','coq'],['savante','rousse'],['ninja','voyante'],['disco','voyante'],['doree','poussin'],['banquiere','ninja'],['rousse','banquiere'],['savante','doree']];
   const go=()=>{const n=k<3?3:k<8?4:5,q=D[Math.floor(r()*D.length)],mir=k>4&&r()<.4;bon=Math.floor(r()*n*n);k++;el.innerHTML=`<div class="grille" style="--n:${n}">${Array.from({length:n*n},(_,i)=>`<button data-h="${i}" aria-label="Poule ${i+1}" ${mir&&i==bon?'style="transform:scaleX(-1)"':''}>${hs(i==bon&&!mir?q[1]:q[0])}</button>`).join('')}</div>`};go();
   tap(el,'[data-h]',b=>{if(!on)return;if(+b.dataset.h==bon){s++;snd('tap');go()}else{s=Math.max(0,s-1);snd('no');b.classList.add('aie')}api.pts(s)});
   api.apres(dur,()=>{on=false;api.fin(s)})}},
 course:{n:'Sprint de basse-cour',t:'Tape gauche, droite, gauche, droite le plus vite possible. Deux fois le même côté ne compte pas.',u:'foulées',dur:9,cd:5,
  run(el,r,dur,api){let s=0,d='';el.innerHTML='<div class="piste sprint"><div class="coureuse">'+hs('disco')+'</div></div><div class="pieds"><button data-h="g">Gauche</button><button data-h="d">Droite</button></div>';const h=el.querySelector('.coureuse');
   tap(el,'[data-h]',b=>{if(b.dataset.h==d)return;d=b.dataset.h;s++;api.pts(s);h.style.left=Math.min(82,s/(dur*8)*82)+'%';h.style.transform=`rotate(${d=='g'?-8:8}deg)`;el.querySelectorAll('[data-h]').forEach(x=>x.classList.toggle('on',x!=b))});
   api.apres(dur,()=>api.fin(s))}},
 reflexe:{n:'Réflexe du coq',t:'Attends que le coq chante, puis tape le plus vite possible. Trop tôt, c\'est zéro pour cet essai.',u:'pts',dur:0,cd:0,
  run(el,r,dur,api,court){const N=court?1:3;let k=0,s=0,t0=0,T;el.innerHTML='<div class="dodo"><div style="width:150px">'+hs('coq')+'</div><b class="f"></b></div>';const c=el.firstChild,m=c.lastChild;
   const go=()=>{t0=0;c.className='dodo';m.textContent='Il dort… attends.';T=setTimeout(()=>{c.className='dodo chante';m.textContent='COCORICO !';t0=performance.now()},1300+r()*2600)};
   const suite=()=>{k++;api.pts(s);t0=-1;setTimeout(()=>k>=N?api.fin(s):go(),1000)};go();
   c.addEventListener('pointerdown',e=>{e.preventDefault();if(t0<0)return;if(!t0){clearTimeout(T);c.className='dodo rate';m.textContent='Trop tôt !';snd('no');return suite()}
    const d=Math.round(performance.now()-t0),g=Math.max(0,1000-d);s+=g;m.textContent=d+' ms';snd('ok');suite()})}}};

/* Lance un mini-jeu dans el. court : version éclair pour le chien de garde */
let miniStop=null;
function jouer(el,k,seed,court,cb){miniStop&&miniStop();const M=MINI[k],dur=court?M.cd:M.dur;let vivant=true,raf=0,t0=0;const L=[];
 el.innerHTML=`<div class="mh"><b class="f">${M.n}</b><span class="pr" id="mpts">0</span></div><div class="mbar"><i></i></div><div class="mz"><div class="decompte f"></div></div>`;
 const z=el.querySelector('.mz'),bar=el.querySelector('.mbar i'),cd=z.firstChild;if(!dur)bar.parentNode.style.visibility='hidden';
 const api={pts(n){const e=el.querySelector('#mpts');if(e)e.textContent=n},boucle(f){L.push(f)},apres(s,f){api.d=s;api.f=f},fin(s){if(!vivant)return;vivant=false;cancelAnimationFrame(raf);miniStop=null;z.style.pointerEvents='none';setTimeout(()=>cb(s),450)}};
 miniStop=()=>{vivant=false;cancelAnimationFrame(raf);miniStop=null};
 const tour=()=>{if(!vivant)return;const now=(performance.now()-t0)/1000;if(api.d){bar.style.width=Math.max(0,100-now/api.d*100)+'%';if(now>=api.d)return api.f()}for(const f of L)f(now);raf=requestAnimationFrame(tour)};
 let c=3;const dec=()=>{if(!vivant)return;if(c){cd.textContent=c--;snd('tap');return setTimeout(dec,550)}z.innerHTML='';const jeu=document.createElement('div');jeu.className='jeu';z.append(jeu);t0=performance.now();M.run(jeu,graine(seed),dur,api,court);tour()};dec()}
