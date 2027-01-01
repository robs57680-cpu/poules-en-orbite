"""Attentes avant de pouvoir toucher un bouton, et décollage au tour suivant la dernière pièce. CHROME=… python3 outils/attente.py [dossier des images] """
import os,sys,asyncio
from playwright.async_api import async_playwright
D=sys.argv[1] if len(sys.argv)>1 else None
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('CHROME'));p=await b.new_page(viewport={'width':360,'height':700});er=[];p.on('pageerror',lambda e:er.append(str(e)));await p.add_init_script('window.SANS_TUTO=1')
  ok=lambda t,x:print('OK ' if x else 'RATÉ',t)
  async def S(n):
   if D:await p.screenshot(path=f'{D}/a{n}.png')
  await p.goto('file:///home/claude/poules/index.html')
  await p.evaluate("cfg.son=false;RYTHME=1e6;const q=profil('Robin');P[q.id]=q;cfg.me=q.id;cfg.len=1;cfg.loc=[q.id,'bot:1'];A.golocal();window.H=G.p.findIndex(p=>!p.bot);act(G,H,'start');G.ev=null;window.tour=i=>{G.cur=i;G.scr={t:'turn'};G.done=0;act(G,i,'ok')};tour(1-H);render()")
  rate="ask(G,'geo',0,'turn');act(G,1-H,'rep',G.q.ans.findIndex(x=>x!=G.q.good));render()"
  await p.evaluate(rate);ok('question à chiper : figée en pleine récolte',await p.evaluate("G.q.ph=='steal'&&fige()"));await p.wait_for_timeout(2100);ok('libre après 2 secondes',await p.evaluate("!fige()&&!$('#ov').classList.contains('fige')"))
  await p.evaluate("act(G,H,'rep',-1);G.p[1-H].write=true;G.p[1-H].wby=H;ask(G,'geo',0,'turn');act(G,1-H,'txt','zzz');render()");await p.wait_for_timeout(600);ok('réponse à juger : libre après une demi-seconde',await p.evaluate("G.q.ph=='jury'&&!fige()"))
  await p.evaluate("act(G,H,'juge',true);G.q=null;G.ev='lune';G.cur=H;go(G,'ev');render()");await p.click("#ov [data-g=ok]",timeout=400);ok("gazette : D'accord immédiat",await p.evaluate("G.scr.t=='turn'"))
  await p.evaluate("role='guest';file=[{n:1,a:'boite',v:null}]");ok('une boîte en route ne bloque pas',await p.evaluate("!attente()"));await p.evaluate("file=[{n:1,a:'ok',v:null}]");ok('un clic en route évite les doubles clics',await p.evaluate("attente()"));await p.evaluate("role='local';file=[]")
  await p.evaluate("tour(H);G.ev=null;G.p[H].parts=4;G.p[H].g=900;act(G,H,'build');act(G,H,'rep',G.q.ans.indexOf(G.q.good));act(G,H,'suite');render()");await p.wait_for_timeout(200);await S(0)
  await p.evaluate("act(G,H,'ok');render()");await p.wait_for_timeout(200);await S(1);await p.click('[data-v=fusee]');await p.wait_for_timeout(200);await S(2);ok('décollage fermé ce tour-ci',await p.evaluate("$('[data-g=launch]').disabled&&!act(G,H,'launch')"))
  await p.evaluate("sub=null;act(G,H,'fin');tour(H);sub='fusee';render()");ok('ouvert au tour suivant',await p.evaluate("!$('[data-g=launch]').disabled&&act(G,H,'launch')"))
  print('ERR',er)
asyncio.run(main())
