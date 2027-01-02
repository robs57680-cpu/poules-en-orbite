/* Un bannissement garde le prénom (n), les motifs (m) et la date (t), pour pouvoir répondre à un joueur qui conteste. */
/* Alerte de signalement, visible seulement des comptes inscrits à la main sous admins/<uid> dans Firebase. Chargé après compte.js et avant ui.js.
   Une carte apparaît à l'accueil quand un joueur des lobbys publics est signalé. On peut alors le bannir ou classer le signalement.
   Les règles Firebase vérifient le droit : sans inscription, personne ne lit ni n'efface rien. Il n'y a pas de notification quand l'appli est fermée. */
{const C=window.Capacitor;if(C.isNativePlatform()){
 const MOTIFS={nom:'prénom choquant',triche:'triche',autre:'autre'};let uid='',admin=null,L=[],confirme='',occupe=false,msg='';
 const actif=()=>{const c=cfg.cpt;return c&&!c.fin&&c.uid==uid&&admin===true},dessine=()=>{if(!G&&['menu','signalements'].includes(ecran))render()};
 const lit=async()=>{const c=cfg.cpt;if(!c||c.fin||G||navigator.onLine===false)return;if(uid!=c.uid){uid=c.uid;admin=null;L=[]}
  try{if(admin===null)admin=await APPLI.base('admins/'+encodeURIComponent(uid))===true;if(!admin)return;const r=await APPLI.base('signalements')||{},m={};
   for(const id in r){const x=r[id];if(!x||typeof x.contre!='string')continue;const o=m[x.contre]=m[x.contre]||{u:x.contre,ids:[],noms:new Set(),motifs:{},de:new Set(),t:0};o.ids.push(id);o.noms.add(String(x.nom||'').slice(0,40));o.motifs[x.motif]=(o.motifs[x.motif]||0)+1;o.de.add(x.de);o.t=Math.max(o.t,+x.t||0)}
   const n=Object.values(m).sort((a,b)=>b.de.size-a.de.size||b.t-a.t),change=JSON.stringify(n.map(o=>o.ids))!=JSON.stringify(L.map(o=>o.ids));L=n;if(change)dessine()}catch(e){}};
 APPLI.alertes=()=>actif()&&L.length?`<div class="carte cptm"><p class="sm"><b>${L.length>1?L.length+' joueurs signalés':'Un joueur signalé'}</b> dans les lobbys publics.</p>${B('Voir','va','signalements','pt')}</div>`:'';
 const agit=async(u,bannir)=>{if(occupe)return;const o=L.find(x=>x.u==u);if(!o)return;occupe=true;msg='';dessine();
  try{if(bannir)await APPLI.base('bannis/'+encodeURIComponent(u),'PUT',{n:[...o.noms].join(', ').slice(0,40),m:Object.keys(o.motifs).filter(k=>MOTIFS[k]).join(',')||'autre',t:{'.sv':'timestamp'}});for(const id of o.ids)await APPLI.base('signalements/'+encodeURIComponent(id),'DELETE');L=L.filter(x=>x!==o);msg=bannir?'Ce joueur ne peut plus entrer dans les lobbys publics.':'Signalement classé.'}catch(e){msg='Ça n\'a pas marché. Réessaie dans un instant.'}
  confirme='';occupe=false;dessine()};
 addEventListener('DOMContentLoaded',()=>{
  ECR.signalements=()=>ov(tete('Joueurs signalés','menu')+(msg?`<p role="status"><b>${esc(msg)}</b></p>`:'')+(!actif()?'<p>Cet écran est réservé à la modération.</p>':!L.length?'<p>Aucun signalement à traiter.</p>':L.map(o=>`<div class="carte"><b class="f" style="font-size:20px">${esc([...o.noms].join(', ')||'Sans prénom')}</b><p class="sm">${o.de.size>1?`Signalé par ${o.de.size} joueurs`:'Signalé par un joueur'} : ${esc(Object.entries(o.motifs).map(([k,n])=>(MOTIFS[k]||'autre')+(n>1?' × '+n:'')).join(', '))}. Dernier le ${new Date(o.t).toLocaleDateString('fr-FR',{day:'numeric',month:'long'})}.</p>${confirme==o.u?'<p class="sm"><b>Bannir pour de bon ?</b> Ce joueur ne pourra plus entrer dans les lobbys publics.</p>':''}<div class="row">${confirme==o.u?B('Annuler','modnon',null,'alt pt')+B('Bannir','modban',o.u,'pt'):B('Classer','modclasse',o.u,'alt pt')+B('Bannir','moddemande',o.u,'pt')}</div></div>`).join('')),null,0,'signalements');
  Object.assign(A,{moddemande(u){confirme=u;render()},modnon(){confirme='';render()},modban:u=>agit(u,true),modclasse:u=>agit(u,false)});
  setTimeout(lit,3000);setInterval(lit,60000);C.registerPlugin('App').addListener('appStateChange',s=>{if(s.isActive)lit()})})}}
