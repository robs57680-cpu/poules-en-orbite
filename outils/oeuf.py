"""Œuf surprise dans un navigateur : chances, garantie, boutique, essai, mini-jeux légendaires en partie. python3 outils/oeuf.py [dossier d'images] """
import os,sys,asyncio
from playwright.async_api import async_playwright
D=sys.argv[1] if len(sys.argv)>1 else '';URL='file:///home/claude/poules/index.html'
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('CHROME'));errs=[]
  p=await(await b.new_context(viewport={'width':390,'height':760},device_scale_factor=2,has_touch=True)).new_page();p.on('pageerror',lambda e:errs.append(str(e)));p.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and errs.append(m.text))
  await p.add_init_script("window.SANS_TUTO=1;window.__r='ok';window.APPLI={cadeau:async()=>window.__r}")
  S=lambda n,full=0:p.screenshot(path=f'{D}/{n}.png') if D else asyncio.sleep(0)
  async def ok(t,js):
   r=await p.evaluate(js);print('ok ' if r is True else 'RATÉ',t,'' if r is True else r);r is True or errs.append(t)
  await p.goto(URL);await p.evaluate("cfg.son=false;{const q={...profil('Robin'),n:3,w:1};P[q.id]=q;cfg.me=q.id;sauverP()}render()")
  await ok('tirage : chances annoncées',"(()=>{let c={f:0,l:0,x:0},N=60000;for(let i=0;i<N;i++)c[ouvrirOeuf(profil('x'),0,'2027-01-01').g]++;return Math.abs(c.f/N-.6)<.01&&Math.abs(c.l/N-.05)<.005||JSON.stringify(c)})()")
  await p.evaluate("void(window.__j=i=>new Date(Date.UTC(2027,0,1+Math.floor(i/6),12)).toISOString().slice(0,10))")
  await ok('garantie au 25e œuf',"(()=>{let q=profil('x');for(let i=0;i<24;i++)q=ouvrirOeuf(q,i%6,__j(i),.9).p;return q.su.l==0&&ouvrirOeuf(q,0,__j(24),.9).g=='l'})()")
  await ok('six œufs par jour, boîte pleine le lendemain, pas en reculant la date',"(()=>{let q=profil('x');for(let i=0;i<6;i++)q=ouvrirOeuf(q,i,'2027-01-09').p;return nbOeufs(q,'2027-01-09')==0&&!ouvrirOeuf(q,2,'2027-01-09')&&nbOeufs(q,'2027-01-08')==0&&nbOeufs(q,'2027-01-10')==6})()")
  await ok('deux téléphones le même jour : les œufs ouverts s\'ajoutent',"(()=>{const q=profil('x'),a=ouvrirOeuf(q,0,'2027-01-09').p,b=ouvrirOeuf(q,3,'2027-01-09').p;return nbOeufs(fusion(propre(a),propre(b)),'2027-01-09')==4})()")
  await ok('collection finie : plus de fragments inutiles',"(()=>{let q=profil('x');for(let i=0;i<1800;i++)q=ouvrirOeuf(q,i%6,__j(i)).p;const s=solde(q);return s.f==49*5&&s.l==9||JSON.stringify(s)})()")
  await ok('réunion : un achat n\'est jamais remboursé',"(()=>{const a=profil('x');a.su.f=7;a.su.n=9;const v=JSON.parse(JSON.stringify(a));a.su.o=['h-cactus'];const r=fusion(propre(v),propre(a));return solde(r).f==4&&r.su.o.length==1})()")
  await ok('objets normaux à 5, anciens achats comptés 3',"(()=>{const a=profil('x');a.su.f=10;a.su.l=3;a.su.o=['h-cactus','h-parasol','h-sabre'];const b=JSON.parse(JSON.stringify(a));b.su.f=14;b.su.o.push('m-donut',marque('m-donut'));const c=fusion(propre(b),propre(a));return solde(a).f==4&&solde(a).l==0&&solde(propre(b)).f==3&&solde(c).f==3&&Object.keys(OBJETS).every(k=>propre({...a,su:{...a.su,o:[marque(k)]}}).su.o.length==1)&&new Set(Object.keys(OBJETS).map(marque)).size==Object.keys(OBJETS).length})()")
  await ok('profil d\'une ancienne version accepté',"(()=>{const a=JSON.parse(JSON.stringify(P[cfg.me]));delete a.su;const r=fusion(P[cfg.me],propre(a));return r.su.f==P[cfg.me].su.f&&Array.isArray(r.su.o)})()")
  await S('1-accueil');await p.click('.oeufc');await p.wait_for_timeout(2500);await S('2-oeuf')
  await p.evaluate("window.__r='non'");await p.click('[data-a=oeuf] >> nth=1');await p.wait_for_timeout(80);await ok('pub fermée trop tôt : rien',"P[cfg.me].su.n==0&&!!/jusqu/.test(document.querySelector('.dit').innerText)")
  await p.evaluate("window.__r='ok'");await p.click('[data-a=oeuf] >> nth=1');await p.click('[data-a=casse]');await p.wait_for_timeout(200);await S('3-coque');await ok('gain enregistré avant l\'animation',"propre(JSON.parse(localStorage.getItem(KP))[cfg.me]).su.n==1")
  for _ in range(2):await p.click('[data-a=casse]',force=True)
  await p.wait_for_timeout(500);await S('4-gain')
  await p.evaluate("OE_.g='l';P[cfg.me].su.l=2;VU.ov='';render()");await p.wait_for_timeout(400);await S('5-legendaire')
  await p.evaluate("A.va('surprise')");await p.wait_for_timeout(900);await S('5-reste');await p.evaluate("P[cfg.me].su.b[1]=63;VU.ov='';render()");await ok('boîte vide',"/Les poules pondent, reviens demain/.test(document.querySelector('.dit').innerText)&&!document.querySelector('[data-a=oeuf]')");await S('5-vide')
  await p.evaluate("A.va('boutique')");await S('6-boutique');await p.evaluate("P[cfg.me].su.f=12;A.objet('m-donut')");await S('7-objet');await p.click('[data-a=acheter]');await p.wait_for_timeout(500);await S('8-obtenu')
  await ok('objet payé, possédé et porté',"solde(P[cfg.me]).f==7&&P[cfg.me].eq.m=='donut'")
  await p.evaluate("A.acheter('h-sabre')");await ok('légendaire refusé sans assez de fragments',"!aLeg(P[cfg.me],'lame')")
  await p.evaluate("A.legende('jet')");await p.wait_for_timeout(3000);await S('9-legende')
  await p.click('[data-a=essai]');await p.wait_for_timeout(2600);await p.evaluate("document.querySelector('.toile')&&1");await S('10-essai');await p.evaluate("miniStop();finTrain(41)");await S('11-finessai')
  await p.evaluate("A.jouer()");await ok('un seul essai gratuit',"ecran!='train'||rapportFin.s!=null")
  await p.evaluate("window.__c=0;window.__p=0;APPLI.cadeau=async()=>{__c++;return __r};APPLI.pause=async()=>{__p++};__r='non'");await p.click('[data-a=essai]');await p.wait_for_timeout(200)
  await ok('nouvel essai, pub fermée trop tôt : refusé',"__c==1&&rapportFin.s==41&&/jusqu.au bout/.test(document.querySelector('#ov').innerText)")
  await p.evaluate("__r='ok'");await p.click('[data-a=essai]');await p.wait_for_timeout(200);await ok('nouvel essai après une pub, boîte intacte, sans pub courte en plus',"__c==2&&__p==0&&rapportFin.s==null&&ecran=='train'&&P[cfg.me].su.b[1]==63")
  await p.evaluate("miniStop();finTrain(12)");await S('11-reessai')
  R=await p.evaluate("(async()=>{const L=[],vrai=Date.now;let h=vrai();Date.now=()=>h;const un=async m=>{A.jouer();miniStop();finTrain(1);await new Promise(r=>setTimeout(r,PAUSE_APRES+60));L.push(__p);h+=m*6e4};A.train('taupe');for(let i=0;i<12;i++)await un(1);A.train('oeufs');await un(0);A.train('saut');await un(4);A.train('saut');await un(0);A.va('stade');Date.now=vrai;ENT.t=0;return L.join()})()")
  print('ok ' if R=='1,1,1,1,1,2,2,2,2,2,3,3,3,3,4' else 'RATÉ','pub courte : après la première tentative, toutes les 5 ensuite, 3 minutes au moins',R)
  await p.evaluate("(async()=>{APPLI.pause=()=>Promise.reject(1);A.train('taupe');A.jouer();miniStop();finTrain(1);await new Promise(r=>setTimeout(r,PAUSE_APRES+60));A.jouer()})()");await ok('pub courte en panne : on joue',"rapportFin&&rapportFin.s==null&&ecran=='train'");await p.evaluate("miniStop();delete APPLI.pause;A.legende('jet')")
  await p.evaluate("P[cfg.me].su.l=9;A.acheter('g-jetpack')");await p.wait_for_timeout(500);await S('12-debloque');await p.evaluate("A.acheter('r-donjon');A.acheter('h-sabre');A.va('stade')");await p.wait_for_timeout(1500);await S('13-stade')
  await p.evaluate("cible=cfg.me;onglet='g';ecran='perso';render()");await S('14-style');await p.evaluate("A.menu()");await S('15-accueil')
  # en partie : le premier mini-jeu est légendaire, pour tous, et les bots y jouent
  await p.evaluate("RYTHME=.01;cfg.len=1;cfg.loc=[cfg.me,'bot:1','bot:2'];A.golocal();jeu('start')");await ok('la partie connaît les mini-jeux et leur propriétaire',"Object.keys(G.lg).length==3&&G.lg.jet[0]==0")
  await p.evaluate("miniIntro(G);render()");await S('16-partie');await ok('premier mini-jeu légendaire',"MINI[G.scr.g].leg==1");await p.evaluate("window.__G=JSON.stringify(G)")
  await ok('nouveau : les trois passent en premier, puis au hasard',"(()=>{const g=G,L=[g.scr.g];miniIntro(g);L.push(g.scr.g);miniIntro(g);L.push(g.scr.g);let n=0;for(let i=0;i<300;i++){const x=JSON.parse(__G);x.ln=[];x.mb=null;miniIntro(x);if(MINI[x.scr.g].leg)n++}return LEGS.every(k=>L.includes(k))&&!g.ln.length&&n>30&&n<100||L+' '+n})()")
  await ok('noté en fin de partie, plus prioritaire ensuite',"(()=>{const q=P[cfg.me],x=JSON.parse(__G);const fin=g=>{const h={...g,winner:0,gid:alea()};return appliquer(q,h,0,{xp:1,ac:[]})};const a=fin(x),b=fin(G);return a.su.d.length==1&&b.su.d.length==3&&legNeufs([a]).length==2&&!legNeufs([b]).length&&propre(JSON.parse(JSON.stringify(b))).su.d.length==3||JSON.stringify([a.su,b.su])})()")
  await p.evaluate("G=JSON.parse(__G);render();jeu('pret')")
  await p.wait_for_function("document.querySelector('.toile')");await p.wait_for_function("G.scr.t=='mini'&&G.scr.sc[1]!=null&&G.scr.sc[2]!=null",timeout=9000);await p.evaluate("miniStop();jeu('mini',50)");await ok('scores des bots valables',"G.scr.ph=='res'&&G.scr.sc.every(x=>x>0)||JSON.stringify(G.scr)");await S('17-scores')
  # chaque jeu jusqu'au bout, en normal et en défi éclair, sans toucher l'écran
  await p.evaluate("G=null;role=null;ecran='menu';render();window.__f={};for(const c of[0,3])for(const k of LEGS){const e=document.createElement('div');e.style.cssText='position:fixed;left:0;top:0;width:300px;height:420px;display:flex;flex-direction:column';document.body.append(e);const api={d:0,s:0};const M=MINI[k];let L=[],t0=performance.now();M.run(e,graine(5),c?M.cd:M.dur,{pts(n){api.s=n},boucle(f){L.push(f)},apres(s,f){api.d=s;api.f=f},fin(s){window.__f[k+c]=s;e.remove()}},c);let t=0;while(t<api.d){t+=1/30;L.forEach(f=>f(t))}api.f()}")
  R=[]
  for d,but,vise in(("va('surprise');document.querySelector('.legc').click()",'surprise','legende'),("va('stade');document.querySelector('.legc').click()",'stade','legende'),("va('surprise');A.va('boutique')",'surprise','boutique'),("va('boutique');A.objet(Object.keys(OBJETS).find(k=>!OBJETS[k].leg))",'boutique','objet')):
   await p.evaluate("G=null;role=null;A."+d);a=await p.evaluate('ecran');await p.click('#ov .hd [data-a]:last-child',force=True);z=await p.evaluate('ecran');R.append(a==vise and z==but or f'{a} vers {z}')
  print('ok ' if all(x is True for x in R) else 'RATÉ','boutons Retour',[x for x in R if x is not True] or '')
  await ok('boutons tous reliés à une action',"(()=>{const M=[];for(const[e,c]of[['surprise',0],['boutique',0],['stade',0],['objet',Object.keys(OBJETS)[0]],...LEGS.map(k=>['legende',k])]){ecran=e;if(c)cible=c;rapportFin=null;render();document.querySelectorAll('#ov [data-a]').forEach(b=>A[b.dataset.a]||M.push(e+':'+b.dataset.a))}return !M.length||M.join()})()")
  await ok('les trois jeux vont au bout',"Object.keys(window.__f).length==6&&Object.values(window.__f).every(x=>Number.isFinite(x)&&x>=0)||JSON.stringify(window.__f)")
  print('ERREURS',errs) if errs else print('aucune erreur');await b.close()
asyncio.run(main())
