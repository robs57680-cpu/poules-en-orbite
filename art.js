/* Dessins de Poules en orbite : poules, fusées, décors, icônes et objets à débloquer */
const HC={rousse:['#c8652b','#8f3f17'],savante:['#f4ead6','#c9b48c'],ninja:['#3b3440','#1e1a22'],disco:['#d6458b','#8d1f58'],doree:['#f5b921','#b97c09'],voyante:['#7d5bb5','#4c3280'],banquiere:['#3f8f6a','#205a40'],poussin:['#ffd84a','#e0a51a'],coq:['#a8331d','#1f6b5c']};
function hen(k,x,y,s,flip,d,hat){const c=HC[k]||HC.rousse;let a='';
 if(k=='voyante')a='<path d="M-1-36Q8-43 19-35L18-31Q8-36-1-31Z" fill="#f5b921"/><circle cx="9" cy="-36.5" r="2.4" fill="#7fe3e8"/>';
 if(k=='banquiere')a='<circle cx="11" cy="-33" r="4.6" fill="none" stroke="#f5b921" stroke-width="1.6"/><path d="M14-30q3 6-1 11" stroke="#f5b921" fill="none"/><path d="M4-20h9l-3 4 3 4H4l3-4z" fill="#1d1730"/>';
 if(k=='savante')a='<g fill="none" stroke="#2a1a18" stroke-width="1.6"><circle cx="10" cy="-33" r="4"/><path d="M6-33L0-34"/></g>';
 if(k=='ninja')a='<path d="M-1-37L18-36L17-30L-1-30Z" fill="#c93a1e"/><path d="M-1-34L-10-38L-8-31Z" fill="#c93a1e"/><circle cx="11" cy="-33" r="1.8" fill="#fff"/>';
 if(k=='disco')a='<path d="M4-36h14v5q-3 3-6 0h-2q-3 3-6 0z" fill="#1d1730"/><path d="M6-35l4 3" stroke="#7fe3e8" stroke-width="1.5"/>';
 if(k=='doree')a='<path d="M0-41l-1-10 5 5 4-7 4 7 5-5-1 10z" fill="#fff0a8" stroke="#b97c09"/>';
 const crest=k=='poussin'||k=='doree'?'':`<path d="M1-39q-1-7 4-5 1-6 5-2 5-3 4 5z" fill="#d8321f"/>`;
 const tail=k=='coq'?'<path d="M-15-18q-16-6-12-28 5 6 7 10 0-9 6-14 0 14 4 26z" fill="#1f6b5c"/><path d="M-15-16q-14 0-17-14 9 3 17 8z" fill="#e8a22b"/>':k=='poussin'?'':`<path d="M-13-18q-13-4-12-18 6 3 8 7 1-6 5-7 0 9 4 14z" fill="${c[1]}"/>`;
 return `<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})"><ellipse rx="17" ry="3" fill="#0003"/><g class="hen" style="animation-delay:-${(d||0)*.37}s"><path d="M-3-4V0h5M4-4V0h5" stroke="#d98a1c" stroke-width="2.2" fill="none"/>${tail}<path d="M-17-16C-15-26-5-24 1-27C0-41 17-43 18-32C18-24 17-3-1-3C-12-3-18-8-17-16Z" fill="${c[0]}"/><path d="M-17-16C-12-6 6-4 16-19C14-8 8-3-1-3C-12-3-18-8-17-16Z" fill="${c[1]}" opacity=".55"/><path d="M-9-17q9-5 14 0q-3 8-9 7q-5-1-5-7z" fill="${c[1]}"/>${crest}<path d="M17-34l8 3-8 3z" fill="#f0a020"/>${k=='poussin'?'':'<path d="M16-27q4 5 0 6-3-1-1-6z" fill="#d8321f"/>'}<circle cx="11" cy="-33" r="1.9" fill="#1a1010"/>${a}${HATS[hat]?HATS[hat].d:''}</g></g>`}
