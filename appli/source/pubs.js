/* Pubs de l'appli. Toutes les questions sont libres. Chargé après compte.js et avant ui.js. Absent du site.
   - Une pub plein écran quand on quitte les scores. L'XP est déjà enregistrée à ce moment-là, pub ou pas.
   - Une pub au lancement, à partir du niveau 3 seulement, et pas à chaque retour dans l'appli.
   - Une pub choisie par le joueur pour ouvrir un œuf surprise : APPLI.cadeau() rend 'ok' (vue jusqu'au bout), 'non' (fermée trop tôt) ou 'rien' (aucune disponible).
   - Une pub courte à l'entraînement aux mini-jeux : APPLI.pause() se termine quand le jeu peut reprendre et rend 'rien' si aucune pub n'est passée. surprise.js compte les tentatives.
   - Jamais d'attente si une pub n'est pas prête. La toute première partie n'en a pas : on y pose seulement les questions de consentement. */
{const C=window.Capacitor,natif=C.isNativePlatform(),ios=C.getPlatform()=='ios',NIV=3;
 /* Deux jeux d'identifiants : ceux de test, publiés par Google, et ceux du compte AdMob de Robin. « node outils/pubs.mjs vraies » ou « test » passe de l'un à l'autre, ici et dans les deux projets.
    Ne jamais toucher une vraie pub soi-même pendant un essai : Google peut fermer le compte. */
 const TEST=true,ID=TEST?(ios?{ouvre:'ca-app-pub-3940256099942544/5575463023',plein:'ca-app-pub-3940256099942544/4411468910',cadeau:'ca-app-pub-3940256099942544/1712485313'}:{ouvre:'ca-app-pub-3940256099942544/9257395921',plein:'ca-app-pub-3940256099942544/1033173712',cadeau:'ca-app-pub-3940256099942544/5224354917'}):(ios?{ouvre:'ca-app-pub-3298314917823396/9531316445',plein:'ca-app-pub-3298314917823396/9255984272',cadeau:'ca-app-pub-3298314917823396/7535708495'}:{ouvre:'ca-app-pub-3298314917823396/3620514218',plein:'ca-app-pub-3298314917823396/4051136936',cadeau:'ca-app-pub-3298314917823396/4742024190'});
 const M=natif?C.registerPlugin('AdMob'):null,attends=ms=>new Promise(r=>setTimeout(r,Math.max(0,ms))),non=ms=>attends(ms).then(()=>false),ligne=()=>navigator.onLine!==false;
 let pret=null,pleinPret=false,offre=false,charge=false,essai=0;
 /* Consentement européen, puis autorisation de suivi sur iPhone, puis démarrage. Sans accord pour demander des pubs, aucune n'est chargée. */
 const demarre=()=>pret=pret||(async()=>{let c=await Promise.race([M.requestConsentInfo(),attends(6000).then(()=>{throw new Error('trop long')})]);if(c.isConsentFormAvailable&&c.status=='REQUIRED')c=await M.showConsentForm();
  cfg.pubchoix=c.privacyOptionsRequirementStatus=='REQUIRED'?1:0;sauverC();if(!c.canRequestAds)return false;
  if(ios)try{const s=await M.trackingAuthorizationStatus();if(s.status=='notDetermined')await M.requestTrackingAuthorization()}catch(e){}
  await M.initialize({initializeForTesting:TEST,maxAdContentRating:'Teen'});cfg.pubvu=1;sauverC();return true})().catch(e=>{console.warn('pubs',e&&e.message);return false}).then(ok=>{if(!ok)pret=null;return ok});
 /* Affiche une pub déjà chargée et attend sa fermeture */
 const montre=async(voir,fini,max=90000)=>{let ferme;const f=new Promise(r=>ferme=r),L=await Promise.all(fini.map(n=>M.addListener(n,()=>ferme())));try{voir().catch(()=>ferme());await Promise.race([f,attends(max)])}finally{L.forEach(x=>x&&x.remove&&x.remove())}};

 /* Une seule pub plein écran d'avance, pour les scores ou l'entraînement. Google la périme au bout d'une heure. */
 const prepare=async()=>{if(pleinPret&&Date.now()-pleinPret<33e5||charge||!cfg.pubvu||!ligne())return;charge=true;try{if(await demarre()){await M.prepareInterstitial({adId:ID.plein});pleinPret=Date.now()}}catch(e){}finally{charge=false}};
 const plein=async()=>{pleinPret=false;let vue=false;const e=await M.addListener('interstitialAdShowed',()=>{vue=true});try{await montre(()=>M.showInterstitial(),['interstitialAdDismissed','interstitialAdFailedToShow'])}finally{if(e&&e.remove)e.remove()}return vue};
 if(natif)APPLI.pause=async()=>{try{return pleinPret&&ligne()&&await plein()?'ok':'rien'}catch(e){return 'rien'}};

 /* Le gain est acquis dès que Google le confirme, même si la fermeture tarde. Sur iPhone, la confirmation peut arriver juste après la fermeture. */
 if(natif)APPLI.cadeau=async()=>{if(offre||!ligne())return 'rien';offre=true;let gagne=false,vue=false,L=[];
  try{if(!await demarre())return 'rien';L=await Promise.all([M.addListener('onRewardedVideoAdReward',()=>{gagne=true}),M.addListener('onRewardedVideoAdShowed',()=>{vue=true})]);
   if(!await Promise.race([M.prepareRewardVideoAd({adId:ID.cadeau}).then(()=>true,()=>false),non(20000)]))return 'rien';
   await montre(()=>M.showRewardVideoAd(),['onRewardedVideoAdDismissed','onRewardedVideoAdFailedToShow'],300000);if(!gagne)await attends(500);return gagne?'ok':vue?'non':'rien'}
  catch(e){return gagne?'ok':'rien'}finally{L.forEach(x=>x&&x.remove&&x.remove());offre=false}};

 /* Derrière un écran de chargement de 4 secondes au plus, sauf si les questions de consentement restent à poser */
 const ouverture=async()=>{const p=P[cfg.me];if(!p||niveau(p.px)<NIV||!ligne())return;const e=document.createElement('div');e.id='charge';e.innerHTML='<b class="f">Poules en orbite</b><span>Chargement…</span>';document.body.append(e);
  try{const t0=Date.now(),vu=!!cfg.pubvu;if(!await Promise.race([demarre(),non(vu?4000:180000)]))return;
   if(await Promise.race([M.loadAppOpen({adId:ID.ouvre}).then(()=>true,()=>false),non(vu?4000-(Date.now()-t0):4000)]))await montre(()=>M.showAppOpen(),['appOpenAdClosed','appOpenAdFailedToShow'])}
  finally{e.remove()}};

 /* Google demande que chacun puisse revenir sur ses choix : bouton en bas des règles */
 APPLI.pubs=()=>natif&&cfg.pubchoix?B('Mes choix pour les pubs','pubchoix',null,'alt'):'';

 if(natif)addEventListener('DOMContentLoaded',()=>{
  A.pubchoix=async()=>{try{if(!await demarre()&&!cfg.pubchoix)return;await M.showPrivacyOptionsForm()}catch(e){bulle('Impossible d\'ouvrir tes choix pour l\'instant. Réessaie avec une connexion.')}};
  const sonde=document.createElement('i');sonde.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)';document.body.append(sonde);
  const marges=()=>{if(innerHeight<innerWidth)return;const c=getComputedStyle(sonde),r=document.documentElement.style,h=parseFloat(c.paddingTop),b=parseFloat(c.paddingBottom);if(h>0)r.setProperty('--h0',h+'px');if(b>0)r.setProperty('--b0',b+'px')};marges();setInterval(marges,1000);
  let cours=false;for(const k of ['quitter','revanche']){const f=A[k];A[k]=(...a)=>{if(cours)return;const poser=!cfg.pubvu&&ligne();if(!G||G.scr.t!='fin'||!(pleinPret||poser))return f(...a);const g=G.gid;cours=true;(pleinPret?plein():demarre()).catch(()=>{}).then(()=>{cours=false;
   /* Le chef a pu relancer pendant la pub : on reste alors dans la nouvelle partie */
   if(G&&G.gid==g)f(...a)})}}
  let vue='';setInterval(()=>{if(G&&G.gid!=vue&&G.round>0){vue=G.gid;prepare()}
   /* À l'entraînement, la pub se charge dès l'onglet des mini-jeux. Sans résultat, nouvel essai toutes les 30 secondes. */
   if(!G&&['stade','train','legende','surprise'].includes(ecran)&&!(pleinPret&&Date.now()-pleinPret<33e5)&&Date.now()-essai>3e4){essai=Date.now();prepare()}},500);
  setTimeout(()=>ouverture().catch(()=>{}),0)})}
