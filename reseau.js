/* Liaison entre deux téléphones et mémoire partagée des profils.
   L'hôte fait tourner la partie et publie son état entier. L'invité publie ses actions numérotées
   jusqu'à ce que l'hôte les ait reçues : une coupure ne fait donc rien perdre.
   Tout ce qui arrive de l'autre téléphone est nettoyé avant usage. */
const NET={room:null,etat:'connexion',voisins:[],dernier:0,moi:{}};
const sain=(x,p=0)=>typeof x=='string'?x.replace(/[<>"&]/g,'').slice(0,400):typeof x=='number'||typeof x=='boolean'||x==null?x:p>8?null:Array.isArray(x)?x.slice(0,60).map(y=>sain(y,p+1)):Object.fromEntries(Object.entries(x).slice(0,80).filter(([k])=>/^[\w-]{1,24}$/.test(k)).map(([k,y])=>[k,sain(y,p+1)]));
const publier=x=>{Object.assign(NET.moi,x);if(NET.room)NET.room.presence(x).catch(()=>{})};
/* Questions déjà vues, compactées en hexadécimal, pour ne pas reposer celles de l'invité */
const ordre=()=>Object.keys(THEMES).flatMap(t=>[0,1,2].flatMap(l=>lines(t,l).map((_,i)=>t+l+'-'+i)));
const seenHex=()=>{const o=ordre();let s='';for(let i=0;i<o.length;i+=4){let n=0;for(let j=0;j<4;j++)if(seen[o[i+j]])n|=1<<j;s+=n.toString(16)}return s};
const hexSeen=h=>{if(!/^[0-9a-f]{1,400}$/.test(h||''))return;ordre().forEach((k,i)=>{if(parseInt(h[i>>2]||'0',16)>>(i&3)&1)seen[k]=1})};
const pubG=()=>{const {deck,mb,...g}=G;return g};

function netVoisins(peers){const der={};
 // Un téléphone qui se reconnecte peut laisser un double périmé : on garde le plus récent
 for(const p of peers)if(!p.sameTab&&p.presence&&p.presence.app=='poe'&&typeof p.presence.did=='string'){const d=p.presence.did;if(!der[d]||(p.updatedAt||0)>=(der[d].updatedAt||0))der[d]=p}
 NET.voisins=Object.values(der).map(p=>p.presence);
 if(role=='host'){const v=NET.voisins.find(p=>p.st=='join'&&p.to===cfg.did&&(!cfg.gt||p.did===cfg.gt));if(v)netInvite(v)}
 if(role=='guest'){const v=NET.voisins.find(p=>p.st=='host'&&p.did===cfg.to);if(v)netHote(v)}
 if(!G)render()}
/* Côté hôte : arrivée de l'invité, puis ses actions */
function netInvite(v){NET.dernier=Date.now();
 if(!G){const pf=propre(v.pf);if(!pf)return;const a=P[cfg.me];if(pf.id==a.id){NET.refus='Vous avez choisi le même profil sur les deux téléphones. Changez-en un.';return render()}
  NET.refus='';cfg.gt=v.did;hexSeen(v.sn);P[pf.id]=fusion(P[pf.id],pf);cfg.an=0;publier({pf:null});return lancer('net',[a,P[pf.id]])}
 let ch=false,vu=cfg.an||0;for(const x of Array.isArray(v.a)?v.a:[]){if(!(x&&x.n>(cfg.an||0)))continue;cfg.an=x.n;const y=sain(x.v);
  if(x.a=='again'){if(G.scr.t=='fin'){revanche();return}}else if(typeof x.a=='string'&&act(G,1,x.a,y))ch=true}
 if(ch)change();else if(cfg.an!=vu)publier({ak:cfg.an});cri(v.em,1)}
/* Côté invité : nouvel état de l'hôte */
function netHote(v){NET.dernier=Date.now();cri(v.em,0);if(v.gt&&v.gt!==cfg.did){NET.refus='Cette partie est déjà complète.';role=null;G=null;ecran='online';return render()}
 const av=file.length;file=file.filter(x=>x.n>(v.ak||0));if(file.length!=av)publier({a:file});if(!v.g)return;const g=sain(v.g);if(!g||g.v!==2||!g.scr||!Array.isArray(g.p)||g.p.length!=2)return;
 if(G&&G.gid==g.gid&&G.n==g.n&&JSON.stringify(G)==JSON.stringify(g))return;const nv=!G||G.gid!=g.gid;G=g;if(nv){sub=null;NET.refus=''}
 for(const q of[G.q,G.d&&G.d.q])if(q&&q.id&&!seen[q.id]){seen[q.id]=1;onSeen()}
 if(G.scr.t=='fin'&&G.rec)ranger();try{render()}catch(e){console.error(e)}}
let file=[];
function envoyer(a,v){const n=Math.max(Date.now(),(file.at(-1)?.n||0)+1);file=[...file,{n,a,v:v??null}].slice(-6);publier({a:file})}
const separe=()=>(role=='host'?!!G&&G.mode=='net':role=='guest'&&!!G)&&!NET.voisins.some(p=>p.did===(role=='host'?cfg.gt:cfg.to));

function netDemarrer(){const c=window.claude;if(!c||!c.use){NET.etat='absent';return}
 c.use('room').then(r=>{if(!r){NET.etat='absent';return render()}NET.room=r;const err=()=>{NET.etat='absent';NET.voisins=[];if(!G)render()};
  r.onConnection(on=>{NET.etat=on?'ok':'connexion';if(!G)render()},err);r.onPeers(x=>netVoisins(x.peers),err);publier({app:'poe',did:cfg.did,st:'la',...NET.moi})}).catch(()=>{NET.etat='absent'});
 c.use('db').then(db=>{if(!db)return;DB.db=db;db.collection('profils').onSnapshot(s=>{let ch=false;const la={},dus=[];
   for(const d of s.docs){const x=d.data();la[d.id]=1;if(x&&x.del){if(P[d.id]){delete P[d.id];ch=true}continue}const r=propre({...x,id:d.id});if(!r||r.id!=d.id)continue;const f=fusion(P[d.id],r);if(JSON.stringify(f)!=JSON.stringify(P[d.id])){P[d.id]=f;ch=true}
    if(!s.metadata.fromCache&&!DB.lu&&cle(f)!=cle(r))dus.push(d.id)}
   if(!s.metadata.fromCache&&!DB.lu){DB.lu=true;for(const id in P)if(!la[id]||dus.includes(id))DB.ecrire(id)}
   if(ch){sauverP();if(!G)render()}},()=>{DB.db=null})}).catch(()=>{})}
const cle=p=>JSON.stringify([p.xp,p.n,p.w,p.te,p.rec,p.ac,p.ent]);
/* Une seule écriture à la fois par profil */
const DB={db:null,lu:false,occ:{},ecrire(id,del){if(!DB.db||!DB.lu)return;if(DB.occ[id]){DB.occ[id]=2;return}DB.occ[id]=1;
 DB.db.doc('profils/'+id).set(del?{id,del:true}:JSON.parse(JSON.stringify(P[id]))).catch(()=>{}).then(()=>{const re=DB.occ[id]==2;DB.occ[id]=0;if(re&&P[id])DB.ecrire(id)})}};
