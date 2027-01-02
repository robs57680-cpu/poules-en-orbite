/* Lobbys publics : liste, recherche, partie rapide, signalement et blocage. Chargé avant ui.js. Absent du site.
   Un lobby public a pour nom « @ » suivi de l'identité de son chef. Dans Firebase :
   - liste/<chef> : l'annonce du lobby, tant que la partie n'a pas commencé ;
   - publics/<chef>/presence/<joueur> : la partie, où chacun ne peut écrire que sa propre place ;
   - signalements : chacun peut en ajouter, personne ne peut les lire dans l'appli ;
   - bannis/<joueur> : {n: prénom, m: motifs, t: date}, rempli par moderation.js. Effacer la ligne dans la console Firebase lève le bannissement. */
{const MAXI=150000,NIVS=[1,3,5,10,15,20],MOTIFS={nom:'Prénom choquant',triche:'Triche',autre:'Autre comportement'};
 const pub=()=>lobby()[0]=='@',chef=()=>lobby().slice(1),moiu=()=>ANON.uid(),esp=()=>PONT.base();
 let L=[],etat='',stop=null,decal=0,cherche='',filtre='',QUI={},salon='',EX=new Set(),seul=0,motif='',annonce='',quand=0,plie=true;
 const bloques=()=>cfg.bloq||(cfg.bloq={}),vus=()=>Array.isArray(cfg.vus)?cfg.vus:cfg.vus=[];

 /* ---------- Prénoms ---------- */
 const DEDANS=['encul','conard','conas','salop','putain','bougnoul','youpin','negre','negro','niger','hitler','tapete','gouine','tantouz','violeur','pedophil','pedofil','porn','fuck','bitch','biatch','jihad','daech','branleu','sucemoi','filsdep'],DEBUT=['nique','pute','bite','chienase'],EXACT=['con','cone','pd','pede','fdp','ntm','tg','nazi','sex','sexe','cul','zob','chate','cunt','ss','kkk'];
 const LEET={0:'o',1:'i',3:'e',4:'a',5:'s',7:'t','@':'a','$':'s','!':'i'};
 const brut=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),serre=s=>s.replace(/[^a-z]/g,'').replace(/(.)\1+/g,'$1');
 const interdit=n=>{const b=brut(n),v=[serre(b),serre(b.replace(/[013457@$!]/g,c=>LEET[c]))];return b.replace(/\D/g,'').length>5||/www|http|\.(com|fr|net)\b/.test(b)||['ss','kkk'].includes(b.replace(/[^a-z]/g,''))||v.some(x=>DEDANS.some(m=>x.includes(m))||DEBUT.some(m=>x.startsWith(m))||EXACT.includes(x))};
 const nom=n=>{n=net(n).trim().slice(0,12);return !n||interdit(n)?'Coq mystère':n};

 /* ---------- Ce qui arrive des autres téléphones ---------- */
 const tri=peers=>{if(salon!=lobby()){salon=lobby();QUI={};EX=new Set()}const r=[];for(const p of peers){const x=p.presence;if(p.sameTab){r.push(p);continue}if(!x||typeof x.did!='string'||x.did==cfg.did)continue;
   /* Un numéro de téléphone reste à la première identité qui l'a utilisé : personne ne joue à la place d'un autre */
   if(QUI[x.did]&&QUI[x.did]!=p.peer)continue;QUI[x.did]=p.peer;
   if(x.st=='host'&&p.peer!=chef())continue;if(!G&&bloques()[p.peer])continue;
   const y={...x,peer:p.peer,nm:nom(x.nm)};if(Array.isArray(x.inv))y.inv=x.inv.map(nom);if(x.pf&&typeof x.pf=='object')y.pf={...x.pf,name:nom(x.pf.name)};
   if(x.g&&Array.isArray(x.g.p))y.g={...x.g,p:x.g.p.map(q=>q&&typeof q=='object'?{...q,name:nom(q.name)}:q)};r.push({...p,presence:y})}return r};
 const mini=()=>NIVS.includes(+cfg.mn)?+cfg.mn:1;
 const accepte=(v,pf)=>!pub()||!(EX.has(v.peer)||bloques()[v.peer]||niveau(pf.px)<mini());

 /* ---------- Liste ---------- */
 const lireUn=(u,c)=>{try{const t=+c.t||0;if(Date.now()+decal-t>MAXI)return null;const x=sain(JSON.parse(c.j)),F=FORMATS[x.len],n=+x.n,pl=+x.pl;if(!F||!(n>=1&&n<=JMAX&&pl>=2&&pl<=JMAX))return null;return{u,t,nm:nom(x.nm),lv:+x.lv||1,len:+x.len,sec:[20,30,60].includes(+x.sec)?+x.sec:30,mn:NIVS.includes(+x.mn)?+x.mn:1,n,pl,v:+x.v,us:Array.isArray(x.us)?x.us:[]}}catch(e){return null}};
 const dispo=()=>L.filter(x=>x.u!=moiu()&&x.v===VERSION&&x.n<x.pl&&Date.now()+decal-x.t<MAXI&&![x.u,...x.us].some(u=>bloques()[u]));
 const ouvre=async()=>{if(stop)return;let fini=false;stop=()=>{fini=true;stop=null};etat='attend';remplit();
  try{await ANON.entre();if(fini)return;const d=esp().ref('liste').orderByChild('t').limitToLast(100),o=esp().ref('.info/serverTimeOffset'),c=esp().ref('.info/connected');let lu=false;
   const g=d.on('value',s=>{lu=true;L=[];s.forEach(e=>{const x=lireUn(e.key,e.val()||{});if(x)L.push(x)});etat='ok';remplit()},()=>{etat='ko';remplit()}),h=o.on('value',s=>{decal=+s.val()||0}),k=c.on('value',s=>{if(!s.val()&&lu){etat='attend';lu=false;remplit()}});
   const garde=setTimeout(()=>{if(etat=='attend'){etat='ko';remplit()}},12000);
   stop=()=>{clearTimeout(garde);d.off('value',g);o.off('value',h);c.off('value',k);L=[];stop=null}}
  catch(e){console.warn('lobbys',e&&e.message);if(!fini){etat='ko';stop=null;remplit()}}};
 const temps=(len,n)=>(DUREE[Math.max(2,n)]||DUREE[2])[len]||DUREE[2][len];
 const carte=(x,lv)=>{const bas=lv<x.mn;return `<button class="carte pubc" data-a="pubjoin" data-v="${esc(x.u)}" ${bas?'disabled':''}><span class="row sp"><b class="f">${esc(x.nm)}</b><b>${x.n} sur ${x.pl}</b></span><span class="sm">${FORMATS[x.len].n}, environ ${temps(x.len,x.n+1)} min. ${x.sec} s par question.</span><span class="sm">${bas?`<b>Réservé aux joueurs de niveau ${x.mn} ou plus.</b>`:x.mn>1?`Niveau ${x.mn} minimum.`:'Tous les niveaux.'}</span></button>`};
 const remplit=()=>{const e=document.getElementById('pubL');if(!e)return;const p=P[cfg.me],lv=p?niveau(p.px):1,T=dispo(),c=brut(cherche).trim(),R=T.filter(x=>(filtre===''||x.len==filtre)&&(!c||brut(x.nm).includes(c))).sort((a,b)=>(lv<a.mn)-(lv<b.mn)||b.n/b.pl-a.n/a.pl||b.t-a.t);
  const h=etat=='ko'?attend('Impossible d\'ouvrir la liste pour l\'instant. Vérifie ta connexion.')+B('Réessayer','pubencore',null,'alt'):etat!='ok'?attend('On cherche les lobbys ouverts…'):R.length?R.map(x=>carte(x,lv)).join(''):`<p class="grave">${T.length?'Aucun lobby ne correspond à ta recherche.':'Aucun lobby ouvert pour l\'instant. Crée le tien : il apparaîtra chez les autres joueurs.'}</p>`;
  if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h}};

 /* ---------- Annonce de mon lobby, et surveillance, une fois par seconde ---------- */
 const retire=()=>{if(!annonce)return;annonce='';const r=esp().ref('liste/'+moiu());r.remove().catch(()=>{});r.onDisconnect().cancel().catch(()=>{})};
 const battement=()=>{
  if(ecran=='publics'&&!G&&!lobby())remplit();else if(stop)stop();
  if(!pub()||role!='host'||G||NET.etat!='ok'){if(NET.etat!='ok'&&annonce)annonce='';else retire();if(!pub()||role!='host'||G)seul=0}
  else{const S=salle(),p=P[cfg.me],j=JSON.stringify({nm:nom(p&&p.name),lv:p?niveau(p.px):1,len:cfg.len,sec:cfg.sec,mn:mini(),n:S.length+1+(cfg.nb||[]).length,pl:placesLob(),v:VERSION,us:S.map(x=>QUI[x.did]).filter(Boolean)});
   if(j!=annonce||Date.now()-quand>60000){const neuf=!annonce,r=esp().ref('liste/'+moiu());annonce=j;quand=Date.now();if(neuf)r.onDisconnect().remove().catch(()=>{});r.set({j,t:firebase.database.ServerValue.TIMESTAMP}).catch(()=>{annonce='';quand=0;NET.refus='Ton lobby n\'a pas pu être ajouté à la liste. On réessaie…';render()}).then(()=>{if(annonce&&/liste\. On/.test(NET.refus)){NET.refus='';render()}})}
   seul=S.length?0:seul+1;if(seul==60)render()}
  if(pub()&&role=='guest'&&!G){const v=NET.voisins.find(x=>x.did===cfg.to),p=P[cfg.me];if(v&&Array.isArray(v.ex)&&v.ex.includes(moiu()))lobEchec('Le chef t\'a retiré du lobby.');else if(v&&v.lb&&p&&niveau(p.px)<+v.lb.mn)lobEchec(`Ce lobby demande maintenant le niveau ${esc(+v.lb.mn)}.`)}
  if(pub()&&G)for(const u of gens())if(!vus().some(x=>x.u==u.u)){cfg.vus=[{u:u.u,n:u.n},...vus()].slice(0,12);sauverC()}};

 /* ---------- Signaler et bloquer ---------- */
 const gens=()=>!pub()?[]:G?(G.dids||[]).map((d,i)=>({u:QUI[d],n:G.p[i]&&G.p[i].name})).filter(x=>x.u&&x.u!=moiu()):role=='host'?salle().map(x=>({u:QUI[x.did],n:x.pf.name})).filter(x=>x.u):NET.voisins.filter(x=>x.peer&&(x.st=='host'||x.st=='join')).map(x=>({u:x.peer,n:x.nm}));
 const ligne=(x,ote)=>`<div class="pubg"><b>${esc(x.n)}</b><span class="row">${ote?B('Retirer','pubote',x.u,'alt pt'):''}${bloques()[x.u]?B('Débloquer','pubdebloque',x.u,'alt pt'):B('Bloquer','pubbloque',x.u,'alt pt')}${B('Signaler','pubmotif',x.u,'alt pt')}</span>${motif==x.u?`<div class="row">${Object.entries(MOTIFS).map(([k,t])=>B(t,'pubsignale',k+':'+x.u,'pt')).join('')}</div>`:''}</div>`;
 const table=(T,ote)=>`<div class="carte"><button class="lienb" data-a="pubplie" aria-expanded="${!plie}">Signaler ou bloquer un joueur</button>${plie?'':T.map(x=>ligne(x,ote)).join('')}</div>`;
 const nomDe=u=>(gens().find(x=>x.u==u)||vus().find(x=>x.u==u)||{}).n||bloques()[u]||'Ce joueur';

 Object.assign(window.APPLI,{tri,accepte,nom,
  ligne:()=>`<button class="btn go vert" data-a="publics">${ic('tel')}<span>Lobbys publics<small>Joue avec des inconnus, ou crée ton lobby</small></span></button>`,
  salon(ou,S){if(ou=='haut')return role!='host'?'':`<div class="carte"><b class="f" style="font-size:20px">Ton lobby est dans la liste</b><p class="sm">N'importe qui peut le rejoindre tant qu'il reste une place.</p>${seul>=60?`<p class="grave">Personne pour l'instant. Tu peux attendre encore, ou jouer tout de suite contre un bot.</p>${B('Jouer contre un bot','pubbot',null,'alt')}`:''}</div>`;
   const T=gens();return(role=='host'?`<div><div class="lab" style="margin-top:0">Niveau minimum</div><div class="seg">${NIVS.map(n=>`<button data-a="pubniv" data-v="${n}" class="${mini()==n?'on':''}" aria-pressed="${mini()==n}">${n>1?n:'Tous'}</button>`).join('')}</div></div>`:'')+(T.length?table(T,role=='host'):'')},
  fin:()=>gens().length?table(gens()):''});

 addEventListener('DOMContentLoaded',()=>{
  ECR.publics=p=>{if(!p)return ECR.ligne(p);if(!cfg.cgu)return APPLI.conditions();const n=interdit(p.name),f=(k,t)=>`<button data-a="pubfiltre" data-v="${k}" class="${String(filtre)===String(k)?'on':''}" aria-pressed="${String(filtre)===String(k)}">${t}</button>`;
   const neuf=ov(tete('Lobbys publics','ligne')+(NET.refus?attend(esc(NET.refus)):'')+(n?attend('Ton prénom ne peut pas être montré ici : les autres te verront sous le nom « Coq mystère ».'):'')+`<div class="row">${B('Partie rapide','pubvite',null,'vert')}${B('Créer un lobby','pubcreer')}</div><div class="seg">${f('','Tous')}${[BLITZ,0,1,2].map(k=>f(k,FORMATS[k].n)).join('')}</div><input type="text" id="pr" maxlength="12" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Chercher un joueur" aria-label="Chercher le lobby d'un joueur" style="--c:var(--ink)"><div id="pubL" class="publ" aria-live="polite"></div>${vus().length||Object.keys(bloques()).length?B('Joueurs rencontrés','pubvus',null,'alt'):''}`,null,0,'publics');
   if(neuf)document.getElementById('pr').value=cherche;remplit();if(!stop&&etat!='ko')ouvre()};
  ECR.pubvus=()=>{const T=[...vus()];for(const u in bloques())if(!T.some(x=>x.u==u))T.push({u,n:bloques()[u]});ov(tete('Joueurs rencontrés','publics')+`<p class="sm">Un joueur bloqué ne voit plus sa place dans tes lobbys, et tu ne vois plus les siens.</p>${T.length?`<div class="carte">${T.map(x=>ligne(x)).join('')}</div>`:attend('Personne pour l\'instant.')}`,null,0,'pubvus')};
  const sortie=A.quitlob;
  const entre=async f=>{try{await ANON.entre()}catch(e){console.warn('identité',e&&e.message);return bulle('Connexion impossible. Réessaie dans un instant.')}f()};
  Object.assign(A,{
   publics(){if(!P[cfg.me])return demande('publics');NET.refus='';if(stop)stop();etat='';cherche='';plie=true;motif='';ecran='publics';render()},
   pubencore(){etat='';ouvre()},pubfiltre(v){filtre=v===''?'':+v;render()},pubvus(){motif='';A.va('pubvus')},
   pubcreer(){entre(()=>{NET.refus='';if(stop)stop();seul=0;plie=true;cfg.lob=null;netAller('@'+moiu());ecran='lobby';A.creer();lobPublie()})},
   pubjoin(u){const x=dispo().find(x=>x.u==u);if(!x){remplit();return bulle('Ce lobby n\'est plus disponible.')}if(niveau(P[cfg.me].px)<x.mn)return;if(stop)stop();plie=true;A.entrer('@'+u)},
   pubvite(){if(etat!='ok')return bulle('La liste n\'est pas encore chargée.');const lv=niveau(P[cfg.me].px),x=dispo().filter(x=>lv>=x.mn&&(filtre===''||x.len==filtre)).sort((a,b)=>b.n/b.pl-a.n/a.pl||a.t-b.t)[0];if(x)return A.pubjoin(x.u);if(filtre!=='')cfg.len=filtre;cfg.mn=1;cfg.nb=[];sauverC();A.pubcreer();bulle('Aucun lobby libre : voici le tien, les autres peuvent te rejoindre.')},
   pubniv(n){cfg.mn=+n;sauverC();lobPublie();render()},pubbot(){A.quitlob();cfg.loc=[cfg.me,'bot:1'];sauverC();A.golocal()},
   pubplie(){plie=!plie;motif='';redessine()},pubmotif(u){motif=motif==u?'':u;redessine()},
   pubote(u){EX.add(u);publier({ex:[...EX].slice(-20)});lobPublie();render()},
   pubbloque(u){const n=nomDe(u);bloques()[u]=n;sauverC();bulle(n+' est bloqué. Tu ne joueras plus avec ce joueur.');if(pub()&&!G){if(role=='host')return A.pubote(u);return A.quitlob()}redessine()},
   pubdebloque(u){delete bloques()[u];sauverC();redessine()},
   async pubsignale(v){const k=v.slice(0,v.indexOf(':')),u=v.slice(v.indexOf(':')+1),n=nomDe(u);motif='';redessine();try{await ANON.entre();await esp().ref('signalements').push().set({de:moiu(),contre:u,nom:n,motif:k,t:firebase.database.ServerValue.TIMESTAMP});bulle('Merci, c\'est signalé. Tu peux aussi bloquer ce joueur.')}catch(e){bulle('Le signalement n\'est pas parti. Réessaie dans un instant.')}},
   quitlob(){const p=pub();retire();sortie();if(p)A.publics()}});
  const redessine=()=>{render()};
  document.addEventListener('input',e=>{if(e.target.id=='pr'){cherche=e.target.value;remplit()}});
  setInterval(battement,1000)})}
