const FUR='#b37b51',BEL='#cc9b71',TAIL='#5d4436';
// Gliedmaßen: erst alle Konturen, dann alle Füllungen, damit sie verschmelzen
const tubes=(L,o,c=FUR)=>L.map(([p,w])=>P(sm(p,false),'none',w+2*o)).join('')+L.map(([p,w])=>P(sm(p,false),'none',w,c)).join('');
const rot=(x,y,a,l)=>[x+Math.cos(a)*l,y+Math.sin(a)*l];
function hand(x,y,a,k){return [-.75,0,.75].map(d=>[[[x,y],rot(x,y,a+d,34*k)],19*k])}
function tailShape(b,ctrl,w,o,lines){ // Mittellinie -> Kelle
 const L=[],Q=[],n=ctrl.length-1;ctrl.forEach(([x,y],i)=>{const a=ctrl[Math.max(0,i-1)],c=ctrl[Math.min(n,i+1)],g=Math.atan2(c[1]-a[1],c[0]-a[0])+Math.PI/2,k=w*[.3,.62,.9,1,.62][i]/2;L.push(rot(x,y,g,-k));Q.unshift(rot(x,y,g,k))});
 const d=sm([...L,...Q]);let s='';for(const t of [-.25,.25])s+=P(sm(ctrl.map(([x,y],i)=>{const a=ctrl[Math.max(0,i-1)],c=ctrl[Math.min(n,i+1)],g=Math.atan2(c[1]-a[1],c[0]-a[0])+Math.PI/2;return rot(x,y,g,w*t*[.3,.62,.9,1,.8][i])}),false),'none',o*.5);
 for(let i=1;i<n;i++){const l=L[i],q=Q[n-i],m=ctrl[i],u=ctrl[i+1];s+=P(sm([l,[m[0]+(u[0]-m[0])*.22,m[1]+(u[1]-m[1])*.22],q],false),'none',o*.5)}
 return P(d,TAIL)+clip(d,s)+P(d,'none',o*2)}
// Arm und Bein direkt aus Main geschnitten; z=-1 linke, z=1 gespiegelte Seite
const armM=(x,y,a,k,z=-1,cut=258)=>G(clip(`M30 478H${cut}V588H30Z`,G(img('main',847,1014),'translate(-20 -20)')),`translate(${x} ${y}) scale(${-z} 1) rotate(${a}) scale(${k}) translate(${-cut+8} -533)`);
const legM=(x,y,a,k,z=-1)=>G(clip('M200 853H318V965H200Z',G(img('main',847,1014),'translate(-20 -20)')),`translate(${x} ${y}) scale(${-z} 1) rotate(${a}) scale(${k}) translate(-282 -858)`);
// Freifall von vorn. p = Phase 0..1 des Flatterns; Koordinaten wie Main (807x974)
const eyeDot=(x,y,k)=>E(x,y-3*k,10*k,11*k,INK)+P(`M${x-20*k} ${y+11*k}q${18*k} ${-5*k} ${40*k} ${2*k}`,'none',8*k);
function fall(p,o2={}){sd=5;const brk=o2.brake;const a=Math.sin(p*6.283),b=Math.cos(p*6.283),o=8;let s='';
 s+=tailShape(0,[[440,560],[500+a*8,400],[560+a*22,250],[575-a*24,110],[560-a*100,0]],190,o);
 // Beine: Bauch ist tiefster Punkt, Füße wehen hoch
 s+=legM(brk?250:266,brk?735:768,(brk?84:100)+a*13,1.6,-1)+legM(brk?560:544,brk?735:768,(brk?84:100)-a*13,1.6,1);
 s+=armM(268,590,(brk?9:31)-a*(brk?8:13),brk?1.25:1.12,-1)+armM(542,590,(brk?9:31)+a*(brk?8:13),brk?1.25:1.12,1);
 const bd=sm([[290,500],[225,600],[205,700],[250,800],[345,850],[405,858],[465,850],[560,800],[605,700],[585,600],[520,500]]);
 s+=P(bd,FUR)+clip(bd,E(405,715,142,128,BEL)+P('M560 480C640 640 600 800 420 870L640 880V480Z','#8f5d3b',0,'','opacity=".35"'))+P(bd,'none',o*2);
 // Kopf: Original aus Main, leicht gekippt
 let h=P(sm([[262,470],[300,520],[405,545],[510,520],[560,470],[405,440]]),FUR,o*2)+P(sm([[366,522],[405,532],[446,518]],false),'none',12);
 h+=clip('M285 205H535L532 268L522 288L560 338L584 385L590 430L578 475L562 501H252L234 450L230 400L246 350L300 265Z',G(img('main',847,1014),'translate(-20 -20)'));
 if(!o2.x)h+=[333,472].map(x=>E(x,309,25,20,'#b57d51')+eyeDot(x,310,1.25)).join('');
 if(o2.helm)h+=helmet(408,230,6.1,-2);
 s+=G(h,`rotate(${-5+a*2.5} 405 500) translate(0 ${b*5})`);
 return brk?G(s,'translate(405 600) scale(1.1 .84) translate(-405 -600)'):s}
