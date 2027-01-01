/* Les trois mini-jeux légendaires, débloqués par les objets légendaires (objets.js). Chargé juste après mini.js.
   Même contrat que les autres mini-jeux : run(el, r, dur, api, court), où r est le hasard à graine, donc la même partie pour tous.
   Le terrain fait toujours 360 × 520 unités, mis à l'échelle de l'écran : un grand téléphone ne donne aucun avantage.
   Chaque jeu sait aussi se jouer tout seul (auto), pour les aperçus animés de la boutique. */

{const W=360,H=520,PI2=Math.PI*2,borne=(x,a,b)=>Math.min(b,Math.max(a,x)),sobre=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Dessins préparés une fois pour toutes ---------- */
const IMG={};
const image=(k,vb,svg,w,h)=>{let i=IMG[k];if(!i){i=IMG[k]=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w*3}" height="${h*3}">${svg}</svg>`)}return i};
const pose=(x,i,cx,cy,w,h,a)=>{if(!i.complete||!i.naturalWidth)return;x.save();x.translate(cx,cy);if(a)x.rotate(a);x.drawImage(i,-w/2,-h/2,w,h);x.restore()};
const poule=(k,hat,acc)=>image('h'+k+(hat||'')+(acc||''),'-26 -60 56 64',hen(k,0,0,1,0,0,hat,acc),56,64);
const TROUS=(c,L)=>L.map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${c}"/>`).join('');
const FROM={
 e:()=>image('fe','0 0 60 60','<path d="M4 38L44 8Q58 16 56 34L56 46L4 50Z" fill="#ffd34d"/><path d="M4 38L56 34V46L4 50Z" fill="#e8a422"/><path d="M4 38L44 8Q58 16 56 34Z" fill="#ffe07a"/>'+TROUS('#d79a32',[[36,22,5],[24,31,3.5],[47,27,3],[18,44,3],[40,42,4]]),60,60),
 c:()=>image('fc','0 0 60 60','<circle cx="30" cy="30" r="26" fill="#d8c9a4"/><circle cx="30" cy="28" r="25" fill="#fff6e0"/><circle cx="30" cy="28" r="17" fill="none" stroke="#eadcb8" stroke-width="3"/><path d="M14 20q8-9 18-8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>',60,60),
 r:()=>image('fr','0 0 60 60','<circle cx="30" cy="31" r="26" fill="#a8201c"/><circle cx="30" cy="29" r="25" fill="#e23b32"/><path d="M12 29H48" stroke="#fff4dc" stroke-width="7"/><path d="M15 19q7-9 17-9" stroke="#ff9a90" stroke-width="4" fill="none" stroke-linecap="round"/>',60,60),
 o:()=>image('fo','0 0 60 60','<circle cx="30" cy="30" r="29" fill="#fff3b0" opacity=".45"/><circle cx="30" cy="30" r="24" fill="#f5b921"/><circle cx="28" cy="28" r="21" fill="#ffe27a"/><path d="M30 13l4.800 10.500 11.400 1.200-8.500 7.700 2.400 11.200L30 38l-10.100 5.600 2.400-11.200-8.500-7.700 11.400-1.200z" fill="#fff9dc"/>',60,60)};
const CAILLOU=n=>image('as'+n,'0 0 80 80',`<path d="${['M14 24L34 6L60 12L74 36L66 62L40 74L14 64L5 42Z','M20 12L48 6L70 24L74 50L54 72L26 72L8 54L6 30Z'][n]}" fill="#6e6480"/><path d="${['M14 24L34 6L60 12L74 36L52 30L30 36Z','M20 12L48 6L70 24L48 28L22 34L6 30Z'][n]}" fill="#9a8fb0"/>${TROUS('#54496a',[[30,48,7],[52,50,5],[44,34,4]])}`,80,80);
const PIMENT=()=>image('pi','0 0 60 60','<circle cx="30" cy="30" r="29" fill="#ff6a1a" opacity=".3"/><path d="M40 14Q54 26 42 42Q30 56 10 50Q26 46 28 32Q30 18 40 14Z" fill="#e2261c"/><path d="M40 18Q46 28 38 38" stroke="#ff9a80" stroke-width="3" fill="none"/><path d="M34 16Q40 8 50 14L44 20Z" fill="#3f9a4c"/><path d="M44 12Q46 6 52 5" stroke="#3f9a4c" stroke-width="4" fill="none" stroke-linecap="round"/>',60,60);

/* ---------- Sons et petits effets, communs aux trois jeux ---------- */
const bip=(f,g,d=.12,t='triangle',v=.1)=>{if(!cfg.son)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();const o=AC.createOscillator(),a=AC.createGain(),T=AC.currentTime;o.type=t;o.frequency.setValueAtTime(f,T);o.frequency.exponentialRampToValueAtTime(Math.max(30,g),T+d);a.gain.setValueAtTime(v,T);a.gain.exponentialRampToValueAtTime(.001,T+d);o.connect(a).connect(AC.destination);o.start(T);o.stop(T+d+.02)}catch(e){}};
const gamme=n=>523*Math.pow(2,[0,2,4,7,9,12,14,16,19,21,24][borne(n,0,10)]/12);

/* Fait tourner un jeu dans une toile. J : {pas(dt), dessine(x, V), bas, bouge, haut, auto} ; V : zone visible, plus large que le terrain */
function lance(el,fab,r,dur,api,court,auto){const c=document.createElement('canvas');c.className='toile';el.replaceChildren(c);const x=c.getContext('2d');let s=1,ox=0,oy=0,w=0,h=0,d=1;
 const E={p:[],t:[],choc:0,sobre:sobre(),bip:auto?()=>{}:bip,
  /* éclats et textes flottants : hasard ordinaire, car ils ne changent pas le score */
  eclats(px,py,n,cols,v=180,g=420){if(E.sobre)n=Math.ceil(n/3);for(let i=0;i<n;i++){const a=Math.random()*PI2,q=v*(.35+Math.random()*.65);E.p.push({x:px,y:py,vx:Math.cos(a)*q,vy:Math.sin(a)*q,g,l:.35+Math.random()*.4,m:.75,r:2+Math.random()*4,c:cols[i%cols.length]})}if(E.p.length>160)E.p.splice(0,E.p.length-160)},
  dit(px,py,t,c='#fff',z=24){E.t.push({x:borne(px,50,W-50),y:py,t,c,z,l:.9})},secoue(n){if(!E.sobre)E.choc=Math.max(E.choc,n)},
  pts(n){E.s=Math.max(0,E.s+n);api.pts(E.s)},s:0};
 const J=fab(r,dur,E,court);let der=0;
 const taille=()=>{const W2=c.clientWidth,H2=c.clientHeight;if(!W2||!H2||(W2==w&&H2==h))return;w=W2;h=H2;d=Math.min(2.5,devicePixelRatio||1);c.width=w*d;c.height=h*d;s=Math.min(w/W,h/H);ox=(w-W*s)/2;oy=(h-H*s)/2};
 const ou=e=>{const q=c.getBoundingClientRect();return[(e.clientX-q.left-ox)/s,(e.clientY-q.top-oy)/s]};
 if(!auto){c.addEventListener('pointerdown',e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch(x){}J.bas&&J.bas(...ou(e),e.pointerId)});
  c.addEventListener('pointermove',e=>{if(!J.bouge)return;const L=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const k of L.length?L:[e])J.bouge(...ou(k),e.pointerId)});
  for(const k of['pointerup','pointercancel'])c.addEventListener(k,e=>J.haut&&J.haut(e.pointerId))}
 const image_=now=>{taille();let reste=Math.min(.25,now-der);der=now;while(reste>0){const dt=Math.min(1/60,reste);reste-=dt;J.t+=dt;if(auto)J.auto(dt);J.pas(dt);E.choc=Math.max(0,E.choc-dt*40);
   for(const p of E.p){p.l-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}for(const t of E.t){t.l-=dt;t.y-=46*dt}E.p=E.p.filter(p=>p.l>0);E.t=E.t.filter(t=>t.l>0)}
  const a=E.choc;x.setTransform(d*s,0,0,d*s,d*(ox+(Math.random()-.5)*a),d*(oy+(Math.random()-.5)*a));const V={x0:-ox/s-8,x1:W+ox/s+8,y0:-oy/s-8,y1:H+oy/s+8};J.dessine(x,V);
  for(const p of E.p){x.globalAlpha=Math.min(1,p.l/p.m*1.6);x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.r,0,PI2);x.fill()}
  x.textAlign='center';x.lineJoin='round';for(const t of E.t){x.globalAlpha=Math.min(1,t.l*2.5);x.font=`400 ${t.z}px "Lilita One","Arial Black",sans-serif`;x.lineWidth=5;x.strokeStyle='#1d1230';x.strokeText(t.t,t.x,t.y);x.fillStyle=t.c;x.fillText(t.t,t.x,t.y)}x.globalAlpha=1};
 api.boucle(image_);api.apres(dur,()=>api.fin(E.s))}

