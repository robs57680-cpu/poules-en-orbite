/* Version du jeu : même numéro ici, dans version.txt et dans les « ?v= » d'index.html */
const VERSION=11,VDATE='1er janvier 2027';
/* Sur le site, compare avec version.txt, lu sans passer par la mémoire du navigateur */
const MAJ={dispo:0,etat:'',occ:false,
 async voir(main){if(!window.PONT||MAJ.occ)return;MAJ.occ=true;if(main){MAJ.etat='Vérification…';render()}
  try{const r=await fetch('version.txt?t='+Date.now(),{cache:'no-store'}),n=r.ok?parseInt(await r.text(),10):NaN;if(!(n>0))throw 0;MAJ.dispo=n>VERSION?n:0;MAJ.etat=main&&!MAJ.dispo?'Tu as la dernière version.':''}
  catch(e){MAJ.etat=main?'Vérification impossible. Es-tu connecté à Internet ?':''}
  MAJ.occ=false;if(!G)render()},
 /* Remplace la page gardée en mémoire, puis recharge. Profils et partie en cours sont enregistrés à part. */
 async faire(){MAJ.etat='Mise à jour…';render();try{await fetch(location.pathname,{cache:'reload'})}catch(e){MAJ.etat='Mise à jour impossible. Es-tu connecté à Internet ?';return render()}location.reload()},
 bouton:()=>MAJ.dispo?`<div class="grave" style="text-align:center;margin:8px 0"><b>Nouvelle version disponible (${MAJ.dispo})</b><br>${B('Mettre à jour','maj',null,'vert')}</div>`:'',
 pied:()=>`<p class="sm" style="text-align:center;margin-top:6px">Version ${VERSION}, ${VDATE}${window.PONT?`<br><button class="lienb" data-a="vermaj">Vérifier les mises à jour</button>`:''}${MAJ.etat?`<br><b>${MAJ.etat}</b>`:''}</p>`};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)MAJ.voir()});
setInterval(()=>{if(!document.hidden&&!G)MAJ.voir()},300000);
