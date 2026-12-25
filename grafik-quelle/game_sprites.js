const K=.5;
const SF=(o,p)=>G(fall(p,o),`scale(${.29*K}) translate(-405 -600)`),SS=(sp,p,o)=>G(fly(sp,p,o),`scale(${.17*K}) translate(-1060 -900)`);
// Glaskrug, voll mit goldenem Bier und Schaumkrone
const krug='M-15 -17L-13 13Q-13 17 -9 17H9Q13 17 13 13L15 -17Z';
const stein=(c=['#f5a91c','#ffcf4d','#d9820f'])=>G(P('M13 -9C27 -13 28 12 11 10','none',8.5)+P('M13 -9C27 -13 28 12 11 10','none',3.8,'#e3f1f3')
 +P(krug,c[0])+clip(krug,P('M-16 -20H-7L-6 20H-16Z',c[1])+P('M8 -20H17V20H7Z',c[2])+P('M-16 13.5H16V20H-16Z','#e3f1f3')+[[-2,8],[3,1],[-3,-4],[4,-8],[1,5]].map(([x,y])=>E(x,y,1.3,1.3,'#fff3c4')).join(''))
 +P(krug,'none',3.6)+P('M-9.5 -8L-8.5 8','none',2.6,'#fffbe6')
 +P(sm([[-16,-15],[-14,-23],[-7,-25],[0,-29],[8,-25],[14,-23],[16,-15],[12,-11],[8,-5],[4,-11],[-4,-11],[-8,-7],[-12,-11]]),'#fffaf0',3.2));
const glas=n=>{const h=30*n/5;return P('M13 -10h8q7 0 7 10t-7 10h-8','none',8)+P('M13 -10h8q7 0 7 10t-7 10h-8','none',3.4,'#dfeef0')+P('M-15 -18H15L13 18H-13Z','#e9f3f2',0,'','opacity=".85"')+(n?P(`M${-13.4-h*.03} ${17-h}H${13.4+h*.03}L13 17H-13Z`,'#f2ae2e')+P(sm([[-14,17-h],[-9,12-h],[-3,14-h],[3,11-h],[9,13-h],[14,17-h],[9,20-h],[-8,20-h]]),'#fffaf0',2):'')+P('M-15 -18H15L13 18H-13Z','none',3.6)+P('M-8 -10V10','none',2.4,'#fff')};
const pack=()=>G(E(0,0,27,27,'#fff3b0',0,'opacity=".55"')+chute(0,2,1.75));
const vogel=u=>G(P('M24 -2l13 -6l-3 8l4 6z','#3f7fa8',3)+E(0,0,25,18,'#5fa3cc',3.6)+P('M-10 10Q2 18 14 8Q4 4 -8 5Z','#e9f3f2')+(u?P('M-2 -4C4 -30 20 -32 26 -26C24 -12 14 -2 4 0Z','#3f7fa8',3.2):P('M-4 -2C0 20 16 26 24 22C24 10 14 -4 4 -6Z','#3f7fa8',3.2))+P('M-24 -4l-14 5l14 4z','#f0a63a',2.8)+E(-13,-5,2.8,3.4,INK),'scale(.72)');
// Äste: Spitze bei x=0, wachsen nach rechts zum Stamm (300 breit, Trefferhöhe 14)
const ast=(v)=>{sd=40+v;const L=(x,y,k)=>leaf(x,y,24*k,13*k,3.4);const pat=[[[20,-6,.95],[66,-13,.9],[112,-6,.8],[176,-13,.95],[240,-10,.9]],[[18,-3,.8],[92,-13,1],[142,-10,.8],[222,-13,.95]],[[22,-7,1],[60,5,.7],[120,-13,.95],[196,-10,.85],[262,-12,.9]]][v];
 return branch(330,3,6,-1,19,3.6,{b:3})+pat.map(q=>L(...q)).join('')};
const morsch=v=>{sd=60+v;return branch(330,2,8,0,16,3.6,{c:['#cbb596','#e3d3b6','#94795a'],b:3})+P('M12 0l-12 -5M12 1l-10 6','none',3.2)+[70+v*20,150-v*25,225].map(x=>P(`M${x} -9l-4 7l6 4l-4 8`,'none',2.4)).join('')+P(`M${105+v*12} -8l8 -13l3 5`,'#cbb596',3)};
const wast=(v)=>{sd=70+v;const L=(x,y,k)=>leaf(x,y,24*k,13*k,3.4,['#8fb84a','#5f8a2f','#cfe07a']);return branch(330,3,6,-1,17,3.6,{b:4})+[[16,-1,1],[44,-12,.95],[48,9,.85],[86,-9,1],[92,9,.8],[136,-12,1],[146,8,.85],[192,-10,1],[202,9,.8],[250,-11,1]].map(q=>L(...q)).join('')};
const TH=640;
function stamm(){sd=81;const w=92;let q='';const y3=y=>[y-TH,y,y+TH];
 for(let i=0;i<70;i++){const x=r(4,w),y=r(0,TH),l=r(40,130),b=r(2,6),c=R()<.5?C.bark2:C.bark3,p=[[x,-l/2],[x+b,-l*.1],[x+b*.4,l/2],[x-b,l*.15]].map(([a,e])=>[a+r(-.5,.5),e]);for(const Y of y3(y))q+=P(sm(p.map(([a,e])=>[a,e+Y])),c)}
 for(let i=0;i<42;i++){const x=r(6,w),y=r(0,TH),l=r(25,85);for(const Y of y3(y))q+=P(`M${f(x)} ${f(Y-l/2)}q3 ${f(l/2)} -1 ${f(l)}`,'none',2.2)}
 const e=y=>3+1.8*Math.sin(y/TH*6.2832*3)+1.2*Math.sin(y/TH*6.2832*7+1);let d='M100 -8';const pts=[];for(let y=-8;y<=TH+8;y+=8)pts.push(`${f(e(y))} ${y}`);
 return P('M100 -8L'+pts.join('L')+`L100 ${TH+8}Z`,C.bark)+clip('M100 -8L'+pts.join('L')+`L100 ${TH+8}Z`,q+`<rect x="-2" y="-9" width="12" height="${TH+20}" fill="#3a120c" opacity=".3"/>`)+P('M'+pts.join('L'),'none',5)}
