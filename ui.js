/* Affichage de Poules en orbite. Tout est redessiné à partir de G (partie) et de quelques variables locales. */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const KEY='poules-en-orbite',KQ=KEY+'-vues',KP=KEY+'-profils',KG=KEY+'-partie',KC=KEY+'-reglages';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const alea=()=>Math.random().toString(36).slice(2,12);
seen=load(KQ,{});onSeen=()=>store(KQ,seen);
let G=null,role=null,ecran='menu',sub=null,sel=null,cible=null,onglet='d',rapportFin=null,tick=Date.now();
const cfg={did:alea(),me:'',adv:'',len:1,sec:30,son:true,face:true,loc:[],nb:[],ak:{},...load(KC,{})};
const P={};{const x=load(KP,{});for(const k in x){const p=propre(x[k]);if(p&&p.id==k)P[k]=p}}
/* Dans la liste des joueurs, « bot:1 » désigne un bot moyen */
function estBot(k){return /^bot:[012]$/.test(k||'')}
function lesBots(L,H){const lv=Math.max(1,Math.round(H.reduce((s,p)=>s+niveau(p.xp),0)/Math.max(1,H.length))),c={};return(L||[]).map(k=>{c[k]=(c[k]||0)+1;return profilBot(k,c[k]-1,lv)})}
function equipe(L){const H=L.filter(k=>P[k]).map(k=>P[k]),B=lesBots(L.filter(estBot).map(k=>+k[4]),H);let b=0;return L.map(k=>estBot(k)?B[b++]:P[k])}
const sauverP=()=>store(KP,P),sauverC=()=>store(KC,cfg);
{const old=load(KEY+'-cfg',null);if(!Object.keys(P).length&&old&&Array.isArray(old.n)){cfg.len=old.len??1;cfg.sec=old.sec||30;cfg.son=old.son!==false;const ids=old.n.map(n=>{n=net(n).trim().slice(0,12);if(!n)return '';const p=profil(n);P[p.id]=p;return p.id});cfg.me=ids[0]||ids[1];cfg.adv=ids[0]?ids[1]:'';sauverP()}}
if(!Array.isArray(cfg.loc)||!cfg.loc.length)cfg.loc=[cfg.me,cfg.adv].filter(Boolean);cfg.loc=cfg.loc.filter(k=>P[k]||estBot(k));
sauverC();

/* ---------- Sons ---------- */
let AC=null;
function snd(k){if(!cfg.son)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume();
 const S={ok:[[660,0],[880,.1],[1175,.2]],no:[[220,0],[165,.18]],tap:[[520,0]],cluck:[[700,0],[520,.07],[900,.16]],win:[[523,0],[659,.15],[784,.3],[1047,.45],[1319,.65]],bad:[[330,0],[300,.12],[260,.24],[180,.36]]}[k];if(!S)return;
 for(const [f,t] of S){const o=AC.createOscillator(),g=AC.createGain(),T=AC.currentTime+t;o.type=k=='no'||k=='bad'?'sawtooth':'triangle';o.frequency.setValueAtTime(f,T);if(k=='cluck')o.frequency.exponentialRampToValueAtTime(f*.6,T+.07);g.gain.setValueAtTime(.12,T);g.gain.exponentialRampToValueAtTime(.001,T+.16);o.connect(g).connect(AC.destination);o.start(T);o.stop(T+.18)}}catch(e){}}

/* ---------- Liaison avec le moteur ---------- */
const moi=()=>role=='guest'?(G.dids||[]).indexOf(cfg.did):role=='host'&&G.mode=='net'?0:vuPar();
/* Sur un téléphone partagé : le joueur qui a la main, ou le dernier humain qui l'avait si c'est un bot */
let humain=0;
function vuPar(){const o=owner(G),i=o<0?G.cur:o;if(!G.p[i].bot)humain=i;if(!G.p[humain]||G.p[humain].bot)humain=G.p.findIndex(p=>!p.bot);return humain}
const loc=()=>G.mode=='local';
const main=()=>{const o=owner(G);return o<0||(loc()?!G.p[o].bot:o==moi())};
function jeu(a,v,i,force){if(!G)return;if(role=='guest'){if(file.length&&!force&&!['mini','da','boite'].includes(a))return;return envoyer(a,v)}if(act(G,i??moi(),a,v))change(a=='boite')}
/* leger : une boîte d'œufs ne doit pas relancer le minuteur des bots */
function change(leger){const n=Date.now();G.ms+=Math.min(n-tick,120000);tick=n;
 if(G.scr.t=='fin'&&!G.rec){G.rec=G.p.map((p,i)=>bilan(G,i,P[p.id]||profil(p.name)));ranger()}
 store(KG,G.scr.t=='fin'?null:{G,role,ak:cfg.ak});sauverC();if(role=='host')publier({st:'host',g:pubG(),ak:cfg.ak});render();if(!leger)faireJouer()}
/* Programme les actions des bots ; seul l'appareil qui arbitre la partie s'en occupe */
let tourBot=0;const prevus={};
function faireJouer(){if(role=='guest')return;tourBot++;const L=G&&G.p.some(p=>p.bot)?botsPlan(G,tourBot):[],g=G;for(const k in prevus)if(!L.some(x=>x.cle==k)){clearTimeout(prevus[k]);delete prevus[k]}
 for(const x of L)if(!prevus[x.cle])prevus[x.cle]=setTimeout(()=>{delete prevus[x.cle];if(G!==g)return;if(act(G,x.i,x.a,x.v)||(G.scr.t=='hub'&&act(G,x.i,'fin')))change()},x.d*RYTHME)}
let RYTHME=1;
/* Ajoute le résultat aux profils connus de ce téléphone */
function ranger(){G.p.forEach((p,i)=>{const a=P[p.id];if(!a)return;const b=appliquer(a,G,i,G.rec[i]);if(b!==a){P[p.id]=b;DB.ecrire(p.id)}});sauverP()}
function lancer(mode,pf,dids){role=mode=='net'?'host':'local';sub=null;tick=Date.now();G=newGame({mode,len:cfg.len,sec:cfg.sec,dids,pf:pf.map(p=>({id:p.id,name:p.name,eq:p.eq,xp:p.xp,lv:p.lv||niveau(p.xp),bot:p.bot}))});change()}
function revanche(){const A=G.p.map((_,i)=>i).filter(i=>!G.p[i].out&&!separe().includes(i));if(A.length<2)return bulle('Personne d\'autre n\'est connecté pour la revanche.');lancer(G.mode,A.map(i=>G.p[i].bot?{...G.p[i],xp:0}:P[G.p[i].id]||{...profil(G.p[i].name),id:G.p[i].id}),G.dids&&A.map(i=>G.dids[i]))}

/* ---------- Peinture : on ne touche au document que si le contenu change ---------- */
const VU={};
function peint(id,html,cls){const e=$('#'+id);if(cls!=null&&e.className!==cls)e.className=cls;if(VU[id]===html)return false;VU[id]=html;e.innerHTML=html;return true}
const ferme=()=>{if(miniStop)miniStop();peint('ov','','')};
let ovCle='';
function ov(html,c,mid,k){const n=peint('ov',`<div class="in ${mid?'mid':''}">${html}</div>`,'on '+(c==null?'':'c'+c));if(n&&k!==ovCle)$('#ov').scrollTop=0;ovCle=k;return n}
const pan=html=>{const y=$('#pan').scrollTop;if(peint('pan',html))$('#pan').scrollTop=y;oeufsPeint()};
const B=(t,a,v,c,dis)=>`<button class="btn ${c||''}" data-a="${a}" ${v!=null?`data-v="${esc(v)}"`:''} ${dis?'disabled':''}>${t}</button>`;
const GB=(t,a,v,c,dis)=>`<button class="btn ${c||''}" data-g="${a}" data-v="${esc(JSON.stringify(v??null))}" ${dis?'disabled':''}>${t}</button>`;
const nm=i=>esc(G.p[i].name),coul=i=>'j'+i,noms=L=>liste(L.map(nm)),autres=i=>actifs(G).filter(k=>k!=i);
const suivant=()=>{const N=G.p.length;for(let k=1;k<=N;k++){const pos=G.done+k,i=(G.first+(pos<N?pos:pos-N))%N;if(!G.p[i].out)return i}return G.cur};
const tete=(t,ret,dr)=>`<div class="row sp hd"><h2 style="font-size:25px">${t}</h2><span class="row">${dr||''}${B('Retour',ret||'sub',ret?null:'','alt pt')}</span></div>`;
const av=(p,s)=>`<svg viewBox="-30 -66 62 70" aria-hidden="true">${hen('rousse',0,0,1,0,0,eqOf(p.eq,'h'))}</svg>`;
const barreXp=(xp,ap)=>{const l=niveau(ap??xp),a=seuil(l),b=xpNiv(l),f=x=>Math.max(0,Math.min(100,(x-a)/b*100));return `<div class="xp"><i style="width:${f(ap??xp)}%"></i>${ap!=null?`<i style="left:${f(xp)}%;width:${f(ap)-f(xp)}%"></i>`:''}</div>`};

