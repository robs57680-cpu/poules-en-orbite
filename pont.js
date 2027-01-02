/* Relie le jeu à Firebase. Deux sortes d'espaces, chacun désigné par un code :
   - le « poulailler », permanent, dont le code secret est à la fin du lien (#code) ;
   - le « lobby », ouvert le temps d'une partie, dont le code de 6 caractères se donne aux amis.
   - le lobby public, dans l'appli seulement : « @ » suivi de l'identité anonyme de son chef (appli/source/publics.js).
   Un seul espace est ouvert à la fois. PONT.aller(code) entre dans un lobby, PONT.aller('') revient au poulailler. */
{const URL_=(window.FIREBASE_URL||'').trim(),K='poules-en-orbite-code',bon=c=>/^[a-z0-9]{10,24}$/.test(c||'');
 const lit=()=>{try{return localStorage.getItem(K)}catch(e){return ''}},garde=c=>{try{localStorage.setItem(K,c)}catch(e){}};
 const h=location.hash.slice(1);let code=bon(h)?h:lit();if(!bon(code))code='';
 const pose=c=>{code=c;garde(c);history.replaceState(null,'','#'+c)};if(code)pose(code);
 // Un lien ouvert alors que la page est déjà chargée
 addEventListener('hashchange',()=>{const n=location.hash.slice(1);if(bon(n)&&n!=code){garde(n);location.reload()}});
 /* Sans I, L, O, 0 ni 1, qui se confondent */
 const ALPHA='ABCDEFGHJKMNPQRSTUVWXYZ23456789',tire=(n,a)=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>a[x%a.length]).join('');
 let fb=null,ici=null;
 const pid='p'+Math.random().toString(36).slice(2,12);
 const ouvre=()=>fb=fb||firebase.initializeApp({databaseURL:URL_}).database();
 function espace(chemin,pid){ouvre();
  const base=fb.ref(chemin),moi=base.child('presence/'+pid),cb=[],co=[],fins=[];let etat={},ok=false,vu={},prevu=false,clos=false;
  const ecoute=(r,f,e)=>{const g=r.on('value',f,e);fins.push(()=>r.off('value',g))};
  /* Présence : un nœud par téléphone, effacé par Firebase dès que la connexion tombe */
  const ecrit=()=>{prevu=false;if(ok&&!clos)moi.set({j:JSON.stringify(etat),t:firebase.database.ServerValue.TIMESTAMP}).catch(()=>{})};
  const peers=()=>Object.keys(vu).filter(k=>k!=pid).map(k=>({peer:k,sameTab:false,isMe:false,presence:vu[k].p,updatedAt:vu[k].t})).concat({peer:pid,sameTab:true,isMe:true,presence:etat});
  const crie=()=>{if(clos)return;const p=peers();cb.forEach(f=>f({peers:p,joined:[],left:[],updated:[]}))};
  ecoute(fb.ref('.info/connected'),s=>{ok=s.val()===true;if(ok)moi.onDisconnect().remove().then(ecrit,ecrit);co.forEach(f=>f(ok))});
  ecoute(base.child('presence'),s=>{const n={};s.forEach(c=>{const j=c.child('j').val();if(typeof j!='string'||j.length>20000)return;const a=vu[c.key];if(a&&a.j===j){n[c.key]=a;return}try{const p=JSON.parse(j);if(p&&typeof p=='object')n[c.key]={j,p,t:+c.child('t').val()||0}}catch(e){}});vu=n;crie()},()=>co.forEach(f=>f(false)));
  const room={presence(x){etat={...etat,...x};for(const k in etat)if(etat[k]===null)delete etat[k];if(!prevu){prevu=true;setTimeout(ecrit,15)}return Promise.resolve()},onPeers(f){cb.push(f);setTimeout(crie,0)},onConnection(f){co.push(f);setTimeout(()=>clos||f(ok),0)}};
  /* Profils : même interface que la version hébergée dans Claude. t = date du dernier passage, mise par Firebase ; elle ne sert encore à rien d'autre */
  const db={collection:n=>({onSnapshot(f,e){ecoute(base.child(n),s=>{const docs=[];s.forEach(c=>{try{const d=JSON.parse(c.child('j').val());if(d)docs.push({id:c.key,exists:true,data:()=>d})}catch(x){}});f({docs,metadata:{fromCache:false}})},e)}}),doc:p=>({set:d=>base.child(p).set({j:JSON.stringify(d),t:firebase.database.ServerValue.TIMESTAMP}),vu:()=>base.child(p+'/t').set(firebase.database.ServerValue.TIMESTAMP)})};
  return{room,db,efface:()=>moi.remove(),ecrit,ferme(){clos=true;fins.forEach(f=>f());cb.length=co.length=0;moi.remove().catch(()=>{});moi.onDisconnect().cancel().catch(()=>{})}}}
 addEventListener('pagehide',()=>{if(ici)ici.efface()});addEventListener('pageshow',e=>{if(e.persisted&&ici)ici.ecrit()});
 window.PONT={pret:!!URL_,base:ouvre,lobby:'',code:()=>code,lien:()=>location.origin+location.pathname+'#'+code,
  creer(){pose(tire(12,'abcdefghjkmnpqrstuvwxyz23456789'));location.reload()},
  nouveau:()=>tire(6,ALPHA),
  /* Code tapé par un joueur : majuscules ou minuscules, avec ou sans espace. Vide s'il n'est pas valable. */
  nettoie:c=>{c=String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');return c.length==6&&[...c].every(x=>ALPHA.includes(x))?c:''},
  aller(c){if(ici)ici.ferme();ici=null;PONT.lobby=c||'';if(!URL_)return;if(PONT.lobby[0]=='@'){const u=ANON.uid();if(u)ici=espace('publics/'+c.slice(1),u);return}const cle=c?'lobby'+c.toLowerCase():code;if(cle)ici=espace('poulaillers/'+cle,pid)}};
 window.PONT.aller('');
 /* Les profils ne sont mis en commun que dans le poulailler, jamais dans un lobby */
 if(URL_)window.claude={use:n=>Promise.resolve(!ici?null:n=='room'?ici.room:n=='db'&&!PONT.lobby?ici.db:null)}}
