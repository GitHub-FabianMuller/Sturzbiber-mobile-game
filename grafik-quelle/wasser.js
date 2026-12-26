// Bilder für Level 4 (Unterwasser)
// Schwimmender Biber, Blick nach rechts, Nullpunkt Körpermitte. o2: p Phase, scooter. Auge und Bierhelm setzt das Spiel darauf
function schwimm(o2={}){sd=9;const a=Math.sin((o2.p||0)*6.283),sc=o2.scooter;let s='';
 s+=tailShape(0,[[120,318],[40,326],[-40,316-a*18],[-120,306+a*22],[-190,316+a*56]],120,OUT/2+1);
 s+=arm(352,312,sc?-84:-74-a*30,sc?66:52);
 s+=fuss(126,350,96+a*20,44)+fuss(170,372,84-a*24,44);
 const bd=sm([[340,154],[376,162],[400,188],[428,210],[458,222],[468,244],[462,268],[444,288],[418,302],[402,318],[372,356],[310,390],[226,402],[140,394],[84,362],[74,318],[104,276],[170,244],[240,222],[284,194],[306,166]]);
 s+=P(bd,FUR)+clip(bd,E(290,392,110,52,BEL)+E(434,276,40,26,BEL,0,'opacity=".55"')+P('M60 350Q200 430 420 372V430H60Z','#8f5d3b',0,'','opacity=".3"'))+P(bd,'none',OUT);
 let k=G(E(0,0,15,18,FUR,OUT)+E(1,2,6,8,'#6d4a34'),'translate(160 126) rotate(-14)')
 +P(sm([[280,232],[296,236],[309,228],[310,258],[298,266],[284,262]]),'#f3efc4',8)+P('M296 236V263','none',5)
 +P(sm([[234,206],[246,226],[272,232],[298,228],[312,212]],false),'none',8)
 +P(sm([[292,162],[316,160],[332,174],[330,194],[314,202],[298,190]]),'#5d4c47',8)+P('M316 190q2 -8 9 -6','none',5)
 +P('M262 196L214 184M262 206L210 206M264 216L218 230','none',4.5)
 +'';
 s+=G(k,'translate(144 50)');
 if(sc)s+=G(scooter(0),'translate(500 392) scale(4.6)');
 s+=arm(318,330,sc?-76:-40+a*46,sc?86:50);
 return G(s,'scale(.2) translate(-200 -300)')}
// Bier-Tauchscooter: Fass mit Schraube hinten, die drei Lampen leuchten im Spiel je Ladung
const scooter=n=>G(P('M-37 -9h-8v18h8','#4a4f57',3)+E(-49,-9,4,9,'#dfe6e8',3)+E(-49,9,4,9,'#dfe6e8',3)
 +P('M-14 -17Q-8 -30 6 -28','none',7)+P('M-14 -17Q-8 -30 6 -28','none',3,'#d8392f')
 +P(sm([[-36,-15],[0,-20],[28,-17],[28,17],[0,20],[-36,15]]),'#a8703c',3.6)+P('M-34 -5H28M-34 6H28','none',1.8,C.wood2)+P('M-26 -17V17M18 -18V18','none',6)+P('M-26 -16V16M18 -17V17','none',2.8,'#c9d0d4')
 +P('M29 -16Q50 -10 50 0Q50 10 29 16Z','#ffcf4d',3.6)+P('M36 -7q6 3 7 7','none',2.6,'#fffaf0')
 +[0,1,2].map(i=>E(-15+i*12,0,4.6,4.6,i<n?'#ffd64a':'#4a2c1c',2.4)).join(''));