const fond=(x,V,L)=>{const g=x.createLinearGradient(0,V.y0,0,V.y1);L.forEach((c,i)=>g.addColorStop(i/(L.length-1),c));x.fillStyle=g;x.fillRect(V.x0,V.y0,V.x1-V.x0,V.y1-V.y0)};
const lune=(x,cx,cy,r)=>{x.fillStyle='#ffdf8a';x.beginPath();x.arc(cx,cy,r,0,PI2);x.fill();x.fillStyle='#e9b64e';for(const[a,b,q]of[[-.35,-.3,.2],[.3,.1,.26],[-.3,.4,.14],[.2,-.5,.1]]){x.beginPath();x.arc(cx+a*r,cy+b*r,q*r,0,PI2);x.fill()}};
const etoiles=(x,V,dx,dy,a=1)=>{x.fillStyle='#fff6d8';const L=V.x1-V.x0,h=V.y1-V.y0;for(let i=0;i<46;i++){const p=.15+(i%4)*.12;x.globalAlpha=a*(.35+(i%3)*.3);const X=V.x0+(((i*97.3-dx*p)%L)+L)%L,Y=V.y0+(((i*61.7+dy*p)%h)+h)%h;x.beginPath();x.arc(X,Y,i%5?1.2:2.2,0,PI2);x.fill()}x.globalAlpha=1};

