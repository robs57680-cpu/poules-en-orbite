/* L'enclos : la salle d'attente, une seule scène à l'intérieur du poulailler où les poules de tous les joueurs sont ensemble sur la paille.
   Chacune porte son chapeau et son accessoire ; son décor, sa lune, son poulailler et sa fusée sont dans le cadre accroché au-dessus d'elle.
   Sert à l'attente à distance (volee chez l'invité, voleeH chez l'hôte) et à « Prêts au décollage ? ». Chargé avant ui.js. */
const PLUMAGE=['rousse','savante','banquiere','doree','voyante','disco'];PLUMAGE.forEach((k,i)=>HC['j'+i]=HC[k]); // couleurs des plumes, sans leurs accessoires
const TEINTE=['#b8341a','#1c63b0','#2c7a3a','#6a45a8','#96560a','#a12a6b'];
/* Brins de paille, toujours aux mêmes endroits */
const brins=(n,x0,x1,y0,y1,c,g)=>{let r=g,d='';const h=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<n;i++){const x=x0+h()*(x1-x0),y=y0+h()*(y1-y0),a=(h()-.5)*2.4,l=7+h()*11;d+=`M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a)*l).toFixed(1)} ${(Math.sin(a)*l*.6).toFixed(1)}`}return `<path d="${d}" stroke="${c}" stroke-width="2" stroke-linecap="round" fill="none"/>`};
const botte=(x,y,w,h,g)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="7" fill="#d9a036"/><rect width="${w}" height="${h*.3}" rx="7" fill="#f0c25a"/>${brins(Math.round(w*h/110),4,w-16,6,h-5,'#b47c1e',g)}${brins(Math.round(w/9),4,w-16,3,h*.3,'#ffe08a',g+7)}<path d="M${w*.25} 0V${h}M${w*.75} 0V${h}" stroke="#8a4f22" stroke-width="3"/></g>`;
/* Places : [x, y des pattes, taille], rangée du fond d'abord ; h = hauteur de la scène, ye = haut des bottes de paille du fond */
const ENCL={1:{h:250,p:[[200,208,2.1]]},2:{h:250,p:[[118,208,2.1],[282,208,2.1]]},3:{h:250,p:[[70,208,1.8],[200,208,1.8],[330,208,1.8]]},
 4:{h:340,ye:160,p:[[112,164,1.55],[288,164,1.55],[112,300,1.6],[288,300,1.6]]},5:{h:340,ye:160,p:[[112,164,1.5],[288,164,1.5],[70,300,1.5],[200,300,1.5],[330,300,1.5]]},6:{h:340,ye:160,p:[[70,164,1.45],[200,164,1.45],[330,164,1.45],[70,300,1.5],[200,300,1.5],[330,300,1.5]]}};
const cadre=(p,i,x,y,w,h)=>`<path d="M${x-w*.3} ${y}L${x} ${y-9}L${x+w*.3} ${y}" stroke="#2a1a18" stroke-width="1.5" fill="none"/><rect x="${x-w/2-3.5}" y="${y-3.5}" width="${w+7}" height="${h+7}" rx="4" fill="${TEINTE[i]}"/><svg x="${x-w/2}" y="${y}" width="${w}" height="${h}" viewBox="26 20 348 310" preserveAspectRatio="xMidYMid slice">${sceneSVG({hens:[],parts:5,eq:p.eq||{}},i)}</svg>`;
/* Arrivées : une poule entre quand son joueur rejoint. On retient l'heure, pour qu'un nouvel affichage ne relance pas l'animation. */
const ENTREE=1300,ARR={cle:'',t:{}};
/* L : [{p:profil, t:ligne sous le prénom, i:couleur, ok:prêt, d:malus, id, moi}]. cle : la salle, pour savoir qui vient d'arriver ; vide = pas d'arrivées. */
function enclos(L,cle){L=L.slice(0,6);const N=L.length,E=ENCL[N]||ENCL[1],now=Date.now(),neuve=cle&&ARR.cle!==cle;if(neuve){ARR.cle=cle;ARR.t={}}
 const la={};L.forEach((o,k)=>{const id=o.id||o.p.id||o.p.name+k;la[id]=cle&&ARR.t[id]!=null?ARR.t[id]:cle&&(!neuve||o.moi)?now:0;o.t0=la[id]});if(cle)ARR.t=la;
 const nc=Math.max(...[...new Set(E.p.map(q=>q[1]))].map(y=>E.p.filter(q=>q[1]==y).length)),grand=N<4,w=grand?N<3?92:82:N==4?62:54,hc=grand?70:46,sol=E.ye?196:176;
 const cadres=L.map(({p,i=0},k)=>grand?cadre(p,(i??k)%6,E.p[k][0],20,w,hc):cadre(p,(i??k)%6,200+(k-(N-1)/2)*(N==4?92:N==5?78:65),18,w,hc)).join('');
 const poules=L.map(({p,t,i,ok,d,t0},k)=>{const[x,y,s]=E.p[k],c=(i??k)%6,g=x>200,age=now-t0,sub=[d?'Poule hard':'',t].filter(Boolean).join(' · '),lw=Math.min(N>4||N==3?126:150,Math.max(64,p.name.length*9.4+20,sub.length*7+16));
  return `<g class="pj" data-n="${esc(p.name)}"><g ${age<ENTREE?`class="arrive" style="--x:${g?400-x+60:-x-60}px;animation-delay:-${age}ms"`:''}>${hen('j'+c,x,y,s,g,k,eqOf(p.eq,'h'),eqOf(p.eq,'g'))}</g><g transform="translate(${Math.max(lw/2+3,Math.min(397-lw/2,x))} ${y+3})"><rect x="${-lw/2}" width="${lw}" height="${sub?34:20}" rx="9" fill="${TEINTE[c]}" stroke="#fff4dc" stroke-width="1.5"/><text y="15" class="f" font-size="16">${esc(p.name)}</text>${sub?`<text y="29" font-size="13" font-weight="800">${esc(sub)}</text>`:''}${ok?`<g transform="translate(${lw/2-4} 2)"><circle r="9" fill="#2fae4e" stroke="#fff" stroke-width="2"/><path d="M-4 0l3 3 5-6" stroke="#fff" stroke-width="2.5" fill="none"/></g>`:''}</g></g>`});
 const arr=E.ye?poules.filter((_,k)=>E.p[k][1]<200):[],dev=E.ye?poules.filter((_,k)=>E.p[k][1]>=200):poules;
 return `<svg class="enclos" viewBox="0 0 400 ${E.h}" role="img" aria-label="Dans l'enclos : ${esc(liste(L.map(o=>o.p.name)))}">
 <defs><radialGradient id="lueur" cx=".5" cy=".3" r=".75"><stop stop-color="#ffdf8a" stop-opacity=".5"/><stop offset="1" stop-color="#ffdf8a" stop-opacity="0"/></radialGradient></defs>
 <rect width="400" height="${E.h}" fill="#7a4a2c"/>${Array.from({length:10},(_,i)=>`<rect x="${i*40}" width="40" height="${sol}" fill="${i%2?'#855232':'#794829'}"/><path d="M${i*40} 0V${sol}" stroke="#55301a" stroke-width="2"/>`).join('')}
 <rect width="400" height="9" fill="#4a2815"/><rect width="400" height="${sol+20}" fill="url(#lueur)"/>
 <path d="M0 ${sol-4}Q100 ${sol-14} 200 ${sol-5}T400 ${sol-8}V${E.h}H0Z" fill="#e2b04a"/><path d="M0 ${sol+26}Q120 ${sol+12} 240 ${sol+26}T400 ${sol+20}V${E.h}H0Z" fill="#efc566"/>
 ${brins(70,0,385,sol,E.h-4,'#c48f2c',11)}${brins(60,0,385,sol+6,E.h-4,'#ffe59a',29)}
 ${cadres}${E.ye?botte(-8,E.ye,138,42,5)+botte(131,E.ye,138,42,17)+botte(270,E.ye,138,42,23):botte(-26,sol-38,N==3?58:66,44,5)+botte(N==3?368:360,sol-38,66,44,17)}
 ${arr.join('')}${dev.join('')}</svg>`}
/* Côté invité : chaque téléphone publie déjà son profil, et l'hôte la liste de ceux qu'il a acceptés (inv). Une version plus ancienne envoie la même chose. */
function volee(v,moi){const L=[],la=NET.voisins.filter(x=>x.st=='join'&&x.to===v.did&&x.did!==cfg.did).map(x=>propre(x.pf)).filter(Boolean),h=propre(v.pf),lv=p=>'Niveau '+niveau(p.px);let vu=false;
 const toi=()=>{vu=true;L.push({p:moi,t:'C\'est toi',moi:1})};
 L.push(h?{p:{...h,name:net(v.nm)},t:`Chef, niv. ${niveau(h.px)}`}:{p:{name:net(v.nm),bot:1},t:'Chef'});
 for(const n of(Array.isArray(v.inv)?v.inv:[]).slice(0,5).map(net)){const k=la.findIndex(p=>p.name==n);if(k>=0){const[p]=la.splice(k,1);L.push({p,t:lv(p)})}else if(moi&&!vu)toi();else L.push({p:{name:n,bot:1},t:''})}
 if(moi&&!vu)toi();
 /* Dans un lobby de l'appli, le chef annonce aussi le nombre total : le reste, ce sont des bots */
 for(let b=Math.min(JMAX,+(v.lb&&v.lb.n)||0)-L.length,k=0;b>0;b--)L.push({p:{name:'Bot',bot:1},t:'',id:'bot'+k++});return enclos(L,'i'+v.did)}
/* Côté hôte : lui, ceux qui l'ont rejoint, puis les bots, avec de quoi les enlever */
const voleeH=(p,S,B_)=>enclos([{p,t:`Chef, niv. ${niveau(p.px)}`,moi:1},...S.map(x=>({p:x.pf,t:'Niveau '+niveau(x.pf.px)})),...B_.map((k,i)=>({p:{name:BOTS[k].n,eq:BOTS[k].eq,bot:1},t:'',id:'bot'+i}))],'h'+cfg.did)
 +(B_.length?`<div class="row otes">${B_.map((k,i)=>`<button class="btn alt pt" data-a="netmoins" data-v="${i}">Enlever le ${BOTS[k].n.toLowerCase()}</button>`).join('')}</div>`:'');
/* « Prêts au décollage ? » : dans l'ordre de jeu, avec l'avance de graines de chacun */
const enclosG=la=>enclos(G.p.map((_,k)=>(G.first+k)%G.p.length).map((i,k)=>{const p=G.p[i];return{p,i,ok:la.includes(i),d:p.hd,t:(k?k+1+'e':'1er')+(p.av?` : +${p.av}`:'')}}),'');
