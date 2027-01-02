/* Compte facultatif : connexion Google ou Apple, et copie en ligne du profil. Chargé après appli.js et avant ui.js.
   Un compte garde un seul profil, avec ses questions déjà vues, sous comptes/<uid> dans Firebase.
   Le téléphone reste la référence : sans réseau ou sans compte, rien ne change. */
{const C=window.Capacitor;if(C.isNativePlatform()){
 const Auth=C.registerPlugin('FirebaseAuthentication'),App=C.registerPlugin('App'),URL_=(window.FIREBASE_URL||'').trim();
 const NOMS={'google.com':'Google','apple.com':'Apple'},M={'google.com':'signInWithGoogle','apple.com':'signInWithApple'};
 /* Apple sur Android demande une clé de plus, pas encore créée */
 const ICI=C.getPlatform()=='android'?['google.com']:['apple.com','google.com'];
 let occupe='',msg='',avant='',unir=true,file=null,echecs=0;
 const cpt=()=>cfg.cpt||null,dessine=()=>{if(!G&&['menu','profil','profils'].includes(ecran))render()};
 const dit=t=>{msg=t;dessine()};

 /* Questions vues, par thème et niveau : une suite de bits en hexadécimal. Ajouter des questions en fin de bloc ne décale rien. */
 const vues=()=>{const o={};for(const k in seen){const m=/^([a-z]+\d)-(\d{1,4})$/i.exec(k);if(m)(o[m[1]]=o[m[1]]||[])[+m[2]>>2]|=1<<(+m[2]&3)}for(const k in o)o[k]=Array.from(o[k],x=>(x||0).toString(16)).join('');return o};
 const revoir=o=>{if(!o||typeof o!='object')return;let n=0;for(const k in o)if(/^[a-z]+\d$/i.test(k)&&/^[0-9a-f]{1,400}$/.test(o[k]))[...o[k]].forEach((h,i)=>{for(let j=0;j<4;j++)if(parseInt(h,16)>>j&1&&!seen[k+'-'+(i*4+j)]){seen[k+'-'+(i*4+j)]=1;n++}});if(n)onSeen()};

 const requete=async(methode,corps)=>{const {token}=await Auth.getIdToken(),r=await fetch(`${URL_}/comptes/${encodeURIComponent(cpt().uid)}.json?auth=${encodeURIComponent(token)}`,{method:methode,body:corps&&JSON.stringify(corps),cache:'no-store'});if(!r.ok)throw Object.assign(new Error('http '+r.status),{http:r.status});return r.json()};
 /* Le même accès, pour la modération (moderation.js) */
 APPLI.base=async(chemin,methode='GET',corps)=>{const {token}=await Auth.getIdToken(),r=await fetch(`${URL_}/${chemin}.json?auth=${encodeURIComponent(token)}`,{method:methode,body:corps===undefined?undefined:JSON.stringify(corps),cache:'no-store'});if(!r.ok)throw Object.assign(new Error('http '+r.status),{http:r.status});return r.json()};
 const lire=async()=>{const r=await requete('GET');if(!r||typeof r.j!='string')return null;const x=JSON.parse(r.j),p=propre(x.p);return p&&{p,vues:x.vues}};
 const etat=()=>{const p=P[cpt()?.id];return p?JSON.stringify([p,Object.keys(seen).length]):''};
 const pose=(id,p)=>{P[id]=p;sauverP();DB.ecrire(id)};

 /* Lit la copie en ligne, la réunit avec celle du téléphone, puis l'écrit. Une seule à la fois. */
 const synchro=()=>file=file||(async()=>{const c=cpt();if(!c||!P[c.id])return false;
  try{const d=await lire();if(cpt()!==c)return false;if(d&&d.p.id==c.id){if(unir)revoir(d.vues);if(cle(d.p)!=cle(P[c.id]))pose(c.id,fusion(P[c.id],d.p))}
   unir=false;const e=etat();await requete('PUT',{j:JSON.stringify({p:P[c.id],vues:vues()}),t:{'.sv':'timestamp'}});if(cpt()!==c)return false;avant=e;echecs=0;c.t=Date.now();c.fin=false;sauverC();return true}
  catch(x){echecs++;if(x.http==401||/sign|user|token/i.test(x.http?'':x.message||'')){c.fin=true;sauverC()}return false}
 })().finally(()=>{file=null;dessine()});

 const connexion=async f=>{const r=await Auth[M[f]](f=='apple.com'?{scopes:['name']}:{});if(!r||!r.user)throw new Error('sans utilisateur');return r};
 const erreur=x=>/cancel|annul|\b1001\b|\b12501\b/i.test((x&&(x.message||'')+' '+(x.code||''))||'')?'':/network|offline|internet|-1009|Failed to fetch|Load failed/i.test(x&&x.message||'')?'Connexion impossible. Es-tu connecté à Internet ?':'La connexion n\'a pas marché. Réessaie dans un instant.';
 const travail=async(t,f)=>{if(occupe)return;occupe=t;msg='';dessine();try{await f()}catch(x){console.warn('compte',x&&x.message);msg=erreur(x)}occupe='';dessine()};

 /* Relie le compte à un profil : celui déjà en ligne s'il existe, sinon celui du téléphone */
 const relier=async(f,uid,nom)=>{if(file)await file;const ancien=cfg.cpt;cfg.cpt={uid,f,id:''};let d;try{d=await lire()}catch(x){cfg.cpt=ancien;if(!ancien||ancien.uid!=uid)Auth.signOut().catch(()=>{});throw x}
  const mien=P[cfg.me];let id;
  if(d){id=d.p.id;if(P[id])pose(id,fusion(P[id],d.p));
   else if(mien&&mien.name.trim().toLowerCase()==d.p.name.trim().toLowerCase()){const a=mien.id;delete P[a];cfg.loc=cfg.loc.map(k=>k==a?id:k);pose(id,fusion(d.p,{...mien,id}));P[id]={...P[id],id};sauverP()}
   else pose(id,d.p);revoir(d.vues)}
  else if(mien)id=mien.id;
  else{const p=profil(net(nom).trim().split(/\s+/)[0].slice(0,12)||'Poule');id=p.id;pose(id,p)}
  cfg.cpt.id=id;cfg.me=id;if(!cfg.loc.includes(id))cfg.loc=[id];sauverC();unir=true;const ok=await synchro();
  msg=!ok?'Tu es connecté, mais la sauvegarde n\'est pas encore partie. Elle se fera toute seule.':d?`Content de te revoir, ${P[id].name} ! Ta progression est là.`:'C\'est fait : ta progression est sauvegardée.';
  cible=id;if(ecran=='profils')ecran=P[id].n||d?'profil':'menu'};

 const bouton=(f,t)=>`<button class="btn ${f=='apple.com'?'apple':'goog'}" data-a="cptentrer" data-v="${f}" ${occupe?'disabled':''}>${f=='apple.com'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.7c0-2.3 1.900-3.400 2-3.500-1.100-1.600-2.800-1.800-3.400-1.800-1.400-.1-2.800.9-3.500.9s-1.800-.8-3-.8c-1.500 0-3 .9-3.800 2.300-1.600 2.800-.4 7 1.200 9.300.8 1.100 1.700 2.400 2.900 2.300 1.200 0 1.600-.7 3-.7s1.800.7 3 .7c1.300 0 2.100-1.100 2.800-2.200.9-1.300 1.300-2.500 1.300-2.600-.1 0-2.500-1-2.500-3.900zM14.100 5.900c.6-.8 1.100-1.900 1-2.900-.9 0-2.100.6-2.700 1.400-.6.7-1.200 1.800-1 2.800 1 .1 2.100-.5 2.700-1.300z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23 12.300c0-.8-.1-1.500-.2-2.300H12v4.300h6.200a5.300 5.300 0 0 1-2.300 3.500v2.900h3.700c2.200-2 3.400-5 3.400-8.400z"/><path fill="#34A853" d="M12 23.500c3.100 0 5.700-1 7.600-2.800l-3.700-2.900c-1 .7-2.300 1.100-3.900 1.100-3 0-5.500-2-6.400-4.700H1.800v3A11.500 11.500 0 0 0 12 23.500z"/><path fill="#FBBC05" d="M5.600 14.200a6.900 6.900 0 0 1 0-4.400v-3H1.800a11.500 11.500 0 0 0 0 10.400z"/><path fill="#EA4335" d="M12 5.100c1.700 0 3.200.6 4.400 1.700l3.300-3.300A11.500 11.500 0 0 0 1.800 6.800l3.800 3C6.500 7.100 9 5.100 12 5.100z"/></svg>'}<span>${t} ${NOMS[f]}</span></button>`;
 const info=()=>occupe?`<p class="sm" role="status">${esc(occupe)}</p>`:msg?`<p class="sm" role="status"><b>${esc(msg)}</b></p>`:'';
 const quand=t=>{const m=Math.round((Date.now()-t)/60000);return !t?'pas encore faite':m<2?'à l\'instant':m<60?`il y a ${m} minutes`:new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'long'})};
 let efface=false;
 const menuCpt=p=>{const c=cpt();return p&&p.n&&!c&&!cfg.cptnon?`<div class="carte cptm"><p class="sm"><b>Garde ta progression</b> même si tu changes de téléphone.</p><div class="row">${B('Plus tard','cptnon',null,'alt pt')}${B('Sauvegarder','cptvoir',null,'pt vert')}</div></div>`:'';};
 APPLI.compte=(ou,p)=>{const c=cpt();
  /* Accueil : proposé une fois qu'il y a quelque chose à sauvegarder, et jamais deux fois */
  if(ou=='menu')return (APPLI.alertes?APPLI.alertes():'')+menuCpt(p);
  if(ou=='profils')return c?'':`<div class="carte"><b class="f" style="font-size:20px">Déjà un compte ?</b><p class="sm">Retrouve ta progression.</p>${ICI.map(f=>bouton(f,'Continuer avec')).join('')}${info()}</div>`;
  if(c&&c.id!=p.id)return '';
  if(!c)return `<div class="carte"><b class="f" style="font-size:20px">Sauvegarde en ligne</b><p class="sm">Pour l'instant, ta progression est seulement sur ce téléphone. Connecte-toi pour la retrouver ailleurs.</p>${p.id==cfg.me?ICI.map(f=>bouton(f,'Continuer avec')).join(''):'<p class="sm">Choisis d\'abord ce profil comme le tien.</p>'}${info()}</div>`;
  if(efface)return `<div class="carte"><b class="f" style="font-size:20px">Supprimer ton compte ?</b><p class="sm">La copie en ligne sera effacée pour de bon. Ton profil reste sur ce téléphone. ${NOMS[c.f]} va te demander de confirmer que c'est bien toi.</p><div class="row">${B('Annuler','cptgarde',null,'alt')}<button class="btn" data-a="cptsuppr" ${occupe?'disabled':''}>Supprimer</button></div>${info()}</div>`;
  return `<div class="carte"><b class="f" style="font-size:20px">Sauvegarde en ligne</b>${c.fin?`<p class="sm">Ta connexion a expiré. Reconnecte-toi pour continuer à sauvegarder.</p>${bouton(c.f,'Continuer avec')}`:`<p class="sm">Connecté avec ${NOMS[c.f]}. Dernière sauvegarde : ${quand(c.t)}.</p>`}<p class="sm num">Numéro du compte : ${esc(c.uid)}</p>${info()}<div class="row">${B('Se déconnecter','cptsortir',null,'alt pt')}<button class="lienb" data-a="cptefface">Supprimer mon compte</button></div></div>`};

 addEventListener('DOMContentLoaded',()=>{if(cfg.cpt&&!P[cfg.cpt.id])cfg.cpt=null;Object.assign(A,{
  cptnon(){cfg.cptnon=1;sauverC();render()},cptvoir(){msg='';A.profil(cfg.me)},
  cptentrer(f){if(M[f])travail('Connexion en cours…',async()=>{const r=await connexion(f);await relier(f,r.user.uid,r.user.displayName)})},
  cptsortir(){travail('Déconnexion…',async()=>{if(!cpt().fin)await synchro();await Auth.signOut();cfg.cpt=null;sauverC();msg='Tu es déconnecté. Ton profil reste sur ce téléphone.'})},
  cptefface(){efface=true;msg='';render()},cptgarde(){efface=false;msg='';render()},
  /* On se reconnecte d'abord : Firebase l'exige, et Apple donne alors le code qui révoque l'accès */
  cptsuppr(){travail('Suppression en cours…',async()=>{const c=cpt(),r=await connexion(c.f);if(r.user.uid!=c.uid){await Auth.signOut();c.fin=true;sauverC();efface=false;msg='Ce n\'est pas le même compte. Rien n\'a été supprimé.';return}
   if(file)await file;await requete('DELETE');cfg.cpt=null;sauverC();efface=false;
   const code=r.credential&&r.credential.authorizationCode;if(code)await Auth.revokeAccessToken({token:code}).catch(()=>{});
   await Auth.deleteUser();msg='Ton compte est supprimé. Ton profil reste sur ce téléphone.'})}});
  /* Une minute au plus entre deux envois pendant une partie, quelques secondes ailleurs, et de plus en plus rarement en cas d'échec */
  let bat=0;setInterval(()=>{bat++;const c=cpt();if(!c||c.fin||occupe||file||navigator.onLine===false||bat%Math.min(60,(G?12:1)*2**echecs))return;if(etat()!=avant)synchro()},5000);
  App.addListener('appStateChange',s=>{const c=cpt();if(c&&!c.fin&&!occupe&&(s.isActive||etat()!=avant)){if(s.isActive)unir=true;synchro()}});
  Auth.getCurrentUser().then(r=>{const c=cpt();if(c&&(!r||!r.user||r.user.uid!=c.uid)){c.fin=true;sauverC();dessine()}}).catch(()=>{})})}}
