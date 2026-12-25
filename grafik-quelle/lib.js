let sd=7;const R=()=>{sd|=0;sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const r=(a,b)=>a+R()*(b-a),f=n=>n.toFixed(1),INK='#17110d';let uid=0;
const C={bark:'#a8482b',bark2:'#c8653a',bark3:'#6e2a18',fir:'#374832',fir2:'#859b5d',leaf:'#4f925a',leaf2:'#2f6240',win:'#ffd58a',wood:'#8a5636',wood2:'#6d4028'};
// glatte Kurve durch Punkte
function sm(p,cl=true,j=0){p=p.map(([x,y])=>[x+r(-j,j),y+r(-j,j)]);const n=p.length,at=i=>cl?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];
 let d=`M${f(p[0][0])} ${f(p[0][1])}`;for(let i=0;i<(cl?n:n-1);i++){const a=at(i-1),b=at(i),c=at(i+1),e=at(i+2);
 d+=`C${f(b[0]+(c[0]-a[0])/6)} ${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)} ${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])} ${f(c[1])}`}return d+(cl?'Z':'')}
const po=(p,j=0,cl=true)=>'M'+p.map(([x,y])=>f(x+r(-j,j))+' '+f(y+r(-j,j))).join('L')+(cl?'Z':'');
const P=(d,fill='none',sw=0,st=INK,x='')=>`<path d="${d}" fill="${fill}" ${sw?`stroke="${st}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"`:''} ${x}/>`;
const E=(x,y,a,b,fill,sw=0,x2='')=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" fill="${fill}" ${sw?`stroke="${INK}" stroke-width="${sw}"`:''} ${x2}/>`;
const G=(s,t='',o='')=>`<g transform="${t}" ${o}>${s}</g>`;
const clip=(d,s)=>{const i='k'+uid++;return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${s}</g>`};
const T=(s,x,y,z,fill='#fff6dc',a='middle',sw=0)=>`<text x="${x}" y="${y}" font-family="LG" font-size="${z}" text-anchor="${a}" fill="${fill}" ${sw?`stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke"`:''}>${s}</text>`;
const lin=(id,st)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${st.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const two=(a,b)=>sm(a,false)+sm(b,false).replace('M','L')+'Z';
// Mammutbaum-Stamm (Achse unten/oben mit Breite)
function trunk(x0,w0,y0,x1,w1,y1,sw=5,o={}){ // 0=oben 1=unten
 const L=[],Q=[],n=Math.max(4,Math.round((y1-y0)/60));for(let i=0;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,w=w0+(w1-w0)*t+(o.flare&&t>.9?(t-.9)*w1*3:0),y=y0+(y1-y0)*t,j=w*.03;L.push([x-w/2+r(-j,j),y]);Q.unshift([x+w/2+r(-j,j),y])}
 const d=two(L,Q);let s='';const col=o.c||[C.bark,C.bark2,C.bark3];
 const wm=(w0+w1)/2,N=o.n||Math.round((y1-y0)/wm*2.6);
 for(let i=0;i<N;i++){const t=R(),y=y0+(y1-y0)*t,w=w0+(w1-w0)*t,x=x0+(x1-x0)*t+r(-.45,.45)*w,l=r(.5,1.5)*w*(o.l||1),b=w*r(.03,.09);
  s+=P(sm([[x,y-l/2],[x+b,y-l*.1],[x+b*.4,y+l/2],[x-b,y+l*.15]]),R()<.5?col[1]:col[2],0)}
 for(let i=0;i<N*.6;i++){const t=R(),y=y0+(y1-y0)*t,w=w0+(w1-w0)*t,x=x0+(x1-x0)*t+r(-.42,.42)*w,l=r(.3,1)*w*(o.l||1);s+=P(sm([[x,y-l/2],[x+w*.03,y],[x-w*.02,y+l/2]],false),'none',Math.max(.8,sw*.4))}
 const sh=P(po([[x0+w0*.22,y0],[x0+w0*.7,y0],[x1+w1*.9,y1],[x1+w1*.22,y1]]),'#3a120c',0,'','opacity=".32"');
 return P(d,col[0])+clip(d,s+sh)+(sw?P(d,'none',sw):'')}
// Nadelbüschel
function leaf(cx,cy,a,b,sw=4,c=[C.leaf,C.leaf2,'#7cba6e']){const n=Math.round(9+a/7),p=[];for(let i=0;i<n*2;i++){const q=i/n*Math.PI,k=i%2?.83:r(.98,1.12);p.push([cx+Math.cos(q)*a*k,cy+Math.sin(q)*b*k])}
 const d=sm(p.flatMap((q,i)=>[q]));let s=E(cx-a*.05,cy+b*.62,a*1.05,b*.62,c[1]);for(let i=0;i<7+a/6;i++){const x=cx+r(-.75,.75)*a,y=cy+r(-.75,.35)*b,l=r(.12,.2)*Math.min(a,b)*1.5;s+=P(`M${f(x-l)} ${f(y+l*.5)}Q${f(x)} ${f(y-l*.8)} ${f(x+l)} ${f(y+l*.4)}`,'none',Math.max(1,sw*.6),R()<.6?c[2]:INK)}
 return P(d,c[0])+clip(d,s)+P(d,'none',sw*.72)}
function branch(x0,y0,x1,y1,w,sw=4.5,o={}){const n=5,U=[],D=[],dx=x1-x0;for(let i=0;i<=n;i++){const t=i/n,x=x0+dx*t,y=y0+(y1-y0)*t-Math.sin(t*3.1)*(o.b||6),k=w*(1-.62*t)/2;U.push([x,y-k+r(-1,1)]);D.unshift([x,y+k+r(-1,1)])}
 const d=two(U,D),c=o.c||[C.bark,C.bark2,C.bark3];let s='';for(let i=0;i<7;i++){const t=r(.05,.9),x=x0+dx*t,y=y0+(y1-y0)*t-Math.sin(t*3.1)*(o.b||6)+r(-.3,.3)*w;s+=P(`M${f(x)} ${f(y)}q${f(dx*.05)} -2 ${f(dx*.12)} 0`,'none',i%2?3:2,i%3?c[2]:c[1])}
 return P(d,c[0])+clip(d,s)+P(d,'none',sw)}
// Tanne wie auf der Hüttenvorlage: gezackte Etagen
function fir(x,base,h,w,c,sw=0,tk){const n=7,Lp=[],Rp=[];for(let i=1;i<=n;i++){const y=base-h+h*(i/n)*.94,k=w/2*Math.pow(i/n,.85)*r(.9,1.08);Lp.push([x-k*.42,y-h/n*.42],[x-k,y+h*.02],[x-k*.42,y-h*.012]);Rp.push([x+k*.42,y-h/n*.42],[x+k*r(.92,1.05),y+h*.02],[x+k*.42,y-h*.012])}
 const d=po([[x,base-h],...Lp,[x,base-h*.04],...Rp.reverse()]);return (tk?P(po([[x-w*.05,base-h*.12],[x+w*.05,base-h*.12],[x+w*.06,base],[x-w*.06,base]]),tk,sw):'')+P(d,c,sw)}
const heart=(x,y,s,on=true)=>G(P('M0 9C-14 -1 -10 -11 -4 -10C-1 -10 0 -7 0 -6C0 -7 2 -11 5 -10C11 -10 13 -1 0 9Z',on?'#d8392f':'#7a5a45',2.6)+(on?P('M-6 -5q1 -2 3 -2','none',2,'#ffb3a6'):''),`translate(${x} ${y}) scale(${s})`);
const nut=(x,y,s,gold)=>G((gold?[...Array(8)].map((_,i)=>`<path d="M0 -17V-22" stroke="#ffd64a" stroke-width="3.4" stroke-linecap="round" transform="rotate(${i*45})"/>`).join(''):'')+P('M-10 -2C-10 9 -3 12 0 14C3 12 10 9 10 -2Z',gold?'#ffc62e':'#a9622f',2.8)+P('M-5 3q0 4 2 6','none',2.2,gold?'#fff3b0':'#e0a066')+P('M-12 -1C-12 -10 -5 -11 0 -11C5 -11 12 -10 12 -1C7 2 -7 2 -12 -1Z',gold?'#e08f12':'#6d4028',2.8)+P('M0 -11q0 -4 3 -5','none',3),`translate(${x} ${y}) scale(${s})`);
const helmet=(x,y,s,a=0)=>G(P('M-17 4C-17 -20 17 -20 17 4Z','#f5bf2a',3)+P('M-5 -13C-6 -6 -6 0 -6 3M5 -13C6 -6 6 0 6 3','none',2.4)+P('M-22 4H22Q21 10 14 9H-14Q-21 10 -22 4Z','#e0a114',3),`translate(${x} ${y}) rotate(${a}) scale(${s})`);
const chute=(x,y,s)=>G(P('M-11 -2L0 11L11 -2M-4 -2L0 11L4 -2','none',1.6)+P('M-12 -2C-12 -15 12 -15 12 -2Q8 -5 4 -2Q0 -5 -4 -2Q-8 -5 -12 -2Z','#d8392f',2.4)+P('M-4 -2C-4 -10 -2 -11 0 -11.6C2 -11 4 -10 4 -2Q0 -5 -4 -2Z','#fff0cf',1.6),`translate(${x} ${y}) scale(${s})`);
// Holzschild-Anzeige
function sign(a,b){const d=sm([[24,54],[26,50],[120,47],[260,50],[364,47],[367,52],[368,80],[366,105],[362,109],[250,106],[130,110],[28,107],[23,103],[22,78]]);let s='';for(const y of [66,92])s+=P(sm([[20,y],[120,y+2],[250,y-2],[370,y+1]],false),'none',2,C.wood2);s+=P('M60 97q26 -5 50 0M290 60q26 4 52 0','none',2,C.wood2);
 return P('M80 -5V52M310 -5V52','none',6)+P('M80 -5V52M310 -5V52','none',2.6,'#d9b27a')+P(d,'#b57b48')+clip(d,s+E(195,112,190,10,'#6d4028',0,'opacity=".45"'))+P(d,'none',4.5)+[80,310].map(x=>E(x,55,3,3,INK)).join('')+a+b}
// Biberbilder: Originalzeichnung, skaliert auf Höhe h
const img=(n,w,h)=>`<image href="${IMG[n]}" width="${w}" height="${h}"/>`;
const wrap=(s,defs='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 844" width="390" height="844"><defs>${defs}</defs>${s}</svg>`;
