/* Identité anonyme pour les lobbys publics. Chargé juste avant pont.js. Absent du site.
   Firebase donne à chaque téléphone un numéro sans nom ni adresse, créé seulement à la première ouverture des lobbys publics.
   Il sert à vérifier qui écrit quoi, à signaler et à bloquer. Il n'a aucun lien avec le compte Google ou Apple.
   La base de données demande son jeton à un composant nommé « auth-internal » : le voici, sans la bibliothèque complète, qui se bloque dans une appli iPhone. */
{const CLE='__CLE_FIREBASE__',K='poules-en-orbite-anonyme',ecoutes=new Set();
 let id=null,jeton='',fin=0,cours=null;try{id=JSON.parse(localStorage.getItem(K))}catch(e){}if(!id||typeof id.u!='string'||typeof id.r!='string')id=null;
 const garde=()=>{try{id?localStorage.setItem(K,JSON.stringify(id)):localStorage.removeItem(K)}catch(e){}};
 const poste=async(url,corps)=>{const r=await fetch(url+'?key='+CLE,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(corps)}),x=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(x.error&&x.error.message||'http '+r.status),{http:r.status});return x};
 const pose=(u,r,j,s)=>{id={u,r};garde();jeton=j;fin=Date.now()+(+s||3600)*1000;ecoutes.forEach(f=>f(j));return j};
 const renouvelle=()=>cours=cours||poste('https://securetoken.googleapis.com/v1/token',{grant_type:'refresh_token',refresh_token:id.r}).then(x=>pose(x.user_id,x.refresh_token,x.id_token,x.expires_in),e=>{
  /* Identité effacée côté Firebase : on en créera une autre. Une simple panne de réseau ne l'efface pas. */
  if(e.http==400&&/TOKEN_EXPIRED|USER_NOT_FOUND|USER_DISABLED|INVALID_REFRESH_TOKEN/.test(e.message)){id=null;jeton='';garde();return null}throw e}).finally(()=>{cours=null});
 const donne=force=>!id?Promise.resolve(null):!force&&jeton&&Date.now()<fin-6e4?Promise.resolve(jeton):renouvelle();
 setInterval(()=>{if(jeton&&Date.now()>fin-3e5)renouvelle().catch(()=>{})},60000);
 const service={getUid:()=>id?id.u:null,getToken:f=>donne(f).then(t=>t?{accessToken:t}:null),addAuthTokenListener(f){ecoutes.add(f);if(jeton)setTimeout(()=>f(jeton),0)},removeAuthTokenListener(f){ecoutes.delete(f)}};
 firebase.INTERNAL.registerComponent({name:'auth-internal',type:'PRIVATE',instantiationMode:'LAZY',multipleInstances:false,serviceProps:{},onInstanceCreated:null,instanceFactory:()=>service});
 window.ANON={uid:()=>id?id.u:'',async entre(){if(id)await donne();if(!id)await poste('https://identitytoolkit.googleapis.com/v1/accounts:signUp',{returnSecureToken:true}).then(x=>pose(x.localId,x.refreshToken,x.idToken,x.expiresIn));return id.u},
  /* Efface le numéro chez Firebase, puis sur le téléphone */
  async efface(){if(!id)return;const t=await donne(true);if(id&&t)await poste('https://identitytoolkit.googleapis.com/v1/accounts:delete',{idToken:t});id=null;jeton='';fin=0;garde();ecoutes.forEach(f=>f(null))}}}
