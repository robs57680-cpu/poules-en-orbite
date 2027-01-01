"""Les quatre formats dans un navigateur : parties complètes sur un téléphone, seul contre des bots et à deux téléphones, chrono du Blitz, duel final.
   Images dans outils/f*.png (ignorées par git). python3 outils/formats.py [local|solo|net|chrono] """
import os,sys,asyncio,re
from playwright.async_api import async_playwright
v=open('outils/v2.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",v,re.S).group(1);MOCK=re.search(r"MOCK=r'''(.*?)'''",v,re.S).group(1);Q=sys.argv[1:] or['local','solo','net','chrono']
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('CHROME'));errs=[];S=lambda q,n:q.screenshot(path=f'outils/f{n}.png')
  async def pg(init=None,c=None):
   c=c or await b.new_context(viewport={'width':390,'height':760});p=await c.new_page();await p.add_init_script('window.SANS_TUTO=1');p.on('pageerror',lambda e:errs.append(str(e)));p.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and errs.append(m.text))
   if init:await p.add_init_script(init)
   await p.goto('file:///home/claude/poules/index.html');await p.evaluate("cfg.son=false;RYTHME=.01;for(const n of['Robin','Léa','Hugo','Inès','Zoé']){const q=profil(n);P[q.id]=q}cfg.me=Object.keys(P)[0];sauverP();window.__I=Object.keys(P)");return p
  async def fin(p,nom,t=90000):
   try:await p.wait_for_function("G&&G.scr.t=='fin'&&G.rec",timeout=t);print(nom,await p.evaluate("JSON.stringify([G.mode,FORMATS[G.len].n,'manche '+G.round,G.via,G.p[G.winner].name,G.rec.map(r=>r.xp)])"))
   except Exception:print('BLOQUE',nom,await p.evaluate("JSON.stringify([G&&G.len,G&&G.scr,G&&G.q,G&&G.d,sub,document.querySelector('#ov').innerText.slice(0,200)])"))
   await p.evaluate("clearInterval(window.__bot)");await p.wait_for_timeout(250)
  async def parties(mode,L):
   p=await pg()
   for k,(len_,conf) in enumerate(L):
    await p.evaluate(f"G=null;role=null;cfg.len={len_};cfg.loc={conf};ecran='local';render()");await S(p,f'{mode}{k}a');await p.click('[data-a=golocal]');await p.evaluate(BOT.replace('SPD','8'));await fin(p,f'{mode} {conf}');await S(p,f'{mode}{k}b')
  if 'local' in Q:await parties('local',[(3,'__I.slice(0,2)'),(3,'__I.slice(0,3)'),(3,'__I.slice(0,4)'),(0,'__I.slice(0,2)')])
  if 'solo' in Q:await parties('solo',[(3,"[__I[0],'bot:2']"),(3,"[__I[0],'bot:1','bot:1','bot:0']"),(0,"[__I[0],'bot:1']"),(1,"[__I[0],'bot:2','bot:2']")])
  if 'chrono' in Q:
   p=await pg();await p.evaluate("cfg.loc=[...__I];cfg.len=3;ecran='local';render()");print('même téléphone, 5 profils gardés :',await p.evaluate('cfg.loc.length'),'ajout possible :',await p.locator('.plus').count())
   await p.evaluate("cfg.loc=[__I[0],'bot:1','bot:1','bot:1','bot:1'];render()");print('à 5, Blitz :',await p.evaluate("[document.querySelector('[data-a=len][data-v=\"3\"]').disabled,fmt(5)]"));await S(p,'c0')
   await p.evaluate("cfg.loc=__I.slice(0,2);render()");await p.click('[data-a=golocal]');await p.click('[data-g=start]');await S(p,'c1');await p.click('[data-g=ok]');await p.wait_for_timeout(300);await S(p,'c2');a=await p.evaluate('G.cur')
   await p.click('[data-v=shop]');await S(p,'c3');await p.evaluate("sub='crasses';render()");await S(p,'c4');await p.evaluate("sub='missions';render()");await S(p,'c5');await p.evaluate("sub=null;render()")
   await p.evaluate("CH.ms=20000");await p.click('[data-v=choix]');await p.click('[data-g=ask] >> nth=0');x=await p.evaluate('CH.ms');await p.wait_for_timeout(1500);print('en question, le chrono est arrêté :',await p.evaluate('CH.ms')==x,await p.evaluate("$('#chrono').className==''"))
   await p.evaluate("jeu('rep',G.q.ans.indexOf(G.q.good));jeu('suite');CH.ms=31000;render()");await p.wait_for_timeout(200);await S(p,'c6');await p.evaluate("CH.ms=39500");await p.wait_for_timeout(900);print('à zéro, tour suivant :',await p.evaluate('G.cur')!=a,await p.evaluate('G.scr.t'));await S(p,'c7')
   await p.evaluate("G=newGame({mode:'local',len:3,sec:30,pf:__I.slice(0,3).map(k=>({id:k,name:P[k].name,lv:1,xp:0,eq:{}}))});G.round=5;G.done=2;G.cur=(G.first+2)%3;G.p[0].parts=4;G.p[1].parts=3;G.scr={t:'hub'};act(G,G.cur,'fin');render()");await S(p,'c8')
   await p.evaluate("G.d.pts=[2,0,0];G.scr.ph='res';duelNext(G);change()");await p.wait_for_timeout(200);await S(p,'c9')
   await p.evaluate("A.va('regles');G=null;ecran='regles';render()");await S(p,'cr')
  if 'net' in Q:
   c=await b.new_context(viewport={'width':390,'height':760});h=await pg(MOCK,c);g=await pg(MOCK,c)
   await h.evaluate("P.robin1={...profil('Robin'),id:'robin1'};cfg.me='robin1';cfg.did='hhh';NET.moi.did='hhh';publier({did:'hhh'});cfg.len=3;A.online()");await g.evaluate("P.lea123={...profil('Léa'),id:'lea123'};cfg.me='lea123';cfg.did='ggg';NET.moi.did='ggg';publier({did:'ggg'});A.online()")
   await h.click('[data-a=creer]');await g.click('[data-a=rejoindre]',timeout=8000);await h.wait_for_selector('[data-a=lancernet]:not([disabled])');await S(h,'n0');await h.click('[data-a=lancernet]');await g.wait_for_function('G');await h.evaluate("jeu('start')");await g.evaluate("jeu('start')");await g.wait_for_function("G.scr.t=='turn'")
   # le chrono de l'invité arrête aussi son tour
   for k in range(2):
    i=await h.evaluate('G.cur');q=g if i else h;await q.wait_for_function(f"G.cur=={i}&&G.scr.t=='turn'&&CH.k==cleTour(G)");await q.evaluate("CH.ms=39800");await h.wait_for_function(f"G.cur!={i}||G.round>1",timeout=6000);print('tour coupé chez',"l'invité" if i else "l'hôte")
   for q in(h,g):await q.evaluate(BOT.replace('SPD','40'))
   await fin(h,'net');await g.wait_for_function("G.scr.t=='fin'&&G.rec",timeout=5000);await S(g,'n1');print('état max',await h.evaluate('__max'),'octets')
  print('ERR',errs[:5])
asyncio.run(main())
