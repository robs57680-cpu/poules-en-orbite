"""Tutos à deux téléphones : l'hôte connaît le jeu, l'invitée débute. Ses explications ne doivent ni bloquer l'hôte, ni s'afficher chez lui.
   Puis sur un téléphone partagé : chacun voit les siennes. python3 outils/tuto.py"""
import os,asyncio,re
from playwright.async_api import async_playwright
MOCK=re.search(r"MOCK=r'''(.*?)'''",open('outils/v2.py').read(),re.S).group(1)
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('CHROME'));errs=[]
  async def pg(c,init=None):
   p=await c.new_page();p.on('pageerror',lambda e:errs.append(str(e)))
   if init:await p.add_init_script(init)
   await p.goto('file:///home/claude/poules/index.html');await p.evaluate("cfg.son=false");return p
  def ok(t,x):print('OK ' if x else 'RATÉ',t);x or errs.append(t)
  c=await b.new_context(viewport={'width':390,'height':760});h=await pg(c,MOCK);g=await pg(c,MOCK)
  await h.evaluate("P.robin1={...profil('Robin'),id:'robin1',n:5};cfg.me='robin1';cfg.did='hhh';NET.moi.did='hhh';publier({did:'hhh'});cfg.len=3;A.online()");await g.evaluate("P.lea123={...profil('Léa'),id:'lea123'};cfg.me='lea123';cfg.did='ggg';NET.moi.did='ggg';publier({did:'ggg'});A.online()")
  await h.click('[data-a=creer]');await g.click('[data-a=rejoindre]',timeout=8000);await h.wait_for_selector('[data-a=lancernet]:not([disabled])');await h.click('[data-a=lancernet]');await g.wait_for_function('G&&TU.k')
  ok("l'invitée voit le but, pas l'hôte",[await h.evaluate('TU.k'),await g.evaluate('TU.k')]==['','but'])
  await h.evaluate("G.first=G.cur=0;jeu('start')");await g.wait_for_timeout(300);ok("la partie attend que l'invitée soit prête",await g.evaluate("TU.k+G.scr.t")=='butvs');await g.click('[data-a=tutook]');await g.click('[data-g=start]');await g.wait_for_function("G.scr.t=='turn'")
  await h.click('[data-g=ok]');await g.wait_for_function("G.scr.t=='hub'");await g.evaluate('render()');ok('puis les œufs',await g.evaluate('TU.k')=='oeufs');await g.screenshot(path='outils/fT1.png');await g.click('[data-a=tutook]')
  # question ratée par l'hôte : le temps de l'invitée s'arrête pendant qu'elle lit
  await h.evaluate("jeu('ask',{t:G.themes[0],l:0})");await h.evaluate("jeu('rep',G.q.ans.findIndex(x=>x!=G.q.good))");await g.wait_for_function("TU.k=='chiper'")
  await g.evaluate("T.d=900");await g.wait_for_timeout(1500);ok('le temps est arrêté',await g.evaluate("G.q.ph")=='steal');await g.evaluate("T.d=22000");await g.click('[data-a=tutook]');ok('il en reste assez ensuite',await g.evaluate("T.d-(Date.now()-T.t0)")>19000)
  await g.evaluate("jeu('rep',-1)");await h.wait_for_function("G.q.ph=='done'");ok("rien chez l'hôte",await h.evaluate("TU.k+JSON.stringify(cfg.tu)")=='{}')
  # téléphone partagé
  c=await b.new_context(viewport={'width':390,'height':760});p=await pg(c)
  await p.evaluate("for(const [n,x] of[['Robin',5],['Léa',0]]){const q=profil(n);q.n=x;P[q.id]=q}cfg.loc=Object.keys(P);cfg.me=cfg.loc[0];cfg.len=1;A.golocal()");ok('départ : le but pour la débutante',await p.evaluate('TU.k')=='but');await p.click('[data-a=tutook]')
  for i in(0,1):
   await p.evaluate(f"G.cur={i};G.scr={{t:'turn'}};jeu('ok',null,{i})");k=await p.evaluate('TU.k');ok(f"tour de {'Léa' if i else 'Robin'} : {k or 'rien'}",k==('tour' if i else ''))
  await p.click('[data-a=tutonon]');await p.evaluate("A.sub('shop')");ok('coupées, elles ne reviennent pas',await p.evaluate('TU.k')=='')
  print('ERR',errs)
asyncio.run(main())
