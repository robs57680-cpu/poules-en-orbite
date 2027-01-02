/* Relie le jeu à Firebase. Chaque « poulailler » est un espace à part, désigné par un code secret
   placé à la fin du lien (#code) : seuls les téléphones qui ont le lien s'y retrouvent. */
{const URL_=(window.FIREBASE_URL||'').trim(),K='poules-en-orbite-code',bon=c=>/^[a-z0-9]{10,24}$/.test(c||'');
 const lit=()=>{try{return localStorage.getItem(K)}catch(e){return ''}},garde=c=>{try{localStorage.setItem(K,c)}catch(e){}};
 const h=location.hash.slice(1);let code=bon(h)?h:lit();if(!bon(code))code='';
 const pose=c=>{code=c;garde(c);history.replaceState(null,'','#'+c)};if(code)pose(code);
 // Un lien ouvert alors que la page est déjà chargée
 addEventListener('hashchange',()=>{const n=location.hash.slice(1);if(bon(n)&&n!=code){garde(n);location.reload()}});
 window.PONT={pret:!!URL_,code:()=>code,lien:()=>location.origin+location.pathname+'#'+code,
  creer(){const o=crypto.getRandomValues(new Uint8Array(12));pose([...o].map(x=>'abcdefghjkmnpqrstuvwxyz23456789'[x%31]).join(''));location.reload()}};
 if(URL_&&code){
  const fb=firebase.initializeApp({databaseURL:URL_}).database(),base=fb.ref('poulaillers/'+code),pid='p'+Math.random().toString(36).slice(2,12);
  /* Présence : un nœud par téléphone, effacé par Firebase dès que la connexion tombe */
  const moi=base.child('presence/'+pid),cb=[],co=[];let etat={},ok=false,vu={},prevu=false;
  const ecrit=()=>{prevu=false;if(ok)moi.set({j:JSON.stringify(etat),t:firebase.database.ServerValue.TIMESTAMP}).catch(()=>{})};
  const peers=()=>Object.keys(vu).filter(k=>k!=pid).map(k=>({peer:k,sameTab:false,isMe:false,presence:vu[k].p,updatedAt:vu[k].t})).concat({peer:pid,sameTab:true,isMe:true,presence:etat});
  const crie=()=>{const p=peers();cb.forEach(f=>f({peers:p,joined:[],left:[],updated:[]}))};
  fb.ref('.info/connected').on('value',s=>{ok=s.val()===true;if(ok)moi.onDisconnect().remove().then(ecrit,ecrit);co.forEach(f=>f(ok))});
  base.child('presence').on('value',s=>{const n={};s.forEach(c=>{const j=c.child('j').val();if(typeof j!='string'||j.length>20000)return;const a=vu[c.key];if(a&&a.j===j){n[c.key]=a;return}try{const p=JSON.parse(j);if(p&&typeof p=='object')n[c.key]={j,p,t:+c.child('t').val()||0}}catch(e){}});vu=n;crie()},()=>co.forEach(f=>f(false)));
  addEventListener('pagehide',()=>{moi.remove()});addEventListener('pageshow',e=>{if(e.persisted)ecrit()});
  const room={presence(x){etat={...etat,...x};for(const k in etat)if(etat[k]===null)delete etat[k];if(!prevu){prevu=true;setTimeout(ecrit,15)}return Promise.resolve()},onPeers(f){cb.push(f);setTimeout(crie,0)},onConnection(f){co.push(f);setTimeout(()=>f(ok),0)}};
  /* Profils : même interface que la version hébergée dans Claude */
  const db={collection:n=>({onSnapshot(f,e){base.child(n).on('value',s=>{const docs=[];s.forEach(c=>{try{const d=JSON.parse(c.child('j').val());if(d)docs.push({id:c.key,exists:true,data:()=>d})}catch(x){}});f({docs,metadata:{fromCache:false}})},e)}}),doc:p=>({set:d=>base.child(p).set({j:JSON.stringify(d),t:firebase.database.ServerValue.TIMESTAMP}),vu:()=>base.child(p+'/t').set(firebase.database.ServerValue.TIMESTAMP)})};
  window.claude={use:n=>Promise.resolve(n=='room'?room:n=='db'?db:null)}}
}