/* Au-delà de la moitié du poulailler et de deux pièces de fusée, les autres ne voient plus où on en est */
const moitie=()=>Math.floor(places(G)/2);
/* ---------- Écran principal d'une partie ---------- */
let sonCle='',toastN='',criT={};
function render(){$('#snd').innerHTML=SON(cfg.son);$('#pause').hidden=!G||G.scr.t=='fin';if(!G)return menus();
 const s=G.scr,m=moi(),v=loc()&&!recolte()?G.cur:m;
 peint('top',G.p.map((p,i)=>`<div class="sc c${i} ${i==G.cur?'cur':''} ${p.out?'parti':''}"><b><span>Niv. ${esc(p.lv)}</span>${esc(p.name)}</b><div><span class="f">${box(IC.grain).replace('<svg','<svg width="20" height="20"')}${esc(p.g)}</span>${i==v||s.t=='fin'?`<span class="dots" role="img" aria-label="Fusée : ${esc(p.parts)} pièces sur 5">${PIECES.map((_,k)=>`<i class="${k<p.parts?'on':''}"></i>`).join('')}</span><span class="esp" role="img" aria-label="${esc(especes(p))} espèces de poules sur ${NBE}">${Object.keys(POULES).map(h=>`<i class="${p.hens.includes(h)?'on':''}"></i>`).join('')}<small>${esc(p.hens.length)}/${places(G)}</small></span>`
  :`<span class="dots" role="img" aria-label="Fusée : ${p.parts<2?esc(p.parts)+' pièce':'2 pièces ou plus'}">${[0,1].map(k=>`<i class="${k<p.parts?'on':''}"></i>`).join('')}<em>${p.parts<2?'':'?'}</em></span><span class="esp"><small>${p.hens.length<moitie()?esc(p.hens.length)+' poule'+(p.hens.length>1?'s':''):moitie()+'+ poules'}</small></span>`}</div></div>`).join(''),'on n'+G.p.length);
 peint('sv',sceneSVG(G.p[s.t=='fin'?G.winner:v],s.t=='fin'?G.winner:v,s.t=='fin'));
 peint('tag',s.t=='fin'?'':`Manche ${esc(G.round)}${G.ev?' · '+EVENTS[G.ev][0]:''}`);
 const k=G.gid+G.n+s.t+(s.ph||'');if(k!=sonCle){sonCle=k;if(s.t=='msg'&&s.snd)snd(s.snd);if(s.t=='q'&&G.q.ph=='done')snd(G.q.win?'ok':'no');if(s.t=='q'&&G.q.ph=='steal')snd('no');if(s.t=='duel'&&s.ph=='res')snd(G.d.w<0?'no':'ok');if(s.t=='fin')snd('win');if(s.t=='mini'&&s.ph=='res')snd('win');if(s.t!='hub')sub=null;
  if(recolte()&&G.cur!=m){if(s.t=='msg'&&!s.sec)bulle(s.h+' : '+s.x);if(s.t=='ev')bulle(EVENTS[G.ev][0]+'. '+evTxt(G))}}
 if(G.toast&&G.toast.n!=toastN){toastN=G.toast.n;bulle(G.toast.x&&G.toast.i!=v?`${G.p[G.toast.i].name} a accompli une mission secrète.`:`${G.p[G.toast.i].name} · ${G.toast.t}`)}
 if(s.t!='duel'||s.ph=='intro')peint('duel','','');
 (VUES[s.t]||(()=>{}))(s,m);horloge()}
let bulleT;function bulle(t){const e=$('#toast');e.textContent=t;e.className='on';clearTimeout(bulleT);bulleT=setTimeout(()=>e.className='',3800)}