function rocket(p,col,x,y,s,cls){const g=i=>i<p.parts;const k=SKINS[p.sk]||SKINS.c0,cor=k.b||'#f3ead8';if(k.a)col=k.a;const f=(i,on)=>g(i)?`fill="${on}"`:'fill="#ffffff14" stroke="#fff" stroke-width="1.4" stroke-dasharray="4 4"';
 const sh=(i,d)=>g(i)?`<path d="${d}" fill="#0003"/>`:'';
 return `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls||''}">
 ${cls?'<path d="M-13 0Q-18 26 0 58Q18 26 13 0Z" fill="#ff8a1e"/><path d="M-7 0Q-8 18 0 34Q8 18 7 0Z" fill="#ffe680"/>':''}
 <path d="M-20-66Q-46-44-42-8L-20-26ZM20-66Q46-44 42-8L20-26Z" ${f(2,col)}/>
 <path d="M-14-20H14L20 0H-20Z" ${f(0,'#5d5662')}/>${sh(0,'M4-20H14L20 0H7Z')}
 <path d="M-22-74H22V-20H-22Z" ${f(1,cor)}/>${sh(1,'M8-74H22V-20H8Z')}${g(1)?(k.m||`<path d="M-22-52H22V-42H-22Z" fill="${col}"/>`):''}
 <path d="M-22-74Q-22-104-15-114H15Q22-104 22-74Z" ${f(3,k.b||'#e9dcc0')}/>${sh(3,'M7-114H15Q22-104 22-74H10Z')}${g(3)?'<circle cy="-93" r="10" fill="#2a1a18"/><circle cy="-93" r="7.5" fill="#8fd8e0"/><path d="M-5-95q3-4 7-3" stroke="#fff" stroke-width="2" fill="none"/>':''}
 <path d="M-15-114Q-10-138 0-148Q10-138 15-114Z" ${f(4,col)}/>${g(4)?'<path d="M0-148V-160M-5-163h10l4-5H-9z" stroke="#f5b921" stroke-width="2" fill="#f5b921"/>':''}
 ${p.dent?'<g transform="rotate(-24 0 -50)"><rect x="-17" y="-56" width="34" height="11" rx="5" fill="#f2b48c" stroke="#a5633b"/><path d="M-3-53v5M3-53v5" stroke="#a5633b"/></g>':''}</g></g>`}
const MOON='<g><circle cx="205" cy="78" r="46" fill="#ffdf8a"/><path d="M230 39a46 46 0 1 1-62 66a50 50 0 0 0 62-66z" fill="#e9b64e"/><g fill="#d79a32"><ellipse cx="190" cy="62" rx="9" ry="7"/><ellipse cx="217" cy="84" rx="12" ry="9"/><circle cx="186" cy="95" r="6"/><circle cx="214" cy="53" r="4"/></g><g fill="#b87c1f"><path d="M182 59a9 7 0 0 1 15-2 12 9 0 0 0-15 2z"/><path d="M206 80a12 9 0 0 1 20-3 16 11 0 0 0-20 3z"/></g></g>';
const STARS=Array.from({length:34},(_,i)=>`<circle cx="${(i*73)%400}" cy="${(i*47)%170}" r="${i%4?1:1.9}"/>`).join('');
const DOG='<g transform="translate(252 340)"><ellipse rx="24" ry="4" fill="#0003"/><path d="M-20-22Q-10-28 6-24L8-38L12-32H24Q30-24 20-21L16-18V0H10V-10H-12V0H-18Z" fill="#8a5a34"/><path d="M8-38Q2-32 6-22L12-28Z" fill="#5a3420"/><circle cx="17" cy="-28" r="1.6"/><path d="M-20-22Q-30-28-28-36" stroke="#8a5a34" stroke-width="4" fill="none"/></g>';

