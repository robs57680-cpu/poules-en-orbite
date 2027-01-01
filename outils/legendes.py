"""Les mini-jeux légendaires joués par leur pilote automatique : scores par niveau, et images. python3 outils/legendes.py [dossier d'images] """
import os,sys,asyncio
from playwright.async_api import async_playwright
D=sys.argv[1] if len(sys.argv)>1 else ''
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('CHROME'));p=await b.new_page(viewport={'width':360,'height':620});p.on('pageerror',lambda e:print('ERREUR',e))
  await p.goto('file:///home/claude/poules/index.html')
  await p.evaluate("""void(window.joue=(k,c,g,stop,vide)=>{document.querySelectorAll('.zz').forEach(e=>e.remove());const e=document.createElement('div');e.className='zz';e.style.cssText='position:fixed;z-index:99;left:0;top:0;width:360px;height:620px;background:#fff';document.body.append(e);let f,s=0;const M=MINI[k],d=c?M.cd:M.dur;lanceTest(e,M.f,graine(g),d,{pts(n){s=n},boucle(q){f=q},apres(){},fin(){}},c,!vide);for(let t=0;t<(stop||d);t+=1/30)f(t);return s})""")
  for k in('jet','tour','lame'):
   print(k,await p.evaluate("k=>[0,1,2,3].map(c=>{const L=Array.from({length:12},(_,g)=>joue(k,c,g+1)).sort((a,b)=>a-b);return `niveau ${c} : ${L[0]} / ${L[6]} / ${L[11]}`}).concat('sans toucher : '+joue(k,0,1,0,1))",k))
   if D:
    for i,t in enumerate((4,11,22,27)):await p.evaluate("([k,t])=>joue(k,0,7,t)",[k,t]);await p.screenshot(path=f'{D}/j-{k}{i}.png')
  await b.close()
asyncio.run(main())