const flasche=(w=14)=>G(E(0,0,22,22,'#ffeca0',0,'opacity=".5"')+G(P('M-4 -23H4V-12Q9 -8 9 -1V17Q9 20 6 20H-6Q-9 20 -9 17V-1Q-9 -8 -4 -12Z','#8a4f22',3.4)+P('M-9 2H9V13H-9Z','#fff0cf',2.4)+E(0,7.5,3,3,'#d8392f')+P('M-5 -23H5V-18H-5Z','#ffcf4d',2.6)+P('M-5 -5v4','none',2.4,'#d99a5a'),`rotate(${w})`));
// Boot: Wasserlinie bei y=0, Bug nach rechts
const boot=u=>G((u==null?'':G(flucht(u),'translate(-4 4) scale(.95)'))+P('M-66 -14Q-60 22 -34 26H36Q66 20 82 -20Q40 -8 -66 -14Z','#a8482b',4.5)+P('M-62 0Q10 10 74 -4','none',3,C.bark3)+P('M-68 -15Q10 -6 84 -21','none',10)+P('M-68 -15Q10 -6 84 -21','none',4.5,'#d9a066')+P('M-60 -30L-84 40','none',9)+P('M-60 -30L-84 40','none',4,'#d9a066')+P(sm([[-82,32],[-90,56],[-98,60],[-92,34]]),'#d9a066',3.4));
const haken=()=>P('M0 -16V6a10 10 0 1 1 -20 0l5 3','none',9)+P('M0 -16V6a10 10 0 1 1 -20 0l5 3','none',4.4,'#dfe6e8')+E(0,-18,4,4,'#dfe6e8',2.6)+P('M-20 6q-10 2 -8 11q8 4 6 12','none',8)+P('M-20 6q-10 2 -8 11q8 4 6 12','none',4,'#e98a8a');
// Hecht, Blick nach links, Maul offen
const hecht=()=>P(sm([[70,-4],[96,-26],[92,0],[98,24],[70,8]]),'#5c7a35',4)+P(sm([[38,-14],[56,-34],[62,-12]]),'#5c7a35',4)+P(sm([[34,14],[50,32],[58,12]]),'#5c7a35',4)
 +P('M-92 -10Q-60 -14 -40 -20Q20 -28 74 -6V8Q20 26 -36 20Q-60 18 -86 20Q-66 8 -50 4Q-70 0 -92 -10Z','#7f9f45',4.4)+P('M-30 14Q20 20 66 5','none',5,'#dfe3a8')+P('M-84 -8l3 8l6 -6l3 8l6 -6l3 8M-78 17l4 -7l5 6l4 -8l5 5','none',2.4,'#17110d')
 +[[0,-8],[18,-10],[36,-6],[8,4],[28,4],[48,1]].map(([x,y])=>E(x,y,5,3,'#cfd98a')).join('')+E(-38,-10,7,7,'#ffd64a',3)+E(-40,-9,2.6,4,INK)+P('M-50 -20l18 3','none',4)+P('M-16 -8q6 10 0 20','none',3);