// Seitenansicht, fliegt nach links. spread: 1 = Arme/Beine offen, 0 = angelegt
function fly(spread,p,o2={}){sd=9;const a=Math.sin(p*6.283),o=14;let s='';
 s+=tailShape(0,[[1400,860],[1600,800-a*14],[1800,740-a*24],[1980,700+a*8],[2120,690+a*46]],230-60*(1-spread),o);
 const q=spread;
 // Beine und hinterer Arm hinter dem Körper
 s+=legM(1430,865,-98-q*30+a*7,2.6)+legM(1385,985,-92-q*14-a*7,2.7);
 if(q>.5)s+=armM(900,740,112+a*9,1.55);
 const bd=sm([[660,800],[720,930],[850,1035],[1020,1165],[1220,1195],[1400,1090],[1480,930],[1430,780],[1280,690],[1080,670],[880,680],[740,700]]);
 s+=P(bd,FUR)+clip(bd,E(1120,1180,300,125,BEL,0,'transform="rotate(5 1120 1180)"')+P('M700 640H1500V880C1300 700 1000 720 700 760Z','#8f5d3b',0,'','opacity=".28"'))+P(bd,'none',o*2);
 // Kopf aus der Seitenansicht
 let h=clip('M0 0H1010V800L905 905L760 870L705 922L640 962L600 990H0Z',img('side',1423,2048))+P('M538 596q34 -10 74 2','none',17)+(o2.helm?helmet(715,425,8.6,14):'');
 s+=E(735,890,95,62,FUR)+G(h,'rotate(-6 800 850)');
 // vorderer Arm
 s+=armM(910,945,q>.5?-128+a*9:-176+a*4,1.6,-1,226);
 return s}
// Mittelpunkt auf 0,0 in Bildschirmgröße (k=1: ca. 250 px)
const POSE={frei:p=>G(fall(p),'scale(.29) translate(-405 -500)'),
 kipp:p=>G(fly(1,p),'rotate(-38) scale(.17) translate(-1130 -850)'),
 kopf:p=>G(fly(0,p),'rotate(-80) scale(.17) translate(-1130 -850)')};
const wind=(w,h,n,p,op=.9)=>{sd=3;let s='';for(let i=0;i<n;i++){const x=r(16,w-16),l=r(40,90),v=1+Math.floor(r(0,2)),y=((r(0,1)-p*v)%1+1)%1*(h+120)-60;s+=P(`M${f(x)} ${f(y)}v${f(l)}`,'none',4,'#fff',`opacity="${op}"`)}return s};
function sheet(){const N=[['1','FREIFALL',POSE.frei(.25)],['2','FLATTERN',POSE.frei(.75)],['3','ABKIPPEN',POSE.kipp(.2)],['4','KOPFSPRUNG',POSE.kopf(.2)]];let s='<rect width="1480" height="560" fill="#cfe3c9"/>';
 N.forEach(([n,t,g],i)=>{const x=20+i*365;s+=`<svg x="${x}" y="20" width="345" height="520"><rect width="345" height="520" rx="18" fill="${i%2?'#b7d1ae':'#c3d9bd'}"/>${wind(345,450,9,i*.23)}${G(g,'translate(172 235)')}${P(sm([[70,462],[172,458],[276,463],[279,484],[275,505],[172,508],[71,504],[67,484]]),'#b57b48',4.5)}${T(n+'  '+t,172,493,24,'#fff6dc','middle',5)}</svg>`});
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1480" height="560">${s}</svg>`}
function anim(i,N){const t=i/N;let g;if(t<.5)g=POSE.frei(t*4);else if(t<.58)g=POSE.kipp(t*4);else if(t<.92)g=POSE.kopf(t*8);else g=POSE.kipp(t*4);
 const fast=t>=.58&&t<.92;return `<svg xmlns="http://www.w3.org/2000/svg" width="390" height="460"><rect width="390" height="460" fill="#c3d9bd"/>${[40,130,215,300].map(x=>`<rect x="${x}" width="34" height="460" fill="#b2cda6"/>`).join('')}${wind(390,460,fast?16:9,t*4)}${G(g,`translate(195 ${225+Math.sin(t*25.1)*5+(fast?14:0)})`)}</svg>`}