function fern(n){sd=90+n;const H=n?720:560;let s='';const A=n?['#a3bf94','#92b384']:['#c3d9bd','#b7d1ae'];const xs=n?[48,150,236,338]:[14,70,122,186,248,300,360];
 for(const x of xs){const w=n?r(22,27):r(12,19);s+=`<rect x="${f(x-w/2)}" y="-4" width="${f(w)}" height="${H+8}" fill="${A[0]}"/>`;for(let k=0;k<(n?3:4);k++){const y=r(0,H),q=R()<.5?-1:1,a=n?22:r(12,20),b=n?10:r(6,9);for(const Y of [y-H,y,y+H])s+=(n?P(`M${x} ${f(Y+3)}h${q*36}`,'none',6,A[0]):'')+E(x+q*(n?36:19),Y,a,b,A[1])}}return s}
function boden(){sd=97;let s='';for(let i=0;i<10;i++)s+=fir(i*43,232,r(130,215),66,'#7f9f6c');for(let i=0;i<9;i++)s+=fir(i*49+12,236,r(90,150),70,'#5d7d50');return s}
// u: 0/1 = Laufbilder mit Krug, 2/3 = steht am Tresen und bestellt
function wanderer(u){const best=u>1,auf=u===3;const sk='#efb48c',sh='#e8dfc4',h='#7b6a3a';let s='';
 // Rucksack hinten
 s+=P(sm([[-20,-88],[-40,-84],[-46,-62],[-42,-42],[-22,-40]]),'#c8452f',4)+P('M-43 -66q10 5 22 2','none',3)+P(sm([[-42,-92],[-22,-94],[-20,-86],[-42,-84]]),'#5f8fb0',3.6);
 const boot=(x,y,a)=>G(P(sm([[-7,-10],[7,-10],[8,-3],[20,0],[20,8],[-7,8]]),'#5d3a22',3.8)+P('M-7 -12H7','none',6)+P('M-7 -12H7','none',2.8,'#e8dfc4'),`translate(${x} ${y}) rotate(${a})`);
 const leg0=x=>P(`M${x} -42V-26`,'none',19)+P(`M${x} -28V-10`,'none',14)+P(`M${x} -42V-26`,'none',12,h)+P(`M${x} -22V-10`,'none',7.5,sk)+boot(x,-8,0);
 const leg=(a)=>a?P(sm([[-4,-40],[10,-30],[16,-20]],false),'none',19)+P(sm([[14,-24],[18,-10]],false),'none',14)+P(sm([[-4,-40],[10,-30],[16,-20]],false),'none',12,h)+P('M16 -17L18 -8','none',7.5,sk)+boot(18,-6,0):P(sm([[-6,-40],[-20,-32],[-26,-24]],false),'none',19)+P('M-24 -26L-42 -24','none',14)+P(sm([[-6,-40],[-20,-32],[-26,-24]],false),'none',12,h)+P('M-28 -25L-42 -24','none',7.5,sk)+boot(-46,-22,80);
 s+=best?leg0(-9)+leg0(8):u?leg(0)+leg(1):G(leg(1),'translate(-8 -5) rotate(16 0 -40)')+G(leg(0),'translate(6 2) rotate(-28 0 -40)');
 // Wanderstock
 s+=G(P('M0 -34V34','none',7.5)+P('M0 -34V34','none',3,'#b57b48'),`translate(-44 -44) rotate(${best?4:u?38:22})`)+P(sm([[-12,-76],[-30,-66],[-42,-52]],false),'none',15)+P(sm([[-12,-76],[-30,-66],[-40,-54]],false),'none',8,sh)+E(-43,-50,6,6,sk,3.4);
 const b=sm([[-18,-86],[-22,-62],[-18,-40],[2,-35],[20,-40],[22,-62],[16,-86]]);let q='';for(let i=-3;i<4;i++)q+=P(`M${i*9} -95V-30`,'none',2.4,'#c98a5a')+P(`M-30 ${-62+i*9}H30`,'none',2.4,'#c98a5a');
 s+=P(b,sh)+clip(b,q+P('M-26 -46H28V-30H-26Z',h)+P('M-14 -90q-6 24 0 44','none',5,'#8f2f20'))+P(b,'none',4);
 s+=E(0,-104,21,20,sk,4)+P(sm([[-21,-102],[-20,-90],[-12,-80],[0,-77],[12,-81],[20,-92],[20,-104],[10,-97],[-4,-99]]),'#c9c2b2',4)+(best?E(6,-90,auf?6.5:5,auf?6.5:2.6,'#3a120c',2.6):E(-9,-89,5,5.5,'#3a120c',2.6))+(best?E(1,-110,2.6,3.2,INK)+E(14,-110,2.6,3.2,INK)+E(9,-102,5.5,4.5,'#e89a72',2.8):E(-15,-110,2.6,3.2,INK)+E(-2,-110,2.6,3.2,INK)+E(-10,-103,5.5,4.5,'#e89a72',2.8));
 // Filzhut mit Feder
 s+=P('M13 -136q10 -18 20 -16q-2 14 -14 22z','#d8392f',3)+P(sm([[-16,-120],[-14,-138],[-4,-141],[2,-137],[10,-141],[17,-134],[18,-120]]),'#5d7d3a',4)+P('M-16 -124Q0 -118 18 -124','none',5.5,'#2f4a20')+P(sm([[-32,-116],[-14,-121],[16,-121],[33,-117],[28,-111],[0,-114],[-28,-110]]),'#6f9a45',3.8);
 // Arm: Krug hoch oder Zeigefinger zum Bestellen
 if(best){const y=auf?-6:0;s+=P(sm([[8,-76],[28,-70],[40,-84+y]],false),'none',16)+P(`M42 ${-90+y}V${-103+y}`,'none',9)+P(sm([[8,-76],[28,-70],[39,-82+y]],false),'none',9,sh)+E(42,-88+y,7,6.5,sk,3.4)+P(`M42 ${-90+y}V${-103+y}`,'none',4.4,sk)}
 else s+=P(sm([[8,-78],[26,-74],[36,-88]],false),'none',16)+P(sm([[8,-78],[26,-74],[34,-85]],false),'none',9,sh)+G(stein(),'translate(44 -100) rotate(12) scale(.95)')+E(38,-88,6,6,sk,3.4);
 return best?s:G(s,'scale(.62)')}