/* ---------- Objets à débloquer : l = niveau requis ---------- */
const HATS={
 h0:{n:'Tête nue',l:1,d:''},
 paille:{n:'Chapeau de paille',l:2,d:'<ellipse cx="8" cy="-38" rx="14" ry="3.4" fill="#e8c062"/><path d="M0-39Q1-48 8-48T16-39Z" fill="#f2d587"/><path d="M0-40H16V-38H0Z" fill="#c93a1e"/>'},
 fete:{n:'Chapeau de fête',l:4,d:'<path d="M0-37L9-55L16-38Z" fill="#1c63b0"/><path d="M4-45L12-47M2-41L15-42" stroke="#ffdf8a" stroke-width="2"/><circle cx="9" cy="-55" r="3" fill="#ff8a1e"/>'},
 beret:{n:'Béret',l:6,d:'<path d="M-4-39Q0-47 10-46T19-38Q8-41-4-39Z" fill="#2a2330"/><path d="M8-46V-50" stroke="#2a2330" stroke-width="2"/>'},
 haut:{n:'Haut-de-forme',l:9,d:'<path d="M-4-38H20V-36H-4Z" fill="#1d1730"/><path d="M1-38V-54H15V-38Z" fill="#2a2330"/><path d="M1-42H15V-39H1Z" fill="#c93a1e"/>'},
 viking:{n:'Casque viking',l:12,d:'<path d="M-1-38Q0-49 8-49T17-38Z" fill="#a49ba6"/><path d="M0-42Q-9-43-8-53Q-3-47 2-46ZM16-42Q25-43 24-53Q19-47 14-46Z" fill="#fff4dc"/><path d="M-1-40H17V-37H-1Z" fill="#c98512"/>'},
 sombrero:{n:'Sombrero',l:15,d:'<path d="M-14-41Q8-31 30-41Q26-34 8-34T-14-41Z" fill="#d98a1c"/><path d="M1-38Q2-51 8-51T15-38Z" fill="#f0a93a"/><path d="M1-41H15V-38H1Z" fill="#2c7a3a"/>'},
 cosmo:{n:'Bulle de cosmonaute',l:18,d:'<circle cx="9" cy="-34" r="17" fill="#bfeef222" stroke="#e8fbff" stroke-width="2.4"/><path d="M-2-42Q2-48 9-48" stroke="#fff" stroke-width="2.4" fill="none"/>'},
 sorcier:{n:'Chapeau de sorcier',l:21,d:'<ellipse cx="8" cy="-38" rx="15" ry="3" fill="#33205c"/><path d="M-1-39Q6-50 3-60Q14-52 16-39Z" fill="#4c3280"/><path d="M6-46l1.5 3 3 .4-2.200 2" fill="#ffdf8a"/>'},
 aureole:{n:'Auréole',l:25,d:'<ellipse cx="8" cy="-48" rx="10" ry="3.4" fill="none" stroke="#ffe680" stroke-width="3"/>'}};
const SKINS={
 c0:{n:'Couleur d\'équipe',l:1},
 menthe:{n:'Menthe à l\'eau',l:3,a:'#2c8f7a',b:'#d9f5e6'},
 pasteque:{n:'Pastèque',l:5,a:'#2c7a3a',b:'#e84f5a',m:'<g fill="#2a1a18"><circle cx="-12" cy="-62" r="2"/><circle cx="0" cy="-54" r="2"/><circle cx="12" cy="-62" r="2"/><circle cx="-10" cy="-40" r="2"/><circle cx="4" cy="-34" r="2"/><circle cx="13" cy="-44" r="2"/></g>'},
 vache:{n:'Vache laitière',l:8,a:'#e58aa0',b:'#ffffff',m:'<g fill="#2a2330"><path d="M-22-70Q-10-72-12-60T-22-54Z"/><path d="M4-50Q16-54 14-42T2-38Q-4-46 4-50Z"/><path d="M-14-34Q-4-36-6-26T-16-24Z"/></g>'},
 fromage:{n:'Emmental',l:11,a:'#d79a32',b:'#ffd76a',m:'<g fill="#d79a32"><circle cx="-11" cy="-61" r="5"/><circle cx="8" cy="-50" r="6"/><circle cx="-8" cy="-36" r="4"/><circle cx="13" cy="-31" r="3"/></g>'},
 zebre:{n:'Zèbre pressé',l:14,a:'#2a2330',b:'#fff4dc',m:'<path d="M-22-68L-2-62L-22-58ZM22-60L2-54L22-49ZM-22-48L0-42L-22-37ZM22-38L0-32L22-27Z" fill="#2a2330"/>'},
 disco:{n:'Boule disco',l:17,a:'#d6458b',b:'#b9c4d8',m:'<path d="M-22-65H22M-22-55H22M-22-45H22M-22-35H22M-11-74V-20M0-74V-20M11-74V-20" stroke="#fff" stroke-width="1.6"/><path d="M-10-64h9v8h-9zM1-44h9v8H1z" fill="#ff9ccb"/>'},
 lave:{n:'Lave en fusion',l:20,a:'#ff6a1a',b:'#3a2026',m:'<path d="M-22-60L-10-52L-4-62L6-48L14-56L22-46M-18-30L-6-40L4-28L20-36" stroke="#ff8a1e" stroke-width="3" fill="none"/>'},
 or:{n:'Or massif',l:24,a:'#c98512',b:'#ffd84a',m:'<path d="M-16-70L-6-70L-18-26L-20-40Z" fill="#fff6c8"/>'}};
