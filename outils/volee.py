"""Les poules des joueurs avant la partie : hôte et invités à distance, chacun voit le style des autres. python3 outils/volee.py [images] [adresse du jeu, une par téléphone : hôte, invité 1, invité 2] """
import os,sys,re,asyncio
from playwright.async_api import async_playwright
D=sys.argv[1] if len(sys.argv)>1 else '';U=(sys.argv[2:] or['file:///home/claude/poules/index.html'])
v=open('outils/v2.py').read();MOCK=re.search(r"MOCK=r'''(.*?)'''",v,re.S).group(1)
Q=[('robin1','Robin',0,{'h':'cosmo','g':'jetpack','d':'nuit','m':'donut','f':'carotte','r':'donjon'}),('lea123','Léa',900,{'h':'sabre','g':'lunettes','m':'pizza','a':'chat'}),('hugo12','Hugo',90000,{})]
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('CHROME'));c=await b.new_context(viewport={'width':390,'height':1000});E=[];T=[]
  for i,(id,n,px,eq) in enumerate(Q):
   p=await c.new_page();p.on('pageerror',lambda e:E.append(str(e)));await p.add_init_script('window.SANS_TUTO=1');await p.add_init_script(MOCK);await p.goto(U[min(i,len(U)-1)])
   await p.evaluate("([id,n,px,eq,i])=>{cfg.son=false;const q={...profil(n),id,px,n:3,eq};P[id]=q;cfg.me=id;cfg.did='tel'+i;NET.moi.did=cfg.did;publier({did:cfg.did});cfg.len=3;cfg.nb=[];A.online()}",[id,n,px,eq,i]);T.append(p)
  h=T[0];await h.click('[data-a=creer]');await h.wait_for_timeout(300)
  if D:await h.screenshot(path=f'{D}/v0-seul.png')
  R=[]
  for p in T[1:]:
   await h.wait_for_timeout(1500);await p.click('[data-a=rejoindre]',timeout=8000);await h.wait_for_timeout(350);R.append(await h.evaluate("[...document.querySelectorAll('.pj')].filter(e=>e.querySelector('.arrive')).map(e=>e.dataset.n).join()"))
   if D and p is T[1]:await h.screenshot(path=f'{D}/v0-entre.png')
  neuf=[await p.evaluate("typeof volee!='undefined'") for p in T]
  def dit(t,x):print('ok ' if x is True else 'RATÉ',t,'' if x is True else x);x is True or E.append(t)
  if neuf[0]:dit('chaque arrivant entre à son tour',R==['Léa','Hugo'] or R)
  await h.wait_for_timeout(1500);await h.evaluate("render()");neuf[0] and dit('plus personne en train d\'entrer',await h.evaluate("!document.querySelector('.arrive')"))
  for i,p in enumerate(T):
   if D:await p.screenshot(path=f'{D}/v1-tel{i}.png',full_page=True)
   if not neuf[i]:continue
   L=await p.evaluate("[...document.querySelectorAll('.enclos .pj')].map(e=>e.dataset.n)");dit(f'téléphone {i} voit les trois joueurs',L==['Robin','Léa','Hugo'] or L)
   # le style de chacun : jetpack de Robin, bandeau de sabreur de Léa, rien pour Hugo
   S=await p.evaluate("(()=>{const V=[...document.querySelectorAll('.enclos .pj')],a=(i,d)=>{const t=document.createElementNS('http://www.w3.org/2000/svg','svg');t.innerHTML=d;return V[i].innerHTML.includes(t.innerHTML)};return [0,1,2].map(i=>[a(i,ACCES.jetpack.d),a(i,HATS.sabre.d)])})()");dit(f'téléphone {i} voit les bons objets',S==[[True,False],[False,True],[False,False]] or S)
  await h.click('[data-a=lancernet]');await T[1].wait_for_function('G&&G.scr.t=="vs"');await T[1].wait_for_timeout(300)
  if D:await T[1].screenshot(path=f'{D}/v2-prets.png',full_page=True)
  for p in T:await p.evaluate("jeu('start')")
  await T[2].wait_for_function("G.scr.t=='turn'",timeout=6000);dit('la partie démarre sur les trois',await h.evaluate("G.scr.t=='turn'&&G.p.length==3&&G.p[0].eq.g=='jetpack'"))
  print('ERREURS',E) if E else print('aucune erreur');await b.close()
asyncio.run(main())