/* ---------- 1. Jetpoule : maintenir pour monter, relâcher pour descendre ---------- */
const X0=84;
const jetpoule=(r,dur,E,court)=>{const al=1/allure(court),O=[],FL=[];let y=260,vy=0,tient=false,cam=0,aie=0,turbo=0,num=0,air=0;
 const vit=t=>(175+Math.min(1,t/dur)*85)*al,loin=vit(dur)*dur*1.35+700;
 /* Le parcours : des filons de fromage à suivre, et des cailloux juste à côté */
 let d=court?300:360,b=260,nb=0;const mid=loin*(court?.2:.27);let pim=false;
 while(d<loin){const k=Math.floor(r()*4),n=court?5:6+Math.floor(r()*3),b2=borne(b+(r()-.5)*260,90,H-90),P=[],am=45+r()*35,sg=r()<.5?-1:1;
  for(let i=0;i<n;i++){const u=i/(n-1),base=b+(b2-b)*u;P.push(borne(base+(k==0?am*Math.sin(u*PI2)*sg:k==1?0:k==2?am*1.3*Math.sin(u*Math.PI)*sg:(i%2?18:-18)),48,H-48))}
  const f={n,pris:0};P.forEach((py,i)=>O.push({k:'e',x:d+i*36,y:py,r:15,f}));
  const nc=court?1:1+(nb>1&&r()<.75?1:0)+(nb>7&&r()<.5?1:0);for(let c=0;c<nc;c++){const i=1+Math.floor(r()*(n-2)),h=(r()<.5?-1:1)*(84+r()*36),py=P[i]+h,q=py>20&&py<H-20?py:P[i]-h;O.push({k:'a',x:d+i*36,y:q,r:23+r()*9,v:Math.floor(r()*2),a:r()*6,y0:q,m:nb>4&&r()<.45?16:0})}
  d+=n*36;
  if(!pim&&d>mid){pim=true;O.push({k:'p',x:d+70,y:borne(b2+(r()-.5)*120,70,H-70),r:22});d+=150}
  else if(nb%3==2){const g=borne(b2+(r()-.5)*160,110,H-110);O.push({k:'a',x:d+105,y:g-82,r:30,v:0,a:1},{k:'a',x:d+105,y:g+82,r:30,v:1,a:2},{k:'o',x:d+105,y:g,r:19});d+=200}
  else if(nb>0){O.push({k:'a',x:d+72,y:b2,r:25+r()*6,v:nb%2,a:r()*6});d+=150}else d+=90;
  b=b2;nb++}
 const J={t:0,bas(){tient=true},haut(){tient=false},
  pas(dt){const t=J.t,tb=t<turbo;cam+=vit(t)*(tb?1.55:1)*dt;vy=borne(vy+(tient?-1350:1050)*dt,-340,360);y+=vy*dt;if(y<26){y=26;vy=Math.max(0,vy)}if(y>H-26){y=H-26;vy=Math.min(0,vy)}
   air+=dt;if(air>.028){air=0;if(tient||tb)FL.push({x:X0-15,y:y+14,vx:-60-Math.random()*60,vy:120+Math.random()*90,l:.32,tb})}for(const f of FL){f.l-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt}while(FL.length&&FL[0].l<=0)FL.shift();
   for(;num<O.length&&O[num].x<cam-60;)num++;
   for(let i=num;i<O.length;i++){const o=O[i],X=o.x-cam+X0;if(X>X0+70)break;if(o.z)continue;
    if(o.m)o.y=o.y0+Math.sin(t*2.4+o.a)*o.m;
    /* le turbo attire un peu le fromage */
    if(tb&&o.k!='a'&&X<X0+60)o.y+=(y-o.y)*Math.min(1,dt*9);
    const dx=X-X0,dy=o.y-y,q=o.r+(o.k=='a'?13:21);if(dx*dx+dy*dy>q*q)continue;
    if(o.k=='a'){if(tb){o.z=1;E.pts(1);E.eclats(X,o.y,14,['#9a8fb0','#6e6480','#ffdf8a'],240);E.secoue(5);E.bip(140,60,.16,'square',.07)}
     else if(t>aie){aie=t+1;E.pts(-3);vy=(y<o.y?-1:1)*260;E.eclats(X0,y,16,['#fff','#c8652b','#ffb37a'],220);E.dit(X0+30,y-34,'−3','#ff8a7a',28);E.secoue(12);E.bip(260,70,.28,'sawtooth',.09)}}
    else if(o.k=='p'){o.z=1;turbo=t+3.6;aie=0;E.dit(W/2,150,'TURBO PIMENT !','#ffb03a',34);E.eclats(X,o.y,22,['#ff6a1a','#ffdf6a','#e2261c'],280);E.bip(220,1300,.5,'sawtooth',.07)}
    else{o.z=1;const n=(o.k=='o'?5:1)*(tb?2:1);E.pts(n);E.eclats(X,o.y,o.k=='o'?16:5,['#ffe07a','#fff3b0'],o.k=='o'?220:120);
     if(o.k=='o'){E.dit(X,o.y-26,'+'+n,'#ffe27a',30);E.bip(784,1568,.25)}else{o.f.pris++;E.bip(gamme(o.f.pris),gamme(o.f.pris),.1);if(o.f.pris==o.f.n){E.pts(3);E.dit(X,o.y-26,'Filon ! +3','#9ff0b0',24)}}}}},
  auto(){let c=null;for(let i=num;i<O.length;i++){const o=O[i];if(o.z||o.x<cam+6)continue;if(o.x>cam+230)break;if(o.k!='a'){c=o;break}}let but=c?c.y:260;
   for(let i=num;i<O.length;i++){const o=O[i];if(o.x<cam-20)continue;if(o.x>cam+120)break;if(o.k=='a'&&J.t>turbo&&Math.abs(o.y-y)<o.r+44)but=o.y+(y<o.y?-1:1)*(o.r+62)}tient=y+vy*.13>but},
  dessine(x,V){const t=J.t,tb=t<turbo;fond(x,V,tb?['#3a0d2a','#a32c2a','#ff9a4a']:['#0b0a2a','#2a1a58','#7a3f9a']);etoiles(x,V,cam,0);lune(x,300-cam*.012%60,92,38);
   x.fillStyle=tb?'#5a1420':'#1b1240';x.beginPath();x.moveTo(V.x0,V.y1);for(let X=V.x0;X<=V.x1+24;X+=24)x.lineTo(X,H-26-22*Math.sin((X+cam*.35)*.013)-12*Math.sin((X+cam*.35)*.031));x.lineTo(V.x1,V.y1);x.fill();
   if(tb&&!E.sobre){x.strokeStyle='#ffe9b055';x.lineWidth=3;for(let i=0;i<9;i++){const Y=(i*67+31)%H,X=V.x1-((cam*2.4+i*133)%(V.x1-V.x0+120));x.beginPath();x.moveTo(X,Y);x.lineTo(X+70,Y);x.stroke()}}
   for(let i=num;i<O.length;i++){const o=O[i],X=o.x-cam+X0;if(X>V.x1+50)break;if(o.z)continue;const q=o.r*2.25;if(o.k=='a')pose(x,CAILLOU(o.v),X,o.y,q,q,o.a+t*(o.v?.7:-.6));else if(o.k=='p')pose(x,PIMENT(),X,o.y+Math.sin(t*5)*4,52,52);else pose(x,FROM[o.k=='o'?'o':'e'](),X,o.y+Math.sin(t*4+o.x*.02)*3,q,q,o.k=='o'?Math.sin(t*4)*.2:0)}
   for(const f of FL){x.globalAlpha=Math.max(0,f.l/.32);x.fillStyle=f.tb?'#ffe680':f.l>.18?'#ffe680':'#ff8a1e';x.beginPath();x.arc(f.x,f.y,2+f.l*18,0,PI2);x.fill()}x.globalAlpha=1;
   if(tb){x.fillStyle='#ffdf6a44';x.beginPath();x.arc(X0,y,40+Math.sin(t*20)*3,0,PI2);x.fill()}
   if(!(t<aie&&Math.floor(t*14)%2)){x.save();x.translate(X0,y);x.rotate(borne(vy/900,-.35,.4));pose(x,poule('rousse','','jetpack'),0,-2,62,71);x.restore()}
   if(!court&&t<1.6||court&&t<.8){x.globalAlpha=.9;x.fillStyle='#fff';x.textAlign='center';x.font='400 22px "Lilita One","Arial Black",sans-serif';x.fillText('Maintiens pour voler',W/2,H-90);x.globalAlpha=1}}};
 return J};

