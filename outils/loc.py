import os
import asyncio,re
from playwright.async_api import async_playwright
BOT=re.search(r"BOT=r'''(.*?)'''",open('outils/v2.py').read(),re.S).group(1)
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('CHROME'));c=await b.new_context(viewport={'width':390,'height':760});p=await c.new_page();await p.add_init_script('window.SANS_TUTO=1');errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and errs.append(m.text))
  await p.goto('file:///home/claude/poules/index.html');S=lambda n:p.screenshot(path=f'outils/n{n}.png')
  await p.evaluate("cfg.son=false;for(const [n,x] of [['Robin',900],['Léa',0],['Hugo',300],['Inès',0],['Maxence',2500],['Zoé',100]]){const q=profil(n);q.px=x;P[q.id]=q;cfg.loc.push(q.id)}cfg.me=cfg.loc[0];sauverP();window.__L=[...cfg.loc];cfg.loc=__L.slice(0,3);A.va('local')");await S('01')
  for n in (2,3,4):
   await p.evaluate(f"G=null;role=null;cfg.len=0;cfg.loc=__L.slice(0,{n});A.va('local')")
   if n==4:await S('02')
   await p.click('[data-a=golocal]');await p.wait_for_timeout(150);await S(f'1{n}')
   if n==3:
    await p.click('[data-g=start]');await p.click('[data-g=ok]');await p.evaluate("me_(G).g=120;render()");await S('20');await p.click('[data-v=crasses]');await p.click('[data-a=viser] >> nth=1');await S('21')
    await p.evaluate("G.scr={t:'hub'};sub=null;miniIntro(G);G.scr.ph='res';G.scr.sc=[5,9,12];miniFin(G);render()");await S('22');await p.evaluate("duelIntro(G);render()");await S('23');await p.evaluate("act(G,G.d.j[0],'pret');render()");await p.wait_for_timeout(1700);await S('24')
    await p.evaluate("G=null;A.va('local')");await p.click('[data-a=golocal]')
   if n==4:await p.click('[data-g=start]');await p.click('[data-g=ok]');await S('25')
   await p.evaluate(BOT.replace('SPD','8'))
   try:await p.wait_for_function("G&&G.scr.t=='fin'",timeout=150000)
   except Exception:print('BLOQUE',await p.evaluate("JSON.stringify([G.scr,G.q,G.d,sub,document.querySelector('#ov').innerText.slice(0,200)])"))
   await p.evaluate("clearInterval(__bot)");await p.wait_for_timeout(300);print(n,await p.evaluate("[G.round,G.winner,G.rec.map(r=>r.xp)]"));await S(f'3{n}')
  print('ERR',errs[:5])
asyncio.run(main())