const pflanze=(x,y,h,n=4,c=['#3f8a4e','#5fa84f'])=>{let s='';for(let i=0;i<n;i++){const X=x+(i-(n-1)/2)*13,H=h*r(.7,1),z=i%2?1:-1,p=[];for(let j=0;j<=5;j++)p.push([X+Math.sin(j*1.5+i)*8*z,y-H*j/5]);const q=[...p.map(([a,b],j)=>[a-(5-j)*1.3-1,b]),...p.reverse().map(([a,b],j)=>[a+j*1.3+1,b])];s+=P(sm(q),c[i%2],3.4)}return s};
// Kaputter E-Scooter, liegt schief am Grund. Den Strom zeichnet das Spiel
const escooter=()=>G(P('M-34 0H22L32 -52','none',13)+P('M-34 0H22L32 -52','none',7,'#39b98a')+P('M20 -56L44 -50','none',9)+P('M20 -56L44 -50','none',3.6,'#5d6670')+E(-36,3,9,9,'#4a4f57',4)+E(-36,3,3,3,'#dfe6e8')+E(28,4,9,9,'#4a4f57',4)+E(28,4,3,3,'#dfe6e8')+P('M-16 -7H6V5H-16Z','#ffcf4d',3)+P('M-3 -6l-5 6h5l-3 5','none',2.4),'rotate(-14)');
const blitz=()=>P('M-3 -13L7 -4L0 -2L6 11L-8 0L-1 -2Z','#fff04a',2.6);
const fahrrad=()=>G([-30,30].map(x=>E(x,-18,18,18,'none',7)+`<circle cx="${x}" cy="-18" r="18" fill="none" stroke="#b5673a" stroke-width="3"/>`+P(`M${x-16} -18h32M${x} -34v32M${x-11} -29l22 22M${x+11} -29l-22 22`,'none',1.4)).join('')+P('M-30 -18L-12 -46H18L0 -18ZL-16 -54M30 -18L16 -56L26 -60M-23 -54H-9','none',8)+P('M-30 -18L-12 -46H18L0 -18ZL-16 -54M30 -18L16 -56L26 -60M-23 -54H-9','none',3.6,'#c8652b'),'rotate(-8)');
const wagen=()=>G(P('M-40 -54L-26 -50L-18 -16H26L34 -48H-26','#8fa6ad',0,'','opacity=".45"')+P('M-46 -56L-28 -50L-18 -14H28L36 -48H-28M-14 -14L-20 -4H28','none',8)+P('M-46 -56L-28 -50L-18 -14H28L36 -48H-28M-14 -14L-20 -4H28','none',3.4,'#c9d0d4')+P('M-14 -47L-8 -16M2 -47V-16M18 -47L14 -16M-24 -36H32M-21 -25H30','none',2.4)+E(-18,1,5,5,'#4a4f57',3)+E(24,1,5,5,'#4a4f57',3)+P('M-50 -57h9','none',8,'#d8392f'),'rotate(11)');
const anker=()=>E(0,-46,8,8,'none',8)+`<circle cx="0" cy="-46" r="8" fill="none" stroke="#8a949b" stroke-width="3.4"/>`+P('M0 -38V24M-16 -26H16M-34 0Q-28 26 0 26Q28 26 34 0M-42 6L-34 -4L-24 5M42 6L34 -4L24 5','none',13)+P('M0 -38V24M-16 -26H16M-34 0Q-28 26 0 26Q28 26 34 0M-42 6L-34 -4L-24 5M42 6L34 -4L24 5','none',6.5,'#8a949b');
// Wels, Maul nach links
const wels=auf=>P(sm([[-70,-20],[-40,-46],[10,-48],[70,-30],[70,36],[0,44],[-50,38],[-72,20]]),'#5b6358',5)+(auf?P(sm([[-74,-20],[-56,-28],[-34,-6],[-36,16],[-58,32],[-76,24]]),'#3a1518',5)+E(-48,10,10,9,'#c65b5b'):P('M-74 4Q-54 12 -36 0','none',5))+E(-22,-26,7,7,'#ffd64a',3)+E(-24,-25,2.8,3.4,INK)+P('M-34 -38l18 6','none',4.5)+P('M-66 -18Q-96 -34 -104 -62M-64 24Q-90 26 -104 48M-58 28Q-74 44 -76 62','none',7)+P('M-66 -18Q-96 -34 -104 -62M-64 24Q-90 26 -104 48M-58 28Q-74 44 -76 62','none',3,'#8b9485')+P('M0 -16q12 16 0 32','none',4);
// Rotor der Turbine und sein Gehäuse, getrennt, damit sich nur der Rotor dreht
const rotor=q=>[0,1,2,3,4].map(i=>G(P(`M0 0C${q*.5} ${-q*.12} ${q*.62} ${-q*.6} ${q*.18} ${-q*.9}C${-q*.05} ${-q*.6} ${-q*.1} ${-q*.3} 0 0Z`,'#c9d0d4',3.4),`rotate(${i*72})`)).join('')+E(0,0,q*.2,q*.2,'#d8392f',3.6);
const gehaeuse=q=>E(0,0,q+9,q+9,'#8a949b',4.5)+E(0,0,q,q,'#0f2d3a',4);
const lampe=an=>(an?E(0,-9,22,22,'#ff5a3c',0,'opacity=".35"'):'')+P('M-8 0V-9a8 8 0 0 1 16 0V0Z',an?'#ff5a3c':'#8e3a2c',3.4)+P('M-11 1H11','none',6,'#4a4f57')+(an?P('M-19 -20l-7 -5M19 -20l7 -5M0 -26v-9','none',3.6,'#ffd64a'):'');
// Höhle am Grund, der Wels schaut links heraus. Boden bei y=0
const hoehle=()=>{sd=8;const d=sm([[-96,8],[-102,-50],[-74,-92],[-14,-112],[56,-106],[98,-62],[96,8]]),e=sm([[-104,2],[-98,-44],[-52,-72],[14,-58],[30,2]]);return P(d,'#7f8a84')+clip(d,[...Array(16)].map(()=>E(r(-90,90),r(-104,0),r(12,24),r(7,13),R()<.5?'#97a39b':'#69736d')).join('')+P(e,'#12303f',4.5))+P(d,'none',4.6)};
// Biber taucht von vorn auf, mit einer Schlingpflanze auf dem Kopf. Wasserlinie bei y=0
const auftauch=()=>{const h=G(G(img('main',847,1014),'translate(-20 -20)')+[333,472].map(x=>E(x,309,25,20,'#b57d51')+eyeDot(x,310,1.25)).join(''),'scale(.32) translate(-405 -540)');
 return clip('M-64 -260H46L48 -70Q50 -50 66 6H-66Z',h)+G(P(sm([[-30,-6],[-10,-14],[6,-4],[26,-10],[34,2],[10,8],[-20,6]]),'#5fa84f',3.4)+P('M22 0q8 10 4 24','none',7)+P('M22 0q8 10 4 24','none',3.4,'#3f8a4e'),'translate(-4 -108)')};