/* ---------- 2. La tour infernale : empiler les étages au bon moment ---------- */
const HE=38,COULT=[['#c93a1e','#8d2411'],['#e8a22b','#a86a10'],['#3f9a4c','#22602c'],['#2f86c4','#174b87'],['#8a63c9','#553690'],['#d6458b','#8d1f58']],LOC=['rousse','savante','disco','voyante','banquiere','ninja','poussin','doree'];
const PALT=[[10,'Dans les nuages !'],[20,'Dans l\'espace !'],[30,'La Lune !']];
const tour=(r,dur,E,court)=>{const v=allure(court);let T=[],ch=[],cur=null,vue=0,haut=0,serie=0,pause=0,ph=0,n=0,atteint=0,onde=null;
 const sol=H-70,base=()=>{T=[{x:W/2,w:170,c:0}]},nouvel=()=>{const p=T.at(-1),k=T.length;cur={w:p.w,c:n%6,amp:118+r()*26,per:Math.max(1.05,2.5-k*.065)*v,ph:r()<.5?-Math.PI/2:Math.PI/2,t:0,y:null,x:0,i:n++};place(cur)},place=c=>{c.x=W/2+c.amp*Math.sin(c.ph+c.t/c.per*PI2)};
 base();nouvel();
 const ym=i=>sol-i*HE+vue, // hauteur à l'écran du bas de l'étage i
 pose_=()=>{const p=T.at(-1),c=cur,e=c.x-p.x,a=Math.abs(e),k=T.length,Y=ym(k)-HE/2;cur=null;
  if(a>=c.w-7){/* à côté : tout s'écroule */E.pts(-4);serie=0;pause=J.t+1.25;E.secoue(18);E.dit(W/2,Y-50,'Patatras ! −4','#ff8a7a',34);E.bip(180,40,.6,'sawtooth',.1);ch.push({...c,y:Y,vx:Math.sign(e)*70,vy:0,a:0,va:Math.sign(e)*3});
   T.slice(-9).forEach((q,i)=>ch.push({...q,y:ym(k-Math.min(9,k)+i)-HE/2,vx:(Math.random()-.5)*260,vy:-Math.random()*220,a:0,va:(Math.random()-.5)*8}));T=[];haut=0;return}
  if(a<=7){serie++;const g=1+Math.min(4,serie);c.x=p.x;if(serie>2)c.w=Math.min(170,c.w+10);E.pts(g);onde={x:c.x,y:Y,w:c.w,t:J.t};E.dit(W/2,Y-44,serie>1?`Parfait × ${serie} ! +${g}`:`Parfait ! +${g}`,'#ffe27a',serie>2?32:26);E.eclats(c.x-c.w/2,Y+12,7,['#ffe27a','#fff'],150);E.eclats(c.x+c.w/2,Y+12,7,['#ffe27a','#fff'],150);E.bip(gamme(serie),gamme(serie+2),.22)}
  else{serie=0;const w=c.w-a,sg=Math.sign(e);ch.push({x:p.x+sg*(p.w/2+a/2),w:a,c:c.c,y:Y,vx:sg*60,vy:-40,a:0,va:sg*3.4,nu:1});c.x=p.x+e/2;c.w=w;E.pts(1);E.eclats(p.x+sg*p.w/2,Y,8,['#c98a4b','#fff4dc'],130);E.secoue(3);E.bip(200,110,.12,'square',.07)}
  T.push({x:c.x,w:c.w,c:c.c,i:c.i});haut=Math.max(0,T.length-4)*HE;
  for(const[h,t]of PALT)if(T.length-1==h&&atteint<h){atteint=h;E.pts(5);E.dit(W/2,120,`${t} +5`,'#9ff0b0',32);E.bip(523,1568,.5)}
  nouvel()};
 const J={t:0,bas(){if(cur&&cur.y==null&&J.t>pause){cur.y=ym(T.length)-HE/2-92;cur.vy=500}},
  pas(dt){vue+=(haut-vue)*Math.min(1,dt*7);if(!T.length&&J.t>pause){base();nouvel()}
   if(cur){if(cur.y==null){cur.t+=dt;place(cur)}else{cur.vy+=3200*dt;cur.y+=cur.vy*dt;if(cur.y>=ym(T.length)-HE/2)pose_()}}
   for(const c of ch){c.vy+=1100*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.a+=c.va*dt}ch=ch.filter(c=>c.y<H+300)},
  auto(){if(!cur||cur.y!=null||cur.t<.3)return;const p=T.at(-1);if(cur.er==null)cur.er=(Math.random()-.5)*(Math.random()<.6?9:30);if(Math.abs(cur.x-p.x-cur.er)<4)J.bas()},
  dessine(x,V){const al=Math.max(0,vue)/HE,m=(a,b,u)=>a.map((q,i)=>Math.round(q+(b[i]-q)*borne(u,0,1))),C=(a,b,c)=>'rgb('+(al<14?m(a,b,al/14):m(b,c,(al-14)/12))+')';
   fond(x,V,[C([46,130,170],[60,70,140],[8,6,30]),C([127,208,220],[190,120,170],[30,18,70]),C([255,226,170],[250,180,140],[90,50,130])]);if(al>9)etoiles(x,V,0,vue*1.2,borne((al-9)/8,0,1));lune(x,285,-470+vue*.52,62);
   x.fillStyle='#ffffffc0';for(let i=0;i<7;i++){const Y=-60-i*120+vue*.8,X=(i*149+J.t*9)%(V.x1-V.x0+160)+V.x0-80;if(Y>V.y1+40||Y<V.y0-40)continue;x.beginPath();x.arc(X,Y,20,0,PI2);x.arc(X+22,Y-8,25,0,PI2);x.arc(X+48,Y,18,0,PI2);x.fill()}
   const gy=sol+vue;x.fillStyle='#3f7d3a';x.fillRect(V.x0,gy,V.x1-V.x0,Math.max(0,V.y1-gy));x.fillStyle='#569243';x.fillRect(V.x0,gy,V.x1-V.x0,12);
   const pench=E.sobre?0:Math.sin(J.t*1.7)*Math.min(5,T.length*.16);
   T.forEach((q,i)=>{const Y=ym(i)-HE/2;if(Y>V.y1+HE)return;etage(x,q.x+pench*Math.max(0,1-(T.length-i)*.12),Y,q.w,q.c,0,i==0?-1:q.i)});
   if(onde){const u=(J.t-onde.t)/.4;if(u<1){x.strokeStyle=`rgba(255,226,122,${1-u})`;x.lineWidth=5;x.strokeRect(onde.x-onde.w/2-u*26,onde.y-HE/2-u*14,onde.w+u*52,HE+u*28)}else onde=null}
   if(cur){const Y=cur.y==null?ym(T.length)-HE/2-92:cur.y;if(cur.y==null){x.strokeStyle='#2a1a18';x.lineWidth=3;x.beginPath();x.moveTo(cur.x,V.y0);x.lineTo(cur.x,Y-HE/2-16);x.lineTo(cur.x-cur.w*.38,Y-HE/2);x.moveTo(cur.x,Y-HE/2-16);x.lineTo(cur.x+cur.w*.38,Y-HE/2);x.stroke();x.fillStyle='#f5b921';x.fillRect(cur.x-9,Y-HE/2-26,18,12)}etage(x,cur.x,Y,cur.w,cur.c,0,cur.i)}
   for(const c of ch)etage(x,c.x,c.y,c.w,c.c,c.a,c.nu?-2:c.i??-1);
   if(T.length>1){x.textAlign='left';x.font='400 20px "Lilita One","Arial Black",sans-serif';x.lineWidth=5;x.strokeStyle='#1d1230';x.lineJoin='round';const t=`Étage ${T.length-1}`;x.strokeText(t,14,34);x.fillStyle='#fff';x.fillText(t,14,34)}}};
 return J};
