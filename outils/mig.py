import os
import asyncio
from playwright.async_api import async_playwright
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('CHROME'));c=await b.new_context(viewport={'width':390,'height':760});p=await c.new_page();e=[];p.on('pageerror',lambda x:e.append(str(x)))
  # partie commencée avec la version en ligne actuelle, reprise avec la nouvelle
  await p.goto('file://outils/avant/index.html')
  for t in ('hub','q','dog','mini','duel'):
   await p.evaluate("""t=>{const a=profil('Robin'),b=profil('Léa');P[a.id]=a;P[b.id]=b;cfg.me=a.id;cfg.adv=b.id;sauverP();sauverC();G=null;lancer('local',[a,b]);act(G,0,'start');act(G,G.cur,'ok');G.p[0].write=true;if(t=='q')act(G,G.cur,'ask',{t:G.themes[0],l:1});if(t=='mini')miniIntro(G);if(t=='duel')duelIntro(G);if(t=='dog')G.scr={t:'dog',ph:'play',k:'pie',c:1-G.cur,g:'taupe',d:0,seed:1,j:[0,1],sc:[null,null],ok:[true,true],who:0};change()}""",t)
   raw=await p.evaluate("[JSON.stringify(P),JSON.stringify(cfg),localStorage.getItem(KG)]")
   q=await c.new_page();q.on('pageerror',lambda x:e.append(str(x)));await q.goto('file:///home/claude/poules/index.html');await q.evaluate("([a,b,g])=>{localStorage.setItem(KP,a);localStorage.setItem(KC,b);localStorage.setItem(KG,g)}",raw);await q.reload();await q.click('[data-a=reprendre]');print(t,'->',await q.evaluate("[G.v,G.scr.t,G.p.length,cfg.loc.length]"));await q.close()
  print(e)
asyncio.run(main())
