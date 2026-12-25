const K=.5;
const SF=(o,p)=>G(fall(p,o),`scale(${.29*K}) translate(-405 -600)`),SS=(sp,p,o)=>G(fly(sp,p,o),`scale(${.17*K}) translate(-1060 -900)`);
const stein=(l=1)=>G(P('M12 -8C26 -12 27 12 11 9','none',8.5)+P('M12 -8C26 -12 27 12 11 9','none',3.6,'#d8d8d2')+P(sm([[-14,-15],[-13,12],[-8,17],[8,17],[13,12],[14,-15]]),'#d8d8d2',3.6)+P('M9 -10V12','none',3,'#b9b9b1')+E(0,-15,14,5.5,'#ffc62e',3)+P(sm([[-15,-16],[-13,-23],[-6,-25],[0,-28],[8,-25],[14,-22],[15,-15],[10,-12],[7,-5],[3,-12],[-6,-11],[-10,-13]]),'#fffaf0',3.2));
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
function wanderer(u){const sk='#efb48c',sh='#e8dfc4',h='#7b6a3a';let s='';
 // Rucksack hinten
 s+=P(sm([[-20,-88],[-40,-84],[-46,-62],[-42,-42],[-22,-40]]),'#c8452f',4)+P('M-43 -66q10 5 22 2','none',3)+P(sm([[-42,-92],[-22,-94],[-20,-86],[-42,-84]]),'#5f8fb0',3.6);
 const boot=(x,y,a)=>G(P(sm([[-7,-10],[7,-10],[8,-3],[20,0],[20,8],[-7,8]]),'#5d3a22',3.8)+P('M-7 -12H7','none',6)+P('M-7 -12H7','none',2.8,'#e8dfc4'),`translate(${x} ${y}) rotate(${a})`);
 const leg=(a)=>a?P(sm([[-4,-40],[10,-30],[16,-20]],false),'none',19)+P(sm([[14,-24],[18,-10]],false),'none',14)+P(sm([[-4,-40],[10,-30],[16,-20]],false),'none',12,h)+P('M16 -17L18 -8','none',7.5,sk)+boot(18,-6,0):P(sm([[-6,-40],[-20,-32],[-26,-24]],false),'none',19)+P('M-24 -26L-42 -24','none',14)+P(sm([[-6,-40],[-20,-32],[-26,-24]],false),'none',12,h)+P('M-28 -25L-42 -24','none',7.5,sk)+boot(-46,-22,80);
 s+=u?leg(0)+leg(1):G(leg(1),'translate(-8 -5) rotate(16 0 -40)')+G(leg(0),'translate(6 2) rotate(-28 0 -40)');
 // Wanderstock
 s+=G(P('M0 -34V34','none',7.5)+P('M0 -34V34','none',3,'#b57b48'),`translate(-44 -44) rotate(${u?38:22})`)+P(sm([[-12,-76],[-30,-66],[-42,-52]],false),'none',15)+P(sm([[-12,-76],[-30,-66],[-40,-54]],false),'none',8,sh)+E(-43,-50,6,6,sk,3.4);
 const b=sm([[-18,-86],[-22,-62],[-18,-40],[2,-35],[20,-40],[22,-62],[16,-86]]);let q='';for(let i=-3;i<4;i++)q+=P(`M${i*9} -95V-30`,'none',2.4,'#c98a5a')+P(`M-30 ${-62+i*9}H30`,'none',2.4,'#c98a5a');
 s+=P(b,sh)+clip(b,q+P('M-26 -46H28V-30H-26Z',h)+P('M-14 -90q-6 24 0 44','none',5,'#8f2f20'))+P(b,'none',4);
 s+=E(0,-104,21,20,sk,4)+P(sm([[-21,-102],[-20,-90],[-12,-80],[0,-77],[12,-81],[20,-92],[20,-104],[10,-97],[-4,-99]]),'#c9c2b2',4)+E(-9,-89,5,5.5,'#3a120c',2.6)+E(-15,-110,2.6,3.2,INK)+E(-2,-110,2.6,3.2,INK)+E(-10,-103,5.5,4.5,'#e89a72',2.8);
 // Filzhut mit Feder
 s+=P('M13 -136q10 -18 20 -16q-2 14 -14 22z','#d8392f',3)+P(sm([[-16,-120],[-14,-138],[-4,-141],[2,-137],[10,-141],[17,-134],[18,-120]]),'#5d7d3a',4)+P('M-16 -124Q0 -118 18 -124','none',5.5,'#2f4a20')+P(sm([[-32,-116],[-14,-121],[16,-121],[33,-117],[28,-111],[0,-114],[-28,-110]]),'#6f9a45',3.8);
 s+=P(sm([[8,-78],[26,-74],[36,-88]],false),'none',16)+P(sm([[8,-78],[26,-74],[34,-85]],false),'none',9,sh)+G(stein(),'translate(44 -100) rotate(12) scale(.95)')+E(38,-88,6,6,sk,3.4);
 return G(s,'scale(.62)')}
const schild=()=>G(sign('',''),'translate(-195 -78)').replace(/<path d="M80 -5V52M310[^>]*>/g,'');
const herz=n=>n===1?heart(0,0,.95):n===0?heart(0,0,.95,false):heart(0,0,.95,false)+clip('M-20 -20H0V20H-20Z',heart(0,0,.95));
const SPR={};
for(const h of [0,1]){const o={helm:h},H=h?'H':'';for(let i=0;i<8;i++)SPR['f'+i+H]=()=>SF(o,i/8);for(let i=0;i<4;i++){SPR['b'+i+H]=()=>SF({...o,brake:1},i/4);SPR['s'+i+H]=()=>SS(1,i/4,o);SPR['d'+i+H]=()=>SS(0,i/4,o)}}
SPR.x0=()=>SF({x:1},.1);SPR.x1=()=>SF({x:1},.6);
SPR.steh=()=>G(G(img('main',847,1014),'translate(-20 -20)')+[333,472].map(x=>E(x,309,25,20,'#b57d51')+eyeDot(x,310,1.25)).join(''),`scale(${.29*K}) translate(-405 -952)`);
SPR.vogel0=()=>vogel(0);SPR.vogel1=()=>vogel(1);SPR.bier=()=>G(stein(),'scale(.86)');SPR.helm=()=>helmet(0,2,.95,-8);SPR.schirm=()=>pack();
for(let i=0;i<3;i++)SPR['ast'+i]=()=>ast(i);for(let i=0;i<2;i++){SPR['morsch'+i]=()=>morsch(i);SPR['wind'+i]=()=>wast(i);SPR['wanderer'+i]=()=>wanderer(i)}
for(let i=0;i<6;i++)SPR['glas'+i]=()=>glas(i);for(let i=0;i<3;i++)SPR['herz'+i]=()=>herz(i/2);
SPR.schild=()=>schild();SPR.chuteAn=()=>chute(0,0,1);SPR.chuteAus=()=>G(chute(0,0,1),'','opacity=".35" style="filter:grayscale(1)"');SPR.blatt=()=>P('M-8 0Q0 -8 9 0Q0 7 -8 0ZM-8 0H5',C.leaf,2);
const BIG={stamm:[100,TH,stamm],fern0:[390,560,()=>fern(0)],fern1:[390,720,()=>fern(1)],boden:[390,236,boden]};
const one=(s,l,t,w,h)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${l} ${t} ${w} ${h}" width="${w}" height="${h}">${s}</svg>`;