const schild=()=>G(sign('',''),'translate(-195 -78)').replace(/<path d="M80 -5V52M310[^>]*>/g,'');
const herz=n=>n===1?heart(0,0,.95):n===0?heart(0,0,.95,false):heart(0,0,.95,false)+clip('M-20 -20H0V20H-20Z',heart(0,0,.95));
// ---- Vorspann ----
// Fernglas von vorn, Linsen bei x = -68 und 68
const fernglas=(k=1)=>G(P('M-30 -22H30V20H-30Z','#4a4f57',14)+[-68,68].map(x=>E(x,0,64,66,'#3a3f47',15)+E(x,0,45,47,'#8fd0ea',10)+clip(`M${x-45} 0a45 47 0 1 0 90 0a45 47 0 1 0 -90 0Z`,P(`M${x-50} 34L${x+34} -60H${x+4}L${x-60} 10Z`,'#dff4fb'))).join(''),`scale(${k})`);
// Biber steht auf dem Ast: wut=0 schaut durchs Fernglas, wut=1 tobt (zwei Bilder)
function stehend(wut,u=0){sd=5;const o=8;let s='';
 s+=tailShape(0,wut&&u?[[530,820],[650,760],[735,640],[770,490],[745,330]]:[[530,820],[640,750],[710,620],[735,470],[700,310]],200,o);
 s+=legM(282,858,0,1,-1)+legM(528,858,0,1,1);
 const bd=sm([[275,480],[228,590],[182,700],[178,775],[250,832],[330,856],[405,858],[480,856],[560,832],[632,775],[628,700],[582,590],[535,480]]);
 if(wut)s+=armM(258,585,u?72:44,1.15,-1)+armM(552,585,u?44:72,1.15,1);
 s+=P(bd,FUR)+clip(bd,E(405,700,140,150,BEL)+P('M560 460C640 640 600 800 420 870L640 880V460Z','#8f5d3b',0,'','opacity=".35"'))+P(bd,'none',o*2);
 const kopf='M285 205H535L532 268L522 288L560 338L584 385L590 430L578 475L562 501H252L234 450L230 400L246 350L300 265Z';
 let h=P(sm([[262,470],[300,520],[405,545],[510,520],[560,470],[405,440]]),FUR,o*2)+P(sm([[366,522],[405,532],[446,518]],false),'none',12)+clip(kopf,G(img('main',847,1014),'translate(-20 -20)'));
 h+=[333,472].map(x=>E(x,309,25,20,'#b57d51')).join('');
 if(wut){ // roter Kopf, zornige Augen und Brauen
  h+=lin('zorn',[[0,'#ff4a2d'],[.55,'#ff6a4d'],[.9,'#fff']])+`<g style="mix-blend-mode:multiply" opacity=".7">${P(sm([[405,222],[480,225],[515,285],[560,350],[578,420],[556,488],[480,500],[330,500],[254,488],[234,420],[250,350],[298,285],[330,225]]),'url(#zorn)')}</g>`;
  h+=[[333,1],[472,-1]].map(([x,z])=>E(x,308,31,25,'#fffaf0',9)+E(x+z*10,313,9,10,INK)+P(`M${x-z*30} 268L${x+z*27} 289`,'none',12)).join('');
  // Fernglas baumelt am Riemen vor dem Bauch
  s+=P('M300 520Q330 610 352 640M510 520Q480 610 458 640','none',13)+G(fernglas(.62),`translate(405 660) rotate(${u?7:-7})`);
 }
 s+=G(h,wut?`rotate(${u?4:-4} 405 500)`:'');
 if(!wut)s+=G(fernglas(1.06),'translate(402 306)')+armM(296,612,97,1.2,-1)+armM(514,612,97,1.2,1);
 return G(s,`scale(${.29*K}) translate(-405 -952)`)}
const nullbier=()=>G(stein(['#f7d774','#fdeaa6','#e6bd4a'])+P(sm([[-14,-6],[0,-4],[14,-6],[13,8],[0,10],[-13,8]]),'#3f7fa8',2.6),'translate(0 -22) scale(1.25)');
// Biergarten, den der Biber durchs Fernglas sieht. Tresen bei y=318, Boden bei y=390
// Biergarten-Hütte allein, auch als Ziel in Level 2
function huette(){let s='';
 // Wand, Innenraum, Wirt
 s+=P('M302 150H606V392H302Z',C.wood,5);for(let y=174;y<392;y+=24)s+=P(`M304 ${y}q150 ${r(-3,3)} 300 0`,'none',2.6,C.wood2);
 s+=P('M326 206H584V318H326Z','#4a2c1c',5)+P('M326 206H584V226H326Z','#33190f')+P('M470 252H580','none',5,'#8a5636');
 s+=[488,516,544,570].map((x,i)=>P(`M${x-7} 249l2 -20h10l2 20z`,['#5f8a2f','#c8452f','#e6b174','#5f8a2f'][i],2.6)).join('');
 s+=G(P(sm([[-36,60],[-38,14],[-22,-4],[22,-4],[38,14],[36,60]]),'#fffaf0',4)+P('M-19 4H19L22 60H-22Z','#4f925a',3.6)+E(0,-28,25,25,'#efb48c',4)+P(sm([[-26,-32],[-20,-52],[0,-57],[20,-52],[26,-32],[14,-42],[-14,-42]]),'#6d4028',3.6)+E(-13,-30,2.8,3.4,INK)+E(4,-30,2.8,3.4,INK)+P('M-19 -40l9 -3M1 -43l9 3','none',3)+E(-6,-22,6,5,'#e89a72',2.8)+P(sm([[-24,-14],[-14,-19],[-5,-15],[4,-19],[14,-13],[4,-8],[-5,-11],[-14,-8]]),'#6d4028',3),'translate(432 272) scale(1.02)');
 // Tresen
 s+=P('M314 334H596V392H314Z','#b57b48',5);for(let x=342;x<590;x+=28)s+=P(`M${x} 336V390`,'none',2.6,C.wood2);
 s+=P('M302 318H608V336H302Z','#d9a066',5)+P('M312 327h70M430 328h110','none',2.4,'#a8703c');
 // Moosdach
 s+=P('M280 158L330 76H580L630 158Z','#6f9a45',5)+clip('M280 158L330 76H580L630 158Z',[...Array(26)].map(()=>{const x=r(290,620),y=r(86,150);return P(`M${f(x-9)} ${f(y+4)}q9 -11 18 0`,'none',3.2,R()<.5?'#4f7a30':'#9cc266')}).join(''))+P('M276 158H634','none',12)+P('M276 158H634','none',5,'#4f7a30');
 // Schild (Schrift kommt im Spiel dazu)
 s+=P('M374 160V178M512 160V178','none',5)+P(sm([[340,177],[443,174],[546,177],[548,192],[546,207],[443,209],[340,207],[338,192]]),'#b57b48',4.5);
 return s}
function lokal(){sd=33;let s='<rect width="640" height="480" fill="#cfe6ee"/>'+E(150,95,52,52,'#fdf3cf');
 for(let i=0;i<13;i++)s+=fir(i*54,350,r(170,260),80,'#a9c79d');for(let i=0;i<12;i++)s+=fir(i*60+20,366,r(110,170),84,'#7f9f6c');
 s+=P('M-10 356Q160 340 330 358T650 352V490H-10Z','#8fb55f')+P('M130 490Q190 410 300 384H540Q590 420 610 490Z','#d9cba3');
 s+=huette();
 // Fass und Büsche
 s+=G(P(sm([[-24,-52],[24,-52],[31,-26],[24,0],[-24,0],[-31,-26]]),'#a8703c',4.5)+P('M-28 -40H28M-28 -12H28','none',6,'#4a4f57')+P('M-10 -50V-2M10 -50V-2','none',2.4,C.wood2),'translate(66 408)')+leaf(612,392,46,24,4)+leaf(12,398,44,24,4);
 for(const [x,y] of [[110,420],[180,455],[560,440],[330,440]])s+=P(`M${x} ${y}q-3 -9 -7 -13M${x+5} ${y}v-15M${x+10} ${y}q3 -8 7 -11`,'none',3,'#5f8a2f');
 return s}
// ---- Level 2 ----
// Gefiederter Nadelzweig: Achse von x,y in Richtung a (Grad), gezackter Rand
function wedel(x,y,l,a,w,c=[C.leaf,C.leaf2,'#7cba6e'],sw=3){const n=Math.max(5,Math.round(l/10)),U=[],D=[],g=a*Math.PI/180,q=(t,v)=>{const b=g+t*t*.35;return [x+Math.cos(b)*t*l-Math.sin(g)*v,y+Math.sin(b)*t*l+Math.cos(g)*v]};
 for(let i=0;i<n;i++){const t=i/n,k=w*Math.pow(Math.sin(Math.PI*(t*.82+.14)),.8);U.push(q(t,-k*.55),q(t+.85/n,-k*r(.92,1.12)));D.unshift(q(t+.85/n,k*r(.92,1.12)),q(t,k*.55))}
 const d=po([...U,q(1.04,0),...D]);
 return P(d,c[0])+clip(d,P(po([q(-.1,w*.12),q(.5,w*.1),q(1.1,0),q(1.1,w*1.6),q(-.1,w*1.6)]),c[1])+[.25,.45,.65].map(t=>P(po([q(t-.08,-w*.55),q(t+.08,-w*.12)],0,false),'none',2,c[2])).join(''))+P(d,'none',sw)}
// Redwood-Ast: wächst von x=0 (Stamm) nach rechts, hängt leicht durch, Spitze bei x=320
function zweig(v){sd=120+v;const Y=t=>-10*Math.sin(t*2.6)+30*Math.pow(t,1.7)-14*Math.max(0,t-.8)*5*.4;const hin=[],vorn=[];
 for(let t=.24;t<.97;t+=r(.085,.115)){const l=(1-Math.abs(t-.55)*.75)*r(62,84),x=t*300;hin.push([x,Y(t),l*.86,r(-38,-16),13]);vorn.push([x+r(-8,8),Y(t)+3,l,r(22,52),15])}
 const U=[],L=[];for(let i=0;i<=8;i++){const t=i/8,k=(1-t)*10+2.2;U.push([t*304,Y(t)-k]);L.unshift([t*304,Y(t)+k*.9])}U[0][1]-=6;L[L.length-1][1]+=9;const h=two(U,L);
 return hin.map(q=>wedel(...q,['#437f50','#2b5a3a','#5f9f60'])).join('')+P(h,'#8e4a2e')+clip(h,P(sm(L.map(([x,y])=>[x,y-2]),false),'none',7,'#6a2f1c')+P('M14 -6q40 -4 90 -2M60 2q50 0 90 4','none',2,'#c07a54'))+P(h,'none',3.4)+vorn.map(q=>wedel(...q)).join('')+wedel(284,Y(.95),42,12,12)}
// Schmale, unregelmäßige Krone, Spitze oben bei y=0
function krone(){sd=131;let s='';const L=[];for(let y=520;y>16;y-=r(15,21)){const k=y/540;for(const z of [-1,1])if(R()<.93)L.push([120+z*r(0,6),y,(16+92*Math.pow(k,.72))*r(.72,1.08),z,r(14,34)+k*10,9+k*8])}
 s+=P('M120 4L114 440H126Z','#8e4a2e',4);
 for(const [x,y,l,z,a,w] of L)s+=G(wedel(z*(x-120),y,l,a,w,R()<.35?['#437f50','#2b5a3a','#5f9f60']:undefined,3),`translate(120 0) scale(${z} 1)`);
 return G(s+wedel(120,34,34,-90,7),'translate(20 0)')}
// Schirmkappe, Saumpunkte bei x = -1, -.62, -.22, .22, .62, 1 mal 118
function kappe(){const w=118,X=[-1,-.62,-.22,.22,.62,1].map(q=>q*w);let s='';
 for(let i=0;i<5;i++){const a=X[i],c=X[i+1];s+=P(`M${a} 0C${a*.66-(i<2?16:0)} -66 ${a*.35} -98 0 -98C${c*.35} -98 ${c*.66+(i>2?16:0)} -66 ${c} 0Q${(a+c)/2} -23 ${a} 0Z`,i%2?'#fff0cf':'#d8392f',4.2)}
 return s+P('M-88 -34Q-66 -68 -32 -80','none',5,'#ff9d8c')}
const rueck=()=>G(`<image href="${IMG.back}" width="1423" height="2048"/>`,'scale(.092) translate(-700 -1060)');
// Ziel: Biergarten mit Wirt, Wanderer und Fass, Boden bei y=392
const ziel=()=>G(P(sm([[-24,-52],[24,-52],[31,-26],[24,0],[-24,0],[-31,-26]]),'#a8703c',4.5)+P('M-28 -40H28M-28 -12H28','none',6,'#4a4f57')+P('M-10 -50V-2M10 -50V-2','none',2.4,C.wood2),'translate(136 392) scale(1.15)')+huette()+(sd=5,leaf(606,386,30,19,4))+G(nullbier(),'translate(352 321) scale(1.1)')+G(wanderer(2),'translate(246 394) scale(1.24)');
// ---- Level 3 ----
const OUT=11;
function auge(x,y,a){
 if(a==='x')return P(`M${x-12} ${y-11}L${x+12} ${y+11}M${x+12} ${y-11}L${x-12} ${y+11}`,'none',8);
 if(a==='s'){const q=[];for(let i=0;i<=34;i++){const w=i*.42,l=1.5+i*.5;q.push([x+Math.cos(w)*l,y+Math.sin(w)*l*.95])}return P(sm(q,false),'none',5)}
 return E(x,y,8.5,10,INK)+E(x+3,y-4,2.6,3,'#fff')}
function fuss(x,y,w,l){ // kurzes Bein mit Pfote, Hüfte bei x,y
 return G(P(`M-15 -12L-13 ${l}H15L17 -12`,FUR,OUT)+P(sm([[-14,l-4],[14,l-6],[34,l+4],[37,l+17],[24,l+23],[-12,l+23],[-19,l+10]]),FUR,OUT)+P(`M12 ${l+8}l3 11M24 ${l+8}l4 9`,'none',5),`translate(${x} ${y}) rotate(${w})`)}
function arm(x,y,w,l,z=1){ // kurzer Arm, Schulter bei x,y; zeigt bei w=0 nach unten
 return G(P(sm([[-19,-10],[-20,l*.5],[-15,l],[15,l],[19,l*.5],[17,-10]],false),FUR,OUT)+P(sm([[-15,l-6],[-24,l+8],[-17,l+24],[-4,l+27],[10,l+27],[21,l+17],[19,l]],false),FUR,OUT)+P(`M-7 ${l+13}v11M6 ${l+13}v11`,'none',5),`translate(${x} ${y}) rotate(${w})`)}
function bib(o2={}){sd=9;const art=o2.art||'lauf',p=o2.p||0,a=Math.sin(p*6.283),c=Math.cos(p*6.283),lauf=art==='lauf',z=art==='salto',v=art==='sprung';let s='';
 // Profil nach rechts: Kelle hinten, dann hinterer Arm und hinteres Bein
 s+=tailShape(0,z?[[120,410],[66,440],[38,490],[60,540],[116,556]]:art==='steh'?[[120,420],[52,392],[8,310],[0,210],[26,130]]:[[120,410],[46,392-c*8],[-36,346-c*18],[-94,268-c*22],[-102,176+c*20]],z?104:122,OUT/2+1);
 s+=z?arm(262,318,-62,40):v?arm(262,306,-122,46):lauf?arm(258,312,-20+a*58,46):arm(262,318,-22,46);
 s+=z?fuss(258,436,-74,28):v?fuss(238,436,-46,40):lauf?fuss(212+a*-26,438,-4-a*-58,54):fuss(236,440,0,41);
 s+=z?fuss(222,446,-58,28):v?fuss(168,440,44,40):lauf?fuss(200+a*26,438,-4-a*58,54):fuss(176,440,0,41);
 // Kopf und Rumpf in einem Stück, Schnauze und Bauch nach vorn
 const bd=sm([[196,104],[232,112],[256,138],[284,160],[314,172],[324,194],[318,218],[300,238],[274,252],[272,284],[306,328],[332,382],[318,430],[266,452],[194,456],[122,450],[78,424],[64,374],[78,310],[108,252],[122,204],[134,152],[160,114]]);
 s+=P(bd,FUR)+clip(bd,E(290,376,76,80,BEL)+E(290,226,40,26,BEL,0,'opacity=".55"')+P('M60 396Q200 470 350 380V470H60Z','#8f5d3b',0,'','opacity=".35"'))+P(bd,'none',OUT);
 s+=G(E(0,0,15,18,FUR,OUT)+E(1,2,6,8,'#6d4a34'),'translate(160 126) rotate(-14)');
 // Zähne, Maul, Nase, Schnurrhaare
 s+=P(sm([[280,232],[296,236],[309,228],[310,258],[298,266],[284,262]]),'#f3efc4',8)+P('M296 236V263','none',5);
 s+=P(sm([[234,206],[246,226],[272,232],[298,228],[312,212]],false),'none',8);
 s+=P(sm([[292,162],[316,160],[332,174],[330,194],[314,202],[298,190]]),'#5d4c47',8)+P('M316 190q2 -8 9 -6','none',5);
 s+=P('M262 196L214 184M262 206L210 206M264 216L218 230','none',4.5);
 // Das Auge ist ein eigenes Bild (auge0 bis auge2), weil es vom Promillewert abhängt
 s+=z?arm(196,330,-64,46):v?arm(182,310,92,46):lauf?arm(190,316,8-a*58,48):arm(196,320,8,52);
 // Nullpunkt: beim Salto die Körpermitte, sonst die Füße
 return G(s,`scale(.2) translate(-205 ${(z?-300:-516)-(lauf?Math.abs(a)*16:0)})`)}
// Bierhelm im Profil: Schutzhelm mit zwei Bierdosen und Trinkhalm zum Maul. Maße wie bei bib, Nullpunkt = Kopfmitte am Helmrand
const dose=(x,y,w)=>G(P('M-25 -44L-19 -53H19L25 -44V42L19 50H-19L-25 42Z','#19a9c4',9)+P('M-20 -20H20V22H-20Z','#fff6dc')+P('M-25 -20H25M-25 22H25','none',5)+P('M-19 -53H19L25 -44H-25Z','#dfe6e8',7)+E(0,2,11,13,'#ffc62e',5)+P('M-16 -36V-26M-16 30V38','none',5,'#8fe0ee'),`translate(${x} ${y}) rotate(${w})`);
function bierhelm(){
 const halm='M62 -106C92 -136 142 -118 152 -66C162 -14 172 60 146 92C132 108 112 106 98 102';
 return G(dose(56,-58,10)+P('M-74 4C-80 -100 62 -104 66 4Z','#f5bf2a',10)+P('M-52 -14C-54 -50 -36 -68 -18 -74','none',8,'#ffe48a')+P('M-86 2H78Q98 4 100 14Q96 22 78 20H-80Q-92 16 -86 2Z','#e0a114',9)
  +P(halm,'none',17)+P(halm,'none',8,'#fff6dc')+dose(-6,-46,-6)+P('M-38 -34L30 -42','none',15)+P('M-37 -34L29 -42','none',6,'#d8392f'),'scale(.2)')}
// Bierhelm von vorn (Freifall) und von hinten (Fallschirm): Dosen links und rechts, vorn führen beide Halme zum Maul
function bierhelmVorn(hinten){
 const kuppel=P('M-80 6C-84 -106 84 -106 80 6Z','#f5bf2a',10)+P('M-18 -74C-24 -48 -24 -22 -22 2M18 -74C24 -48 24 -22 22 2','none',6)+P('M-58 -14C-58 -44 -48 -58 -38 -66','none',8,'#ffe48a')+P('M-96 2Q0 -10 96 2Q104 14 92 20Q0 8 -92 20Q-104 14 -96 2Z','#e0a114',9);
 const halm=z=>`M${z*84} -100C${z*96} -134 ${z*140} -120 ${z*142} -60C${z*144} 20 ${z*134} 96 ${z*46} 120`;
 const halme=hinten?'':[-1,1].map(z=>P(halm(z),'none',16)+P(halm(z),'none',7.5,'#fff6dc')).join('');
 return G(halme+kuppel+dose(-84,-44,-8)+dose(84,-44,8)+(hinten?P('M-60 -40Q0 -56 60 -40','none',15)+P('M-60 -40Q0 -56 60 -40','none',6,'#d8392f'):''),'scale(.2)')}
// Satter Biber von vorn mit dem Hut des Wanderers, Füße bei 0,0
function satt(){sd=9;let s=tailShape(0,[[320,440],[400,390],[436,290],[424,180],[380,110]],128,OUT/2+1)+fuss(250,448,0,30)+fuss(150,448,0,30);
 const bd=sm([[205,106],[166,112],[140,150],[116,190],[106,222],[112,254],[78,290],[40,345],[34,400],[70,446],[140,464],[205,467],[270,464],[340,446],[376,400],[370,345],[332,290],[298,254],[304,222],[294,190],[270,150],[244,112]]);
 s+=[[152,128,-20],[258,128,20]].map(([x,y,w])=>G(E(0,0,14,17,FUR,OUT)+E(0,2,5,7,'#6d4a34'),`translate(${x} ${y}) rotate(${w})`)).join('');
 s+=P(bd,FUR)+clip(bd,E(205,376,122,86,BEL)+P('M20 410Q200 500 390 380V480H20Z','#8f5d3b',0,'','opacity=".35"'))+P(bd,'none',OUT);
 // Ein Stiefel drückt von innen gegen den Bauch
 s+=P('M232 340q10 -14 24 -4l2 26q22 2 26 16q-10 8 -30 4','none',5)+P('M172 396q14 10 30 3','none',5);
 s+=[174,236].map(x=>P(`M${x-14} 152q14 -18 28 0`,'none',8)).join('')+P(sm([[186,226],[204,232],[224,226],[221,262],[205,266],[189,262]]),'#f3efc4',8)+P('M205 232V262','none',6)+P(sm([[150,218],[172,232],[196,224],[205,208]],false),'none',8)+P(sm([[205,208],[214,224],[238,232],[258,216]],false),'none',8)+P(sm([[172,172],[205,169],[238,172],[232,188],[222,203],[205,207],[188,203],[178,188]]),'#5d4c47',8)+P('M194 199v-10q4 -6 7 0v10M210 199v-10q4 -6 7 0v10','none',5)+P('M160 204L128 196M158 214L118 216M160 224L132 236M250 204L282 196M252 214L290 216M250 224L276 236','none',4.5);
 s+=G(P('M13 -136q10 -18 20 -16q-2 14 -14 22z','#d8392f',3)+P(sm([[-16,-120],[-14,-138],[-4,-141],[2,-137],[10,-141],[17,-134],[18,-120]]),'#5d7d3a',4)+P('M-16 -124Q0 -118 18 -124','none',5.5,'#2f4a20')+P(sm([[-32,-116],[-14,-121],[16,-121],[33,-117],[28,-111],[0,-114],[-28,-110]]),'#6f9a45',3.8),'translate(205 420) scale(2.6)');
 return G(s+arm(82,318,-32,48)+arm(328,318,32,48),'scale(.24) translate(-205 -506)')}
// Wanderer auf der Flucht: das blaue Etikett zeigt, dass sein Bier alkoholfrei ist
const flucht=u=>wanderer(u)+G(P(sm([[-14,-6],[0,-4],[14,-6],[13,8],[0,10],[-13,8]]),'#3f7fa8',2.6),'scale(.62) translate(44 -100) rotate(12) scale(.95)');
const igel=u=>G(P('M-30 0L-36 -10L-28 -14L-32 -26L-20 -26L-20 -38L-9 -33L-3 -44L5 -34L16 -38L16 -26L26 -24L22 -12L28 0Z','#6d4a34',4)+P('M-14 -12l-5 -8M-2 -14l-2 -10M9 -14l3 -9','none',3)+P(sm([[-24,2],[-46,-3],[-30,-17],[-14,-15],[-10,2]]),'#e6b98a',4)+E(-46,-4,4.5,4,INK)+E(-29,-9,2.8,3.4,INK)+P(u?'M-20 2v5M10 1v6':'M-14 2v5M16 1v6','none',7),'translate(4 -7)');
const eule=u=>G(P(sm(u?[[14,-6],[40,-22],[44,-2],[18,10]]:[[14,-4],[40,8],[34,24],[14,14]]),'#7a5638',4)+P(sm([[-17,-22],[-20,2],[-12,20],[0,23],[12,20],[20,2],[17,-22],[8,-20],[0,-19],[-8,-20]]),'#a87c50',4)+E(0,8,11,12,'#e6cfa4')+P('M-5 4q3 4 5 0q3 4 5 0M-5 11q3 4 5 0q3 4 5 0','none',2.2,'#a87c50')+E(-8,-8,8.5,8.5,'#fffaf0',3)+E(8,-8,8.5,8.5,'#fffaf0',3)+E(-10,-8,3.4,3.8,INK)+E(6,-8,3.4,3.8,INK)+P('M-3 -4H3L0 4Z','#f5a91c',2.4)+P(sm(u?[[-14,-6],[-40,-22],[-44,-2],[-18,10]]:[[-14,-4],[-40,8],[-34,24],[-14,14]]),'#8f6640',4),'');
const biene=u=>G(E(4,-15,9,u?13:8,'#e6f4f6',3,`transform="rotate(${u?18:55} 4 -8)" opacity=".92"`)+E(-5,-14,8,u?12:7,'#e6f4f6',3,`transform="rotate(${u?-8:30} -5 -8)" opacity=".92"`)+clip('M-17 0a18 13 0 1 0 36 0a18 13 0 1 0 -36 0',E(1,0,18,13,'#ffcf3f')+P('M2 -16V16M12 -16V16','none',6))+E(1,0,18,13,'none',3.6)+P('M19 -1l7 2l-7 3','#17110d',2)+E(-10,-3,2.6,3.2,INK)+P('M-15 5q4 3 8 0M-12 -11q-2 -8 -8 -9M-7 -12q1 -7 -3 -11M-15 -8l7 2','none',2.4));
const rolle=()=>G(E(0,0,16,16,C.bark,4)+E(0,0,10.5,10.5,'#d9a066',2.2)+P('M-5 0a5 5 0 1 1 5 5a3 3 0 1 1 2.5 -4.5','none',2,C.wood2));
const brocken=()=>P(sm([[-17,4],[-14,-10],[-3,-17],[10,-14],[17,-3],[14,11],[2,16],[-11,14]]),'#9a9a94',4)+P(sm([[-10,-6],[-3,-12],[7,-10],[1,-5]]),'#c9c9c0')+P('M4 2l5 5l-2 6M-8 4l4 3','none',2.6);
const pilz=()=>P(sm([[-9,-18],[-11,0],[11,0],[9,-18]]),'#fff0cf',3.6)+P('M-28 -15C-26 -42 26 -42 28 -15Q0 -8 -28 -15Z','#d8392f',3.6)+E(-11,-26,5,3.6,'#fff0cf')+E(7,-30,5,3.6,'#fff0cf')+E(17,-20,3.6,2.6,'#fff0cf');
const dorn=()=>P('M-16 2Q-12 -18 2 -14Q16 -10 15 2','none',8)+P('M-16 2Q-12 -18 2 -14Q16 -10 15 2','none',3.6,'#6d8a3c')+P('M-14 -8l-7 -5l9 0ZM-5 -15l-3 -10l8 7ZM7 -12l8 -9l-2 11ZM15 -5l8 -2l-7 6ZM-1 -12l3 9l4 -8Z','#b9c96a',2.4);
const busch=()=>(sd=5,leaf(0,0,17,9,3.2));
function staubwolke(){const w=[[0,-60,60,42],[-50,-44,36,30],[48,-42,37,30],[-30,-84,33,26],[28,-86,35,28],[0,-26,66,24]];
 let s=G(P(sm([[-20,-24],[20,-24],[24,20],[-24,20]]),'#c8452f',4)+P('M-20 0q20 8 40 0','none',3)+P(sm([[-22,-32],[22,-32],[22,-22],[-22,-22]]),'#5f8fb0',3.6),'translate(-72 -104) rotate(-28) scale(.8)')+P('M-30 -132L-8 -88','none',7.5)+P('M-30 -132L-8 -88','none',3,'#b57b48');
 s+=tailShape(0,[[40,-70],[62,-92],[82,-112],[98,-134],[104,-154]],34,2.4);
 s+=w.map(q=>E(...q,'#e8dfc4',4.5)).join('')+w.map(([x,y,p,q])=>E(x,y,p-2.6,q-2.6,'#efe8d2')).join('');
 return s+P('M-60 -50q10 -14 20 -3q-3 13 -14 8M40 -84q10 -12 20 -2q-3 12 -14 8M-6 -26q10 -12 20 -2','none',3,'#b9ad8a')+G(P(sm([[-7,-14],[7,-14],[8,-3],[20,0],[20,8],[-7,8]]),'#5d3a22',3.8),'translate(76 -22) rotate(-30)')}
const SPR={};
for(let i=0;i<8;i++)SPR['f'+i]=()=>SF({},i/8);for(let i=0;i<4;i++){SPR['b'+i]=()=>SF({brake:1},i/4);SPR['s'+i]=()=>SS(1,i/4,{});SPR['d'+i]=()=>SS(0,i/4,{})}
SPR.x0=()=>SF({x:1},.1);SPR.x1=()=>SF({x:1},.6);
SPR.fernglas=()=>stehend(0);SPR.wut0=()=>stehend(1,0);SPR.wut1=()=>stehend(1,1);SPR.bestell0=()=>wanderer(2);SPR.bestell1=()=>wanderer(3);SPR.nullbier=()=>nullbier();
SPR.vogel0=()=>vogel(0);SPR.vogel1=()=>vogel(1);SPR.bier=()=>G(stein(),'scale(.86)');SPR.schirm=()=>pack();
for(let i=0;i<3;i++)SPR['ast'+i]=()=>ast(i);for(let i=0;i<2;i++){SPR['morsch'+i]=()=>morsch(i);SPR['wind'+i]=()=>wast(i);SPR['wanderer'+i]=()=>wanderer(i)}
for(let i=0;i<6;i++)SPR['glas'+i]=()=>glas(i);for(let i=0;i<3;i++)SPR['herz'+i]=()=>herz(i/2);
SPR.schild=()=>schild();SPR.chuteAn=()=>chute(0,0,1);SPR.chuteAus=()=>G(chute(0,0,1),'','opacity=".35" style="filter:grayscale(1)"');SPR.blatt=()=>P('M-8 0Q0 -8 9 0Q0 7 -8 0ZM-8 0H5',C.leaf,2);
const BIG={stamm:[100,TH,stamm],fern0:[390,560,()=>fern(0)],fern1:[390,720,()=>fern(1)],boden:[390,236,boden],lokal:[640,480,lokal],ziel:[640,410,ziel],krone:[280,640,krone]}
for(let i=0;i<3;i++)SPR['zweig'+i]=()=>zweig(i);SPR.kappe=()=>kappe();SPR.rueck=()=>rueck();
const one=(s,l,t,w,h)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${l} ${t} ${w} ${h}" width="${w}" height="${h}">${s}</svg>`;
for(let i=0;i<6;i++)SPR['lauf'+i]=()=>bib({p:i/6});SPR.sprung=()=>bib({art:'sprung'});SPR.salto=()=>bib({art:'salto'});SPR.steh=()=>bib({art:'steh'});
SPR.bierhelm=()=>bierhelm();SPR.bierhelmV=()=>bierhelmVorn(0);SPR.bierhelmR=()=>bierhelmVorn(1);
SPR.auge0=()=>G(auge(0,0,'n'),'scale(.2)');SPR.auge1=()=>G(auge(0,0,'x'),'scale(.29)');SPR.auge2=()=>G(auge(0,0,'s'),'scale(.29)');
for(let i=0;i<2;i++){SPR['flucht'+i]=()=>flucht(i);SPR['igel'+i]=()=>igel(i);SPR['eule'+i]=()=>eule(i);SPR['biene'+i]=()=>biene(i)}
SPR.rolle=()=>rolle();SPR.brocken=()=>brocken();SPR.pilz=()=>pilz();SPR.dorn=()=>dorn();SPR.busch=()=>busch();SPR.staub=()=>staubwolke();SPR.satt=()=>satt();
BIG.huette=[370,326,()=>(sd=33,G(huette(),'translate(-268 -69)'))];