const DECORS={
 crepuscule:{n:'Crépuscule',l:1,s:['#0f5560','#3f8f8d','#f2a27c'],g:['#2c6a5a','#3f7d3a','#569243']},
 plage:{n:'Plage du Cocotier',l:3,s:['#2a9fc9','#7fd0dc','#ffe9b8'],g:['#1f86a8','#e8c57a','#f6dc9b'],x:'<path d="M338 262Q346 220 336 190" stroke="#8a5a34" stroke-width="7" fill="none"/><path d="M336 192Q310 176 296 196Q318 188 336 192Q330 168 306 166Q326 172 336 192Q352 166 376 176Q354 178 336 192Q364 188 372 208Q354 196 336 192Z" fill="#2c7a3a"/><circle cx="332" cy="196" r="4" fill="#5a3420"/>'},
 automne:{n:'Forêt d\'automne',l:5,s:['#7a3b3b','#d9793f','#ffd28a'],g:['#8a4a2a','#a8652b','#c98a3a'],x:'<g fill="#5a3420"><path d="M20 268h6v-30h-6zM372 262h6v-34h-6zM206 254h5v-22h-5z"/></g><circle cx="23" cy="222" r="22" fill="#c93a1e"/><circle cx="375" cy="212" r="25" fill="#e8892b"/><circle cx="208" cy="220" r="17" fill="#e0a51a"/>'},
 banquise:{n:'Banquise à aurore',l:7,s:['#0b2440','#1d5a78','#9fd8e0'],g:['#7fb6cc','#cfe8f0','#f4fbff'],x:'<path d="M-40 120Q60 60 160 110T420 80V120Q300 150 200 140T-40 170Z" fill="#5be0a8" opacity=".35"/><path d="M-40 150Q90 100 200 150T420 120V145Q300 180 200 172T-40 185Z" fill="#8f7be8" opacity=".3"/>'},
 mars:{n:'Potager martien',l:10,s:['#4a1f2a','#a8503a','#f0b07a'],g:['#8a3a2a','#b5512f','#cf6e3f'],x:'<circle cx="70" cy="60" r="11" fill="#e8c9a8"/><circle cx="110" cy="96" r="6" fill="#d8a888"/><g fill="#7a2f20"><ellipse cx="150" cy="288" rx="24" ry="6"/><ellipse cx="250" cy="338" rx="30" ry="7"/></g>'},
 bonbon:{n:'Pays des bonbons',l:13,s:['#e86aa0','#ffb0cc','#fff0c8'],g:['#a86ad0','#7fd8c0','#b8f0d0'],x:'<g><path d="M22 272V214M372 268V204" stroke="#fff" stroke-width="6"/><circle cx="22" cy="208" r="20" fill="#e8353f"/><path d="M22 208m-12 0a12 12 0 1 1 12 12a7 7 0 1 1 6-9" stroke="#fff" stroke-width="4" fill="none"/><circle cx="372" cy="200" r="23" fill="#f5b921"/><path d="M372 200m-14 0a14 14 0 1 1 14 14a8 8 0 1 1 7-10" stroke="#fff" stroke-width="4" fill="none"/></g>'},
 volcan:{n:'Volcan de campagne',l:16,s:['#1d1218','#6a2320','#f0662a'],g:['#2f1c20','#4a2a26','#5e3a2c'],x:'<path d="M130 262L188 160H222L286 262Z" fill="#3a2024"/><path d="M188 160H222L214 178L206 170L198 184Z" fill="#ff8a1e"/><path d="M200 156Q188 130 204 112Q222 130 212 156Z" fill="#ffb03a"/><path d="M204 178Q200 214 214 262H200Q192 210 204 178Z" fill="#ff6a1a"/>'},
 neon:{n:'Ville néon',l:19,s:['#0d0b1e','#2b1a55','#d6458b'],g:['#1a1436','#2a2050','#3a2c68'],x:'<g fill="#120d28"><path d="M-40 266V180H10V150H44V200H70V170H112V266Z"/><path d="M196 266V186H226V140H262V206H290V164H330V190H420V266Z"/></g><g fill="#7fe3e8"><path d="M16 162h6v8h-6zM30 178h6v8h-6zM84 184h6v8h-6zM232 154h6v8h-6zM248 176h6v8h-6zM300 178h6v8h-6zM350 206h6v8h-6z"/></g><g fill="#ffdf8a"><path d="M16 190h6v8h-6zM96 204h6v8h-6zM206 200h6v8h-6zM312 200h6v8h-6zM376 214h6v8h-6z"/></g>'},
 abysses:{n:'Fond des mers',l:22,s:['#062a4a','#0d5a80','#38b0b8'],g:['#0a4560','#c9a86a','#e0c48a'],x:'<g stroke="#e84f5a" stroke-width="7" fill="none" stroke-linecap="round"><path d="M24 280V230M24 256L8 238M24 250L42 230"/><path d="M372 276V218M372 250L354 232M372 240L388 222"/></g><g fill="none" stroke="#fff" opacity=".6"><circle cx="60" cy="150" r="6"/><circle cx="74" cy="120" r="4"/><circle cx="330" cy="140" r="5"/><circle cx="250" cy="190" r="4"/></g><path d="M110 130q14-12 30 0l10-8v16l-10-8q-16 12-30 0z" fill="#f5b921"/>'},
 galaxie:{n:'Bord de la galaxie',l:26,s:['#05030f','#2a1250','#7a3fb0'],g:['#2a1a4a','#43307a','#6a50a8'],x:'<g transform="rotate(-18 90 120)"><ellipse cx="90" cy="120" rx="80" ry="20" fill="#d88ae8" opacity=".4"/><ellipse cx="90" cy="120" rx="46" ry="11" fill="#ffe9ff" opacity=".7"/></g><circle cx="350" cy="70" r="18" fill="#ff8a6a"/><ellipse cx="350" cy="70" rx="32" ry="6" fill="none" stroke="#ffd9a0" stroke-width="4"/>'}};