/* i : numéro de l'étage, qui choisit les locataires ; -1 pour le rez-de-chaussée, -2 pour un morceau tombé */
function etage(x,cx,cy,w,c,a,i){x.save();x.translate(cx,cy);if(a)x.rotate(a);const[A,B]=i==-1?['#8a5a34','#5a3420']:COULT[c];x.fillStyle='#fff4dc';x.fillRect(-w/2,-HE/2,w,HE);x.fillStyle='#e8d3a4';x.fillRect(-w/2,HE/2-7,w,7);x.fillStyle=A;x.fillRect(-w/2-3,-HE/2,w+6,9);x.fillStyle=B;x.fillRect(-w/2-3,-HE/2+6,w+6,3);
 const n=i==-2?0:Math.floor((w-6)/38);for(let k=0;k<n;k++){const X=(k-(n-1)/2)*38;x.fillStyle='#2a1a38';x.beginPath();x.arc(X,1,12,Math.PI,0);x.lineTo(X+12,12);x.lineTo(X-12,12);x.fill();if(i>=0&&(i*7+k*5)%3){x.save();x.beginPath();x.rect(X-12,-12,24,24);x.clip();pose(x,poule(LOC[(i*3+k)%LOC.length]),X-3,13,38,43);x.restore()}else if(i>=0){x.fillStyle='#ffdf8a';x.fillRect(X-10,1,20,10)}}x.restore()}