const attend=t=>`<p class="grave">${t}</p>`;
const VUES={
 vs(s){ov(`<h2 style="font-size:32px">Prêts au décollage ?</h2><div class="duo n${G.p.length}">${G.p.map((_,k)=>(G.first+k)%G.p.length).map((i,k)=>{const p=G.p[i];return `<div class="carte c${i}">${av(p)}<b class="f" style="font-size:21px;display:block">${esc(p.name)}</b><span class="sm">${p.bot&&BOTS[p.bot-1]?BOTS[p.bot-1].n:'Niveau '+esc(p.lv)}${!p.bot&&G.p.length<4?'<br>'+titre(p.lv):''}</span><br><span class="rang">Joue en ${k?k+1+'e':'1er'}${p.av?` : +${esc(p.av)} graines`:''}</span></div>`}).join('')}</div>
  ${ecarts(G.p)}<p class="sm">Chacun reçoit trois missions secrètes à remplir pendant la partie.</p>${GB('Commencer','start')}`,null,1)},
 ev(s,m){const e=EVENTS[G.ev];if(!main()&&recolte())return spect('lit la gazette',e[0]+'. '+evTxt(G));ov(`<div class="pop" style="width:150px">${ic(G.ev=='theme'?G.evT:e[2])}</div><h2 style="font-size:32px">${e[0]}</h2><p>${evTxt(G)}</p>${main()?GB('D\'accord','ok'):attend(`${nm(G.cur)} lit la gazette…`)}`,null,1)},
 turn(s,m){const p=G.p[G.cur];if(!main())return spect('commence son tour');
  if(complet(G,p))return ov(`<div class="pop" style="width:150px">${ic('coupe')}</div><h2 style="font-size:32px">Le jury est arrivé !</h2><p>${esc(p.name)}, ton poulailler est complet. Il reste une question de niveau Poule : réussis-la et tu gagnes la partie. Une erreur, et une poule s'en va.</p>${GB('Affronter le jury','ok',null,coul(G.cur))}`,G.cur,1);
  const i=income(G,p),V=VOIES[p.voie];
  const fx=[p.fast&&'Le dindon DJ est là : chrono divisé par deux.',p.coq&&'Le coq dictateur impose une question Coq.',p.write&&'Le blaireau a mangé les boutons : il faut écrire les réponses.',p.flip&&'Le poulailler est retourné : réponses à l\'envers.',p.dent&&'Ta fusée est clouée au sol.'].filter(Boolean).join(' ');
  ov(`<div class="pop" style="width:150px">${henI(p.hens[0]||'coq')}</div><h2 style="font-size:32px">${loc()?`À ${esc(p.name)} de jouer !`:'À toi de jouer !'}</h2><p>${i?`Tes poules ont pondu ${i} graines.`:G.ev=='greve'?'Les poules sont en grève : aucune graine.':'Aucune ponte. Le nid est vide.'}${fx?'<br><b>'+fx+'</b>':''}</p>${G.round==1&&V?`<div class="carte but">${ic(V.ic)}<span style="text-align:left"><b>Profil ${V.n}.</b> Deux de tes trois missions vont dans ce sens, mais rien ne t'oblige à les suivre.</span></div>`:''}${GB('C\'est parti','ok',null,coul(G.cur))}`,G.cur,1)},
 hub(s,m){if(!main())return spect('réfléchit à sa stratégie');if(sub&&SUB[sub])return SUB[sub](G.p[G.cur],G.cur);ferme();const p=G.p[G.cur],c=G.cur;
  const ro=p.dent?['Réparer la fusée',G.built?'Au prochain tour':REPARE+' graines']:p.parts<5?['Fusée',`Pièce ${p.parts+1}/5 : ${partCost(G)} graines`]:['Décollage !','Tout est prêt'],T=(a,i,h,t,d)=>`<button class="tile" data-a="sub" data-v="${a}" ${d?'disabled':''}>${ic(i)}<span><b>${h}</b><small>${t}</small></span></button>`;
  pan(`<div class="row sp"><h2 style="font-size:23px">${loc()?'Au tour de '+esc(p.name):'À toi de jouer'}</h2><button class="btn alt pt" data-a="sub" data-v="missions">Missions ${p.md.length}/3</button></div>${avantages(p)}${alerte(c)}
  <div class="grid">${T('choix','quiz','Répondre',G.qLeft?`Encore ${G.qLeft} question${G.qLeft>1?'s':''}`:'Plus de question',!G.qLeft)}${T('fusee','fusee',...ro)}${T('shop','shop','Boutique',`Poules ${p.hens.length}/${places(G)}, espèces ${especes(p)}/${NBE}`)}${T('crasses','renard','Crasses',G.ev=='gentil'?'Interdites':G.nasty?'Déjà fait !':p.bc?'La prochaine est gratuite':'Une par tour',G.nasty||G.ev=='gentil')}</div>
  <div style="height:12px"></div>${GB(G.qLeft?'Finir sans répondre':loc()&&!G.p[suivant()].bot?'Passer le téléphone à '+nm(suivant()):'Finir mon tour','fin',null,G.qLeft?'alt':coul(c))}${loc()?'':cris()}`)},
 cadeau(s,m){if(!main())return spect('ouvre un colis secret');ov(`<div class="pop" style="width:120px">${ic('loto')}</div><h2 style="font-size:30px">Un colis pour toi !</h2><p>Choisis un seul bonus. Les autres ne sauront pas lequel.</p>${s.L.filter(k=>COLIS[k]).map(k=>{const o=COLIS[k];return `<button class="it" data-g="cadeau" data-v="${esc(JSON.stringify(k))}">${ic(VOIES[o.w].ic)}<span><b>${o.n}</b><small>${o.t}</small></span></button>`}).join('')}`,G.cur,1)},
 msg(s,m){const p=G.p[G.cur];if(!main()&&recolte())return s.sec?spect('bricole dans son hangar'):spect('lit un message',s.h+' : '+s.x);ov(`<div class="pop" style="width:150px">${s.ic=='rocket'?fuseeI(p,G.cur):ic(s.ic)}</div><h2 style="font-size:32px">${esc(s.h)}</h2><p>${esc(s.x)}</p>${main()?GB(esc(s.b),'ok',null,coul(G.cur)):attend(`${nm(G.cur)} lit le message…`)}`,G.cur,1)},
 q:question,
 dog(s,m){const d=s.c,a=G.cur,M=MINI[s.g],titreD=`Le chien de ${nm(d)} défie ${nm(a)}`,joue=loc()?s.j.some(i=>!G.p[i].bot):s.j.includes(m);
  if(!joue)return recolte()?spect('',`Le chien de ${G.p[d].name} défie ${G.p[a].name} pour bloquer une crasse.`):ov(`<div style="width:150px">${ic('chien')}</div><h2 style="font-size:30px">${titreD}</h2><p>Si ${nm(d)} gagne ou fait égalité, la crasse est bloquée.</p>`,a,1);
  const att=()=>attend(`On attend ${noms(s.j.filter(i=>s.ph=='intro'?!s.ok[i]:s.sc[i]==null))}…`);
  if(s.ph=='intro')return ov(`<div style="width:120px" class="pop">${ic('chien')}</div><h2 style="font-size:28px">${loc()?titreD:m==d?`${nm(a)} prépare une crasse !`:`Le chien de ${nm(d)} aboie !`}</h2><p>${loc()?`Si ${nm(a)} fait mieux, la crasse passe. Sinon, elle est bloquée.`:m==d?'Fais au moins aussi bien et ton chien la bloque.':`Fais mieux que ${nm(d)} et ta crasse passe.`}</p><div class="carte"><b class="f" style="font-size:21px">${M.n}</b><p class="sm" style="margin:4px auto">${M.t}</p><p><b>Défi éclair, niveau ${DIFF[s.d||0].toLowerCase()}</b></p></div>${loc()?GB(`${nm(s.who)} commence`,'pret',null,coul(s.who)):s.ok[m]?att():GB('Je suis prêt','pret',null,coul(m))}`,m,1);
  if(s.ph=='passe')return VUES.mini(s,m);
  const i=loc()?s.who:m;if(s.sc[i]!=null)return ov(`<h2 style="font-size:30px">Ton score : ${esc(s.sc[i])} ${M.u}</h2>${att()}`,m,1);
  const k='dog'+G.gid+s.seed+i;if(ov(`<div id="mini" data-k="${k}"></div>`,i,0,k))jouer($('#mini'),s.g,s.seed,(s.d||0)+1,x=>jeu('mini',x,i))},
 mini(s,m){const M=MINI[s.g],g=prix(G);
  if(s.ph=='intro')return ov(`<h2 style="font-size:30px">Pause mini-jeu !</h2><div class="carte"><b class="f" style="font-size:24px">${M.n}</b><p style="margin:4px auto">${M.t}</p></div><p>${s.j.length>2?`Le premier empoche ${g} graines, les autres selon leur place.`:`Le gagnant empoche ${g} graines, l'autre ${Math.round(g*.35)}.`}</p>${loc()?GB(`${nm(s.who)} commence`,'pret',null,coul(s.who)):s.ok[m]?attend(`On attend ${noms(s.j.filter(i=>!s.ok[i]))}…`):GB('Je suis prêt','pret',null,coul(m))}`,null,1);
  if(s.ph=='passe')return ov(`<h2 style="font-size:32px">Au tour de ${nm(s.who)}</h2><p>Les scores restent secrets jusqu'à la fin. Même partie, mêmes chances.</p>${GB('C\'est parti','passe',null,coul(s.who))}`,s.who,1);
  if(s.ph=='play'){const i=loc()?s.who:m;if(s.sc[i]!=null)return ov(`<h2 style="font-size:30px">Ton score : ${esc(s.sc[i])} ${M.u}</h2><p>On attend encore ${noms(s.j.filter(x=>s.sc[x]==null))}…</p>`,m,1);const k='mini'+G.gid+G.round+s.g+i;if(ov(`<div id="mini" data-k="${k}"></div>`,i,0,k))jouer($('#mini'),s.g,s.seed,0,x=>jeu('mini',x,i));return}
  ov(`<h2 style="font-size:32px">${s.w<0?'Égalité parfaite':G.p[s.w].name?nm(s.w)+' gagne !':''}</h2><div class="duo n${s.j.length}">${[...s.j].sort((a,b)=>s.sc[b]-s.sc[a]).map(i=>`<div class="carte c${i}">${av(G.p[i])}<b class="f" style="font-size:20px;display:block">${nm(i)}</b><b class="f" style="font-size:34px">${esc(s.sc[i])}</b> ${M.u}<br><b>+${esc(s.r[i])} graines</b></div>`).join('')}</div>${GB('Continuer','minis')}`,null,1)},
 duel(s,m){const f=G.fd;if(s.ph=='intro'){peint('duel','','');return ov(`<div style="width:140px" class="pop">${henI('coq')}</div><h2 style="font-size:32px">${f?'Duel pour la Lune !':'Duel au crépuscule'}</h2><p>${loc()?`<b>${nm(G.d.j[0])} contre ${nm(G.d.j[1])}.</b> Vous jouez en même temps, chacun sur sa moitié d\'écran.`:'Vous jouez en même temps, chacun sur son téléphone. Chaque téléphone mesure ton temps, la connexion ne compte pas.'} La bonne réponse la plus rapide prend le point ; une erreur te bloque. ${f?'Deux points pour gagner la partie.':`Deux points pour empocher ${prix(G)} graines.`}</p>
   ${loc()?`<div class="seg" style="width:100%;max-width:360px"><button data-a="face" data-v="1" class="${cfg.face?'on':''}">Face à face</button><button data-a="face" data-v="0" class="${cfg.face?'':'on'}">Côte à côte</button></div>${GB('Posez le téléphone entre vous','pret')}`:!G.d.j.includes(m)?attend(`${noms(G.d.j)} se préparent. Tu es aux premières loges.`):s.ok[m]?attend(`On attend ${noms(G.d.j.filter(i=>!s.ok[i]))}…`):GB('Je suis prêt','pret',null,coul(m))}`,null,1)}
  ferme();duelVue(s,m)},
 fin(s,m){ferme();const w=G.winner;pan(`<h1 style="font-size:30px;text-align:center">${nm(w)} ${G.via=='poules'?'gagne le concours agricole !':'est sur la Lune !'}</h1><p style="text-align:center;margin:4px 0 10px">${G.via=='poules'?'Médaille d\'or du plus beau poulailler.':'Le fromage est à toi.'} ${noms(G.p.map((_,i)=>i).filter(i=>i!=w))} ${G.p.length>2?'gardent':'garde'} les poussins.</p><div class="duo">${G.p.map((p,i)=>{const r=G.rec&&G.rec[i];if(!r)return'';const a=+p.xp0||0,b=a+(+r.xp||0),l=niveau(b);return p.bot?`<div class="carte c${i}" style="text-align:left"><b class="f" style="font-size:19px">${esc(p.name)}</b><br><span class="sm">${BOTS[p.bot-1]?BOTS[p.bot-1].n:''}<br>${esc(p.parts)} pièces sur 5, ${esc(p.hens.length)} poules</span></div>`:`<div class="carte c${i}" style="text-align:left"><b class="f" style="font-size:19px">${esc(p.name)}</b><div class="row sp sm"><span>Niveau ${l}</span><b>+${esc(r.xp)} XP</b></div>${barreXp(a,b)}${l>niveau(a)?`<p class="sm"><b>Niveau supérieur !</b> ${gains(niveau(a),l)}</p>`:''}</div>`}).join('')}</div>
  <p class="sm" style="text-align:center;margin:8px 0">${esc(G.round)} manches, ${Math.max(1,Math.round(G.ms/60000))} minutes. ${G.p.length==2?face(G.p[0].id,G.p[1].id):''}</p><div class="row">${B('Menu','quitter',null,'alt')}${B('Revanche','revanche',null,coul(w))}</div>
  <div class="grid det" style="align-items:start;gap:16px;margin-top:14px${G.p.filter(p=>!p.bot).length<2?';grid-template-columns:1fr':''}">${G.p.map((p,i)=>p.bot?'':`<div class="sm">${((G.rec&&G.rec[i]&&G.rec[i].L)||[]).map(l=>`<div class="row sp"><span>${esc(l[0])}</span><b>${l[1]<0?'−'+esc(-l[1]):'+'+esc(l[1])}</b></div>`).join('')}${((G.rec&&G.rec[i]&&G.rec[i].ac)||[]).filter(k=>Object.hasOwn(SUCCES,String(k).slice(0,-2))&&PALIERS[k.at(-1)]).map(k=>`<div><b>${SUCCES[k.slice(0,-2)][0]}, ${PALIERS[k.at(-1)]}</b></div>`).join('')}</div>`).join('')}</div>`)}};
let pret='',vise=-1;
const gains=(a,b)=>{const L=Object.values(COS).flatMap(c=>Object.values(c.m).filter(o=>o.l>a&&o.l<=b).map(o=>o.n));return L.length?'Débloqué : '+L.map(esc).join(', ')+'.':''};
const face=(a,b)=>{const p=P[a],q=P[b];if(!p||!q||!p.vs[b])return'';return `Bilan : ${esc(p.name)} ${p.vs[b][0]} – ${p.vs[b][1]} ${esc(q.name)}.`};

/* Vue de celui qui attend, sur deux téléphones */
function spect(t,info){ferme();const m=moi(),p=G.p[G.cur],q=G.p[m];if(!q)return;
 if(recolte())return pan(`<h2 style="font-size:21px">Au tour de ${esc(p.name)}</h2><p class="info">${info?esc(info):`${esc(p.name)} ${esc(t)}…`}</p>${alerte(m)}<div id="oeufs"></div>${cris()}${missions(q)}`);
 pan(`<h2 style="font-size:23px">Au tour de ${esc(p.name)}</h2><p class="sm">${esc(p.name)} ${t}…</p><div class="row sp" style="margin-top:8px"><span class="sm"><b>Sa basse-cour</b></span><span class="minih">${p.hens.map(h=>henI(h)).join('')}${ic('chien').repeat(Math.min(4,p.dog))}</span></div>${missions(q)}${cris()}`)}
const avantages=p=>{const L=[p.bf&&'pièce à moitié prix',p.bp&&'poule à moitié prix',p.bc&&'crasse gratuite',p.dog&&`${p.dog} chien${p.dog>1?'s':''} de garde`,p.fp&&'poules à −30 % ce tour',p.b2&&'deuxième chance',p.bm&&'double montage',p.neuf&&'boulons protégés',p.clo&&'clôture électrique',p.cv&&'ponte doublée'].filter(Boolean);return L.length?`<p class="sm" style="margin:4px 0 0"><b>Tes bonus :</b> ${L.join(', ')}.</p>`:''};
const NBE=Object.keys(POULES).length;
/* Prévient quand un adversaire est sur le point de gagner avec son poulailler */
const alerte=m=>G.p.map((p,i)=>p.out||!complet(G,p)?'':i==m?`<p class="grave" style="margin-top:6px"><b>Ton poulailler est complet !</b> ${p.jr?'Un renard est déjà passé, le garde-chasse veille : aucun autre ne viendra. ':''}Le jury t'attend au début de ton prochain tour.</p>`:`<p class="grave" style="margin-top:6px"><b>Le poulailler de ${nm(i)} est complet !</b> S'il ne perd aucune poule, ${nm(i)} peut gagner au début de son prochain tour en répondant au jury. ${p.jr?'Un renard est déjà passé : le garde-chasse bloque les suivants.':'Un seul renard pourra encore passer.'}</p>`).join('');
const missions=p=>`<div class="carte" style="margin-top:10px">${p.ms.filter(k=>MISSIONS[k]).map(k=>{const M=MISSIONS[k],ok=p.md.includes(k);return `<div class="lig">${ic(ok?'mission':VOIES[M.w].ic)}<span>${M.t}<br><small>${ok?'Gagné':'Pour'} : ${VOIES[M.w].r}</small></span><b>${ok?'Fait':Math.min(M.o,M.v(p)||0)+'/'+M.o}</b></div>`}).join('')}</div>`;
/* Petits cris envoyés à l'autre téléphone */
const CRIS=[[1,'Cot cot ?'],[1,'Bien joué !'],[1,'Tu vas voir…'],[1,'Dépêche-toi !'],[4,'Poule mouillée !'],[8,'Même pas mal'],[12,'Tremble, mortel'],[17,'Je sens le fromage'],[23,'Houston, on a une poule']];
const cris=()=>G.mode!='net'?'':`<div class="cris">${CRIS.map((c,i)=>c[0]<=G.p[moi()].lv?`<button data-a="cri" data-v="${i}">${c[1]}</button>`:'').join('')}</div>`;
function cri(e,i){if(!e||!CRIS[e.k]||!(e.t>(criT[i]||0)))return;const neuf=criT[i];criT[i]=e.t;if(!neuf&&Date.now()-e.t>15000)return;montre(e.k,i)}
let criTo;function montre(k,i){const b=$('#cri');b.textContent=(G&&G.p.length>2?G.p[i].name+' : ':'')+CRIS[k][1];b.className='on '+(i?'d':'g');snd('cluck');clearTimeout(criTo);criTo=setTimeout(()=>b.className=i?'d':'g',2600)}

/* ---------- Sous-écrans du tour ---------- */
const item=(g,v,icon,o,c,dis,note)=>`<button class="it" data-g="${g}" data-v="${esc(JSON.stringify(v))}" ${dis?'disabled':''}>${icon}<span><b>${o.n}</b><small>${o.t}${note?` <strong>${note}</strong>`:''}</small></span><span class="pr" style="flex:none">${c}</span></button>`;
const SUB={
 choix(p,c){if(!G.qLeft){sub=null;return render()}if(!G.themes.includes(sel))sel=G.themes[0];ov(tete('Choisis ta question')+`<div class="th" style="grid-template-columns:repeat(${G.themes.length>3?2:3},1fr)">${G.themes.map(t=>`<button data-a="th" data-v="${esc(t)}" class="${sel==t?'on':''}" aria-pressed="${sel==t}">${ic(t)}${THEMES[t]}${G.ev=='theme'&&G.evT==t?' ×2':''}</button>`).join('')}</div>
  ${[0,1,2].map(l=>`<button class="lv" data-g="ask" data-v="${esc(JSON.stringify({t:sel,l}))}" ${p.coq&&l<2?'disabled':''}>${henI(['poussin','rousse','coq'][l])}<span><b>${NIV[l]}</b>${p.coq&&l<2?'Interdit par le coq dictateur':NIVT[l]}</span><span class="f" style="flex:none">+${gainFor(G,sel,l,p)}</span></button>`).join('')}
  <p class="sm">${p.streak>=2?`Série de ${p.streak} bonnes réponses : +5 graines à chaque fois.`:'Après deux bonnes réponses de suite, chaque réussite rapporte 5 graines de plus.'} En cas d'erreur, ${G.p.length>2?'un adversaire':noms(autres(c))} peut chiper la moitié.${p.mal?` Tes gains comptent déjà ton handicap de ${p.mal} %.`:''}</p>`,c,0,'choix')},
 shop(p,c){ov(tete('Boutique',null,`<span class="pr">${p.g} graines</span>`)+`<h3 style="font-size:19px">Poules (${p.hens.length}/${places(G)}, ${especes(p)} espèces sur ${NBE})</h3><p class="sm">Remplis le poulailler avec les ${NBE} espèces pour gagner autrement qu'en fusée. Chaque poule achetée renchérit la suivante. Dans un même tour, la deuxième coûte deux fois plus, la troisième trois fois.${p.bp?' <b>Ta prochaine poule est à moitié prix.</b>':''}</p>`+Object.entries(POULES).map(([k,o])=>item('hen',k,henI(k),o,henCost(G,k),p.g<henCost(G,k)||p.hens.length>=places(G),p.hens.includes(k)?'':'Pas encore dans ton poulailler.')).join('')
  +'<h3 style="font-size:19px">Bonus</h3>'+Object.entries(BONUS).map(([k,o])=>item('bonus',k,ic(k),o,bonCost(p,k),p.g<bonCost(p,k)||(k=='cafe'&&(p.cafe||!G.qLeft))||(k=='loto'&&G.loto),k=='bec'||k=='swap'?`En stock : ${p[k]}.`:k=='chien'&&p.dog?`Tu en as ${p.dog}.`:k=='cafe'&&p.cafe?'Actif.':'')).join(''),c,0,'shop')},
 crasses(p,c){if(G.nasty){sub=null;return render()}const A=autres(c),plus=A.length>1;if(!A.includes(vise))vise=A[0];
  const L=z=>Object.keys(CRASSES).filter(k=>(CRASSES[k].z||'c')==z).map(k=>{const o=CRASSES[k],n=crNon(G,k,vise);return item('cr',{k,c:vise},ic(o.i||k),o,crCost(G,k),p.g<crCost(G,k)||n,n)}).join(''),H=t=>`<h3 style="font-size:19px">${t}</h3>`;
  ov(tete('Crasses',null,`<span class="pr">${p.g} graines</span>`)+`<p>Une seule par tour${plus?'':`, contre ${nm(vise)}`}.${p.bc?' <b>La prochaine est gratuite, jusqu\'à 50 graines.</b>':''}</p>`+(plus?H('Contre un seul')+`<div class="cibles">${A.map(i=>`<button class="c${i} ${vise==i?'on':''}" data-a="viser" data-v="${i}" aria-pressed="${vise==i}">${nm(i)}</button>`).join('')}</div>${L('c')}${H('Au hasard')}${L('h')}${H('Contre tout le monde')}<p class="sm">Les chiens de garde n'y peuvent rien. Une poule ninja, si.</p>${L('t')}`:L('h')+L('c')),c,0,'crasses')},
 missions(p,c){ov(tete('Tes missions')+`<p>${VOIES[p.voie]?`<b>Profil ${VOIES[p.voie].n}.</b> `:''}Chaque mission donne un avantage tout de suite et 15 XP en fin de partie.</p>`+missions(p),c,0,'missions')},
 fusee(p,c){const x=PIECES[p.parts],co=partCost(G);if(p.dent)return ov(`<h2 style="font-size:28px">Fusée clouée au sol</h2><p>Un boulon manque. Pour réparer, il faut réussir une question de niveau Poule. La réparation prend la place du montage de ce tour. En cas d'échec, tu gardes tes graines.</p>${G.built?'<p><b>Une seule tentative par tour.</b></p>':''}${GB(p.g<REPARE?`Il manque ${REPARE-p.g} graines`:`Réparer pour ${REPARE} graines`,'repare',null,'',p.g<REPARE||G.built)}${B('Retour','sub','','alt')}`,c,0,'fusee');
  ov(`<div class="mid" style="display:flex;flex-direction:column">${fuseeI(p,c).replace('<svg','<svg style="background:#0f5560;border-radius:16px;width:100%;height:min(34vh,260px)"')}</div>
  ${x?`<h2 style="font-size:27px">${x.n}</h2><p>${x.t}</p><p>Pour visser la pièce, il faut réussir une question de niveau Poule. En cas d'échec, tu gardes tes graines.</p>${G.built&&!p.bm?'<p><b>Un seul montage par tour.</b></p>':''}${GB(p.g<co?`Il manque ${co-p.g} graines`:`Monter pour ${co} graines`,'build',null,coul(c),p.g<co||(G.built&&!p.bm))}`
  :`<h2 style="font-size:27px">Compte à rebours</h2><p>Trois questions : Poussin, Poule, puis Coq. Avec deux bonnes réponses, tu décolles et tu gagnes.</p>${G.built?'<p><b>Le réacteur doit refroidir jusqu\'au prochain tour.</b></p>':''}${GB('3, 2, 1…','launch',null,coul(c),G.built)}`}${B('Retour','sub','','alt')}`,c,0,'fusee')}};

/* ---------- Questions ---------- */
let val='',valQ='',T={k:''};
function question(s,m){const q=G.q,a=owner(G),st=q.steal,qui=st?q.by:G.cur,p=G.p[qui],me=main();
 if(!me&&recolte()&&G.cur!=m&&!(st&&q.by==m&&q.ph=='done'))return spect(q.ph=='jury'?'attend le verdict du jury':q.mode=='launch'?'tente le décollage':q.mode=='concours'?'répond au jury du concours':'répond à une question',q.ph=='done'?`${q.q} Réponse : ${q.good}. ${q.win?(st?G.p[q.by].name+' chipe !':'Réussi !'):'Raté.'}`:st?`${G.p[q.by].name} tente de chiper la question…`:'');
 if(valQ!=q.id){valQ=q.id;val=''}
 if(q.ph=='jury'){return ov(`<h2 style="font-size:28px">${me?`${nm(a)}, à toi de juger !`:`${nm(a)} examine la réponse…`}</h2><p>${esc(q.q)}</p><div class="carte"><span class="sm">${nm(G.cur)} a écrit</span><b class="f" style="display:block;font-size:26px;overflow-wrap:anywhere">${esc(q.jury)}</b></div>
  <div class="carte" style="background:var(--moon)"><span class="sm">La bonne réponse</span><b class="f" style="display:block;font-size:26px">${esc(q.good)}</b></div>${me?GB('Je valide','juge',true,coul(a))+GB('Je refuse','juge',false,'alt'):''}`,a,1,'jury'+q.id)}
 const done=q.ph=='done',ask=q.ph=='ask',wr=q.w&&ask&&me,two=q.ans.every(x=>x.length<=17),dis=!me||done;
 const titreQ=q.title||(st?(me&&!loc()&&!done?'Tu peux chiper !':G.p[qui].name+' peut chiper !'):THEMES[q.t]+' · '+NIV[q.l]);
 const neuf=ov(`<div class="row sp"><b class="f" style="font-size:19px">${esc(titreQ)}</b><span class="pr">${q.mode=='double'?'±'+esc(q.bet):q.gain?'+'+esc(q.gain):NIV[q.l]}</span></div><div id="bar" style="visibility:${done?'hidden':'visible'}"><i></i></div>${!me&&!done?attend(`${nm(a)} réfléchit…`):''}<div class="q" ${wr?'style="margin:0"':''}>${esc(q.q)}</div>
 ${wr?`<input type="text" id="ed" placeholder="Écris ta réponse" aria-label="Ta réponse" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done">${q.hint?`<p><b>Indice : ${esc(q.hint)}</b></p>`:''}${B('Valider','ecrit',null,coul(G.cur))}<p class="sm">Accents facultatifs. En cas de faute, ${G.p[p.wby]?nm(p.wby):'un adversaire'} décide si ça compte.</p>`
  :`<div class="an ${two?'two':''} ${G.p[G.cur].flip&&ask&&me?'flip':''}">${q.ans.map((x,i)=>`<button data-g="rep" data-v="${i}" ${dis||q.out.includes(i)?'disabled':''} class="${done&&x==q.good?'good':q.bad==i?'bad':q.out.includes(i)?'out':''}"><span>${esc(x)}</span></button>`).join('')}</div>`}
 ${ask&&me?`<div class="jk"><button data-g="bec" data-v="null" ${p.bec&&!q.out.length&&!q.hint?'':'disabled'}>Coup de bec (${esc(p.bec)})</button><button data-g="swap" data-v="null" ${p.swap?'':'disabled'}>Tata Gisèle (${esc(p.swap)})</button></div>`:st&&!done&&me?GB('Je passe','rep',-1,'alt'):''}
 ${done?`<div class="pop" style="text-align:center"><b class="f" style="font-size:20px">${esc(q.m)}</b></div>${me?`${q.win&&!st&&q.mode=='turn'&&!G.dbl?GB(`Quitte ou double (±${esc(q.gain)})`,'double',null,'vert'):''}${GB('Continuer','suite',null,coul(G.cur))}`:attend(`${nm(G.cur)} continue…`)}`:''}`,qui,0,q.id);
 if(neuf&&wr){const e=$('#ed');e.value=val;e.focus()}if(neuf&&done)$('#ov').scrollTop=9999;
 const k=G.gid+q.id+q.ph+(st?q.by:'');if(!done&&T.k!=k)T={k,t0:Date.now(),d:temps(G)*1000,moi:me}}
function ecrit(){if(val.trim())jeu('txt',val)}
/* Une seule horloge pour les questions et les duels */
function horloge(){if(!G)return;const s=G.scr;
 if(s.t=='q'&&G.q.ph!='done'&&G.q.ph!='jury'){const r=1-(Date.now()-T.t0)/T.d,b=$('#bar i');if(b){b.style.width=Math.max(0,r*100)+'%';b.style.background=r<.3?'var(--red)':''}if(r<=0&&main()&&T.fini!=T.k&&!T.f){T.f=1;G.q.w&&G.q.ph=='ask'?jeu('txt',val,null,1):jeu('rep',-1,null,1)}}
 if(s.t=='duel')duelTic()}
setInterval(()=>{horloge();const L=G&&G.scr.t!='fin'?separe():[],e=$('#lien');if(!L.length){absent=0;if(lienVu){lienVu='';e.className='';e.textContent=''}return}
 absent=absent||Date.now();if(Date.now()-absent<3500)return;const k=L.join();if(k==lienVu)return;lienVu=k;e.className='on';
 e.innerHTML=`Connexion perdue avec ${noms(L)}. La partie attend.${role=='host'&&actifs(G).length>2?B2(L[0]):''}`},100);
const B2=i=>`<button data-a="retirer" data-v="${i}">Continuer sans ${nm(i)}</button>`;
let absent=0,lienVu='';

/* ---------- Duels ---------- */
let D={k:''};
function duelVue(s,m){const d=G.d,k=G.gid+d.s+'-'+d.k;if(D.k!=k)D={k,t0:performance.now()+1500,ouvert:false,dit:{}};
 const verrou=s.ph=='play'&&!D.ouvert,fini=s.ph=='res',H=loc()?d.j:[d.j.includes(m)?m:d.j[0]],vois=!loc()&&!d.j.includes(m),score=d.j.map(i=>`${nm(i)} ${esc(d.pts[i])}`).join(' · ');
 peint('duel',H.map((i,rg)=>{const a=d.a[i];return `<div class="half c${i} ${loc()&&rg==0&&cfg.face&&!G.p[H[1]].bot&&!G.p[i].bot?'turn':''} ${a&&!fini?'block':''}"><p>${loc()?`${nm(i)} : ${esc(d.pts[i])} point${d.pts[i]>1?'s':''}`:score}</p><div class="q">${verrou?'Prêts ? '+THEMES[d.q.t]:esc(d.q.q)}</div>
  ${verrou?'':`<div class="an">${d.q.ans.map((x,j)=>`<button data-d="${i}${j}" ${a||fini||vois||G.p[i].bot||D.dit[i]?'disabled':''} class="${fini&&x==d.q.good?'good':fini&&a&&a.r==j?'bad':''}">${esc(x)}</button>`).join('')}</div>`}
  <p>${fini?(d.w<0?'Personne ! Les poules sont consternées.':vois?`Point pour ${nm(d.w)} !`:d.w==i?'Point pour toi !':(d.j.length>2?`${nm(d.w)} a été plus rapide.`:'Trop lent, mon poulet.'))+(loc()?'':d.j.filter(x=>d.a[x]&&d.a[x].ok).length>1?`<br>${d.j.filter(x=>d.a[x]&&d.a[x].ok).sort((x,y)=>d.a[x].ms-d.a[y].ms).map(x=>`${nm(x)} ${(d.a[x].ms/1000).toFixed(2)} s`).join(' · ')}`:''):a?(a.ok?'Bonne réponse ! On compare les temps…':'Bloqué ! Les autres réfléchissent.'):'&nbsp;'}</p></div>`}).join(''),'on'+(loc()?'':' seul'));
 if(fini&&role!='guest'&&D.suite!=D.k){D.suite=D.k;const g=G;setTimeout(()=>{if(G==g&&G.scr.t=='duel'&&G.scr.ph=='res')jeu('dnext',null,actifs(G)[0])},2800)}}
function duelTic(){const s=G.scr;if(s.ph!='play'||!G.d||D.k!=G.gid+G.d.s+'-'+G.d.k)return;const el=performance.now()-D.t0;if(!D.ouvert&&el>=0){D.ouvert=true;return render()}if(el<0)return;
 for(const i of loc()?G.d.j:G.d.j.filter(x=>x==moi())){if(G.d.a[i]||D.dit[i])continue;const mieux=Math.min(...G.d.j.map(x=>G.d.a[x]&&G.d.a[x].ok?G.d.a[x].ms:1/0));if(el>20000||(!loc()&&el>=mieux))dire(i,-1,el)}}
function dire(i,r,ms){if(D.dit[i])return;D.dit[i]=1;jeu('da',{k:G.d.k,r,ms:Math.round(ms)},i);if(role=='guest')render()}
document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-d]');if(!b||b.disabled||!D.ouvert)return;const i=+b.dataset.d[0],r=+b.dataset.d[1];snd(G.d.q.ans[r]==G.d.q.good?'ok':'no');dire(i,r,performance.now()-D.t0)});

/* ---------- Menus ---------- */
const sommes=p=>Object.values(p.th).reduce((s,x)=>[s[0]+x[0],s[1]+x[1]],[0,0]);
const tri=()=>Object.values(P).sort((a,b)=>b.xp-a.xp||a.name.localeCompare(b.name));
function menus(){peint('top','','');peint('duel','','');peint('tag','');const p=P[ecran=='perso'||ecran=='profil'?cible:cfg.me];
 peint('sv',sceneSVG({hens:['disco','savante','rousse','ninja'],parts:5,eq:p?p.eq:{}},0));(ECR[ecran]||ECR.menu)(p)}
const carteP=(p,txt)=>`<div class="row"><span style="width:64px;flex:none">${av(p)}</span><span style="flex:1"><b class="f" style="font-size:21px;display:block">${esc(p.name)}</b><span class="sm">Niveau ${niveau(p.xp)} · ${titre(niveau(p.xp))}</span>${barreXp(p.xp)}${txt||''}</span></div>`;
const ECR={
 menu(p){ferme();const sv=load(KG,null),v=NET.voisins.find(ouvert);
  pan(`<h1 style="font-size:34px;text-align:center;margin-bottom:8px">Poules en orbite</h1>${MAJ.bouton()}${p?carteP(p):''}
  <div style="display:grid;gap:10px;margin-top:12px">${v?B(`${esc(net(v.nm))} ${v.g?'joue avec toi : reprendre':'t\'attend : rejoindre'}`,'online',null,'vert'):''}${sv?B(`Reprendre la partie de ${esc(liste(sv.G.p.map(p=>p.name)))}`,'reprendre'):''}<div class="gros"><button class="btn ${sv?'alt':''}" data-a="online">${ic('tel')}Chacun son téléphone</button><button class="btn alt" data-a="va" data-v="local">${ic('un')}Un seul téléphone</button></div>${B('Jouer contre des bots','solo',null,'alt')}</div>
  <div class="trois"><button data-a="${p?'profil':'profils'}" data-v="${p?p.id:''}">${ic('style')}Profil et style</button><button data-a="va" data-v="stade">${ic('stade')}Entraînement</button><button data-a="va" data-v="regles">${ic('mission')}Règles</button></div>
  <p class="sm" style="text-align:center;margin-top:10px">Questions encore jamais posées : ${total(left)} sur ${total((t,l)=>lines(t,l).length)}</p>${MAJ.pied()}`)},
 local(){cfg.loc=cfg.loc.filter(k=>P[k]||estBot(k));const L=equipe(cfg.loc),n=L.length,h=L.filter(p=>!p.bot).length,co=h==1&&n>1?L.filter(p=>p.bot).reduce((s,p)=>s+BOTS[p.bot-1].x,0)/(n-1):1;
  ov(tete('Sur ce téléphone','menu')+`<div class="duo n${n}">${L.map((p,i)=>`<div class="boite"><button class="carte c${i}" ${p.bot?'disabled style="opacity:1"':`data-a="choisir" data-v="l${i}"`}>${av(p)}<b class="f" style="font-size:20px;display:block">${esc(p.name)}</b><span class="sm">${p.bot?BOTS[p.bot-1].n:'Niveau '+niveau(p.xp)}</span></button>${n>2||p.bot?`<button class="x" data-a="enlever" data-v="${i}" aria-label="Enlever ${esc(p.name)}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3L17 17M17 3L3 17" stroke="#2a1a18" stroke-width="3"/></svg></button>`:''}</div>`).join('')}${n<JMAX?`<button class="carte plus" data-a="choisir" data-v="l${n}"><b class="f" style="font-size:20px;display:block">${n?'Ajouter un joueur':'Choisir un joueur'}</b><span class="sm">De 2 à ${JMAX} en tout</span></button>`:''}</div>${ajouts('ajoutbot',n<JMAX)}
  ${co<1?`<p class="sm" style="text-align:center">Contre ${n>2?'ces bots':'ce bot'}, l'XP est multipliée par ${co.toFixed(2).replace(/0$/,'').replace('.',',')}.</p>`:''}${n>1?ecarts(L.map(p=>({name:p.name,lv:p.lv||niveau(p.xp)}))):''}${n==2&&h==2?`<p class="sm" style="text-align:center">${face(L[0].id,L[1].id)}</p>`:''}${reglages(Math.max(2,n))}${B(n>2?`Décoller à ${n} !`:'Décoller !','golocal',null,'',n<2||!h)}`,null,0,'local')},
 online(p){if(window.PONT){const X=window.PONT;if(!X.pret)return ov(tete('Chacun son téléphone','menu')+attend('L\'adresse Firebase manque encore dans le fichier config.js. En attendant, vous pouvez jouer sur un seul téléphone.')+B('Jouer sur un seul téléphone','va','local'),null,0,'pont0');
   if(!X.code())return ov(tete('Chacun son téléphone','menu')+`<h2 style="font-size:26px">Crée votre poulailler</h2><p>C'est un espace privé pour toi et tes adversaires. Tu obtiens un lien à leur envoyer : en l'ouvrant, ils arrivent directement chez vous. À faire une seule fois.</p>${B('Créer notre poulailler','poulailler')}<p class="sm">Quelqu'un l'a déjà créé ? Demande-lui son lien et ouvre-le.</p>`,null,0,'pont1')}
  const e=NET.etat,H=NET.voisins.filter(ouvert),S=role=='host'?salle():[],NB_=(cfg.nb||[]).filter(k=>BOTS[k]),hote=role=='guest'&&NET.voisins.find(v=>v.did===cfg.to);
  ov(tete('Chacun son téléphone','quitnet')+(p?`<button class="carte" data-a="choisir" data-v="me" style="text-align:left">${carteP(p,'<span class="sm">Toucher pour changer de profil</span>')}</button>`:B('Choisir mon profil','choisir','me'))
  +(NET.refus?attend(esc(NET.refus)):'')+MAJ.bouton()
  +(role=='guest'?(hote?`<div class="carte" style="text-align:center"><b class="f" style="font-size:22px">Tu es chez ${esc(net(hote.nm))}</b><p>${Array.isArray(hote.inv)&&hote.inv.length?'Déjà là : '+esc(liste(hote.inv.slice(0,5).map(net)))+'.<br>':''}La partie démarre quand ${esc(net(hote.nm))} la lance.</p></div>`:attend('On cherche la partie…'))+B('Annuler','fermer',null,'alt'):role=='host'?`<div class="carte"><b class="f" style="font-size:22px">Joueurs (${S.length+1+NB_.length} sur ${JNET()} max)</b><div class="lig"><span>${p?esc(p.name):''}</span><b>hôte</b></div>${S.map(x=>`<div class="lig"><span>${esc(x.pf.name)}</span><b>niveau ${niveau(x.pf.xp)}</b></div>`).join('')}${NB_.map((k,i)=>`<div class="lig"><span>${BOTS[k].n}</span><button class="btn alt pt" data-a="netmoins" data-v="${i}">Enlever</button></div>`).join('')}</div>${NET.double?attend(`${esc(NET.double)} est déjà pris : deux joueurs ont choisi le même profil.`):''}${ajouts('netbot',S.length+1+NB_.length<JNET())}${B(S.length?`Lancer à ${S.length+1+NB_.length} joueurs`:'En attente de joueurs…','lancernet',null,'vert',!S.length)}${reglages(S.length+1+NB_.length)}<div class="carte" style="text-align:center"><p class="sm">Sur chaque autre téléphone, ouvre ${window.PONT?'le lien de votre poulailler':'cette même page'}, touche « Chacun son téléphone », puis « Rejoindre ${p?esc(p.name):''} ».</p></div>${window.PONT?B('Envoyer le lien','lien',null,'alt'):''}${B('Annuler','fermer',null,'alt')}`
  :e=='ok'?`${H.map(v=>B(`${v.g?'Reprendre avec':'Rejoindre'} ${esc(net(v.nm))}`,'rejoindre',v.did,'vert',!p)).join('')}${B('Créer une partie','creer',null,H.length?'alt':'',!p)}<p class="sm">De 2 à ${JNET()} joueurs : l'un crée la partie, les autres la rejoignent. ${window.PONT?'Première fois ? Envoie-leur le lien de votre poulailler.':'Il faut que cette page soit ouverte sur chaque téléphone, avec un compte Claude qui y a accès.'}</p>${window.PONT?B('Envoyer le lien','lien',null,'alt'):'<claude-share></claude-share>'}`
  :e=='connexion'?attend('Connexion en cours…'):`<p class="grave"><b>Le jeu à distance n'est pas disponible ici.</b> ${window.PONT?'La base Firebase ne répond pas : vérifie ta connexion et le réglage du jeu.':'Il fonctionne quand la page est ouverte depuis Claude, avec un compte connecté qui y a accès.'} Vous pouvez toujours jouer ensemble sur ce téléphone.</p>${B('Jouer sur un seul téléphone','va','local')}`),null,0,'online')},
 profils(){ov(tete('Choisis un profil',choix()?'retourchoix':'menu')+tri().map(p=>`<button class="carte" style="text-align:left" data-a="prendre" data-v="${p.id}">${carteP(p)}</button>`).join('')+`<div class="carte"><b class="f" style="font-size:20px">Nouveau profil</b><div class="row" style="margin-top:6px"><input type="text" id="nv" maxlength="12" placeholder="Prénom" aria-label="Prénom du nouveau profil" style="--c:var(--ink);flex:1">${B('Créer','creerp',null,'pt')}</div></div>`,null,0,'profils')},
 profil(p){if(!p){ecran='menu';return menus()}const [ok,tot]=sommes(p);ov(tete('Profil','menu')+`<div class="carte">${carteP(p,`<span class="sm">${p.xp-seuil(niveau(p.xp))} / ${xpNiv(niveau(p.xp))} XP</span>`)}</div>${B('Personnaliser mon écran','va','perso')}<div class="carte"><div class="lig"><span>Parties gagnées</span><b>${p.w} sur ${p.n}</b></div><div class="lig"><span>Bonnes réponses</span><b>${tot?Math.round(ok/tot*100)+' %':'–'}</b></div>${Object.keys(p.vs).filter(k=>P[k]).map(k=>`<div class="lig"><span>Contre ${esc(P[k].name)}</span><b>${p.vs[k][0]} – ${p.vs[k][1]}</b></div>`).join('')}</div>
  <div class="carte"><b class="f" style="font-size:20px">Ce que tu sais</b>${Object.keys(THEMES).map(t=>{const x=p.th[t]||[0,0],r=x[1]?Math.round(x[0]/x[1]*100):0;return `<div class="barre"><span>${THEMES[t]}</span><div class="xp"><i style="width:${r}%"></i></div><b>${x[1]?r+' %':'–'}</b></div>`}).join('')}</div>
  <div class="carte"><b class="f" style="font-size:20px">Succès (${nbSucces(p)}/${NBS})</b><p class="sm">Trois paliers chacun : bronze, argent, or. Ils se gagnent sur plusieurs parties et rapportent ${XPS.join(', ')} XP.</p>${Object.keys(SUCCES).map(k=>{const n=palier(p,k),c=Math.min(2,n),o=SUCCES[k][3][c],x=Math.min(o,SUCCES[k][2](p));return `<div class="lig">${ic(n?'coupe':'cadenas')}<span><b>${SUCCES[k][0]}</b><br>${succesTxt(k,c)}<div class="xp" style="height:8px;margin-top:4px"><i style="width:${x/o*100}%"></i></div></span><span style="flex:none;text-align:right"><span class="pal">${[0,1,2].map(j=>`<i class="${j<n?'p'+j:''}"></i>`).join('')}</span><small>${x}/${o}</small></span></div>`}).join('')}</div>${B('Changer de profil','profils',null,'alt')}`,null,0,'profil')},
 perso(p){if(!p){ecran='menu';return menus()}ferme();const l=niveau(p.xp),C=COS[onglet],cur=eqOf(p.eq,onglet),A=(k,o)=>onglet=='d'?`<svg viewBox="0 0 60 40" preserveAspectRatio="none"><path d="M0 0H60V24H0Z" fill="${o.s[0]}"/><path d="M0 12H60V26H0Z" fill="${o.s[1]}"/><path d="M0 20H60V30H0Z" fill="${o.s[2]}"/><path d="M0 27Q20 22 60 28V40H0Z" fill="${o.g[1]}"/><path d="M0 34Q30 29 60 35V40H0Z" fill="${o.g[2]}"/></svg>`:onglet=='r'?`<svg viewBox="-64 -92 128 52"><path d="M-58-44L0-88L58-44Z" fill="${(o.c||['#d8432a'])[0]}"/><path d="M0-88L58-44H18Z" fill="${(o.c||[0,'#8d2411'])[1]}"/></svg>`:onglet=='h'?`<svg viewBox="-30 -66 62 70">${hen('savante',0,0,1,0,0,k)}</svg>`:`<svg viewBox="0 0 100 180">${rocket({parts:5,sk:k},'#d8432a',50,166,1)}</svg>`;
  pan(`<div class="row sp"><h2 style="font-size:22px">Style de ${esc(p.name)}</h2>${B('Retour','profil',p.id,'alt pt')}</div><div class="seg">${Object.keys(COS).map(k=>`<button data-a="onglet" data-v="${k}" class="${k==onglet?'on':''}">${COS[k].n}</button>`).join('')}</div>
  <div class="cosm">${Object.entries(C.m).map(([k,o])=>`<button data-a="equiper" data-v="${k}" class="${k==cur?'on':''} ${o.l>l?'off':''}" ${o.l>l?'disabled':''} aria-pressed="${k==cur}">${A(k,o)}${o.n}${o.l>l?`<br>Niveau ${o.l}<span class="cad">${ic('cadenas')}</span>`:''}</button>`).join('')}</div>`)},
 stade(p){ov(tete('Entraînement','menu')+`<p>Les onze mini-jeux, en solo. Battre ton record rapporte 5 XP, dans la limite de 20 XP par jour.</p>${MINIS.map(k=>`<button class="it" data-a="train" data-v="${k}"><span><b>${MINI[k].n}</b><small>${tri().filter(x=>x.rec[k]).sort((a,b)=>b.rec[k]-a.rec[k]).slice(0,3).map(x=>`${esc(x.name)} ${x.rec[k]}`).join(' · ')||'Aucun record'}</small></span><span class="pr" style="flex:none">Jouer</span></button>`).join('')}`,null,0,'stade')},
 train(p){const k=cible,M=MINI[k];if(!rapportFin)return ov(`<h2 style="font-size:30px">${M.n}</h2><p>${M.t}</p>${p&&p.rec[k]?`<p>Ton record : <b>${p.rec[k]} ${M.u}</b></p>`:''}${B('Jouer','jouer',k)}${B('Retour','va','stade','alt')}`,null,1,'train');
  if(rapportFin.s==null){const id='tr'+rapportFin.id;if(ov(`<div id="mini" data-k="${id}"></div>`,null,0,id))jouer($('#mini'),k,rnd(1e9),false,finTrain);return}
  ov(`<h2 style="font-size:52px">${rapportFin.s}</h2><p>${M.u}</p><p><b>${rapportFin.t}</b></p>${B('Rejouer','jouer',k)}${B('Retour','va','stade','alt')}`,null,1,'trainfin')},
 regles(){ov(tete('Règles du poulailler','menu')+`<ol>
 <li>De 2 à 6 joueurs, et deux façons de gagner. <b>La fusée :</b> assembler ses 5 pièces puis réussir le décollage. <b>Le poulailler :</b> le remplir avec au moins une poule de chaque espèce, le garder complet jusqu'au début de son tour suivant, puis réussir la question du jury. Une erreur, et une poule s'en va.</li>
 <li>Tant qu'un poulailler complet attend le jury, un seul renard peut y tenter sa chance, qu'il réussisse ou non. Ensuite, le garde-chasse bloque les autres.</li>
 <li>Il faut de 9 à 13 poules selon la durée choisie et le nombre de joueurs. Chaque poule renchérit la suivante. Dans un même tour, la deuxième coûte deux fois plus, la troisième trois fois : mieux vaut étaler ses achats.</li>
 <li>Pendant le tour des autres, récolte tes œufs, si chacun a son téléphone ou si tu joues seul contre des bots. Une boîte contient 4 œufs à deux joueurs, puis 6, 8, 10 et 12 à six. Les boîtes rapportent 1, 2, 4, 8 puis 16 graines, cinq au plus entre deux de tes tours. Un œuf périmé dans une boîte, et toute la boîte est perdue. Si tu jettes un œuf frais, la poule vexée ne pond plus pendant 10 secondes.</li>
 <li>On joue toujours dans le même ordre. Plus tu joues tard dans la manche, plus tu démarres avec des graines.</li>
 <li>À chaque tour, tu as 2 questions, ou une seule à partir de 4 joueurs. Tu choisis le thème et la difficulté : 10, 22 ou 40 graines.</li>
 <li>Bonne réponse ? Une fois par tour, tu peux tenter le quitte ou double sur une question de même niveau.</li>
 <li>Si tu te trompes, un adversaire peut chiper la moitié des graines en trouvant la réponse. Il découvre la question avec ses six réponses, sans savoir laquelle tu as choisie. À plusieurs, chacun a sa chance à tour de rôle ; s'il passe, le suivant peut tenter.</li>
 <li>Tes graines achètent des poules, des bonus, des crasses et des pièces de fusée.</li>
 <li>Quand un chien de garde aboie, l'auteur de la crasse et sa victime s'affrontent dans un défi éclair tiré au sort. La crasse passe seulement si son auteur fait mieux. Tu peux avoir plusieurs chiens : chacun sert une fois, et le prix double pour chaque chien que tu as déjà. Une poule ninja a 15 % de chances d'esquiver la crasse avant même qu'il aboie.</li>
 <li>Une pièce se monte en réussissant une question. Un seul montage et une seule crasse par tour. Boulon dévissé : il faut réussir une question et payer pour réparer, à la place du montage.</li>
 <li>Jean-Renard vole une poule au hasard chez tes adversaires. Maître Goupil, bien plus cher, va chez la victime choisie et prend une fois sur deux sa poule la plus chère. À partir de 3 joueurs, certaines crasses touchent tout le monde : elles coûtent plus cher, et les chiens ne les arrêtent pas.</li>
 <li>Une manche sur trois, à partir de la quatrième, chacun reçoit un colis et choisit en secret entre un bonus pour la fusée et un bonus pour le poulailler.</li>
 <li>Les autres ne voient pas tout : au-delà de 2 pièces de fusée et de la moitié du poulailler, ton avancée reste cachée. Seule alerte : un poulailler complet est annoncé à tout le monde.</li>
 <li>Un événement change les règles à chaque manche. Un mini-jeu ou un duel de rapidité s'invite deux manches sur trois.</li>
 <li>Trois missions personnelles te poussent vers une stratégie : pièces, poules à moitié prix ou crasses gratuites (jusqu'à 50 graines), plus de l'XP.</li>
 <li>Tout ce que tu réussis rapporte de l'XP : bonnes réponses (2 en Poussin, 4 en Poule, 8 en Coq), pièces de fusée (8), espèces de poules, boîtes d'œufs, questions chipées, mini-jeux, duels, missions et victoire. Les succès, en bronze, argent et or, se gagnent sur plusieurs parties.</li>
 <li>Tu peux ajouter des bots. Si tu ne joues que contre eux, l'XP est multipliée par 0,4 en facile, 0,7 en moyen et 1 en difficile.</li>
 <li>Fusée complète : deux bonnes réponses sur trois et tu décolles. Ceux qui jouent après toi dans la manche ont une dernière chance si leur fusée est prête ou leur poulailler complet : en cas de double réussite, un duel décide.</li>
 <li>L'XP fait monter de niveau et débloque décors, toits, chapeaux et fusées. Si vous n'avez pas le même niveau, les moins expérimentés démarrent avec un coup de pouce, et les plus forts gagnent un peu moins de graines sur les questions.</li></ol>`,null,0,'regles')}};