const TOITS={
 t0:{n:'Couleur d\'équipe',l:1},rose:{n:'Rose bonbon',l:2,c:['#e86aa0','#a83a6c']},vert:{n:'Vert prairie',l:4,c:['#4f9a3a','#2f6322']},violet:{n:'Violet',l:7,c:['#7d5bb5','#4c3280']},noir:{n:'Noir ninja',l:10,c:['#3b3440','#1e1a22']},turquoise:{n:'Turquoise',l:13,c:['#2fb0ac','#1a706e']},dore:{n:'Doré',l:18,c:['#f5b921','#b97c09']},blanc:{n:'Marbre blanc',l:23,c:['#f4f1ec','#bdb4ac']}};
const COS={d:{n:'Décor',m:DECORS,z:'crepuscule'},r:{n:'Toit du poulailler',m:TOITS,z:'t0'},h:{n:'Chapeau des poules',m:HATS,z:'h0'},f:{n:'Fusée',m:SKINS,z:'c0'}};
const eqOf=(eq,k)=>eq&&Object.hasOwn(COS[k].m,eq[k])?eq[k]:COS[k].z;

const SPOTS=[[142,318],[196,332],[92,340],[236,308],[170,350],[120,300],[222,346],[182,304]];
const EQUIPES=[['#d8432a','#8d2411'],['#2f7fd6','#174b87'],['#3f9a4c','#22602c'],['#8a63c9','#553690'],['#e8892b','#9c5210'],['#d6458b','#8d1f58']];
/* Décor complet. p : joueur (hens, parts, dent, dog, eq), i : couleur d'équipe */
function sceneSVG(p,i,fly){const D=DECORS[eqOf(p.eq,'d')],T=TOITS[eqOf(p.eq,'r')].c||EQUIPES[i]||EQUIPES[0],team=(EQUIPES[i]||EQUIPES[0])[0],hat=eqOf(p.eq,'h'),id='g'+eqOf(p.eq,'d');
 return `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${D.s[0]}"/><stop offset=".55" stop-color="${D.s[1]}"/><stop offset="1" stop-color="${D.s[2]}"/></linearGradient></defs>
 <rect x="-300" y="-500" width="1000" height="501" fill="${D.s[0]}"/><rect x="-300" width="1000" height="270" fill="url(#${id})"/><g fill="#fff6d8">${STARS}</g>${MOON}
 <path d="M-300 262Q-60 205 70 236T300 214T700 250V400H-300Z" fill="${D.g[0]}"/>${D.x||''}<path d="M-300 290Q20 236 180 268T700 262V400H-300Z" fill="${D.g[1]}"/><path d="M-300 330Q90 288 240 322T700 310V400H-300Z" fill="${D.g[2]}"/>
 <g transform="translate(92 292)"><path d="M-36 0V18M36 0V18" stroke="#5a3420" stroke-width="7"/><path d="M-46-46H46V4H-46Z" fill="#c98a4b"/><path d="M14-46H46V4H14Z" fill="#0002"/><path d="M-46-32H46M-46-18H46M-46-4H46" stroke="#9c6430" stroke-width="2"/><path d="M-58-44L0-88L58-44Z" fill="${T[0]}"/><path d="M0-88L58-44H18Z" fill="${T[1]}"/><path d="M-13 4V-20a13 13 0 0 1 26 0V4z" fill="#3a2016"/><path d="M-10 4L-24 24H4L12 4z" fill="#a56a35"/><circle cy="-60" r="7" fill="#ffdf8a"/></g>
 <ellipse cx="312" cy="318" rx="52" ry="11" fill="#6d6670"/><ellipse cx="312" cy="314" rx="52" ry="11" fill="#a49ba6"/>
 ${rocket({parts:p.parts,dent:p.dent,sk:eqOf(p.eq,'f')},team,312,310,1.15,fly?'fly':'')}
 ${p.hens.slice(0,8).map((h,k)=>({h,k,q:SPOTS[k]})).sort((a,b)=>a.q[1]-b.q[1]).map(({h,k,q})=>hen(h,q[0],q[1],1,k%2,k,hat)).join('')}
 ${p.dog?DOG:''}`}