// Biberbau von innen, 640 x 700. Der Einstieg im Wasser liegt bei x = 250 bis 390, das Wasser zeichnet das Spiel
function bau(){sd=77;const X=125;let s='<radialGradient id="licht"><stop offset="0" stop-color="#ffd98a" stop-opacity=".95"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient><rect width="640" height="700" fill="#3a2417"/>';
 for(let i=0;i<44;i++)s+=E(r(0,640),r(0,450),r(5,13),r(4,8),R()<.5?'#2c1a10':'#4d3220');
 const kup='M20 470Q16 150 195 130Q374 150 370 470Z';let k=P(kup,'#6d4a34')+clip(kup,E(195,300,220,190,'url(#licht)'));
 for(let i=0;i<34;i++){const a=Math.PI*(1+i/33),x=195+Math.cos(a)*184,y=440+Math.sin(a)*300,w=a*57.3+90+r(-24,24),l=r(44,66);k+=G(P(`M${-l} 0H${l}`,'none',19)+P(`M${-l} 0H${l}`,'none',12,i%3?'#a8703c':'#8a5636')+E(l,0,4.5,6.5,'#e3b57a',2.4),`translate(${f(x)} ${f(y)}) rotate(${f(w)})`)}
 k+=P('M195 150V206','none',4)+P('M182 208H208L212 240H178Z','#ffd64a',4)+P('M180 206H210M176 242H214','none',6);
 k+=P('M66 330H142','none',12)+P('M66 330H142','none',6,'#d9a066')+G(flasche(0),'translate(84 306) scale(.9)')+G(flasche(0),'translate(108 306) scale(.9)')+G(stein(),'translate(130 309) scale(.62)');
 k+=P('M258 268H322V324H258Z','#d9a066',4.5)+P('M265 275H315V317H265Z','#a9d6e6',3)+G(bib({art:'steh'}),'translate(290 316) scale(.42)')+auge(292.7,285.5,'n').replace('<ellipse','<g transform="translate(292.7 285.5) scale(.09) translate(-292.7 -285.5)"><ellipse')+'</g>';
 s+=G(k,`translate(${X} 0)`)+P('M-10 452H245Q257 470 249 720H-10ZM650 452H395Q383 470 391 720H650Z','#8a5636',4.5)+P('M-10 450H243M650 450H397','none',9)+P('M-10 450H243M650 450H397','none',4,'#d9b27a');
 for(let i=0;i<50;i++){const x=r(0,640);if(x<236||x>404)s+=E(x,r(480,690),r(5,11),r(4,7),R()<.5?'#6d4028':'#a8703c')}
 return s+G(leaf(332,440,26,12,3.4)+P('M44 446q14 -26 44 -20q18 4 18 20Z','#d8392f',4)+P('M44 446H108','none',5),`translate(${X} 0)`)}