/* ---------- 3. Fromage ninja : trancher au doigt, épargner les poules ---------- */
const PATE={e:['#ffe07a','#ffd34d'],c:['#fff6e0','#f4e2b0'],r:['#e23b32','#ffe9b0'],o:['#ffe27a','#fff9dc']};
const lame=(r,dur,E,court)=>{const v=allure(court),gr=720/(v*v),O=[],M=[],TR=[],fin=dur*(court?.68:.76);let num=0,combo=0,dernier=-9,ko=0,cx=0,cy=0,flash=-9,annonce=false,doigt=null,vague=0;
 const jet=(t,k,x,pic)=>{const vy=Math.sqrt(2*gr*(H+40-pic)),vol=2*vy/gr;O.push({t,k,x,vx:((W/2-x)*(.5+r()*.9)+(r()-.5)*60)/vol,vy,r:k=='p'?27:k=='o'?25:29,va:(r()-.5)*5})};
 let t=.25;while(t<fin-.3){const n=Math.min(court?3:5,1+Math.floor(r()*(1.8+vague*.32))),x0=50+r()*(W-100);let p=false;for(let i=0;i<n;i++){const pp=vague>1&&!p&&(vague%2||n>2)&&r()<.5;p=p||pp;jet(t+i*(.07+r()*.1),pp?'p':r()<.08?'o':['e','c','r'][Math.floor(r()*3)],n>2?45+(W-90)*i/(n-1):borne(x0+i*70*(x0<W/2?1:-1),40,W-40),80+r()*150)}
  if(n==1&&vague>1&&vague%3==0)jet(t+.1,'p',borne(W-x0,45,W-45),100+r()*130);t+=(1.25-Math.min(.45,vague*.045))*v;vague++}
 for(let u=fin;u<dur-.95*v;u+=.115*v)jet(u,r()<.14?'o':['e','c','r'][Math.floor(r()*3)],35+r()*(W-70),70+r()*190);
 O.sort((a,b)=>a.t-b.t);
 const ou=o=>{const q=J.t-o.t;return[o.x+o.vx*q,H+40-o.vy*q+gr*q*q/2]};
 const coupe=(ax,ay,bx,by)=>{const L=Math.hypot(bx-ax,by-ay);if(L<3||J.t<ko)return;for(let i=num;i<O.length&&O[i].t<J.t;i++){const o=O[i];if(o.z)continue;const[px,py]=ou(o),u=borne(((px-ax)*(bx-ax)+(py-ay)*(by-ay))/(L*L),0,1);if(Math.hypot(ax+(bx-ax)*u-px,ay+(by-ay)*u-py)>o.r)continue;o.z=1;
   if(o.k=='p'){ko=J.t+.7;flash=J.t;combo=0;E.pts(-3);E.dit(px,py-30,'Pas les poules ! −3','#ff8a7a',26);E.eclats(px,py,22,['#fff','#f4ead6','#c9b48c'],230,160);E.secoue(14);E.bip(900,300,.3,'sawtooth',.09);M.push({k:'p',x:px,y:py,vx:o.vx*.5,vy:-260,a:0,va:9,an:0,c:0,h:o.h});return}
   const an=Math.atan2(by-ay,bx-ax),q=J.t-o.t,vy=-o.vy+gr*q,a0=o.va*q;for(const c of[-1,1])M.push({k:o.k,x:px,y:py,vx:o.vx-Math.sin(an)*c*95,vy:vy*.45+Math.cos(an)*c*95-40,a:0,a0,va:c*3.2,an,c});
   E.eclats(px,py,o.k=='o'?20:9,PATE[o.k],210);const g=o.k=='o'?5:1;E.pts(g);if(o.k=='o')E.dit(px,py-26,'+5','#ffe27a',30);
   combo=J.t-dernier<.32?combo+1:1;dernier=J.t;cx=px;cy=py;E.bip(gamme(combo-1)*1.2,gamme(combo-1)*.8,.09,'triangle',.11)}};
 const J={t:0,bas(x,y,id){if(doigt==null)doigt={id,x,y};TR.length=0},haut(id){if(!doigt||doigt.id==id)doigt=null},
  bouge(x,y,id){if(!doigt||doigt.id!=id)return;TR.push({x,y,t:J.t});coupe(doigt.x,doigt.y,x,y);doigt.x=x;doigt.y=y},
  pas(dt){if(combo&&J.t-dernier>.32){if(combo>2){E.pts(combo);E.dit(cx,cy-46,`Combo × ${combo} ! +${combo}`,'#9ff0b0',combo>4?34:28);E.bip(660,1320,.25)}combo=0}
   if(!annonce&&J.t>fin-.5){annonce=true;E.dit(W/2,170,'PLUIE DE FROMAGE !','#ffe27a',32);E.bip(330,990,.5,'square',.06)}
   while(num<O.length&&J.t-O[num].t>2*O[num].vy/gr+.3)num++;while(TR.length&&J.t-TR[0].t>.13)TR.shift();
   for(const m of M){m.vy+=gr*1.2*dt;m.x+=m.vx*dt;m.y+=m.vy*dt;m.a+=m.va*dt}while(M.length&&M[0].y>H+120)M.shift()},
  auto(){const b=O.slice(num).filter(o=>!o.z&&o.t<J.t&&o.k!='p').map(o=>[o,...ou(o)]).filter(a=>a[2]<300);if(!b.length||J.t-(J.q||0)<(J.t>fin?.12:.34))return;J.q=J.t;const[,x,y]=b[0],a=Math.random()*.9-.45,c=Math.cos(a)*70,s=Math.sin(a)*70;doigt={id:-1,x:x-c,y:y-s};TR.length=0;for(let i=0;i<=8;i++)J.bouge(x-c+c*i/4,y-s+s*i/4,-1);doigt=null},
  dessine(x,V){fond(x,V,J.t>fin?['#4a1a5a','#c04a6a','#ffb45a']:['#14102e','#3a2468','#b0486a']);etoiles(x,V,0,0);lune(x,W/2,205,112);x.fillStyle='#160c28';x.beginPath();x.moveTo(V.x0,V.y1);x.lineTo(V.x0,H-60);x.quadraticCurveTo(90,H-112,180,H-66);x.quadraticCurveTo(270,H-30,V.x1,H-92);x.lineTo(V.x1,V.y1);x.fill();
   /* portique et perchoir, en ombre */x.fillRect(38,H-178,9,110);x.fillRect(104,H-178,9,110);x.fillRect(24,H-186,103,11);x.fillRect(32,H-160,87,7);
   for(let i=num;i<O.length&&O[i].t<J.t;i++){const o=O[i];if(o.z)continue;const[X,Y]=ou(o),q=J.t-o.t;if(o.k=='p'){o.h=o.h||['rousse','savante','disco','voyante'][i%4];x.fillStyle='#ff5a4a55';x.beginPath();x.arc(X,Y,33,0,PI2);x.fill();pose(x,poule(o.h),X,Y-2,56,64,Math.sin(q*6)*.3)}else pose(x,FROM[o.k](),X,Y,o.r*2.15,o.r*2.15,o.va*q)}
   for(const m of M){if(m.k=='p'){pose(x,poule(m.h||'rousse'),m.x,m.y,56,64,m.a);continue}x.save();x.translate(m.x,m.y);x.rotate(m.an+m.a);x.beginPath();x.rect(-50,m.c>0?0:-50,100,50);x.clip();x.rotate(-m.an+m.a0);const i=FROM[m.k](),z=62;if(i.complete&&i.naturalWidth)x.drawImage(i,-z/2,-z/2,z,z);x.restore();x.save();x.translate(m.x,m.y);x.rotate(m.an+m.a);x.strokeStyle=PATE[m.k][1];x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(-22,0);x.lineTo(22,0);x.stroke();x.restore()}
   if(TR.length>1){x.lineCap='round';for(let i=1;i<TR.length;i++){const u=i/TR.length;for(const[c,z]of[[J.t<ko?'#ff6a5a88':'#7fe3e888',16],['#fff',7]]){x.strokeStyle=c;x.lineWidth=z*u;x.beginPath();x.moveTo(TR[i-1].x,TR[i-1].y);x.lineTo(TR[i].x,TR[i].y);x.stroke()}}}
   if(J.t-flash<.25&&!E.sobre){x.fillStyle=`rgba(255,80,60,${.45*(1-(J.t-flash)/.25)})`;x.fillRect(V.x0,V.y0,V.x1-V.x0,V.y1-V.y0)}}};
 return J};

