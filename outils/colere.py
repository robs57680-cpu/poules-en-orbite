"""Récolte : boîte jetée avec un œuf périmé, poules en colère et ponte figée 6 secondes. CHROME=… python3 outils/colere.py [dossier des images] """
import os,sys,asyncio
from playwright.async_api import async_playwright
D=sys.argv[1] if len(sys.argv)>1 else None
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('CHROME'));p=await b.new_page(viewport={'width':360,'height':700});er=[];p.on('pageerror',lambda e:er.append(str(e)));await p.add_init_script('window.SANS_TUTO=1')
  n=[0]
  async def S():
   if D:await p.screenshot(path=f'{D}/k{n[0]}.png')
   n[0]+=1
  ok=lambda t,x:print('OK ' if x else 'RATÉ',t)
  await p.goto('file:///home/claude/poules/index.html')
  await p.evaluate("cfg.son=false;RYTHME=1e6;const q=profil('Robin');P[q.id]=q;cfg.me=q.id;cfg.len=1;cfg.loc=[q.id,'bot:1'];A.golocal();window.H=G.p.findIndex(p=>!p.bot);act(G,H,'start');G.ev=null;G.cur=1-H;G.scr={t:'hub'};G.p[H].hens=['rousse','savante','disco','doree','ninja'];render()")
  await p.wait_for_timeout(300);await p.evaluate("OE.boite=3;OE.main={p:true,f:true,c:0,s:5};oeufsPeint()");await p.click('[data-o=boite]')
  for d in(300,350,350):await p.wait_for_timeout(d);await S()
  ok('scène de la boîte, boîte vidée',await p.evaluate("OE.boite==0&&$('#oeX').className=='boite'&&!!$('#oeX').firstChild"))
  await p.evaluate("VU.pan='';render()");ok('la scène survit à un écran redessiné',await p.evaluate("!!$('#oeX').firstChild"))
  await p.wait_for_timeout(1200);ok('puis disparaît',await p.evaluate("!$('#oeX').firstChild"))
  await p.evaluate("OE.nids.forEach((n,k)=>{n.o=null;n.t=Date.now()+1500+k*900});OE.main={p:false,f:true,t:true,c:0,s:5};oeufsPeint()");await p.click('[data-o=jeter]')
  w="[...document.querySelectorAll('.nids u')].map(x=>x.style.width).join()";await p.wait_for_timeout(300);a=await p.evaluate(w);await S();await p.wait_for_timeout(600);await S()
  await p.wait_for_timeout(2000);await S();ok('toutes les poules en colère',await p.evaluate("document.querySelectorAll('.nids .grr').length")==5)
  await p.wait_for_timeout(2600);ok('chargement figé, aucun œuf : '+a,a==await p.evaluate(w) and await p.evaluate("OE.nids.every(n=>!n.o)"))
  await p.wait_for_timeout(2600);ok('la ponte reprend',await p.evaluate("OE.nids.some(n=>n.o)&&!document.querySelector('.nids .grr')"));await S()
  # second œuf frais jeté pendant la colère : elle repart pour 6 secondes, sans s'additionner
  r=await p.evaluate("(()=>{OE.nids.forEach(n=>{n.o=null;n.t=Date.now()+5000});colere();const a=OE.nids[0].t;OE.greve-=2000;OE.nids.forEach(n=>n.t-=2000);colere();return Math.round((OE.nids[0].t-a)/100)})()");ok('colère relancée sans cumul',r==0)
  print('ERR',er)
asyncio.run(main())
