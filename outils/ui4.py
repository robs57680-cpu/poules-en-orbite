import os
import asyncio,re
from playwright.async_api import async_playwright
v=open('outils/v2.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",v,re.S).group(1);MOCK=re.search(r"MOCK=r'''(.*?)'''",v,re.S).group(1)
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('CHROME'));errs=[]
  async def pg(c,init=None):
   p=await c.new_page();await p.add_init_script('window.SANS_TUTO=1');p.on('pageerror',lambda e:errs.append(str(e)));p.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and errs.append(m.text))
   if init:await p.add_init_script(init)
   await p.goto('file:///home/claude/poules/index.html');await p.wait_for_timeout(200);return p
  c=await b.new_context(viewport={'width':390,'height':760});p=await pg(c);S=lambda q,n:q.screenshot(path=f'outils/b{n}.png')
  await p.evaluate("cfg.son=false;for(const n of ['Robin','Léa']){const q=profil(n);P[q.id]=q}cfg.me=Object.keys(P)[0];sauverP();window.__I=Object.keys(P);A.menu()");await S(p,'01');await p.click('[data-a=solo]');await p.click('[data-a=ajoutbot][data-v="0"]');await S(p,'02')
  async def fin(q,t=150000):
   try:await q.wait_for_function("G&&G.scr.t=='fin'",timeout=t);return True
   except Exception:print('BLOQUE',await q.evaluate("JSON.stringify([G&&G.mode,G&&G.scr,G&&G.q,G&&G.d,sub,Object.keys(prevus),document.querySelector('#ov').innerText.slice(0,200)])"))
  await p.click('[data-a=golocal]');await p.click('[data-g=start]');await p.wait_for_timeout(300)
  await p.evaluate("clearInterval(window.__bot)");await p.wait_for_function("G.p[G.cur].bot||G.scr.t",timeout=5000);await S(p,'03')
  for conf in ("[__I[0],'bot:0','bot:2']","[__I[0],'bot:1']","[__I[0],__I[1],'bot:1','bot:2']"):
   await p.evaluate(f"G=null;role=null;RYTHME=.01;cfg.len=0;cfg.loc={conf};ecran='local';render()");await p.click('[data-a=golocal]');await p.evaluate(BOT.replace('SPD','10'))
   ok=await fin(p);await p.evaluate("clearInterval(__bot)");await p.wait_for_timeout(200)
   if ok:print(conf,await p.evaluate("[G.mode,G.round,G.winner,G.rec.map(r=>r.xp)]"))
   await S(p,'1'+str(len(conf)))
  c2=await b.new_context(viewport={'width':390,'height':760});h=await pg(c2,MOCK);g=await pg(c2,MOCK)
  await h.evaluate("P.robin1={...profil('Robin'),id:'robin1'};cfg.me='robin1';cfg.did='hhh';NET.moi.did='hhh';publier({did:'hhh'});RYTHME=.02;cfg.len=0;A.online()");await g.evaluate("P.lea123={...profil('Léa'),id:'lea123'};cfg.me='lea123';cfg.did='ggg';NET.moi.did='ggg';publier({did:'ggg'});A.online()")
  await h.click('[data-a=creer]');await h.click('[data-a=netbot][data-v="1"]');await g.click('[data-a=rejoindre]',timeout=8000);await h.wait_for_selector('[data-a=lancernet]:not([disabled])');await S(h,'20');await h.click('[data-a=lancernet]');await g.wait_for_function('G')
  for q in(h,g):await q.evaluate(BOT.replace('SPD','40'))
  if await fin(h):await g.wait_for_function("G.scr.t=='fin'&&G.rec",timeout=5000);print('net+bot',await h.evaluate("[G.round,G.p.map(p=>p.name),G.rec.map(r=>r.xp),__max]"))
  print('ERR',errs[:6])
asyncio.run(main())
