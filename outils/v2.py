import os
import asyncio
from playwright.async_api import async_playwright
MOCK=r'''(()=>{const id='p'+Math.random().toString(36).slice(2);const ch=new BroadcastChannel('room');const peers={[id]:{peer:id,sameTab:true,isMe:true,presence:{}}};let cb=[];const lat=()=>80+Math.random()*120;
let q=false;const fire=()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;const l=Object.values(peers);cb.forEach(f=>f({peers:l,joined:[],left:[],updated:[]}))})};
ch.onmessage=e=>{const m=e.data;if(m.bye){delete peers[m.id];return fire()}setTimeout(()=>{if(peers[m.id]&&peers[m.id].s>m.s)return;const n=!peers[m.id];peers[m.id]={peer:m.id,s:m.s,sameTab:false,isMe:false,presence:JSON.parse(m.p)};if(n||m.hi)send();fire()},lat())};
let seq=0;const send=hi=>ch.postMessage({id,s:++seq,hi,p:JSON.stringify(peers[id].presence)});window.__max=0;
const room={presence(x){const n={...peers[id].presence,...x};for(const k in n)if(n[k]===null)delete n[k];const b=new TextEncoder().encode(JSON.stringify(n)).length;window.__max=Math.max(window.__max,b);if(b>4096)return Promise.reject({code:'invalid_argument'});peers[id].presence=n;send();return Promise.resolve()},onPeers(f){cb.push(f);fire()},onConnection(f){setTimeout(()=>f(true),50)}};
addEventListener('pagehide',()=>ch.postMessage({bye:1,id}));setTimeout(()=>send(true),20);window.__off=()=>{ch.postMessage({bye:1,id})};window.__back=()=>send(true);
window.claude={use:n=>Promise.resolve(n=='room'?room:null)}})();'''
# robot : ne joue que par l'écran, comme une personne
BOT=r'''()=>{window.__c=0;const ok=e=>e&&!e.disabled&&e.offsetParent!==null;window.__bot=setInterval(()=>{if(!G||G.scr.t=='fin')return;const s=G.scr;window.__vu=window.__vu||{};__vu[s.t+(s.ph||'')+(G.q&&s.t=='q'?G.q.ph+(main()?'':'-attente'):'')]=1;
 if(document.querySelector('#mini')){if(miniStop&&!window.__mg){window.__mg=1;setTimeout(()=>{const m=document.querySelector('#mini');if(m){const st=miniStop;st&&st();const i=loc()?G.scr.who:moi();jeu('mini',Math.random()<.5?999:Math.floor(Math.random()*20),i)}window.__mg=0},250)}return}
 if(s.t=='duel'&&s.ph=='play'){if(D.ouvert){const b=[...document.querySelectorAll('[data-d]')].filter(ok);if(b.length&&Math.random()<.5){const g=b.filter(x=>x.textContent==G.d.q.good);(Math.random()<.5&&g.length?g[0]:pick(b)).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))}}return}
 if(document.querySelector('#oeufs')&&!document.querySelector('#ov.on')&&s.t!='duel'){OE.nids.forEach(n=>n.t=0);const k=OE.nids.findIndex(n=>n.o);if(!OE.main){if(k>=0)oeufsTap('nid',k)}else oeufsTap(OE.main.p&&Math.random()<.9?'jeter':'boite');return}
 const ed=document.querySelector('#ed');if(ed){val=Math.random()<.5?G.q.good:'patatras';ed.value=val;document.querySelector('[data-a=ecrit]').click();return}
 const root=document.querySelector('#ov.on')||document.querySelector('#pan');let b=[...root.querySelectorAll('[data-g],[data-a=sub],[data-a=pret]')].filter(ok);if(!b.length)return;
 if(s.t=='hub'&&!sub){const f=b.filter(x=>x.dataset.g=='fin'),o=b.filter(x=>x.dataset.v&&x.dataset.a=='sub');const c=o.find(x=>x.dataset.v=='choix');if(c)return c.click();const p=G.p[G.cur];
   const V=b.find(x=>x.dataset.g=='victoire');if(V)return V.click();if((p.dent&&p.g>=repCost(G))||(!p.dent&&(p.parts==5?!G.pose&&p.g>=decCost(G):p.g>=partCost(G))))return o.find(x=>x.dataset.v=='fusee').click();if(Math.random()<.35)return pick(o).click();return f[0].click()}
 if(s.t=='q'&&G.q.ph=='ask'){const r=b.filter(x=>x.dataset.g=='rep'),g=r.find(x=>x.textContent==G.q.good);return(Math.random()<.65?g:pick(b)).click()}
 pick(b).click()},SPD)}'''
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('CHROME'));c=await b.new_context(viewport={'width':390,'height':760})
  errs=[]
  async def page(init=None,ctx=c):
   p=await ctx.new_page();await p.add_init_script('window.SANS_TUTO=1');p.on('pageerror',lambda e:errs.append(str(e)));p.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and errs.append('C '+m.text))
   if init:await p.add_init_script(init)
   await p.goto('file:///home/claude/poules/index.html');await p.wait_for_timeout(300);return p
  # migration v1
  p=await page();await p.evaluate("""()=>{localStorage.clear();localStorage.setItem('poules-en-orbite-cfg',JSON.stringify({n:['Robin','Léa'],len:1,sec:30,son:true,face:true}));localStorage.setItem('poules-en-orbite',JSON.stringify({len:1,sec:30,round:4,first:0,cur:1,ev:'lune',evT:'geo',deck:['pizza'],p:[{name:'Robin',g:88,hens:['disco','rousse'],parts:2,bec:1,swap:0,ok:5,tot:8,cr:1,streak:1},{name:'Léa',g:40,hens:['ninja'],parts:1,dent:true,bec:0,swap:1,ok:4,tot:8,cr:0,streak:0}],ms:600000,over:false,stage:'hub',done:0,qLeft:1,themes:['geo','art','pop']}));window.onpagehide=null}""")
  await p.reload();await p.wait_for_timeout(300);S=lambda q,n:q.screenshot(path=f'outils/v{n}.png')
  await S(p,'01menu');await p.click('[data-a=reprendre]');await p.wait_for_timeout(200);print('migré',await p.evaluate("[G.scr.t,G.p.map(p=>[p.name,p.g,p.parts,p.hens.length]),G.round]"));await S(p,'02hub')
  await p.click('[data-a=pause]');await p.click('[data-a=profil]');await S(p,'03profil');await p.evaluate("P[cfg.me].px=12000;A.va('perso');A.onglet('d')");await S(p,'04perso');await p.click('[data-v=bonbon]');await p.click('[data-a=onglet][data-v=h]');await p.click('[data-v=viking]');await p.click('[data-a=onglet][data-v=f]');await p.click('[data-v=vache]');await p.wait_for_timeout(100);await S(p,'05perso2')
  await p.evaluate("A.menu();A.va('local')");await S(p,'06local');await p.click('[data-a=golocal]');await S(p,'07vs')
  # parties locales
  for k in range(1):
   await p.evaluate(BOT.replace('SPD','12'))
   try:await p.wait_for_function("G&&G.scr.t=='fin'",timeout=150000)
   except Exception as e:print('BLOQUE',await p.evaluate("JSON.stringify([G.scr,G.q,G.d,sub,document.querySelector('#ov').innerText.slice(0,200)])"));break
   await p.evaluate("clearInterval(__bot)");print('local fini',await p.evaluate("[G.round,G.rec.map(r=>r.xp),G.p.map(p=>niveau(P[p.id].px)),Object.keys(__vu).length]"))
   if k==0:await p.wait_for_timeout(300);await S(p,'08fin')
   await p.click('[data-a=revanche]')
  print('ERR',errs[:6]);await p.close()
  # deux téléphones
  c1=c;h=await page(MOCK);await h.evaluate("localStorage.clear()");await h.reload();await h.wait_for_timeout(300)
  await h.evaluate("P.robin1={...profil('Robin'),id:'robin1',px:900,eq:{d:'plage',h:'paille'}};P.lea123={...profil('Léa'),id:'lea123'};cfg.me='robin1';cfg.did='hhh';sauverP();sauverC();A.online();NET.moi.did='hhh';publier({did:'hhh'})")
  g=await page(MOCK);await g.evaluate("cfg.me='lea123';cfg.did='ggg';NET.moi.did='ggg';publier({did:'ggg'});A.online()")
  await h.click('[data-a=creer]');await S(h,'10hote');await g.wait_for_timeout(500);await S(g,'11invite');await g.click('[data-a=rejoindre]');await h.wait_for_selector('[data-a=lancernet]:not([disabled])',timeout=5000);await h.click('[data-a=lancernet]');await g.wait_for_timeout(900)
  await S(g,'12vs');print('état',await h.evaluate("G&&G.scr.t"),await g.evaluate("G&&G.scr.t"))
  await h.evaluate("jeu('start')");await g.evaluate("jeu('start')");await g.wait_for_timeout(500)
  a,o=(h,g) if await h.evaluate("G.cur")==0 else (g,h)
  await S(a,'13tour');await a.click('[data-g=ok]');await a.wait_for_timeout(600);await S(o,'14spect');await o.click('[data-a=cri]');await a.wait_for_timeout(400);await S(a,'15cri')
  await a.click('[data-v=choix]');await a.click('[data-g=ask]');await a.wait_for_timeout(600);await S(o,'16attend')
  await a.evaluate("document.querySelectorAll('[data-g=rep]')[G.q.ans.findIndex(x=>x!=G.q.good)].click()");await o.wait_for_timeout(600);await S(o,'17chipe')
  for k in range(2):
   for q in(h,g):await q.evaluate(BOT.replace('SPD','40'))
   if k==0:
    await h.wait_for_timeout(3000);await g.evaluate("__off()");await h.evaluate("NET.voisins=[]");
   try:
    await h.wait_for_function("G.scr.t=='fin'&&G.rec",timeout=240000);await g.wait_for_function("G.scr.t=='fin'&&G.rec",timeout=5000)
   except Exception as e:
    for q in(h,g):print('BLOQUE',await q.evaluate("JSON.stringify([G.scr,G.q,G.d,sub,file,cfg.an,document.querySelector('#ov').innerText.slice(0,200)])"))
    break
   for q in(h,g):await q.evaluate("clearInterval(__bot)")
   await g.wait_for_timeout(500);print('net fini',await h.evaluate("[G.round,G.p.map(p=>p.g),G.rec.map(r=>r.xp),__max,Object.keys(__vu).length]"),await g.evaluate("[G.round,G.p.map(p=>p.g),P.lea123.xp,P.lea123.n]"))
   if k==0:await S(g,'18fin')
   await g.click('[data-a=revanche]');await h.wait_for_function("G.scr.t=='vs'",timeout=5000)
  print('vues',await g.evaluate("Object.keys(__vu).join(' ')"))
  print('ERR',errs[:8])
asyncio.run(main())
