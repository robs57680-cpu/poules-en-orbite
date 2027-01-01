import os
import asyncio
from playwright.async_api import async_playwright
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('CHROME'));p=await b.new_page(viewport={'width':390,'height':760});errs=[];await p.add_init_script('window.SANS_TUTO=1');p.on('pageerror',lambda e:errs.append(str(e)))
  S=lambda n:p.screenshot(path=f'outils/o{n}.png')
  await p.goto('file:///home/claude/poules/index.html');await p.evaluate("cfg.son=false;RYTHME=1e6;for(const n of['Robin']){const q=profil(n);P[q.id]=q;cfg.me=q.id}cfg.loc=[cfg.me,'bot:1','bot:1','bot:2'];A.golocal();window.H=G.p.findIndex(p=>!p.bot);window.Bt=(H+1)%4;act(G,H,'start');G.round=4;G.ev=null;G.cur=H;G.scr={t:'turn'};G.done=0;G.p[H].hens=['rousse','savante','disco'];G.p[H].parts=3;G.p[Bt].parts=4;G.p[Bt].hens=['rousse','rousse','disco','ninja','disco','rousse'];act(G,H,'ok');render()")
  await S(1);await p.click('[data-g=cadeau]');await p.wait_for_timeout(200);await S(2)
  await p.evaluate("G.cur=Bt;G.scr={t:'hub'};G.p[H].hens=['rousse','savante','disco','ninja','doree'];OE.main={p:true,f:true,t:false,c:0,s:5};render()");await p.wait_for_timeout(9000);await S(3)
  await p.evaluate("OE.main={p:true,f:false,t:true,c:1,s:8};G.q=null;msg(G,'rocket','Klaxon : posé !','SECRET','x','hub',{sec:1});render()");await p.wait_for_timeout(300);await S(4)
  print(await p.evaluate("document.body.innerText.includes('SECRET')"))
  await p.evaluate("const p0=G.p[Bt];frappe(G,'renard',H);render()");await p.wait_for_timeout(200);await S(5)
  print('ERR',errs)
asyncio.run(main())