const faire=f=>(el,r,dur,api,court)=>lance(el,f,r,dur,api,court);
Object.assign(MINI,{
 jet:{n:'Jetpoule',leg:1,t:'Maintiens pour voler, relâche pour descendre. Suis le fromage, évite les cailloux, et attrape le piment pour passer en turbo.',u:'pts',dur:30,cd:11,f:jetpoule,run:faire(jetpoule)},
 tour:{n:'La tour infernale',leg:1,t:'Touche pour lâcher l\'étage pile au-dessus du précédent. Ce qui dépasse est perdu. Enchaîne les « Parfait » et monte jusqu\'à la Lune.',u:'pts',dur:30,cd:11,f:tour,run:faire(tour)},
 lame:{n:'Fromage ninja',leg:1,t:'Tranche les fromages du bout du doigt. Trois d\'un seul geste font un combo. Surtout, ne touche pas les poules !',u:'pts',dur:30,cd:11,f:lame,run:faire(lame)}});
window.lanceTest=lance; // pour outils/legendes.py
/* Aperçu animé : le jeu se joue tout seul, sans son, tant que l'élément est à l'écran */
window.apercu=(el,k)=>{const M=MINI[k];let t0,s=1+Math.floor(Math.random()*1e6),L=null;const go=()=>{let f=null;lance(el,M.f,graine(s++),M.dur,{pts(){},boucle(g){f=g},apres(){},fin(){}},0,true);L=f;t0=null};go();
 const pas=n=>{if(!el.isConnected)return;const q=el.getBoundingClientRect();if(t0==null)t0=n;if(!document.hidden&&q.bottom>0&&q.top<innerHeight){L((n-t0)/1000)}if((n-t0)/1000>M.dur-1)go();requestAnimationFrame(pas)};requestAnimationFrame(pas)};
}
