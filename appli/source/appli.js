/* Ce que l'appli fait autrement que le site. Chargé juste avant ui.js. */
{const C=window.Capacitor,natif=C.isNativePlatform(),SITE='https://robs57680-cpu.github.io/poules-en-orbite/';
 const App=C.registerPlugin('App'),Share=C.registerPlugin('Share');
 const bon=c=>/^[a-z0-9]{10,24}$/.test(c);

 /* Les mises à jour passent par les stores, pas par version.txt */
 MAJ.voir=async()=>{};MAJ.bouton=()=>'';MAJ.pied=()=>`<p class="pied">Version ${VERSION}</p>`;

 /* L'adresse interne de l'appli n'ouvre rien ailleurs : on partage celle du site */
 PONT.lien=()=>SITE+'#'+PONT.code();
 if(natif)Object.defineProperty(navigator,'share',{configurable:true,value:async d=>{try{await Share.share({...d,dialogTitle:'Envoyer le lien'})}catch(e){if(/cancel/i.test(e&&e.message||''))throw Object.assign(new Error('annulé'),{name:'AbortError'});throw e}}});

 /* Rejoindre un poulailler existant en collant son lien (hook dans ui.js, écran « Crée votre poulailler ») */
 window.APPLI={natif,rejoindre:()=>`<div class="carte"><b class="f" style="font-size:20px">Quelqu'un l'a déjà créé ?</b><p class="sm">Colle ici le lien qu'on t'a envoyé.</p><div class="row" style="margin-top:6px"><input type="text" id="lk" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Lien du poulailler" aria-label="Lien du poulailler" style="--c:var(--ink);flex:1">${B('Entrer','lienrecu',null,'pt')}</div></div>`};

 addEventListener('DOMContentLoaded',()=>{
  A.lienrecu=()=>{const v=($('#lk').value||'').trim(),c=v.slice(v.indexOf('#')+1).toLowerCase();if(!bon(c))return bulle('Ce lien ne ressemble pas à celui d\'un poulailler.');location.hash=c};
  if(!natif)return;
  /* Texte de la barre d'état : foncé sur les écrans clairs, clair sur le ciel */
  const S=C.registerPlugin('SystemBars'),ov=$('#ov'),tu=$('#tuto');let st='';
  const barre=()=>{const n=ov.classList.contains('on')&&!tu.classList.contains('on')&&!$('#duel').classList.contains('on')?'LIGHT':'DARK';if(n!==st){st=n;S.setStyle({style:n}).catch(()=>{})}};
  const o=new MutationObserver(barre);[ov,tu,$('#duel')].forEach(e=>o.observe(e,{attributes:true,attributeFilter:['class']}));barre();
  /* Bouton retour d'Android : même effet que « Retour » à l'écran ; sur l'accueil, l'appli passe en arrière-plan */
  App.addListener('backButton',()=>{if(tu.classList.contains('on'))return;if(G)return A.pause();
   if(ecran=='menu')return App.minimizeApp();const b=document.querySelector('#ov.on .hd .btn.pt,#pan .row.sp>.btn.pt');b?b.click():A.menu()});
 })}
