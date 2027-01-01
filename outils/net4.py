import os
import asyncio,re
from playwright.async_api import async_playwright
BOT=re.search(r"BOT=r'''(.*?)'''",open('outils/v2.py').read(),re.S).group(1)
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('CHROME'));errs=[]
  async def tel(url):
   c=await b.new_context(viewport={'width':390,'height':760});p=await c.new_page();await p.add_init_script('window.SANS_TUTO=1');p.on('pageerror',lambda e:errs.append(str(e)));p.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and errs.append(m.text));await p.goto(url);await p.wait_for_timeout(600);return c,p
  async def nom(p,n):
   await p.click('[data-a=choisir]');await p.fill('#nv',n);await p.click('[data-a=creerp]')
  U='http://localhost:8099/';ch,h=await tel(U)
  await h.click('[data-a=online]');await h.click('[data-a=poulailler]');await h.wait_for_timeout(1000);await h.click('[data-a=online]');await nom(h,'Robin');L=await h.evaluate('PONT.lien()');await h.click('[data-a=creer]')
  T=[]
  for n in ('Léa','Hugo','Inès'):
   c,p=await tel(L);await p.click('[data-a=online]');await nom(p,n);await p.wait_for_selector('[data-a=rejoindre]',timeout=8000);await p.click('[data-a=rejoindre]');T.append((c,p))
  await h.wait_for_timeout(800);S=lambda q,n:q.screenshot(path=f'outils/k{n}.png');await S(h,1);await S(T[0][1],2)
  await h.click('[data-a=lancernet]')
  for _,p in T:await p.wait_for_function('G',timeout=8000)
  await S(T[1][1],3);A=[h]+[p for _,p in T]
  for p in A:await p.evaluate(BOT.replace('SPD','60'))
  await h.wait_for_timeout(4000);await S(T[0][1],4)
  await T[2][1].goto('about:blank');await h.wait_for_selector('[data-a=retirer]',timeout=30000);await S(h,5);await h.click('[data-a=retirer]');print('retiré',await h.evaluate('G.p.map(p=>!!p.out)'))
  g=T[0][1];await g.reload();await g.wait_for_timeout(900);await g.click('[data-a=online] >> nth=0');await g.click('[data-a=rejoindre]',timeout=15000);await g.wait_for_function('G',timeout=8000);await g.evaluate(BOT.replace('SPD','60'))
  try:
   for p in(h,g,T[1][1]):await p.wait_for_function("G&&G.scr.t=='fin'&&G.rec",timeout=200000)
  except Exception:
   for q in(h,g,T[1][1]):print('BLOQUE',await q.evaluate("JSON.stringify([G&&G.scr,G&&G.q,G&&G.d,sub,file,cfg.ak,NET.voisins.length])"))
  print('fin',await h.evaluate("[G.round,G.p.map(p=>p.name+' '+p.g+(p.out?' parti':'')),G.rec.map(r=>r.xp)]"))
  for p in A[:3]:await p.evaluate('clearInterval(__bot)')
  await S(h,6);await T[1][1].click('[data-a=revanche]');await h.wait_for_function("G.scr.t=='vs'",timeout=6000);print('revanche à',await h.evaluate('G.p.length'));print('ERR',errs[:5])
asyncio.run(main())
