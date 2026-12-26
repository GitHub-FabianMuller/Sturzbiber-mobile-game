// Musik und Geräusche. Alles wird beim Laden berechnet, es gibt keine Tondateien und keine fremden Rechte.
// Das Spiel ruft nur Ton.fx(name), Ton.abspielen/aufhoeren und einmal je Bild Ton.takt(...) auf.
// Fällt der Ton aus irgendeinem Grund aus, läuft das Spiel stumm weiter.
const Ton=(()=>{
const SR=32000,PI2=Math.PI*2;
// ---- Klangbausteine ----
// Eigener Zufall mit festem Start: Die Musik klingt auf jedem Handy gleich
let saat=7;
const zufall=()=>((saat=saat*16807%2147483647)-1)/2147483646;
const rausch=()=>zufall()*2-1;
const hz=n=>440*Math.pow(2,(n-69)/12);
const puffer=sek=>new Float32Array(Math.ceil(sek*SR));
const verlauf=(p,t)=>{ // Punkte [Zeit,Wert] gerade verbinden
  for(let i=1;i<p.length;i++)if(t<p[i][0]){const [a,x]=p[i-1],[b,y]=p[i];return x+(y-x)*Math.max(0,(t-a)/(b-a))}
  return p[p.length-1][1];
};
// Filter mit drei Ausgängen: tief, mitte, hoch
function filter(){
  let a=0,b=0;const f={tief:0,mitte:0,hoch:0};
  f.los=(x,frq,q)=>{
    const g=Math.tan(Math.PI*Math.min(frq,SR*0.45)/SR),k=1/q,h=(x-(g+k)*a-b)/(1+g*(g+k)),m=g*h+a,l=g*m+b;
    a=g*h+m;b=g*m+l;f.tief=l;f.mitte=m*k;f.hoch=h;return f;
  };
  return f;
}
// Sägezahn und Rechteck ohne Kratzen in den Höhen
const knick=(p,d)=>p<d?(p/=d,p+p-p*p-1):p>1-d?(p=(p-1)/d,p*p+p+p+1):0;
const saege=(p,d)=>2*p-1-knick(p,d);
const rechteck=(p,d)=>(p<0.5?1:-1)+knick(p,d)-knick((p+0.5)%1,d);
// Gezupfte Saite
function saite(frq,sek,hell){
  const o=puffer(sek),n=Math.round(SR/frq-0.5),r=new Float32Array(n);let v=0;
  for(let i=0;i<n;i++)r[i]=v+=(rausch()-v)*hell;
  for(let i=0,j=0;i<o.length;i++){const k=(j+1)%n;o[i]=r[j];r[j]=0.4965*(r[j]+r[k]);j=k}
  return o;
}
// Stimme: ton und die beiden Klangfarben f1,f2 als Verlauf. Damit sagt der Biber „Au!“ und rülpst.
function stimme(sek,{ton,f1,f2,rau=0,luft=0.04,huelle}){
  const o=puffer(sek),a=filter(),b=filter(),c=filter();let p=0,z=0;
  for(let i=0;i<o.length;i++){
    const t=i/SR;if(i%64===0)z=rausch();
    const f=verlauf(ton,t)*(1+rau*z),d=f/SR;p=(p+d)%1;
    const q=saege(p,d)*(1-rau*0.8*Math.abs(z))+rausch()*luft;
    o[i]=(a.los(q,verlauf(f1,t),6).mitte+0.7*b.los(q,verlauf(f2,t),8).mitte+0.12*c.los(q,2700,6).mitte)*verlauf(huelle,t);
  }
  return o;
}
const dazu=(ziel,q,t=0,v=1)=>{const a=Math.round(t*SR);for(let i=0;i<q.length&&a+i<ziel.length;i++)ziel[a+i]+=q[i]*v;return ziel};
const male=(sek,fn)=>{const o=puffer(sek);for(let i=0;i<o.length;i++)o[i]=fn(i/SR,i);return o};
// Ton mit gleitender Höhe: von a nach b
function gleiten(a,b,sek,abkling){let p=0;return male(sek,t=>{p+=a*Math.pow(b/a,t/sek)/SR;return Math.sin(PI2*p)*Math.exp(-t*abkling)*Math.min(1,t*400,(sek-t)*200)})}
function zisch(sek,von,bis,q,huelle,art='mitte'){const f=filter();return male(sek,t=>f.los(rausch(),von*Math.pow(bis/von,t/sek),q)[art]*verlauf(huelle,t))}
function blech(n,sek,o={}){ // gestopfte Trompete
  const f=filter(),z0=hz(n);let p=0;
  return male(sek,t=>{
    const c=(o.falsch||0)+(o.rutsch||0)*Math.max(0,1-t/0.09)+(o.fall||0)*Math.max(0,t-sek*0.4)/sek+(o.beben||14)*Math.sin(PI2*(o.takt||5.6)*t)*Math.min(1,t*5);
    const d=z0*Math.pow(2,c/1200)/SR;p=(p+d)%1;const w=saege(p,d),e=Math.min(1,t/0.018)*Math.min(1,(sek-t)/0.035);
    f.los(w,900+1500*Math.min(1,t/0.07)*(0.75+0.25*Math.exp(-t*5)),1.6);return (f.mitte*0.75+f.tief*0.22)*e;
  });
}
function klarinette(n,sek,o={}){
  const f=filter(),z0=hz(n);let p=0;
  return male(sek,t=>{
    const c=(o.falsch||0)+(o.rutsch||0)*Math.max(0,1-t/0.09)+(o.beben||9)*Math.sin(PI2*(o.takt||5.1)*t)*Math.min(1,t*4);
    const d=z0*Math.pow(2,c/1200)/SR;p=(p+d)%1;const e=Math.min(1,t/0.022)*Math.min(1,(sek-t)/0.04);
    return f.los(rechteck(p,d)*0.6+rausch()*0.02,Math.min(5000,z0*3.4)*(0.6+0.4*e),0.8).tief*e;
  });
}
// ---- Musik: Elektro-Swing, für jedes Level ein eigenes Stück als Schleife ----
const SWING=0.63;
// Akkorde: Bass (Grundton, Terz, Quinte) und Griff
const AKK={
  c:[[36,39,43],[63,67,69,72]],f:[[41,44,36],[62,65,68,72]],g:[[43,35,38],[62,65,67,71]],
  a:[[44,36,39],[63,66,68,72]],C:[[36,40,43],[64,67,70,72]],d:[[38,42,45],[62,66,69,72]],
  e:[[39,43,34],[63,67,70,72]],F:[[41,45,36],[63,65,69,72]],B:[[34,38,41],[62,65,68,70]],s:[[44,36,39],[63,65,68,72]]};
// Je Takt zwei Akkorde (halbe Takte)
const TEIL_A='cc ff gg cc cc ff ag cc',TEIL_B='CC CC ff ff dd dd gg gg';
// Melodie: acht Achtel je Takt. Punkt = Pause, Strich = Ton halten
const KLAR_A='G4 . C5 E5 . D5 C5 .|A4 . C5 D5 . C5 A4 .|G4 B4 D5 F5 . E5 D5 B4|C5 - - . G5 . G5 .|G4 . C5 E5 . D5 C5 .|F5 . E5 D5 . C5 A4 .|G#5 F5 E5 C5 B4 D5 F5 D5|C5 . C5 . C5 - - .';
const BLECH_A='. E5 E5 . C5 . A#4 .|. D5 D5 . C5 . A4 .|G4 A4 G4 F4 D5 - B4 .|C5 . E5 . G5 - - .|. E5 E5 . C5 . A#4 .|. F5 F5 . D5 . C5 .|E5 . C5 . D5 . B4 .|C5 - - . . . G4 B4';
const KLAR_B='E#5 - - G5 - - B&5 -|G5 - - E#5 - - C5 -|A5 - - G5 F5 - - -|C5 . D5 . F5 . A5 .|A#5 - - F#5 - - D5 -|C5 . D5 . F#5 . A#5 .|G5 G5 . G5 . F5 . D5|B4 . D5 . F5 . G5 .';
// c-Moll: E und A sind ohne Zeichen es und as. A# = a, E# = e, G# = ges, B& = b
const STUFE={C:0,D:2,E:3,'E#':4,F:5,'F#':6,'G#':6,G:7,A:8,'A#':9,'B&':10,B:11};
const midi=x=>12*(+x.slice(-1)+1)+STUFE[x.slice(0,-1)];
// Level 2 gemütlich in Es-Dur, Level 3 eine hektische Jagd in c-Moll
const FLUG_A='B&4 - C5 E5 - - G5 -|G5 - E#5 C5 - - B&4 -|C5 - D5 F5 - - A#5 -|A5 - F5 D5 - - . .|B&4 - C5 E5 - - G5 -|B&5 - G5 E#5 - - C5 -|A#4 C5 E5 F5 A5 - F5 D5|E5 - - - - - . .';
const FLUG_B='C5 - E5 A5 - - G5 -|A5 - F5 E5 - - C5 -|B&4 - E5 G5 - - F5 -|E#5 - G5 B&5 - - . .|A#5 - G5 F5 - - E5 -|C5 . F5 . A#5 . C6 .|B&5 - - A5 - - F5 -|D5 . F5 . A5 . B&4 .';
const JAGD_A='C5 D5 E5 D5 C5 . G4 .|C5 D5 E5 F5 E5 . C5 .|D5 E5 F5 E5 D5 . B4 .|E5 . D5 . C5 - . .|C5 D5 E5 F5 G5 . E5 .|A5 G5 F5 E5 F5 . C5 .|A5 . G#5 F5 G5 F5 D5 B4|C5 . G4 . C5 . . .';
const JAGD_C='G4 . G4 C5 . E5 . C5|G5 - F#5 G5 . E5 . .|A5 . F5 . C5 . A4 .|G4 . C5 . E5 - . .|F5 . D5 F5 . D5 B4 .|G5 F5 D5 B4 G4 . B4 .|C5 . E5 . G5 . E5 .|C5 . G4 . D5 . B4 .';
// melodie: [Instrument, Noten, ab Takt, Lautstärke, Halbtöne versetzt]. ruhig: ohne Bassdrum auf jedem Schlag. treibt: Snare dazwischen
const STUECKE=[
  {bpm:130,folge:[TEIL_A,TEIL_A,TEIL_B,TEIL_A],luft:[16,20],wirbel:23,melodie:[[klarinette,KLAR_A,0,0.36],[blech,BLECH_A,8,0.6],[klarinette,KLAR_B,16,0.29],[klarinette,KLAR_A,24,0.28],[blech,KLAR_A,24,0.4,-12]]},
  {bpm:104,ruhig:true,folge:['ee CC FF BB ee CC FB ee','ss ss ee CC FF FF BB BB'],melodie:[[klarinette,FLUG_A,0,0.33],[blech,FLUG_B,8,0.42]]},
  {bpm:152,treibt:true,folge:[TEIL_A,'cc cc ff cc gg gg cc cg',TEIL_B],wirbel:23,melodie:[[klarinette,JAGD_A,0,0.34],[blech,JAGD_C,8,0.58],[klarinette,KLAR_B,16,0.26],[blech,KLAR_B,16,0.34,-12]]},
  // Level 4: dieselbe Jagd, tiefer und gemütlicher unter Wasser
  {bpm:138,treibt:true,folge:[TEIL_A,TEIL_B,TEIL_A],wirbel:15,melodie:[[klarinette,JAGD_A,0,0.36,-12],[klarinette,KLAR_B,8,0.32,-12],[blech,BLECH_A,16,0.5],[klarinette,JAGD_A,16,0.24]]}
];
// Zeit eines Achtels in Sekunden, das zweite kommt geswingt später
const achtelVon=schlag=>(takt,i)=>(takt*4+(i>>1)+(i%2?SWING:0))*schlag;
function noten(text,abTakt,achtel){
  const l=[];
  text.split('|').forEach((z,b)=>{const a=z.split(' ');a.forEach((x,i)=>{
    if(x==='.'||x==='-')return;let e=i+1;while(a[e]==='-')e++;
    const t=achtel(abTakt+b,i),bis=e>7?achtel(abTakt+b+1,0):achtel(abTakt+b,e);l.push({n:midi(x),t,sek:(bis-t)*(e>i+1?0.95:0.82)});
  })});
  return l;
}
// Rechnet in kleinen Happen, damit das Menü nicht hängt. Spuren: Rhythmus links/rechts, Melodie, betrunkene Melodie
async function musikBerechnen(pause,{bpm,folge,melodie,luft:stelle=[0,0],wirbel:anlauf,ruhig,treibt}=STUECKE[0]){
  const SCHLAG=60/bpm,FOLGE=folge.join(' ').split(' '),TAKTE=FOLGE.length,LAENGE=Math.round(TAKTE*4*SCHLAG*SR),achtel=achtelVon(SCHLAG);
  saat=7;
  const sp=[0,1,2,3].map(()=>new Float32Array(LAENGE));
  // Was über das Ende hinausklingt, landet am Anfang: So ist die Schleife nahtlos
  const rein=(k,q,t,v)=>{let j=((Math.round(t*SR)%LAENGE)+LAENGE)%LAENGE;const z=sp[k];for(let i=0;i<q.length;i++){z[j]+=q[i]*v;if(++j===LAENGE)j=0}};
  const beide=(q,t,v,seite=0)=>{rein(0,q,t,v*(1-seite));rein(1,q,t,v*(1+seite))};
  // Schlagzeug
  let p=0;const bum=male(0.3,t=>{p+=(46+120*Math.exp(-t*38))/SR;return (Math.sin(PI2*p)*Math.exp(-t*11)+0.35*Math.sin(PI2*1100*t)*Math.exp(-t*160))*Math.min(1,(0.3-t)*40)});
  const kf=filter(),klatsch=male(0.22,t=>kf.los(rausch(),1700,1.1).mitte*(t<0.03?Math.exp(-(t%0.01)*160):Math.exp(-(t-0.03)*24)));
  const becken=(sek,ab)=>{const f=filter();return male(sek,t=>f.los(rausch(),7500,0.8).hoch*Math.exp(-t*ab))};
  const zu=becken(0.06,75),auf=becken(0.22,17),crash=becken(1.6,3);
  await pause();
  const griff={};
  for(const a in AKK){
    if(!FOLGE.some(x=>x.includes(a)))continue;
    const o=puffer(0.24);AKK[a][1].forEach((n,i)=>dazu(o,saite(hz(n),0.24-i*0.006,0.55),i*0.006,0.5));
    griff[a]=o.map((x,i)=>x*Math.exp(-i/SR*13)*Math.min(1,(o.length-i)/300));await pause();
  }
  const bassTon={};
  const bass=n=>bassTon[n]??=male(SCHLAG*0.92,t=>{const w=PI2*hz(n)*t,e=Math.exp(-t*4.2);return (Math.sin(w)+0.6*Math.sin(2*w)*Math.exp(-t*4)+0.4*Math.sin(3*w)*Math.exp(-t*6)+0.3*Math.sin(5*w)*Math.exp(-t*12)+0.2*Math.sin(7*w)*Math.exp(-t*18))*e*Math.min(1,t*250,(SCHLAG*0.92-t)*60)});
  for(let b=0;b<TAKTE;b++){
    const luft=b>=stelle[0]&&b<stelle[1],wirbel=b===anlauf; // ruhiger Mittelteil, danach Anlauf
    if(b%8===0&&!luft)beide(crash,achtel(b,0),ruhig?0.07:0.16);
    for(let i=0;i<4;i++){
      const t=achtel(b,i*2),k=FOLGE[b][i>>1],naechster=AKK[FOLGE[(b+1)%TAKTE][0]][0][0];
      if(!luft&&!wirbel&&!(ruhig&&i%2))beide(bum,t,ruhig?0.45:0.7);
      if(i%2&&!wirbel)beide(klatsch,t,luft||ruhig?0.5:1);
      if(treibt&&!wirbel)beide(klatsch,achtel(b,i*2+1),0.3);
      // Kontrabass läuft auf jedem Schlag, der letzte Ton führt chromatisch in den nächsten Takt
      const [g,z,q]=AKK[k][0];beide(bass(i===3?naechster+(b%2?1:-1):[g,q,FOLGE[b][0]===FOLGE[b][1]?z:g][i]),t,0.5);
      // Gitarre im Swing: kurz auf jeden Schlag, betont auf 2 und 4 und dazu versetzt
      beide(griff[k],t,i%2?1.7:1,-0.3);
      if(i%2===0)beide(griff[k],achtel(b,i*2+1),0.85,-0.3);
      beide(zu,t,0.25,0.25);beide(b%2&&i===3?auf:zu,achtel(b,i*2+1),0.5,0.25);
      if(wirbel)for(let j=0;j<4;j++)beide(klatsch,t+j*SCHLAG/4,0.25+0.05*(i*4+j));
    }
    if(b%4===3)await pause();
  }
  // Knistern wie von einer alten Platte
  for(let i=0;i<LAENGE/SR*7;i++){const j=Math.floor(zufall()*(LAENGE-4)),v=0.03+0.07*zufall()**3;sp[0][j]+=v;sp[1][j+1]-=v}
  let nr=0;
  for(const [spiel,text,ab,v,versatz=0] of melodie)for(const {n:ton,t,sek} of noten(text,ab,achtel)){
    const n=ton+versatz,klang=spiel(n,sek,{rutsch:-60});
    // Betrunken: schiefe Töne, verspätet, hineingeschliffen und mit viel Zittern
    const falsch=(zufall()<0.5?-1:1)*(25+45*zufall()),lall=spiel(n,sek+0.05,{falsch,rutsch:-260*zufall()-80,beben:55,takt:3.7});
    const spaet=t+0.055*zufall();
    // dazu ein Echo im Swing
    for(const [d,e] of [[0,1],[1.5*SCHLAG,0.2],[3*SCHLAG,0.08]]){rein(2,klang,t+d,v*e);rein(3,lall,spaet+d,v*e)}
    if(++nr%8===0)await pause();
  }
  return sp;
}
// ---- Geräusche. Jedes liefert einen fertigen Klang ----
const AU={ton:[[0,300],[0.05,430],[0.3,210]],f1:[[0,820],[0.12,780],[0.3,360]],f2:[[0,1300],[0.12,1150],[0.3,700]],huelle:[[0,0],[0.02,1],[0.17,0.9],[0.31,0]]};
// Ende in den Anfang überblenden, damit eine Schleife nicht knackt
function rund(x,sek){
  const n=Math.round(sek*SR),l=x.length-n;
  for(let i=0;i<n;i++)x[i]=x[i]*(i/n)**0.5+x[l+i]*(1-i/n)**0.5;
  return x.slice(0,l);
}
const GERAEUSCH={
  // Plopp und zwei Schlucke
  bier(){const o=puffer(0.36);dazu(o,gleiten(320,1050,0.07,8),0,0.7);for(const [t,f] of [[0.1,250],[0.22,215]])dazu(o,gleiten(f,f*1.9,0.09,9),t,0.75);return o},
  ruelpser(){return stimme(0.62,{ton:[[0,95],[0.12,118],[0.4,88],[0.62,62]],f1:[[0,420],[0.15,640],[0.62,380]],f2:[[0,900],[0.2,1080],[0.62,760]],rau:0.32,luft:0.25,huelle:[[0,0],[0.04,1],[0.42,0.85],[0.62,0]]})},
  au(){return stimme(0.32,AU)},
  // Ast: dumpfer Schlag, Laub und Holz
  ast(){const o=puffer(0.4);dazu(o,gleiten(330,90,0.16,14),0,0.7);dazu(o,zisch(0.07,1500,800,1.5,[[0,1],[0.07,0]]),0,2);dazu(o,zisch(0.36,4200,2600,0.9,[[0,0],[0.03,0.5],[0.12,0.2],[0.18,0.35],[0.36,0]]),0.03,1);return o},
  knack(){const o=puffer(0.3);for(const [t,v,f] of [[0,1,2100],[0.035,0.7,1500],[0.06,0.9,2600],[0.12,0.45,1300],[0.19,0.3,1900]])dazu(o,zisch(0.04,f,f*0.6,2.5,[[0,1],[0.008,0.45],[0.04,0]]),t,v);dazu(o,gleiten(260,120,0.08,25),0,0.6);return o},
  vogel(){return stimme(0.3,{ton:[[0,900],[0.06,1250],[0.13,800],[0.17,1200],[0.3,650]],f1:[[0,1300],[0.3,1000]],f2:[[0,2300],[0.3,1900]],rau:0.18,luft:0.2,huelle:[[0,0],[0.01,1],[0.12,0.8],[0.15,0.1],[0.18,1],[0.3,0]]})},
  knapp(){const o=puffer(0.16);dazu(o,gleiten(880,900,0.07,22),0,0.6);dazu(o,gleiten(1320,1340,0.1,22),0.055,0.6);return o},
  luecke(){const o=puffer(0.4);dazu(o,zisch(0.3,700,3200,1.4,[[0,0],[0.14,0.7],[0.3,0]]),0,0.8);dazu(o,gleiten(1047,1050,0.14,14),0.12,0.4);dazu(o,gleiten(1568,1572,0.2,12),0.2,0.4);return o},
  schirm(){const o=puffer(0.75);[72,76,79,84,88].forEach((n,i)=>dazu(o,gleiten(hz(n),hz(n)*1.001,0.4,8),i*0.065,0.45));return o},
  // Fallschirm geht auf: Rauschen, dann ein satter Ruck im Stoff
  auf(){const o=puffer(0.8);dazu(o,zisch(0.22,500,3000,1,[[0,0],[0.2,0.8],[0.22,0]]),0,0.7);dazu(o,gleiten(150,55,0.3,9),0.2,1);dazu(o,zisch(0.55,1600,400,0.8,[[0,1],[0.08,0.4],[0.55,0]]),0.2,0.9);return o},
  absprung(){const o=puffer(0.9);dazu(o,gleiten(170,620,0.3,3),0,0.5);dazu(o,zisch(0.8,400,2600,1.1,[[0,0],[0.35,0.8],[0.8,0]]),0.08,0.8);return o},
  // Dampf aus den Ohren und ein Knurren
  wut(){const o=puffer(1.2);dazu(o,zisch(0.9,3000,5200,1,[[0,0],[0.06,0.8],[0.9,0]]),0,0.5);dazu(o,stimme(0.9,{ton:[[0,85],[0.5,130],[0.9,160]],f1:[[0,350],[0.9,650]],f2:[[0,900],[0.9,1200]],rau:0.25,luft:0.2,huelle:[[0,0],[0.1,0.8],[0.7,1],[0.9,0]]}),0.1,0.9);return o},
  // Der Wanderer bestellt, man versteht kein Wort
  bestellt(){const o=puffer(1.7);[[0,150,500,1500],[0.17,175,700,1200],[0.33,160,400,2000],[0.55,190,750,1250],[0.72,170,450,900],[0.9,160,350,2100],[1.12,185,500,1700],[1.32,225,650,1150]].forEach(([t,f,a,b])=>dazu(o,stimme(0.19,{ton:[[0,f],[0.19,f*0.88]],f1:[[0,a*0.8],[0.08,a],[0.19,a*0.8]],f2:[[0,b],[0.19,b*0.9]],huelle:[[0,0],[0.03,0.8],[0.13,0.7],[0.19,0]]}),t));return o},
  helmAn(){const o=puffer(1.25);[[67,0,0.12],[67,0.13,0.12],[67,0.26,0.12],[72,0.39,0.7]].forEach(([n,t,d])=>{for(const [i,v] of [[0,0.6],[4,0.4],[7,0.35]])dazu(o,blech(n+i,d,{rutsch:-40}),t,v)});return o},
  // Scheppern: Blech, das noch dreimal aufschlägt
  helmWeg(){
    const o=puffer(1.3),schlag=v=>male(0.45,t=>{let x=0;for(const [f,a] of [[523,1],[1187,0.8],[1871,0.7],[2690,0.5],[3910,0.35]])x+=a*Math.sin(PI2*f*v*t)*Math.exp(-t*(7+f/500));return (x*0.35+(t<0.012?rausch()*0.7:0))*Math.min(1,(0.45-t)*30)});
    for(const [t,v,k] of [[0,1,1],[0.3,0.55,1.12],[0.52,0.35,1.2],[0.68,0.22,1.27]])dazu(o,schlag(k),t,v);return o},
  // Der Wanderer lacht den Biber aus und erschrickt vor ihm
  lacht(){const o=puffer(0.95);for(let i=0;i<5;i++)dazu(o,stimme(0.15,{ton:[[0,265-i*14],[0.15,215-i*14]],f1:[[0,500],[0.04,850],[0.15,700]],f2:[[0,1400],[0.15,1250]],luft:0.25,huelle:[[0,0],[0.02,1],[0.09,0.7],[0.15,0]]}),i*0.18,1-i*0.08);return o},
  schreck(){return stimme(0.75,{ton:[[0,240],[0.15,420],[0.5,450],[0.75,330]],f1:[[0,350],[0.12,850],[0.75,750]],f2:[[0,750],[0.12,1300],[0.75,1200]],rau:0.05,luft:0.08,huelle:[[0,0],[0.05,1],[0.55,0.9],[0.75,0]]})},
  // Level 3: Laufen, Springen und was im Weg steht
  schritt(){const o=puffer(0.09);dazu(o,gleiten(210,90,0.07,40),0,1);dazu(o,zisch(0.08,1300,700,1,[[0,1],[0.08,0]]),0,0.9);return o},
  sprung(){return gleiten(260,620,0.16,9)},
  salto(){const o=puffer(0.42);dazu(o,gleiten(330,880,0.2,6),0,0.6);dazu(o,zisch(0.4,700,3000,1.6,[[0,0],[0.1,0.8],[0.2,0.2],[0.3,0.8],[0.4,0]]),0,0.7);return o},
  feder(){let p=0;return male(0.5,t=>{p+=(230+420*Math.min(1,t*3)+90*Math.sin(PI2*17*t)*Math.exp(-t*5))/SR;return (Math.sin(PI2*p)+0.4*Math.sin(PI2*2*p))*Math.exp(-t*6)*Math.min(1,t*300,(0.5-t)*30)})},
  stich(){const o=puffer(0.2);for(let i=0;i<3;i++)dazu(o,gleiten(2300+i*350,1500,0.05,45),i*0.045,0.8);return o},
  eule(){const o=puffer(0.5);for(const [t,d,v] of [[0,0.13,0.8],[0.18,0.3,1]])dazu(o,stimme(d,{ton:[[0,400],[d,330]],f1:[[0,390],[d,340]],f2:[[0,700],[d,650]],luft:0.15,huelle:[[0,0],[0.03,1],[d*0.7,0.8],[d,0]]}),t,v);return o},
  pfiff(){return gleiten(1900,650,0.55,0.8)},
  stein(){const o=puffer(0.4);dazu(o,gleiten(240,60,0.25,12),0,1);dazu(o,zisch(0.35,1100,400,0.9,[[0,1],[0.06,0.5],[0.35,0]]),0,1);return o},
  wasser(){const o=puffer(0.8);dazu(o,zisch(0.7,900,3400,0.9,[[0,0],[0.03,1],[0.2,0.6],[0.7,0]]),0,1);for(let i=0;i<7;i++)dazu(o,gleiten(400+zufall()*400,900+zufall()*700,0.06,12),0.15+i*0.08,0.3);return o},
  landung(){const o=puffer(0.45);dazu(o,gleiten(230,70,0.18,14),0,0.9);dazu(o,zisch(0.42,2200,900,0.8,[[0,0.8],[0.1,0.4],[0.42,0]]),0,0.8);return o},
  mampf(){const o=puffer(1.45);for(let i=0;i<6;i++){dazu(o,zisch(0.1,1500+500*(i%2),700,2,[[0,0],[0.01,1],[0.05,0.3],[0.1,0]]),i*0.23,1);dazu(o,stimme(0.14,{ton:[[0,130],[0.14,110]],f1:[[0,300],[0.07,700],[0.14,300]],f2:[[0,800],[0.07,1150],[0.14,800]],rau:0.15,luft:0.2,huelle:[[0,0],[0.03,1],[0.14,0]]}),i*0.23+0.06,0.8)}return o},
  // Diese beiden laufen als Schleife: Stimmengewirr mit Gläserklirren und ein Bienenschwarm
  menge(){
    const o=puffer(4.4);
    for(let i=0;i<34;i++){const f=105+130*zufall(),a=350+450*zufall(),b=850+1200*zufall(),d=0.14+0.12*zufall();dazu(o,stimme(d,{ton:[[0,f],[d,f*0.9]],f1:[[0,a*0.8],[d/2,a],[d,a*0.8]],f2:[[0,b],[d,b*0.9]],luft:0.12,huelle:[[0,0],[0.04,1],[d*0.7,0.8],[d,0]]}),zufall()*4.1,0.4+0.6*zufall())}
    for(const t of [0.7,2.1,2.25,3.4])for(const f of [2350,3480])dazu(o,gleiten(f,f,0.35,13),t,0.25);
    return rund(o,0.4)},
  summen(){let a=0,b=0;return rund(male(1.4,t=>{const f=205+14*Math.sin(PI2*5*t)+7*Math.sin(PI2*11*t),d=f/SR,e=f*1.035/SR;a=(a+d)%1;b=(b+e)%1;return (saege(a,d)+saege(b,e))*(0.7+0.3*Math.sin(PI2*8*t))}),0.4)},
  // Level 4: Schwimmzug, Scooter, Strom, zuschnappendes Maul und das Warnhorn der Turbine
  zug(){const o=puffer(0.3);dazu(o,zisch(0.26,500,1300,1.2,[[0,0],[0.05,1],[0.26,0]]),0,0.8);for(let i=0;i<3;i++)dazu(o,gleiten(300+i*90,620+i*150,0.06,14),0.04+i*0.06,0.4);return o},
  scooter(){const o=puffer(0.95);let p=0;dazu(o,male(0.9,t=>{p=(p+(70+150*Math.min(1,t*4)-60*Math.max(0,t-0.5))/SR)%1;return saege(p,0.01)*Math.min(1,t*30,(0.9-t)*4)}),0,0.5);dazu(o,zisch(0.9,900,2600,0.9,[[0,0],[0.08,1],[0.5,0.7],[0.9,0]]),0,0.9);return o},
  strom(){let p=0;return male(0.5,t=>{p=(p+100/SR)%1;return ((p<0.5?1:-1)*0.5+rausch()*0.7)*(Math.sin(PI2*31*t)>-0.3?1:0.15)*Math.min(1,t*200,(0.5-t)*8)})},
  schnapp(){const o=puffer(0.3);dazu(o,zisch(0.12,700,2600,1.4,[[0,0],[0.1,0.8],[0.12,0]]),0,0.7);dazu(o,gleiten(420,110,0.1,20),0.11,1);dazu(o,zisch(0.05,2400,1500,2,[[0,1],[0.05,0]]),0.11,1.4);return o},
  alarm(){const o=puffer(0.9);for(const t of [0,0.3,0.6])dazu(o,blech(58,0.2,{beben:0}),t,0.8),dazu(o,blech(64,0.2,{beben:0}),t,0.6);return o},
  turbine(){let p=0;const f=filter();return rund(male(2.4,t=>{p=(p+52/SR)%1;return (saege(p,0.004)*0.5+f.los(rausch(),320,1).tief*2.2)*(0.7+0.3*Math.sin(PI2*7.5*t))}),0.4)},
  // Unten angekommen: Aufschlag und traurige Trompete
  platsch(){const o=puffer(2.5);dazu(o,gleiten(260,50,0.3,9),0,0.8);dazu(o,zisch(0.4,1400,300,0.8,[[0,1],[0.4,0]]),0,0.9);
    [[67,0.42,0.3],[66,0.76,0.3],[65,1.1,0.3],[64,1.44,1]].forEach(([n,t,d])=>dazu(o,blech(n,d,{rutsch:-90,beben:d>0.5?70:14,fall:d>0.5?-260:0}),t,0.75));return o}
};
// Lautstärke jedes Geräuschs im Verhältnis zur Musik
const LAUT={bier:0.7,ruelpser:0.75,au:0.75,ast:0.8,knack:0.75,vogel:0.5,knapp:0.35,luecke:0.4,schirm:0.55,auf:0.85,absprung:0.6,wut:0.55,bestellt:0.35,helmAn:0.6,helmWeg:0.6,platsch:0.8,lacht:0.6,schreck:0.5,schritt:0.22,sprung:0.3,salto:0.4,feder:0.5,stich:0.5,eule:0.6,pfiff:0.22,stein:0.8,wasser:0.8,landung:0.7,mampf:0.8,zug:0.22,scooter:0.6,strom:0.55,schnapp:0.6,alarm:0.4};
function geraeusch(name){
  const o=GERAEUSCH[name]();let m=0;for(const x of o)m=Math.max(m,Math.abs(x));
  for(let i=0;i<o.length;i++)o[i]/=m||1;return o;
}
// ---- Abspielen ----
const KLASSE=globalThis.AudioContext||globalThis.webkitAudioContext;
let an=true,ctx=null,summe,wind,windF,musik,musikF,klar,lall,quelle=null,stuecke=[],wunsch=null,gang=1,fertig=null,teil=0,letzte={};
const klaenge={};
try{an=localStorage.getItem('biber_ton')!=='0'}catch(e){}
const pause=()=>new Promise(r=>setTimeout(r,0));
function vorbereiten(){
  return fertig??=(async()=>{
    for(const n in GERAEUSCH){klaenge[n]=geraeusch(n);await pause()}
    // Nur die Stücke der freigegebenen Level
    for(const x of STUECKE.slice(0,globalThis.document?LEVEL:9))stuecke.push(await musikBerechnen(pause,x));
  })().catch(e=>console.warn('Ton:',e));
}
function klang(spuren){const b=ctx.createBuffer(spuren.length,spuren[0].length,SR);spuren.forEach((x,i)=>b.getChannelData(i).set(x));return b}
function aufbauen(){
  ctx=new KLASSE();
  const knoten=(k,w,ziel)=>{const n=ctx.createGain();n.gain.value=w;n.connect(ziel);return n};
  const deckel=ctx.createDynamicsCompressor();deckel.threshold.value=-10;deckel.ratio.value=8;deckel.attack.value=0.003;deckel.release.value=0.15;deckel.connect(ctx.destination);
  summe=knoten(0,0.65,deckel);
  musikF=ctx.createBiquadFilter();musikF.type='lowpass';musikF.frequency.value=16000;musikF.connect(summe);
  musik=knoten(0,0,musikF);
  // Fahrtwind: Rauschen, dessen Höhe und Stärke dem Tempo folgen
  const w=ctx.createBufferSource();w.buffer=klang([rund(male(3,()=>Math.random()*2-1),0.25)]);w.loop=true;
  windF=ctx.createBiquadFilter();windF.type='bandpass';windF.frequency.value=500;windF.Q.value=0.7;wind=knoten(0,0,summe);
  w.connect(windF);windF.connect(wind);w.start();
}
// Dauergeräusche wie Bienen oder Biergarten: spielen immer, nur die Lautstärke ändert sich
const dauer={};
function dauerLaut(name,v){
  if(!dauer[name]){
    if(!v||!(klaenge[name] instanceof Float32Array))return;
    const q=ctx.createBufferSource(),n=dauer[name]=ctx.createGain();n.gain.value=0;
    q.buffer=klang([klaenge[name]]);q.loop=true;q.connect(n);n.connect(summe);q.start();
  }
  sanft(dauer[name].gain,v<0.01?0:v,0.1);
}
// Handys erlauben Ton erst nach einer Berührung. Auch nach einem Anruf muss er neu geweckt werden.
function wecken(){
  if(!an||!KLASSE)return;
  try{
    vorbereiten();if(!ctx)aufbauen();
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
  }catch(e){console.warn('Ton:',e)}
}
// Nur echte Änderungen weitergeben, sonst sammeln sich bei jedem Bild neue Aufträge an
const ziele=new WeakMap();
function sanft(p,wert,zeit){
  const alt=ziele.get(p);if(alt!=null&&(alt===wert||wert!==0&&Math.abs(alt-wert)<0.03*Math.abs(alt)))return;
  ziele.set(p,wert);p.setTargetAtTime(wert,ctx.currentTime,zeit);
}
function musikStarten(nr,ab=0){
  musikStoppen();if(!stuecke[nr])return;
  gang=1;
  if(Array.isArray(stuecke[nr]))stuecke[nr]=klang(stuecke[nr]);
  const q=quelle=ctx.createBufferSource(),t=ctx.createChannelSplitter(4),m=ctx.createChannelMerger(2);
  q.buffer=stuecke[nr];q.loop=true;q.connect(t);
  t.connect(m,0,0);t.connect(m,1,1);m.connect(musik);
  klar=ctx.createGain();lall=ctx.createGain();lall.gain.value=0;t.connect(klar,2);t.connect(lall,3);klar.connect(musik);lall.connect(musik);
  q.start(0,ab*8*4*60/STUECKE[nr].bpm);
}
function musikStoppen(){if(quelle){try{quelle.stop();quelle.disconnect()}catch(e){}quelle=null}}
const bereit=()=>an&&ctx&&ctx.state==='running';
function fx(name,{hoch=1,laut=1,warten=0}={}){
  if(!bereit()||!klaenge[name])return;
  // Dasselbe Geräusch nicht zweimal im selben Augenblick
  const jetzt=ctx.currentTime+warten;if(jetzt-(letzte[name]??-1)<0.05)return;letzte[name]=jetzt;
  const q=ctx.createBufferSource(),v=ctx.createGain();
  if(klaenge[name] instanceof Float32Array)klaenge[name]=klang([klaenge[name]]);
  q.buffer=klaenge[name];q.playbackRate.value=hoch;v.gain.value=LAUT[name]*laut;q.connect(v);v.connect(summe);q.start(jetzt);
}
// Einmal je Bild. level: welches Stück. art: 'aus', 'leise' (wie durch die Wand) oder 'voll'. promille: 0 bis 1. tempo: 1 = normal. wind, menge, summen: 0 bis 1
function takt({art='aus',level=1,promille=0,tempo=1,wind:w=0,menge=0,summen=0,turbine=0,dumpf=false}){
  if(!bereit())return;
  sanft(wind.gain,w*0.35,0.12);sanft(windF.frequency,350+1100*w,0.12);
  dauerLaut('menge',menge*0.4);dauerLaut('summen',summen*0.12);dauerLaut('turbine',turbine*0.5);
  const nr=level-1,neu=art==='aus'?art:art+level;
  if(neu!==wunsch){
    // Beim Absprung setzt die Musik voll auf der Eins ein. In Level 1 beginnt jeder Versuch mit einem anderen Teil.
    if(art==='voll'&&nr===0){musikStarten(0,teil);teil=[1,3,3,0][teil]}
    else if(art!=='aus')musikStarten(nr);
    wunsch=neu;
  }else if(art!=='aus'&&!quelle&&stuecke[nr])musikStarten(nr); // war beim Start noch nicht fertig berechnet
  sanft(musik.gain,art==='voll'?0.62:art==='leise'?0.4:0,art==='aus'?0.12:0.03);
  sanft(musikF.frequency,art==='leise'?420:dumpf?2600:16000,0.05);
  if(art==='aus'){if(quelle&&musik.gain.value<0.002)musikStoppen();return}
  if(!quelle)return;
  // Betrunken eiert die Platte: Tempo und Tonhöhe schwanken und die Melodie wird schief
  const p=Math.max(0,(promille-0.1)/0.9),t=ctx.currentTime;
  gang+=(tempo-gang)*0.12;
  quelle.playbackRate.value=gang*(1-0.07*p+p*(0.045*Math.sin(t*2.9)+0.018*Math.sin(t*7.3)));
  const s=Math.min(1,p*1.25);sanft(klar.gain,Math.cos(s*Math.PI/2),0.2);sanft(lall.gain,Math.sin(s*Math.PI/2),0.2);
}
function schalten(){
  an=!an;try{localStorage.setItem('biber_ton',an?'1':'0')}catch(e){}
  if(an)wecken();else if(ctx){musikStoppen();wunsch=null;ctx.suspend().catch(()=>{})}
  return an;
}
if(globalThis.document){
  for(const n of ['pointerup','click','keydown'])addEventListener(n,wecken,true);
  // Ruhe, wenn das Spiel im Hintergrund ist
  document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden)ctx.suspend().catch(()=>{});else if(an)ctx.resume().catch(()=>{})});
  if(an&&KLASSE)addEventListener('load',()=>setTimeout(vorbereiten,300));
}
return {fx,takt,wecken,schalten,get an(){return an},stand:()=>({zustand:ctx?.state,musik:!!quelle,fertig:stuecke.length,art:wunsch}),_:{SR,STUECKE,achtelVon,musikBerechnen,geraeusch,GERAEUSCH,noten}};
})();