const ajouts=(a,ok)=>ok?`<div><div class="lab" style="margin-top:0">Ajouter un bot</div><div class="seg">${['Facile','Moyen','Difficile'].map((t,k)=>`<button data-a="${a}" data-v="${k}">+ ${t}</button>`).join('')}</div></div>`:'';
const reglages=(n=2)=>`<div><div class="lab" style="margin-top:0">Durée de la partie</div><div class="seg">${LONG.map((l,i)=>`<button data-a="len" data-v="${i}" class="${cfg.len==i?'on':''}" aria-pressed="${cfg.len==i}">${l.n}<br>≈ ${(DUREE[n]||DUREE[2])[i]} min</button>`).join('')}</div><div class="lab">Temps par question</div><div class="seg">${[20,30,60].map(s=>`<button data-a="sec" data-v="${s}" class="${cfg.sec==s?'on':''}" aria-pressed="${cfg.sec==s}">${s} s</button>`).join('')}</div></div>`;
const jour=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function finTrain(s){const p=P[cfg.me],k=cible;let t='Bien essayé !';if(p){const r=p.rec[k]||0;if(s>r){const j=p.ent[0]==jour()?p.ent[1]:0,x=Math.min(5,20-j);P[p.id]={...p,rec:{...p.rec,[k]:s},xp:p.xp+x,ent:[jour(),j+x]};t='Nouveau record !'+(x?` +${x} XP`:'');snd('win');sauverP();DB.ecrire(p.id)}else t=`Ton record reste ${r}.`}rapportFin={...rapportFin,s,t};render()}
/* Une partie que ce téléphone peut rejoindre : pas commencée, ou la sienne */
const ouvert=v=>v.st=='host'&&(!v.g||(v.g.dids||[]).includes(cfg.did));
const choix=()=>/^(me|l\d)$/.test(cible||'');
const ecarts=L=>L.map((p,i)=>{const e=ecart(L,i),b=handicap(-e),m=malus(e);return b?`<p class="grave"><b>Coup de pouce pour ${esc(p.name)}</b>, moins d'expérience : ${b.t}.</p>`:m?`<p class="grave"><b>Handicap pour ${esc(p.name)}</b>, plus d'expérience : ${m} % de graines en moins sur les questions.</p>`:''}).join('');
const maj=()=>{const p=P[cfg.me];publier({nm:p?p.name:'',st:role=='host'?'host':role=='guest'?'join':'la'})};