// Treibender Baumstamm, waagerecht, 136 lang
const treibholz=()=>{sd=12;const d='M-62 -15H60Q68 -14 68 0Q68 14 60 15H-62Q-70 12 -70 0Q-70 -12 -62 -15Z';return P('M-20 -14L-28 -32L-18 -33L-8 -14ZM22 14L34 29L41 24L34 13Z',C.bark,3.6)+P(d,C.bark)+clip(d,[...Array(12)].map(()=>{const x=r(-60,50),y=r(-11,11);return P(`M${f(x)} ${f(y)}q10 -2 ${f(r(16,30))} 0`,'none',r(2,4),R()<.5?C.bark2:C.bark3)}).join('')+P('M-70 7H70V20H-70Z','#3a120c',0,'','opacity=".3"'))+P(d,'none',4.4)+E(61,0,8,14.5,'#d9a066',3.6)+E(61,0,3.4,7,'none')+P('M61 -7a4 7 0 1 0 2 12','none',2,C.wood2)};
// Fisch aus dem Schwarm, Blick nach links
const fisch=u=>P(sm(u?[[10,0],[22,-10],[19,1],[24,9]]:[[10,0],[23,-7],[19,2],[21,11]]),'#d98a3a',3)+P(sm([[-18,1],[-6,-9],[8,-6],[13,0],[8,7],[-6,9]]),'#f2ae4e',3.2)+P('M-2 -7q4 7 0 14','none',2.2)+E(-10,-1.5,2,2.6,INK)+P('M4 -3h4M3 2h5','none',2,'#fbe0a4');
// Greifer eines Baggers, Nullpunkt in der Mitte, hängt am Seil
const greifer=()=>P('M-14 -44H14V-22H-14Z','#5d6670',4)+[-1,1].map(z=>G(P('M0 -24L30 -12L40 14L22 34L4 30L14 12L0 -4Z','#f0b429',4.4)+P('M22 34l-3 9l-6 -8M12 32l-4 8l-5 -9','#c9d0d4',3)+P('M8 -14L26 -6L32 12','none',3,'#ffe08a')+E(0,-14,5,5,'#4a4f57',3),`scale(${z} 1)`)).join('')+P('M-10 -38l8 10M0 -40l8 10','none',3,'#ffd64a');
// Ausflugsdampfer, Wasserlinie bei y=0, fährt nach links. Die Schraube am Heck rechts zeichnet das Spiel dazu
const dampfer=()=>{let s=P('M-26 -84H4L8 -128H-22Z','#d8392f',4.4)+P('M-23 -116H7','none',8,'#fff0cf')+P('M-96 -46H98V-84H-84Z','#fffaf0',4.4)+P('M-100 -86H108','none',11)+P('M-100 -86H108','none',5,'#d9a066');
 for(let i=0;i<6;i++)s+=P(`M${-74+i*28} -74h17v16h-17Z`,'#a9d6e6',3);
 return s+P('M-148 -48Q-60 -38 140 -48L128 26Q124 40 104 40H-92Q-128 32 -148 -48Z','#3f7fa8',5)+P('M-140 -14Q-20 -4 134 -12','none',6,'#fff0cf')+P('M-132 8Q-20 18 131 12L128 26Q124 40 104 40H-92Q-120 34 -132 8Z','#c8452f',3.6)+P('M108 36Q128 44 126 66','none',12)+P('M108 36Q128 44 126 66','none',5.5,'#8a949b')};
// Alle Bilder für assets/wasser.webp. BAU ist zu groß dafür und wird eine eigene Datei
const NASS={};
for(let i=0;i<6;i++)NASS['schwimm'+i]=()=>schwimm({p:i/6});for(let i=0;i<2;i++){NASS['rase'+i]=()=>schwimm({p:i*.5+.25,scooter:1});NASS['boot'+i]=()=>boot(i);NASS['wels'+i]=()=>wels(i);NASS['lampe'+i]=()=>lampe(i)}
NASS.bootleer=()=>boot(null);NASS.scooter=()=>scooter(3);NASS.flasche=()=>flasche();NASS.haken=()=>haken();NASS.hecht=()=>hecht();NASS.anker=()=>anker();
for(let i=0;i<3;i++)NASS['kelp'+i]=()=>(sd=31+i,pflanze(0,0,118,3));NASS.kraut=()=>(sd=35,pflanze(0,0,54,4));
NASS.escooter=()=>escooter();NASS.blitz=()=>blitz();NASS.fahrrad=()=>fahrrad();NASS.wagen=()=>wagen();NASS.hoehle=()=>hoehle();NASS.auftauch=()=>auftauch();
NASS.treibholz=()=>treibholz();NASS.greifer=()=>greifer();NASS.dampfer=()=>dampfer();for(let i=0;i<2;i++)NASS['fisch'+i]=()=>fisch(i);
NASS.rotor=()=>rotor(40);NASS.gehaeuse=()=>gehaeuse(40);