const box=(s,v)=>`<svg viewBox="${v||'0 0 48 48'}" aria-hidden="true">${s}</svg>`;
const henI=k=>box(hen(k,24,45,k=='poussin'?.8:.95),'-3 -5 54 54');
const IC={
 coupe:'<path d="M14 6H34V20Q34 30 24 30T14 20Z" fill="#f5b921"/><path d="M24 6H34V20Q34 30 24 30Z" fill="#c98512"/><path d="M14 10H6Q6 22 15 23M34 10H42Q42 22 33 23" stroke="#c98512" stroke-width="3" fill="none"/><path d="M21 30H27V37H33V42H15V37H21Z" fill="#c98512"/>',
 tel:'<rect x="4" y="8" width="17" height="32" rx="4" fill="#c93a1e"/><rect x="27" y="8" width="17" height="32" rx="4" fill="#1c63b0"/><path d="M7 13H18V33H7ZM30 13H41V33H30Z" fill="#fff4dc"/><path d="M20 24H28" stroke="#2a1a18" stroke-width="3" stroke-dasharray="2 2"/>',
 un:'<rect x="13" y="4" width="22" height="40" rx="5" fill="#2a1a18"/><path d="M16 10H32V24H16Z" fill="#c93a1e"/><path d="M16 24H32V37H16Z" fill="#1c63b0"/>',
 stade:'<path d="M4 30Q4 18 24 18T44 30V38H4Z" fill="#c93a1e"/><path d="M10 32Q10 24 24 24T38 32V38H10Z" fill="#569243"/><path d="M24 4V18M24 5L38 9L24 13Z" stroke="#2a1a18" stroke-width="2" fill="#f5b921"/>',
 style:'<path d="M30 5L43 18L24 37L11 24Z" fill="#f5b921"/><path d="M11 24L24 37Q14 48 5 43Q9 40 7 34Q6 28 11 24Z" fill="#1c63b0"/><path d="M36 11L43 18L24 37L18 31Z" fill="#c98512"/>',
 mission:'<path d="M9 5H39V43H9Z" fill="#fff"/><path d="M9 5H39V13H9Z" fill="#c93a1e"/><path d="M14 20l3 3 5-6M14 32l3 3 5-6" stroke="#2c7a3a" stroke-width="3" fill="none"/><path d="M26 21H35M26 33H35" stroke="#2a1a18" stroke-width="3"/>',
 cadenas:'<path d="M15 22V15a9 9 0 0 1 18 0V22" stroke="#7d7684" stroke-width="5" fill="none"/><rect x="9" y="21" width="30" height="22" rx="5" fill="#7d7684"/><circle cx="24" cy="31" r="4" fill="#fff4dc"/>',
 renard:'<path d="M6 6L16 16H32L42 6L41 26L24 44L7 26Z" fill="#e0702a"/><path d="M7 26L20 28L24 44ZM41 26L28 28L24 44Z" fill="#fff"/><circle cx="17" cy="24" r="2.4"/><circle cx="31" cy="24" r="2.4"/><circle cx="24" cy="42" r="3"/>',
 pie:'<path d="M4 38L20 24Q20 10 32 10Q38 10 40 16L47 19L39 21Q38 36 22 36Z" fill="#1d1a26"/><path d="M22 34Q36 32 36 22Q26 22 22 34Z" fill="#fff"/><path d="M4 38L20 24L22 30Z" fill="#2a6b8a"/><circle cx="34" cy="16" r="2" fill="#fff"/><circle cx="44" cy="28" r="4" fill="#f5b921"/>',
 dindon:'<path d="M24 30L4 26Q4 8 24 6Q44 8 44 26Z" fill="#8a4a24"/><path d="M24 30L10 14M24 30L24 8M24 30L38 14" stroke="#e8b05a" stroke-width="3"/><ellipse cx="24" cy="33" rx="11" ry="12" fill="#5a2c16"/><circle cx="24" cy="21" r="7" fill="#7fb0c8"/><path d="M15 21a9 9 0 0 1 18 0" stroke="#1d1a26" stroke-width="3" fill="none"/><rect x="12" y="19" width="5" height="8" rx="2" fill="#c93a1e"/><rect x="31" y="19" width="5" height="8" rx="2" fill="#c93a1e"/><path d="M22 23h5l-3 4z" fill="#f0a020"/>',
 envers:'<path d="M10 30A15 15 0 0 1 36 15" stroke="#1c63b0" stroke-width="6" fill="none"/><path d="M30 20L44 20L40 6Z" fill="#1c63b0"/><path d="M38 20A15 15 0 0 1 12 35" stroke="#c93a1e" stroke-width="6" fill="none"/><path d="M18 30L4 30L8 44Z" fill="#c93a1e"/>',
 coq:hen('coq',26,45,.95),
 blaireau:'<path d="M8 16Q4 6 12 7Q16 9 16 13M40 16Q44 6 36 7Q32 9 32 13" fill="#2a2330"/><path d="M24 8Q42 10 40 26Q36 42 24 45Q12 42 8 26Q6 10 24 8Z" fill="#f3ead8"/><path d="M13 12Q20 14 19 26L15 36Q8 28 9 20ZM35 12Q28 14 29 26L33 36Q40 28 39 20Z" fill="#2a2330"/><circle cx="16" cy="24" r="2.2" fill="#fff"/><circle cx="32" cy="24" r="2.2" fill="#fff"/><ellipse cx="24" cy="39" rx="5" ry="3.6" fill="#2a1a18"/>',
 cle:'<path d="M30 6A11 11 0 0 0 20 21L6 35Q4 40 8 42Q12 45 15 42L29 28A11 11 0 0 0 43 17L36 22L28 20L26 12Z" fill="#7d7684"/><path d="M15 42L29 28L26 25L10 42Q13 44 15 42Z" fill="#4e4856"/>',
 bec:'<path d="M6 14Q26 4 44 24L6 24Z" fill="#f5b021"/><path d="M8 27H40Q28 40 8 36Z" fill="#cf7f10"/><circle cx="16" cy="17" r="2.5"/>',
 swap:'<circle cx="24" cy="24" r="15" fill="#f5c9a0"/><path d="M8 24Q6 6 24 5Q42 6 40 24Q34 14 24 15Q14 14 8 24Z" fill="#b9a8d8"/><circle cx="24" cy="6" r="6" fill="#b9a8d8"/><circle cx="18" cy="25" r="5" fill="#fff" stroke="#2a1a18" stroke-width="1.6"/><circle cx="30" cy="25" r="5" fill="#fff" stroke="#2a1a18" stroke-width="1.6"/><circle cx="18" cy="25" r="1.6"/><circle cx="30" cy="25" r="1.6"/><path d="M18 33q6 5 12 0" stroke="#c93a1e" stroke-width="2.5" fill="none"/>',
 cafe:'<path d="M8 20H34V32Q34 42 21 42T8 32Z" fill="#fff" stroke="#2a1a18" stroke-width="2"/><path d="M34 23h4q5 0 4 6t-9 5" stroke="#2a1a18" stroke-width="3" fill="none"/><path d="M10 21H32V25H10Z" fill="#5a2c16"/><path d="M15 15q-3-4 0-8M24 15q-3-4 0-8" stroke="#a5633b" stroke-width="2.5" fill="none"/>',
 chien:'<path d="M12 12Q24 4 36 12L38 30Q34 43 24 43T10 30Z" fill="#a56d3f"/><path d="M12 12Q2 14 6 30Q12 30 14 18ZM36 12Q46 14 42 30Q36 30 34 18Z" fill="#5a3420"/><ellipse cx="24" cy="33" rx="9" ry="7" fill="#f0dcc0"/><ellipse cx="24" cy="29" rx="4" ry="3"/><circle cx="18" cy="21" r="2.3"/><circle cx="30" cy="21" r="2.3"/>',
 loto:'<path d="M4 14H44V21a4 4 0 0 0 0 8V36H4V29a4 4 0 0 0 0-8Z" fill="#c93a1e"/><path d="M14 14V36" stroke="#fff" stroke-dasharray="3 3" stroke-width="2"/><path d="M29 17l2.4 5 5.6.6-4 3.8 1 5.6-5-2.8-5 2.8 1-5.6-4-3.8 5.6-.6z" fill="#ffdf8a"/>',
 grain:'<path d="M24 4Q40 20 34 34Q24 48 14 34Q8 20 24 4Z" fill="#f5b921"/><path d="M24 4Q40 20 34 34Q29 41 24 42Z" fill="#c98512"/>',
 shop:'<path d="M7 20H41V42H7Z" fill="#f3ead8"/><path d="M4 20L9 7H39L44 20Z" fill="#c93a1e"/><path d="M15 20L17 7H24V20ZM33 20L31 7H39L44 20Z" fill="#fff"/><path d="M12 26H24V42H12Z" fill="#5a3420"/><path d="M28 26H37V34H28Z" fill="#8fd8e0"/>',
 fusee:'<path d="M24 3Q36 14 34 34H14Q12 14 24 3Z" fill="#f3ead8"/><path d="M24 3Q30 9 32 17H16Q18 9 24 3Z" fill="#c93a1e"/><path d="M14 24L6 38L15 34ZM34 24L42 38L33 34Z" fill="#c93a1e"/><circle cx="24" cy="23" r="4.5" fill="#1c63b0"/><path d="M18 35H30L24 47Z" fill="#ff8a1e"/>',
 quiz:'<circle cx="24" cy="24" r="20" fill="#1c63b0"/><path d="M17 19q0-8 8-8t8 7q0 5-6 7-3 1-3 5" stroke="#fff" stroke-width="5" fill="none"/><circle cx="24" cy="37" r="3.2" fill="#fff"/>',
 geo:'<circle cx="24" cy="24" r="19" fill="#2f86c4"/><path d="M12 11Q24 8 22 18T12 26Q5 24 6 18ZM28 22Q40 18 42 26Q36 40 30 38Q26 30 28 22Z" fill="#569243"/>',
 hist:'<path d="M5 18L24 6L43 18V21H5Z" fill="#b98a4a"/><path d="M9 21h6v17H9zM21 21h6v17h-6zM33 21h6v17h-6z" fill="#e3c48c"/><path d="M5 38H43V43H5Z" fill="#b98a4a"/>',
 sci:'<path d="M19 5H29V18L41 38Q43 44 36 44H12Q5 44 7 38L19 18Z" fill="#d7eef0"/><path d="M14 27H34L41 38Q43 44 36 44H12Q5 44 7 38Z" fill="#8a3fb0"/><circle cx="20" cy="35" r="3" fill="#fff8"/><circle cx="29" cy="39" r="2" fill="#fff8"/>',
 nat:'<path d="M8 40Q4 10 42 6Q44 40 14 38Z" fill="#569243"/><path d="M6 44Q18 24 34 14" stroke="#2f5c25" stroke-width="3" fill="none"/>',
 spo:'<circle cx="24" cy="24" r="19" fill="#e8772e"/><path d="M5 24H43M24 5V43M11 10Q22 24 11 38M37 10Q26 24 37 38" stroke="#5a2410" stroke-width="2.4" fill="none"/>',
 art:'<path d="M24 6Q44 6 44 22Q44 32 34 30Q28 29 30 35Q31 43 22 42Q4 40 4 24Q5 7 24 6Z" fill="#d9a566"/><circle cx="15" cy="19" r="4" fill="#c93a1e"/><circle cx="26" cy="14" r="4" fill="#1c63b0"/><circle cx="36" cy="20" r="4" fill="#569243"/><circle cx="14" cy="30" r="4" fill="#ffdf4a"/>',
 pop:'<path d="M5 18H43V42H5Z" fill="#2a2330"/><path d="M5 8L42 4L43 13L6 17Z" fill="#2a2330"/><path d="M13 7L20 15M24 6L31 14M35 5L41 12" stroke="#fff" stroke-width="4"/><path d="M20 24L32 30L20 37Z" fill="#ffdf8a"/>',
 mia:'<path d="M6 26H42Q40 42 24 42T6 26Z" fill="#c93a1e"/><path d="M10 26Q12 12 24 14T38 26Z" fill="#ffdf8a"/><path d="M18 9q-3-4 1-7M28 9q-3-4 1-7" stroke="#a5633b" stroke-width="2.4" fill="none"/>'};
const ic=k=>typeof k=='string'&&k.startsWith('h:')?henI(k.slice(2)):box(Object.hasOwn(IC,k)?IC[k]:'');
const SON=on=>box(`<path d="M6 18H16L28 7V41L16 30H6Z" fill="#fff"/>${on?'<path d="M34 16q7 8 0 16M39 10q13 14 0 28" stroke="#fff" stroke-width="3.5" fill="none"/>':'<path d="M34 18L45 30M45 18L34 30" stroke="#fff" stroke-width="4"/>'}`);
const fuseeI=(p,i,h)=>box(rocket({parts:p.parts,dent:p.dent,sk:eqOf(p.eq,'f')},(EQUIPES[i]||EQUIPES[0])[0],50,166,1),'0 0 100 180');