const A={son(){cfg.son=!cfg.son;sauverC();render();snd('tap')},
 maj(){MAJ.faire()},vermaj(){MAJ.voir(true)},
 va(v){ecran=v;rapportFin=null;render()},menu(){ecran='menu';cible=null;render()},online(){ecran='online';NET.refus='';maj();render()},
 poulailler(){window.PONT.creer()},async lien(){const url=window.PONT.lien();try{if(navigator.share)return await navigator.share({title:'Poules en orbite',text:'Rejoins mon poulailler !',url})}catch(e){if(e.name=='AbortError')return}try{await navigator.clipboard.writeText(url);bulle('Lien copié : colle-le dans un message.')}catch(e){bulle(url)}},
 quitnet(){A.fermer();A.menu()},fermer(){role=null;G=null;cfg.ak={};file=[];salleVue='';publier({st:'la',g:null,ak:null,inv:null,to:null,pf:null,sn:null,a:null});render()},
 creer(){role='host';G=null;cfg.ak={};salleVue='';NET.refus='';sauverC();maj();publier({g:null,ak:null,inv:null,pf:P[cfg.me]});render()},lancernet(){netLancer()},viser(v){vise=+v;render()},
 retirer(v){if(role=='host'&&G&&retirer(G,+v))change()},
 rejoindre(v){role='guest';G=null;cfg.to=v;file=[];NET.refus='';sauverC();maj();publier({to:v,pf:P[cfg.me],sn:seenHex(),a:[]});const h=NET.voisins.find(p=>p.did===v);const hp=h&&propre(h.pf);if(hp&&hp.id!=cfg.me)P[hp.id]=fusion(P[hp.id],hp),sauverP();if(h&&h.g)netHote(h);render()},
 len(v){cfg.len=+v;sauverC();render()},sec(v){cfg.sec=+v;sauverC();render()},face(v){cfg.face=v=='1';sauverC();render()},
 choisir(k){cible=k;retour=ecran;ecran='profils';render()},retourchoix(){ecran=retour;cible=null;render()},profils(){cible=null;ecran='profils';render()},
 prendre(id){if(cible=='me'){cfg.me=id;ecran=retour;cible=null}else if(choix()){const n=+cible.slice(1),d=cfg.loc.indexOf(id);if(d>=0&&d!=n){if(n<cfg.loc.length)cfg.loc[d]=cfg.loc[n];else{bulle(P[id].name+' joue déjà.');return}}cfg.loc[n]=id;ecran=retour;cible=null}else{cfg.me=id;ecran='menu'}sauverC();maj();render()},
 creerp(){const n=net($('#nv').value).trim().slice(0,12);if(!n)return $('#nv').focus();const p=profil(n);P[p.id]=p;sauverP();DB.ecrire(p.id);A.prendre(p.id)},
 profil(id){cible=id;ecran='profil';render()},onglet(k){onglet=k;render()},
 equiper(k){const p=P[cible],o=COS[onglet].m[k];if(!p||!o||o.l>niveau(p.xp))return;P[cible]={...p,eq:{...p.eq,[onglet]:k},te:Date.now()};snd('tap');sauverP();DB.ecrire(cible);render()},
 train(k){cible=k;rapportFin=null;ecran='train';render()},jouer(){rapportFin={id:alea(),s:null};render()},
 golocal(){const L=cfg.loc.filter(k=>P[k]||estBot(k)),h=L.filter(k=>P[k]).length;if(L.length>1&&h)lancer(h>1?'local':'solo',equipe(L))},
 ajoutbot(v){if(cfg.loc.length<JMAX)cfg.loc.push('bot:'+v);sauverC();render()},solo(){const p=P[cfg.me];if(!p){cible=null;ecran='profils';return render()}cfg.loc=[p.id,...cfg.loc.filter(estBot)];if(cfg.loc.length<2)cfg.loc.push('bot:1');sauverC();ecran='local';render()},
 netbot(v){cfg.nb=[...(cfg.nb||[]),+v].slice(0,JNET()-1);sauverC();render()},netmoins(v){cfg.nb.splice(+v,1);sauverC();render()},enlever(v){cfg.loc.splice(+v,1);sauverC();render()},
 reprendre(){const s=load(KG,null);if(!s)return;reprise(s)},
 sub(v){sub=v||null;render()},th(v){sel=v;render()},pret(v){pret=v;render()},ecrit,
 cri(k){const em={k:+k,t:Date.now()};publier({em});montre(+k,moi())},
 revanche(){if(role=='guest')return envoyer('again');revanche()},pause(){if(!G)return;if(G.scr.t=='fin')return A.quitter();G=null;role=null;if(miniStop)miniStop();publier({st:'la',g:null});ecran='menu';render()},quitter(){G=null;store(KG,null);if(role=='local')role=null;else A.fermer();ecran='menu';render()}};
