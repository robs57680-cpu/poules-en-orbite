import os
import asyncio,shutil,http.server,threading,os
from playwright.async_api import async_playwright
W='outils/site';shutil.rmtree(W,ignore_errors=True);shutil.copytree('.',W,ignore=shutil.ignore_patterns('.git'))
class H(http.server.SimpleHTTPRequestHandler):
 def __init__(s,*a,**k):super().__init__(*a,directory=W,**k)
 def end_headers(s):s.send_header('Cache-Control','max-age=600');super().end_headers()
 def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('localhost',8111),H);threading.Thread(target=sv.serve_forever,daemon=True).start()
def sub(f,a,b):
 s=open(f'{W}/{f}').read();assert a in s;open(f'{W}/{f}','w').write(s.replace(a,b))
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('CHROME'));p=await b.new_page(viewport={'width':390,'height':760});errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  U='http://localhost:8111/#abcdefghijkl2345';await p.goto(U);await p.wait_for_timeout(800)
  await p.evaluate("cfg.son=false;const q=profil('Robin');q.px=700;P[q.id]=q;cfg.me=q.id;sauverP();sauverC();render()")
  await p.click('[data-a=vermaj]');await p.wait_for_timeout(500);print(await p.evaluate("[VERSION,MAJ.dispo,MAJ.etat]"));await p.screenshot(path='outils/r1.png')
  sub('version.js','VERSION=8','VERSION=9');sub('version.txt','8','9');sub('index.html','?v=8','?v=9')
  await p.click('[data-a=vermaj]');await p.wait_for_timeout(500);print(await p.evaluate("[VERSION,MAJ.dispo]"));await p.screenshot(path='outils/r2.png')
  await p.click('[data-a=maj]');await p.wait_for_timeout(1500);print(await p.evaluate("[VERSION,MAJ.dispo,Object.values(P).map(p=>[p.name,p.xp]),location.hash]"))
  await p.context.set_offline(True);await p.click('[data-a=vermaj]');await p.wait_for_timeout(500);print(await p.evaluate("MAJ.etat"))
  q=await b.new_page();q.on('pageerror',lambda e:errs.append(str(e)));await q.goto('file:///home/claude/poules/index.html');print('artefact',await q.evaluate("[!!document.querySelector('[data-a=vermaj]'),document.querySelector('#pan').innerText.match(/Version.*/)[0]]"))
  print('ERR',errs)
asyncio.run(main())
