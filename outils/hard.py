"""Mode « poule hard » : choix à deux téléphones, tirage, XP en fin de partie, puis téléphone partagé. Images dans le dossier donné.
   python3 outils/hard.py [dossier] """
import os,sys,re,asyncio
from playwright.async_api import async_playwright
v=open('outils/v2.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",v,re.S).group(1);MOCK=re.search(r"MOCK=r'''(.*?)'''",v,re.S).group(1);D=sys.argv[1] if len(sys.argv)>1 else ''
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('CHROME'));errs=[]
  async def S(q,n):
   if D:await q.wait_for_timeout(350);await q.screenshot(path=f'{D}/{n}.png')
  def ok(t,x):print('OK   ' if x else 'RATÉ ',t);x or errs.append(t)
  async def pg(c,init=None):
   p=await c.new_page();await p.add_init_script('window.SANS_TUTO=1');p.on('pageerror',lambda e:errs.append(str(e)))
   if init:await p.add_init_script(init)
   await p.goto('file:///home/claude/poules/index.html');await p.evaluate("cfg.son=false");return p
  c=await b.new_context(viewport={'width':390,'height':760});h=await pg(c,MOCK);g=await pg(c,MOCK)
  await h.evaluate("P.robin1={...profil('Robin'),id:'robin1',n:5,px:3000};cfg.me='robin1';cfg.did='hhh';NET.moi.did='hhh';publier({did:'hhh'});cfg.len=3;A.online()");await g.evaluate("P.lea123={...profil('Léa'),id:'lea123',n:5};cfg.me='lea123';cfg.did='ggg';NET.moi.did='ggg';publier({did:'ggg'});A.online()")
  await h.click('[data-a=creer]');await g.click('[data-a=rejoindre]',timeout=8000);await h.wait_for_selector('[data-a=lancernet]:not([disabled])');await h.click('[data-a=lancernet]');await g.wait_for_function('G')
  await h.click('.mode .seg button >> nth=1');await g.wait_for_function("G.p[0].hd=='?'");ok("l'invitée voit le choix de l'hôte",await g.locator('.enclos .pj text:has-text("Poule hard")').count()==1);await S(h,'1-choix')
  await h.click('[data-g=start]');await S(h,'2-attente');ok('on attend',await h.evaluate("G.scr.t+(G.scr.ph||'')")=='vs')
  await g.click('.mode .seg button >> nth=1');await h.wait_for_function("G.p[1].hd");await g.click('.mode .seg button >> nth=0');await h.wait_for_function("!G.p[1].hd");await g.click('[data-g=start]');await g.wait_for_function("G.scr.ph=='tir'");await S(g,'3-tirage')
  ok('seul celui qui a choisi a un malus',await g.evaluate("!!MALUS[G.p[0].hd]&&!G.p[1].hd"))
  await h.evaluate("G.first=G.cur=0;G.p[0].hd='rodeur';G.p[0].hens=['rousse','disco'];change()");await h.click('[data-g=start]');await g.click('[data-g=start]');await h.wait_for_function("G.scr.t=='turn'");await h.evaluate("G.scr={t:'turn',rx:'Le renard rôdeur a emporté une poule disco et 12 graines.'};G.n++;change()");await S(h,'4-tour');await S(g,'5-adversaire');await h.click('[data-g=ok]');await S(h,'6-poulailler')
  for q in(h,g):await q.evaluate(BOT.replace('SPD','25'))
  await h.wait_for_function("G.scr.t=='fin'&&G.rec",timeout=90000);r=await h.evaluate("G.rec.map(r=>r.L)");ok("bonus d'XP pour lui seul",[any('poule hard' in x[0] for x in L) for L in r]==[True,False]);await h.evaluate('clearInterval(__bot)');await S(h,'7-fin')
  # chaque malus, en entier, sur un téléphone partagé à 3 dont un bot
  ms=await h.evaluate('Object.keys(MALUS)')
  async def un(k):
   p=await pg(await b.new_context(viewport={'width':390,'height':760}))
   await p.evaluate("RYTHME=.01;for(const n of['Robin','Léa']){const q={...profil(n),n:3};P[q.id]=q}cfg.me=Object.keys(P)[0];cfg.len=0;cfg.loc=[...Object.keys(P),'bot:1'];A.golocal()")
   if k==ms[0]:await p.click('.mode .seg >> nth=1 >> button >> nth=1');await S(p,'8-partage')
   await p.evaluate(f"jeu('hard',{{i:0,h:1}});jeu('start');G.p[0].hd='{k}';jeu('start')");await p.evaluate(BOT.replace('SPD','8'))
   try:await p.wait_for_function("G.scr.t=='fin'&&G.rec",timeout=90000);ok('partie entière avec '+k,True)
   except Exception:ok('partie entière avec '+k+await p.evaluate('JSON.stringify([G.scr,G.q])'),False)
  await asyncio.gather(*map(un,ms));print('ERR',errs)
asyncio.run(main())