let retour='local';
function reprise(s){setTimeout(faireJouer,0);G=monter(s.G,cfg.did,s.gt);role=s.role;cfg.ak=s.ak||(s.gt?{[s.gt]:s.an||0}:{});tick=Date.now();sub=null;if(role=='host'){maj();publier({st:'host',g:pubG(),ak:cfg.ak})}render()}
document.addEventListener('click',e=>{const g=e.target.closest('[data-g]');if(g&&!g.disabled){if(g.classList.contains('btn')||g.classList.contains('it'))snd('tap');return jeu(g.dataset.g,JSON.parse(g.dataset.v||'null'))}const b=e.target.closest('[data-a]');if(b&&!b.disabled&&Object.hasOwn(A,b.dataset.a))A[b.dataset.a](b.dataset.v)});
document.addEventListener('input',e=>{if(e.target.id=='ed')val=e.target.value});
document.addEventListener('keydown',e=>{if(e.key!='Enter')return;if(e.target.id=='ed')ecrit();if(e.target.id=='nv')A.creerp()});

/* ---------- Démarrage ---------- */
{const old=load(KEY,null);if(old&&!old.over&&Array.isArray(old.p)&&!load(KG,null)){try{const ids=old.p.map(p=>Object.values(P).find(x=>x.name==p.name)||(()=>{const x=profil(net(p.name).slice(0,12)||'Poule');P[x.id]=x;return x})()),g=convertir(old,ids);if(g)store(KG,{G:g,role:'local'});sauverP()}catch(e){}}if(old)store(KEY,null)}
if(!P[cfg.me])cfg.me=Object.keys(P)[0]||'';
render();netDemarrer();MAJ.voir();
