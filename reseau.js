/* Liaison entre les téléphones et mémoire partagée des profils.
   L'hôte fait tourner la partie et publie son état entier. L'invité publie ses actions numérotées
   jusqu'à ce que l'hôte les ait reçues : une coupure ne fait donc rien perdre.
   Tout ce qui arrive des autres téléphones est nettoyé avant usage. */
const NET={room:null,etat:'connexion',voisins:[],dernier:0,vieux:false,moi:{},k:0,amis:{}};
const lobby=()=>window.PONT?PONT.lobby:'',lobbyPublic=()=>lobby()[0]=='@';
/* Profil d'un joueur : le mien ou ceux du téléphone, sinon ceux reçus dans un lobby, qui ne sont jamais enregistrés */
const fiche=id=>P[id]||NET.amis[id];
const sain=(x,p=0)=>typeof x=='string'?x.replace(/[<>"&]/g,'').slice(0,500):typeof x=='number'||typeof x=='boolean'||x==null?x:p>8?null:Array.isArray(x)?x.slice(0,60).map(y=>sain(y,p+1)):Object.fromEntries(Object.entries(x).slice(0,80).filter(([k])=>/^[\w-]{1,24}$/.test(k)).map(([k,y])=>[k,sain(y,p+1)]));
const publier=x=>{Object.assign(NET.moi,x);if(NET.room)NET.room.presence(x).catch(()=>{})};
/* Questions déjà vues, compactées en hexadécimal, pour ne pas reposer celles de l'invité */
const ordre=()=>Object.keys(THEMES).flatMap(t=>[0,1,2].flatMap(l=>lines(t,l).map((_,i)=>t+l+'-'+i)));
const seenHex=()=>{const o=ordre();let s='';for(let i=0;i<o.length;i+=4){let n=0;for(let j=0;j<4;j++)if(seen[o[i+j]])n|=1<<j;s+=n.toString(16)}return s};
const hexSeen=h=>{if(!/^[0-9a-f]{1,1200}$/.test(h||''))return;ordre().forEach((k,i)=>{if(parseInt(h[i>>2]||'0',16)>>(i&3)&1)seen[k]=1})};
const pubG=()=>{const {deck,mb,...g}=G;return g};

function netVoisins(peers){const der={};if(lobbyPublic())peers=APPLI.tri(peers);
 // Un téléphone qui se reconnecte peut laisser un double périmé : on garde le plus récent
 for(const p of peers)if(!p.sameTab&&p.presence&&p.presence.app=='poe'&&typeof p.presence.did=='string'){const d=p.presence.did;if(!der[d]||(p.updatedAt||0)>=(der[d].updatedAt||0))der[d]=p}
 NET.voisins=Object.values(der).map(p=>p.presence);
 if(role=='host'){if(G)netJeu();else netSalle()}
 if(role=='guest'){const v=NET.voisins.find(p=>p.st=='host'&&p.did===cfg.to);if(v)netHote(v)}
 if(LOB.cherche)lobTrouve();
 if(!G)render()}
/* Joueurs qui ont rejoint et attendent le départ. Deux téléphones ne peuvent pas prendre le même profil. */
const JNET=()=>lobby()?placesLob():window.PONT?JMAX:3; // l'espace partagé de Claude limite la taille de l'état
function salle(){const L=[],pris=new Set([cfg.me]);NET.double='';for(const v of NET.voisins){if(v.st!='join'||v.to!==cfg.did)continue;const pf=propre(v.pf);if(!pf||lobbyPublic()&&!APPLI.accepte(v,pf))continue;if(pris.has(pf.id)){NET.double=pf.name;continue}if(L.length+1+(cfg.nb||[]).length>=JNET())break;pris.add(pf.id);L.push({did:v.did,sn:v.sn,pf,lg:v.lg===1})}return L}
let salleVue='';
function netSalle(){const L=salle(),k=L.map(x=>x.did+x.pf.name).join();if(k!=salleVue){salleVue=k;if(L.length)snd('cluck');publier({inv:L.map(x=>x.pf.name)});lobPublie()}}
function netLancer(){const L=salle(),a=P[cfg.me];if(!a||!L.length)return;cfg.ak={};NET.vieux=L.some(x=>!x.lg);/* un téléphone pas à jour ne connaît pas les mini-jeux légendaires */for(const x of L){const id=x.pf.id;hexSeen(x.sn);if(lobby()&&!P[id])NET.amis[id]=x.pf;else if(!lobbyPublic())P[id]=fusion(P[id],x.pf)}publier({pf:null,inv:null});const B=lesBots(cfg.nb,[a,...L.map(x=>fiche(x.pf.id))]);lancer('net',[a,...L.map(x=>fiche(x.pf.id)),...B],[cfg.did,...L.map(x=>x.did),...B.map(b=>b.id)])}
/* Côté hôte : actions des invités, et retour de ceux qui avaient quitté */
function netJeu(){let ch=false,vu=false,boite=true;for(const v of NET.voisins){if(v.st!='join'||v.to!==cfg.did)continue;const i=(G.dids||[]).indexOf(v.did);if(i<1)continue;
  if(G.p[i].rb&&G.scr.t!='fin'){delete G.p[i].bot;delete G.p[i].rb;G.n++;ch=true;boite=false;bulle(G.p[i].name+' est de retour.')}
  if(G.p[i].out&&G.scr.t!='fin'){G.p[i].out=false;G.n++;ch=true;boite=false}
  for(const x of Array.isArray(v.a)?v.a:[]){if(!(x&&x.n>(cfg.ak[v.did]||0)))continue;cfg.ak[v.did]=x.n;vu=true;const y=sain(x.v);
   if(x.a=='again'){if(G.scr.t=='fin'){revanche();return}}else if(typeof x.a=='string'&&act(G,i,x.a,y)){ch=true;if(x.a!='boite')boite=false}}
  cri(v.em,i)}
 if(ch)change(boite);else if(vu)publier({ak:cfg.ak})}
/* Côté invité : nouvel état de l'hôte */
function netHote(v){cri(v.em,0);
 if(v.g&&v.g.v!==16){NET.refus='Les deux téléphones n\'ont pas la même version du jeu. Rechargez la page des deux côtés.';role=null;G=null;ecran='online';return}
 if(v.g&&!(v.g.dids||[]).includes(cfg.did)){NET.refus='Cette partie a commencé sans toi. Tu pourras rejoindre la prochaine.';role=null;G=null;ecran='online';maj();return render()}
 const av=file.length,vu=(v.ak&&v.ak[cfg.did])||0;file=file.filter(x=>x.n>vu);if(file.length!=av)publier({a:file});if(!v.g)return;const g=sain(v.g);if(!g||!g.scr||!Array.isArray(g.p)||g.p.length<2||g.p.length>JMAX)return;
 if(G&&G.gid==g.gid&&G.n==g.n&&JSON.stringify(G)==JSON.stringify(g))return;const nv=!G||G.gid!=g.gid;G=g;if(nv){sub=null;NET.refus=''}
 for(const q of[G.q,G.d&&G.d.q])if(q&&q.id&&!seen[q.id]){seen[q.id]=1;onSeen()}
 if(G.scr.t=='fin'&&G.rec)ranger();for(const x of NET.voisins){const i=(G.dids||[]).indexOf(x.did);if(i>0&&x.did!==cfg.did)cri(x.em,i)}try{render()}catch(e){console.error(e)}}
let file=[];
/* Ces actions peuvent attendre l'hôte sans bloquer les boutons : une boîte d'œufs en route ne doit pas faire perdre le clic suivant */
const LIBRES=['mini','da','boite','hard'],attente=()=>file.some(x=>!LIBRES.includes(x.a));
function envoyer(a,v){const n=Math.max(Date.now(),(file.at(-1)?.n||0)+1);file=[...file,{n,a,v:v??null}].slice(-6);publier({a:file})}
/* Places des joueurs dont on a perdu la connexion */
const separe=()=>{if(!G||G.mode!='net'||!role)return[];const la=new Set(NET.voisins.map(p=>p.did));return role=='guest'?(la.has(cfg.to)?[]:[0]):(G.dids||[]).map((d,i)=>i).filter(i=>i>0&&!G.p[i].out&&!G.p[i].bot&&!la.has(G.dids[i]))};

function netDemarrer(){const c=window.claude,k=++NET.k;if(!c||!c.use){NET.etat='absent';return}
 c.use('room').then(r=>{if(k!=NET.k)return;if(!r){NET.etat='absent';return render()}NET.room=r;const err=()=>{NET.etat='absent';NET.voisins=[];if(!G)render()};
  r.onConnection(on=>{NET.etat=on?'ok':'connexion';if(!G)render()},err);r.onPeers(x=>netVoisins(x.peers),err);publier({app:'poe',lg:1,did:cfg.did,st:'la',...NET.moi})}).catch(()=>{NET.etat='absent'});
 c.use('db').then(db=>{if(!db||k!=NET.k)return;DB.db=db;db.collection('profils').onSnapshot(s=>{if(k!=NET.k)return;let ch=false;const la={},dus=[];
   for(const d of s.docs){const x=d.data();la[d.id]=1;if(x&&x.del){if(P[d.id]){delete P[d.id];ch=true}continue}const r=propre({...x,id:d.id});if(!r||r.id!=d.id)continue;const f=fusion(P[d.id],r);if(JSON.stringify(f)!=JSON.stringify(P[d.id])){P[d.id]=f;ch=true}
    if(!s.metadata.fromCache&&!DB.lu&&cle(f)!=cle(r))dus.push(d.id)}
   if(!s.metadata.fromCache&&!DB.lu){DB.lu=true;for(const id in P)if(!la[id]||dus.includes(id))DB.ecrire(id);else if(id==cfg.me)DB.vu(id)}
   if(ch){sauverP();if(!G)render()}},()=>{DB.db=null})}).catch(()=>{})}
const cle=p=>JSON.stringify([p.px,p.n,p.w,p.te,p.rec,p.ac,p.ent,p.su]);
/* Une seule écriture à la fois par profil */
const DB={db:null,lu:false,occ:{},
 /* Note le passage du joueur, sans réécrire son profil. Absent de la version hébergée dans Claude */
 vu(id){const d=DB.db.doc('profils/'+id);if(d.vu)d.vu().catch(()=>{})},
 ecrire(id,del){if(!DB.db||!DB.lu)return;if(DB.occ[id]){DB.occ[id]=2;return}DB.occ[id]=1;
 DB.db.doc('profils/'+id).set(del?{id,del:true}:JSON.parse(JSON.stringify(P[id]))).catch(()=>{}).then(()=>{const re=DB.occ[id]==2;DB.occ[id]=0;if(re&&P[id])DB.ecrire(id)})}};

/* ---------- Lobbys privés ----------
   Le chef publie ses réglages dans sa présence (lb) ; les autres trouvent le lobby grâce au code.
   Rien n'est gardé dans la base : le code ne vaut plus rien dès que le chef est parti. */
const LOB={cherche:0,saisi:''};
const placesLob=()=>Math.max(2,Math.min(cfg.len==BLITZ?BLITZMAX:JMAX,+cfg.pl||4));
function netAller(c){LOB.cherche=0;NET.moi={};NET.room=null;NET.voisins=[];NET.amis={};NET.etat='connexion';DB.db=null;DB.lu=false;DB.occ={};salleVue='';PONT.aller(c);netDemarrer()}
function lobPublie(){if(!lobby()||role!='host')return;const S=G?[]:salle();publier({lb:{v:VERSION,len:cfg.len,sec:cfg.sec,pl:placesLob(),mn:lobbyPublic()?+cfg.mn||1:1,n:S.length+1+(cfg.nb||[]).length,ids:S.map(x=>x.did)}})}
/* On quitte la recherche en disant pourquoi */
function lobEchec(t){const pb=lobbyPublic();netAller('');role=null;G=null;cfg.lob=null;sauverC();NET.refus=t;ecran=pb?'publics':'ligne';render()}
function lobTrouve(){const v=NET.voisins.find(x=>x.st=='host');if(!v)return;const b=v.lb&&typeof v.lb=='object'?v.lb:{},ids=Array.isArray(b.ids)?b.ids:[];
 if(+b.v!==VERSION)return lobEchec(+b.v>VERSION?'Ce lobby utilise une version plus récente du jeu. Mets ton appli à jour pour le rejoindre.':'Le chef de ce lobby a une version plus ancienne du jeu. Il doit mettre son appli à jour.');
 if(v.g&&!(v.g.dids||[]).includes(cfg.did))return lobEchec('Cette partie a déjà commencé.');
 if(!v.g&&+b.n>=+b.pl&&!ids.includes(cfg.did))return lobEchec('Ce lobby est complet.');
 LOB.cherche=0;A.rejoindre(v.did);if(!role)lobEchec(NET.refus)}
/* Une fois par seconde. On compte les battements et non l'heure, car un téléphone en veille ne reçoit rien. */
const ABS={},REMPLACE=60,ARRET=120;let VSA=0;
setInterval(()=>{
 if(LOB.cherche&&++LOB.cherche>10)return lobEchec(NET.etat=='ok'?lobbyPublic()?'Ce lobby vient de fermer.':`Aucun lobby ouvert avec le code ${lobby()}. Vérifie le code, ou demande au chef s'il est toujours là.`:'Connexion impossible. Es-tu connecté à Internet ?');
 /* Lobby public : un inconnu inactif sur l'écran de départ ne bloque pas les autres, la partie part sans attendre son accord */
 if(role=='host'&&lobbyPublic()&&G&&G.scr.t=='vs'&&NET.etat=='ok'&&G.scr.ok.includes(0)){if(++VSA>=45){VSA=0;G.scr.ok=attendus(G);partir(G);change()}}else VSA=0;
 const L=lobby()&&G&&G.scr.t!='fin'&&NET.etat=='ok'?separe():[];for(const i in ABS)if(!L.includes(+i))delete ABS[i];for(const i of L)ABS[i]=(ABS[i]||0)+1;
 if(role=='host')for(const i of L)if(ABS[i]>=REMPLACE){delete ABS[i];G.p[i].bot=2;G.p[i].rb=1;G.n++;if(G.scr.t=='vs')partir(G);/* il était peut-être le dernier attendu */change();bulle(`Un bot remplace ${G.p[i].name} en attendant son retour.`)}
 if(role=='guest'&&ABS[0]>=ARRET)lobArret()},1000);
/* Le chef n'est pas revenu : chacun garde l'XP gagnée, sans la prime de partie terminée */
function lobArret(){const i=moi(),me=G.p[i],a=P[me.id];let x=0;if(a&&!a.dg.includes(G.gid)){const g={...G,winner:null,p:G.p.map((q,k)=>k==i?{...q,out:true}:q)},b=bilan(g,i,a);P[a.id]=appliquer(a,g,i,b);x=b.xp;sauverP()}
 if(miniStop)miniStop();lobEchec(`Le chef du lobby est parti, la partie s'arrête. Tu gardes tes ${x} XP.`)}
