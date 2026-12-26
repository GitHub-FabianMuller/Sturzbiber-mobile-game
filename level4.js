// ---- Level 4: Unter Wasser. Der Wanderer flieht im Boot, der Biber taucht hinterher ----
// Tippen ist ein Schwimmzug nach oben, sonst sinkt der Biber. Streichen zündet den Tauchscooter in diese Richtung.
// Maße in Pixeln wie in Level 3, y ist die Tiefe: 0 = Wasseroberfläche, nach unten wachsend.
// Grund, Oberfläche und Rohrwände sind harmlos. Weh tut nur, was darin hängt oder liegt.
// Tempo steigt von TAUCHEN um SCHNELLER, im engen Tunnel bremst die Strömung auf TUNNEL
const TAUCHEN=162,SCHNELLER=62,TUNNEL=188,SINKEN=600,SINKT_MAX=175,ZUG=218,OBEN_FREI=16,LADUNGEN=3,DUESE=0.6,FLASCHE=0.085;
// Biber ohne Kelle, halbe Breite und halbe Höhe
const BB=25,BH=13;
// Ab hier zieht eine Turbine, und so breit ist ihr Betonblock
const SOG=300,BLOCK=112;
const ABSCHNITTE=['Fluss','Stadt','Tiefe','Tunnel'];
// Bausteine: Jeder baut ab x und liefert seine Länge. q = Schwierigkeit von 0 bis 1.
// grund() setzt Punkte für den Flussgrund, dazwischen verläuft er weich.
const NASSBAU={
  haken(d,x,q){
    const t=mische([95,185,265]);d.grund([x,390],[x+240,345],[x+500,400]);
    t.forEach((y,i)=>{const X=x+70+i*(190-20*q);d.o.push({t:'haken',x:X,y,base:y,amp:10+18*q,ph:rnd(0,6)});d.bier(X+(y<180?0:-10),y<180?y+88:y-100);d.bier(X+42,y<180?y+92:y-104)});return 500},
  pflanzen(d,x,q){
    d.grund([x,395],[x+150,285],[x+330,280],[x+480,395]);d.o.push({t:'kelp',x:x+150,w:180,h:112});
    if(q>0.3)d.o.push({t:'haken',x:x+240,y:52,base:52,amp:8,ph:0});
    for(let i=0;i<4;i++)d.bier(x+130+i*68,i%3?138:158);return 480},
  hecht(d,x,q){
    d.grund([x,385],[x+180,330],[x+400,405],[x+560,380]);
    for(let i=0;i<(q>0.4?2:1);i++)d.o.push({t:'hecht',x:x+470+i*300,y:null,zeit:0});
    for(let i=0;i<4;i++)d.bier(x+60+i*110,210+70*Math.sin(i*1.7));return q>0.4?780:560},
  schrott(d,x){
    d.grund([x,370],[x+120,405],[x+380,405],[x+490,350]);
    d.o.push({t:'ding',art:'fahrrad',x:x+130,w:32,h:46},{t:'ding',art:'wagen',x:x+350,w:30,h:46},{t:'haken',x:x+245,y:205,base:205,amp:14,ph:1});
    for(let i=0;i<3;i++)d.bier(x+205+i*36,i===1?335:320);return 490},
  bruecke(d,x,q){
    d.grund([x,400],[x+90,315],[x+190,315],[x+300,400],[x+390,340],[x+470,340],[x+540,395]);
    d.o.push({t:'bruecke',x:x+50,w:430},{t:'pfeiler',x:x+118,w:46,y:112},{t:'strom',x:x+141,r:46},{t:'pfeiler',x:x+400,w:46,y:195-25*q});
    d.bier(x+90,205);d.bier(x+190,205);for(let i=0;i<3;i++)d.bier(x+250+i*40,i===1?325:300);return 540},
  rohr(d,x,q){
    const y=rnd(130,215),h=108-12*q;d.grund([x,395],[x+130,370],[x+420,375],[x+530,395]);d.o.push({t:'rohr',x:x+160,w:240,y,h});
    d.bier(x+100,y+h/2);for(let i=0;i<4;i++)d.bier(x+200+i*50,y+h/2+(i%2?14:-10));return 530},
  roller(d,x,q){
    d.grund([x,400],[x+130,330],[x+270,405],[x+420,300],[x+560,395]);
    d.o.push({t:'strom',x:x+130,r:52+8*q},{t:'strom',x:x+420,r:52+8*q},{t:'haken',x:x+425,y:78,base:78,amp:10,ph:2});
    d.bier(x+130,222);for(let i=0;i<3;i++)d.bier(x+235+i*36,i===1?335:320);d.bier(x+420,172);return 560},
  netz(d,x,q){
    d.grund([x,395],[x+200,380],[x+400,395]);const h=138-26*q,y=rnd(70,360-h);
    d.o.push({t:'netz',x:x+200,y,h});d.bier(x+175,y+h/2);d.bier(x+225,y+h/2);d.bier(x+275,y+h/2);return 400},
  wels(d,x){
    d.grund([x,395],[x+190,400],[x+240,318],[x+345,300],[x+410,400],[x+520,395]);d.o.push({t:'wels',x:x+300});
    d.bier(x+110,300);for(let i=0;i<4;i++)d.bier(x+190+i*50,150-(i%3?18:0));return 520},
  anker(d,x){
    const tief=Math.random()<0.5;d.grund([x,395],[x+260,400],[x+520,390]);
    // Er bleibt entweder hängen, dann geht es darunter durch, oder er kracht bis auf den Grund
    d.o.push({t:'anker',x:x+340,y:null,v:0,ziel:tief?368:250},{t:'strom',x:x+130,r:46});
    for(let i=0;i<4;i++)d.bier(x+280+i*42,tief?200-(i%3?16:0):345);return 520},
  // Mühlrad: zwischen den Schaufeln hinein, in der Mitte ist Platz, zwischen den Schaufeln wieder hinaus
  muehlrad(d,x,q){
    const X=x+270;d.grund([x,395],[x+110,372],[x+430,372],[x+540,395]);
    d.o.push({t:'muehlrad',x:X,w:RAD,y:192,tempo:0.5+0.25*q,ph:rnd(0,6)});
    for(let i=0;i<3;i++)d.bier(X-36+i*36,192+(i===1?-14:6));
    // Hinter dem Rad lauert ein Hecht
    if(q>0.5)d.o.push({t:'hecht',x:X+RAD+500,y:null,zeit:0});
    return q>0.5?820:560},
  // Schleuse: Das erste Tor schließt sich, das zweite öffnet sich erst, wenn der Biber kommt
  schleuse(d,x,q){
    d.grund([x,395],[x+120,402],[x+520,402],[x+620,390]);const hoch=Math.random()<0.5,a=hoch?120:285,b=hoch?285:120;
    d.o.push({t:'schleuse',x:x+140,w:330},{t:'tor',x:x+160,m:a,von:250,bis:112-24*q},{t:'haken',x:x+300,y:hoch?95:300,base:hoch?95:300,amp:14,ph:1},{t:'tor',x:x+450,m:b,von:10,bis:122-24*q});
    d.bier(x+60,a);d.bier(x+215,a);d.bier(x+300,205);d.bier(x+385,b);d.bier(x+520,b);return 620},
  // Bagger: Der Greifer kracht auf den Grund, wirbelt Schlamm auf und geht wieder hoch. Im Schlamm steckt ein Wagen
  bagger(d,x){
    d.grund([x,390],[x+200,404],[x+560,400],[x+640,380]);
    d.o.push({t:'bagger',x:x+300,y:-70,auf:null},{t:'ding',art:'wagen',x:x+510,w:30,h:46},{t:'haken',x:x+590,y:150,base:150,amp:30,ph:0});
    for(let i=0;i<4;i++)d.bier(x+250+i*40,350-(i>2?14:0));d.bier(x+510,250);return 640},
  stamm(d,x,q,n=4){
    const t=mische([95,165,235,300]).slice(0,n);d.grund([x,395],[x+260,380],[x+420,402],[x+230+n*165,390]);
    t.forEach((y,i)=>{d.o.push({t:'stamm',x:x+330+i*165,y,base:y,ph:rnd(0,6),dreh:(i%2?-1:1)*(0.6+0.4*q),rot:0});d.bier(x+130+i*150,y<200?y+120:y-110);d.bier(x+170+i*150,y<200?y+124:y-114)});return 230+n*155},
  // Erst Treibholz, dann muss die Lücke im Netz sitzen
  stammnetz(d,x,q){const l=NASSBAU.stamm(d,x,q,2);return l+NASSBAU.netz(d,x+l+60,q)+60},
  // Der Fischschwarm tut nicht weh, trägt den Biber aber auf und ab, zu Haken und Stromroller
  schwarm(d,x,q){
    d.grund([x,395],[x+240,385],[x+440,350],[x+640,395]);
    d.o.push({t:'schwarm',x:x+330,w:380,ph:rnd(0,6)},{t:'haken',x:x+270,y:75,base:75,amp:12,ph:0},{t:'strom',x:x+430,r:50+8*q},{t:'haken',x:x+560,y:120,base:120,amp:22,ph:2});
    for(let i=0;i<4;i++)d.bier(x+250+i*70,205+(i%2?16:-16));return 660},
  // Ausflugsdampfer: Die Schraube am Heck saugt nach oben, unten blitzt ein Stromroller
  schraube(d,x,q){
    d.grund([x,385],[x+300,402],[x+560,402],[x+640,390]);
    d.o.push({t:'dampfer',x:x+400,w:150},{t:'strom',x:x+470,r:42+8*q});
    for(let i=0;i<4;i++)d.bier(x+200+i*50,265+(i%2?14:-6));return 640}
};
// Halbmesser des Mühlrads. Weh tun nur die Schaufelblätter ab SCHAUFEL, Speichen und Nabe nicht
const RAD=168,SCHAUFEL=112,BLAETTER=6;
const schaufelWinkel=(d,o,i)=>o.ph-d.zeit*o.tempo+i*Math.PI*2/BLAETTER;
// Öffnung eines Schleusentors: hängt nur davon ab, wie nah der Biber ist
const torWeite=(d,o)=>o.bis+(o.von-o.bis)*(1-weich(d.x,o.x-400,o.x-70));
// Die Schiffsschraube sitzt hinten am Dampfer
const SCHRAUBE={x:126,y:84,r:33};
const mische=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// Turbine mit Anlauf: erst Flaschen für den Scooter, dann der Sog, dann der Block.
// bloecke: von, bis (Tiefe). frei: Mitten der Lücken, in die der Scooter schießt. Am Grund bleibt immer ein enger Weg mit einem Stein.
function turbine(d,x,nr){
  const G=402,bloecke=[[[170,300]],[[-22,168]],[[-22,112],[206,300]]][nr],frei=[[88],[245],[159]][nr];
  d.grund([x,385],[x+240,G],[x+900,G]);
  for(let i=0;i<5;i++)d.bier(x+20+i*52,[250,195,225][nr]+26*Math.sin(i*1.5));
  const X=x+300+SOG;
  d.o.push({t:'turbine',nr,x:X,w:BLOCK,bloecke,frei,boden:[300,275,300][nr],staerke:0.8+0.2*nr},{t:'ding',art:'stein',x:X+BLOCK/2,w:15,h:16});
  return 300+SOG+BLOCK+170;
}
function baueFluss(){
  const punkte=[[-600,390]],d={o:[],nuts:[],start:[0]};
  d.grund=(...p)=>{for(const [x,y] of p){const l=punkte[punkte.length-1];if(x>l[0]+1)punkte.push([x,y]);else l[1]=y}};
  d.bier=(x,y)=>d.nuts.push({x,y});
  d.punkte=punkte;
  let x=300;
  for(let i=0;i<5;i++)d.bier(x+i*36,215);x+=280;
  const teile=[['haken',...mische(['pflanzen','hecht','schrott','stamm'])],mische(['muehlrad','schleuse','bagger','bruecke','roller','rohr']),mische(['muehlrad','wels','anker','schwarm','schraube','stammnetz'])];
  teile.forEach((t,nr)=>{
    t.forEach((n,i)=>{x+=NASSBAU[n](d,x,nr*0.4+0.2*i/t.length)+rnd(120,160)-40*Math.min(1,nr)});
    x+=turbine(d,x,nr);d.start.push(x-80);
  });
  // Tunnel zum Biberbau: Decke und Grund kommen immer näher, an den engen Stellen wachsen Dornen
  const a=x+60,L=a+2350;d.tunnel={a,L};
  const mitte=X=>225+42*Math.sin((X-a)/210),weite=X=>250-150*Math.min(1,Math.max(0,(X-a)/2000));
  for(let X=a;X<=L+400;X+=70)d.grund([X,Math.min(402,mitte(X)+weite(X)/2)]);
  d.decke=X=>X<a-60?-999:X<a+40?-60+(mitte(a+40)-weite(a+40)/2+60)*(X-a+60)/100:mitte(X)-weite(X)/2;
  for(let X=a+620,i=0;X<L-260;X+=235,i++)d.o.push({t:'dornen',x:X,w:78,oben:i%2===0});
  for(let X=a+250;X<L-100;X+=118)d.bier(X,mitte(X)+(Math.floor(X/118)%2?10:-10));
  d.L=L;return d;
}
// Tiefe des Flussgrunds an der Stelle x
function boden(d,x){
  const p=d.punkte;let a=0,b=p.length-1;while(b-a>1){const m=(a+b)>>1;p[m][0]<=x?a=m:b=m}
  const [x0,y0]=p[a],[x1,y1]=p[b],k=Math.max(0,Math.min(1,(x-x0)/(x1-x0||1)));return y0+(y1-y0)*k*k*(3-2*k);
}
const zoom=()=>Math.max(0.7,Math.min(1.1,H/760));
// ab: Abschnitt, nur beim Testen größer als 0. ohne: ohne Tafel, beim direkten Neuversuch
function startDive(ab=0,ohne=false){
  const d=baueFluss();ab=Math.min(3,Math.floor(ab)||0);
  // Hochkant so tief starten, dass der Biber unter der Tafel zu sehen ist
  const z=zoom(),y0=H>W?Math.max(200,Math.min(325,(tafelEnde()+90)/z-H/z*0.36)):200;
  Object.assign(d,{x:d.start[ab]+80,y:y0,vy:-60,zeit:0,zug:9,lad:ab?LADUNGEN:0,duese:0,dauer:0,nutzte:null,ziel:0,frei:null,wische:null,kam:null,bremse:0,ende:null,bereit:ohne,blub:[]});
  d.o=d.o.filter(o=>o.x>d.x-200);d.nuts=d.nuts.filter(n=>n.x>d.x+60);
  s.chase=null;s.fly=null;s.dive=d;touch=null;s.msgT=0;s.lives=s.leben||1;s.hurt=0;if(ab)s.rausch=Math.max(s.rausch,0.8);helmStart();
  Ton.fx('wasser');if(!ohne)zeigeTafel(4);
}
function schwimmzug(){
  const d=s&&s.dive;if(!d||!running||tafel||d.ende!=null||s.stopp>0.13||d.duese>0)return;
  d.vy=-ZUG*(d.bremse>0?0.8:1);d.zug=0;Ton.fx('zug',{hoch:rnd(0.9,1.12)});
}
// richtung: -1 = nach oben, 1 = nach unten
function scooterZuenden(richtung){
  const d=s&&s.dive;if(!d||!running||tafel||d.ende!=null||s.stopp>0||d.duese>0)return;
  if(!d.lad)return say('SCOOTER AB 3,0‰');
  d.lad--;d.duese=DUESE;Ton.fx('scooter');
  let y=d.y+richtung*140;
  // Vor einer Turbine zielt der Scooter genau in die Lücke, wenn die Richtung stimmt
  const t=d.o.find(o=>o.t==='turbine'&&d.x>o.x-SOG-60&&d.x<o.x+o.w);
  if(t){const f=t.frei.find(f=>(f-d.y)*richtung>-14);if(f!=null){y=f;d.frei=t.nr;d.zielX=t.x+t.w+40}}
  d.ziel=y;
}
cv.addEventListener('pointerdown',e=>{const d=s&&s.dive;if(!d)return;const [,y]=punkt(e);d.wische={id:e.pointerId,y};schwimmzug()});
cv.addEventListener('pointermove',e=>{
  const d=s&&s.dive;if(!d||!d.wische||d.wische.id!==e.pointerId)return;
  const w=punkt(e)[1]-d.wische.y;if(Math.abs(w)>34){d.wische=null;scooterZuenden(Math.sign(w))}
});
for(const n of ['pointerup','pointercancel'])addEventListener(n,()=>{if(s&&s.dive)s.dive.wische=null});
addEventListener('keydown',e=>{if(e.repeat||!s||!s.dive)return;if(e.key===' '||e.key==='ArrowUp')schwimmzug();if(e.key==='w')scooterZuenden(-1);if(e.key==='s')scooterZuenden(1)});

// Mitte des Fischschwarms, w Pixel hinter seiner Spitze
const schwarmTiefe=(d,o,w)=>205+74*Math.sin(w/62+d.zeit*1.5+o.ph);
const autsch=(grund,klang)=>{aua(grund,2.2,klang,s.dive);return !running};
function updateDive(dt){
  const d=s.dive;s.t+=dt;s.msgT-=dt;
  if(d.ende!=null)return updateBau(dt);
  dt=helmTakt(dt);if(!dt)return;
  d.zeit+=dt;d.zug+=dt;d.bremse-=dt;nuechtern(dt*0.018);
  const duese=d.duese>0,vorher=d.x;
  const frei=TAUCHEN+SCHNELLER*Math.min(1,d.x/d.tunnel.a);
  let v=(frei+(TUNNEL-frei)*weich(d.x,d.tunnel.a-300,d.tunnel.a+150))*(d.bremse>0?0.6:1);
  // Sog der nächsten Turbine: zieht zum Rotor hin, nur dicht am Grund ist Ruhe
  const t=d.o.find(o=>o.t==='turbine'&&d.x<o.x+o.w&&d.x>o.x-SOG);
  d.sog=0;let zieht=0;
  if(t&&d.frei!==t.nr&&s.hurt<=0){
    const k=Math.min(1,(d.x-t.x+SOG)/110);d.sog=k;v*=1+0.25*k;
    if(d.y<t.boden+4){let m=null;for(const [a,b] of t.bloecke){const c=(Math.max(8,a)+b)/2;if(m==null||Math.abs(c-d.y)<Math.abs(m-d.y))m=c}
      zieht=Math.max(-1,Math.min(1,(m-d.y)/30))*1350*t.staerke*k}
  }
  if(duese){
    d.duese-=dt;v*=1.9;d.vy=Math.max(-520,Math.min(520,(d.ziel-d.y)*8));d.y+=d.vy*dt;
    if(d.duese<=0)d.vy=Math.max(-90,Math.min(60,d.vy));
  }else{
    // In der Lücke hinter dem Scooterstoß trägt der Schwung noch weiter
    const traegt=t&&d.frei===t.nr;
    if(traegt)d.vy+=((d.ziel-d.y)*6-d.vy)*Math.min(1,dt*10);
    else{d.vy+=(SINKEN+zieht)*dt;if(d.vy>SINKT_MAX+Math.max(0,zieht)*0.2)d.vy=SINKT_MAX+Math.max(0,zieht)*0.2}
    d.y+=d.vy*dt;
  }
  d.x+=v*dt;
  let oben=Math.max(OBEN_FREI,d.decke(d.x)+BH),unten=boden(d,d.x)-BH;
  for(const o of d.o)if(o.t==='rohr'&&d.x+BB>o.x+8&&d.x-BB<o.x+o.w){oben=Math.max(oben,o.y+BH);unten=Math.min(unten,o.y+o.h-BH)}
  for(const o of d.o)if(o.t==='dampfer'&&Math.abs(d.x-o.x+8)<112+BB)oben=Math.max(oben,40+BH);
  // Vor dem Rohr erst prüfen, ob die Öffnung getroffen ist
  for(const o of d.o)if(o.t==='rohr'&&vorher+BB<=o.x+8&&d.x+BB>o.x+8&&(d.y-BH<o.y-10||d.y+BH>o.y+o.h+10)&&autsch('Gegen das Rohr geschwommen.','stein'))return;
  if(d.y<oben){d.y=oben;d.vy=Math.max(0,d.vy)}
  if(d.y>unten){d.y=unten;d.vy=Math.min(0,d.vy)}
  const nah=(x,y,r)=>Math.hypot(Math.max(0,Math.abs(d.x-x)-BB),Math.max(0,Math.abs(d.y-y)-BH))<r,
    kasten=(x0,x1,y0,y1)=>d.x+BB>x0&&d.x-BB<x1&&d.y+BH>y0&&d.y-BH<y1;
  for(const o of d.o){
    if(o.x-d.x>900||d.x-o.x>700)continue;
    if(o.t==='haken'){
      o.y=o.base+Math.sin(d.zeit*1.9+o.ph)*o.amp;
      if(nah(o.x-6,o.y,11)&&autsch('Am Angelhaken hängen geblieben.','stich'))return;
    }else if(o.t==='kelp'){
      if(kasten(o.x,o.x+o.w,boden(d,d.x)-o.h,999)){if(d.bremse<=0)Ton.fx('ast',{laut:0.3,hoch:0.7});d.bremse=0.1}
    }else if(o.t==='hecht'){
      // Erst blitzen die Augen auf deiner Höhe, dann schießt er los
      if(o.y==null&&o.x-d.x<430){o.y=Math.max(40,Math.min(boden(d,o.x)-30,d.y));o.zeit=0;Ton.fx('pfiff',{hoch:1.3})}
      if(o.y!=null){const alt=o.zeit;o.zeit+=dt;if(o.zeit>0.75){if(alt<=0.75)Ton.fx('schnapp');o.x-=330*dt}
        if(kasten(o.x-60,o.x+44,o.y-10,o.y+12)&&autsch('Der Hecht hat zugeschnappt.','schnapp'))return}
    }else if(o.t==='ding'){
      const g=boden(d,o.x);if(kasten(o.x-o.w,o.x+o.w,g-o.h,g)&&autsch(o.art==='stein'?'Gegen einen Stein geschwommen.':'Im Schrott hängen geblieben.','stein'))return;
    }else if(o.t==='pfeiler'){
      if(kasten(o.x,o.x+o.w,-99,o.y)&&autsch('Gegen den Brückenpfeiler geschwommen.','stein'))return;
    }else if(o.t==='strom'){
      o.jetzt=o.r*(0.72+0.28*Math.sin(d.zeit*3.2+o.x));
      if(nah(o.x,boden(d,o.x)-20,o.jetzt-4)&&autsch('Stromschlag vom E-Scooter!','strom'))return;
    }else if(o.t==='netz'){
      if(kasten(o.x-8,o.x+8,-99,o.y)||kasten(o.x-8,o.x+8,o.y+o.h,999)){if(autsch('Im Netz verfangen.','ast'))return}
    }else if(o.t==='wels'){
      const mx=o.x-104,my=boden(d,o.x-104)-34;o.auf=(d.zeit+o.x)%2.6<1.5;
      if(o.auf&&!duese&&d.x>mx-240&&d.x<mx+30&&s.hurt<=0){d.vy+=(my>d.y?1:-1)*330*dt;d.saugt=0.1}
      if(nah(mx+8,my,20)&&autsch('Vom alten Wels eingesaugt.','schnapp'))return;
    }else if(o.t==='anker'){
      if(o.y==null&&o.x-d.x<330){o.y=-70;o.zeit=0;Ton.fx('pfiff',{hoch:0.8})}
      if(o.y!=null){
        o.zeit+=dt;if(o.zeit>0.3&&o.y<o.ziel){o.v+=900*dt;o.y=Math.min(o.ziel,o.y+o.v*dt);if(o.y===o.ziel)Ton.fx('stein',{hoch:0.8})}
        if((kasten(o.x-30,o.x+30,o.y-18,o.y+26)||kasten(o.x-9,o.x+9,o.ziel>300?o.y-50:-99,o.y))&&autsch('Der Anker hat dich erwischt.','stein'))return;
      }
    }else if(o.t==='muehlrad'){
      for(let i=0;i<BLAETTER;i++){const a=schaufelWinkel(d,o,i);for(let r=SCHAUFEL+6;r<RAD;r+=16)
        if(nah(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r,8)){if(autsch('Vom Mühlrad erwischt.','ast'))return;break}}
    }else if(o.t==='tor'){
      o.auf=torWeite(d,o);if(o.x-d.x<390&&!o.laut){o.laut=1;Ton.fx('stein',{hoch:0.6,laut:0.5})}
      if((kasten(o.x-11,o.x+11,-99,o.m-o.auf/2)||kasten(o.x-11,o.x+11,o.m+o.auf/2,999))&&autsch('Gegen das Schleusentor geschwommen.','stein'))return;
    }else if(o.t==='bagger'){
      const w=o.x-d.x,g=boden(d,o.x)-38;
      if(w<400){if(o.auf==null&&!o.laut){o.laut=1;Ton.fx('pfiff',{hoch:0.7})}
        const ab=Math.min(1,(400-w)/160);o.y=ab<1?-70+(g+70)*ab*ab:g+(222-g)*weich(-w,-215,-50);
        if(ab===1&&o.auf==null){o.auf=d.zeit;Ton.fx('stein',{hoch:0.6})}}
      if((kasten(o.x-34,o.x+34,o.y-40,o.y+38)||kasten(o.x-5,o.x+5,-99,o.y-40))&&autsch('Die Baggerschaufel hat zugepackt.','stein'))return;
    }else if(o.t==='stamm'){
      o.x-=60*dt;o.rot=o.ph+d.zeit*o.dreh;o.y=o.base+Math.sin(d.zeit*1.3+o.ph)*44;
      for(let r=-60;r<=60;r+=20)if(nah(o.x+Math.cos(o.rot)*r,o.y+Math.sin(o.rot)*r,14)){if(autsch('Gegen einen Baumstamm geschwommen.','ast'))return;break}
    }else if(o.t==='schwarm'){
      if(o.x-d.x<600)o.x-=50*dt;
      const w=d.x-o.x;o.zieht=false;
      if(w>0&&w<o.w&&!duese&&Math.abs(d.y-schwarmTiefe(d,o,w))<58){o.zieht=true;d.vy+=Math.cos(w/62+d.zeit*1.5+o.ph)*760*dt}
    }else if(o.t==='dampfer'){
      o.x-=24*dt;const X=o.x+SCHRAUBE.x,w=X-d.x;
      if(w<260&&w>-50&&s.hurt<=0){const k=Math.min(1,(260-w)/90);d.sog=Math.max(d.sog,k*0.7);if(!duese&&d.y>SCHRAUBE.y)d.vy-=500*k*dt}
      if(nah(X,SCHRAUBE.y,SCHRAUBE.r-3)&&autsch('In die Schiffsschraube geraten.','ast'))return;
    }else if(o.t==='dornen'){
      const X=Math.max(o.x,Math.min(o.x+o.w,d.x)),r=o.oben?d.decke(X):boden(d,X);
      if(d.x+BB-8>o.x&&d.x-BB+8<o.x+o.w&&(o.oben?d.y-BH<r+13:d.y+BH>r-13)&&autsch('In die Dornen geschwommen.','stich'))return;
    }else if(o.t==='turbine'){
      for(const [a,b] of o.bloecke)if(kasten(o.x+6,o.x+o.w-6,a+4,b-4)){d.frei=o.nr;if(autsch('Von der Turbine eingesaugt.','ast'))return}
      if(d.x>o.x-SOG&&vorher<=o.x-SOG)Ton.fx('alarm');
    }
  }
  d.saugt=(d.saugt||0)-dt;
  d.nuts=d.nuts.filter(n=>{
    if(n.x<d.x-500)return false;
    if(Math.abs(n.x-d.x-6)>BB+13||Math.abs(n.y-d.y)>BH+17)return true;
    prost(FLASCHE);
    if(s.rausch>=1&&!d.lad){d.lad=LADUNGEN;s.msgT=0;s.splash={z:['3,0 PROMILLE!','BEER SCOOTER','STREICHEN = ZÜNDEN'],an:true,dauer:1.8,t:0};Ton.fx('helmAn')}
    return false;
  });
  if(d.x>=d.L){d.ende=0;d.duese=0;s.msgT=0;s.splash=null;s.weg=null;s.hurt=0;Ton.fx('zug')}
}
// ---- Schluss: Der Biber taucht in seinem Bau auf ----
const BAU_ENDE=5;
function updateBau(dt){
  const d=s.dive,vor=d.ende;d.ende+=dt;
  for(const [t,n,o] of [[1.15,'wasser'],[2.6,'ruelpser',{hoch:0.9}],[3.1,'helmAn']])if(vor<t&&d.ende>=t)Ton.fx(n,o);
  if(d.ende>=BAU_ENDE)end(true,'Im Biberbau aufgetaucht! Level 5 ist in Arbeit.');
}
function zeichneBau(t){
  const z=Math.max(W/640,H/700,Math.min(W/400,H/480)),vx=W/2-320*z,vy=Math.min(0,Math.max(H-700*z,H*0.58-430*z));
  g.save();g.fillStyle='#3a2417';g.fillRect(0,0,W,H);g.translate(vx,vy);g.scale(z,z);
  if(da(BAU))g.drawImage(BAU,0,0,640,700);
  // Wasser im Einstieg
  const auf=weich(t,1.1,1.6),wippe=Math.sin(t*3)*3*Math.min(1,t),y=498;
  const biber=()=>bild('auftauch',320,y+14+150*(1-auf)-22*Math.sin(Math.min(1,Math.max(0,(t-1.1)/0.7))*Math.PI)+wippe,{rot:t>1.9&&t<2.5?Math.sin(t*46)*0.09:0});
  g.save();g.beginPath();g.moveTo(251,0);g.lineTo(389,0);g.lineTo(389,720);g.lineTo(251,720);g.closePath();g.clip();
  biber();
  const v=g.createLinearGradient(0,y,0,700);v.addColorStop(0,'rgba(58,133,150,.86)');v.addColorStop(1,'#143c55');g.fillStyle=v;
  const welle=()=>{g.beginPath();for(let x=246;x<=394;x+=6)g.lineTo(x,y+Math.sin(x*0.11+t*4)*(2+5*Math.exp(-Math.abs(t-1.4)*2)))};
  welle();g.lineTo(394,720);g.lineTo(246,720);g.fill();welle();g.strokeStyle='#17110d';g.lineWidth=6;g.stroke();welle();g.strokeStyle='#e6f8fa';g.lineWidth=3;g.stroke();
  // Vor dem Auftauchen blubbert es
  for(let i=0;i<9;i++){const k=(t*0.9+i*0.37)%1;g.globalAlpha=(1-k)*(t<1.5?1:0.4);blaeschen(320+Math.sin(i*2.4)*44,690-k*180,3+i%3*1.6)}
  g.restore();
  // Spritzer beim Auftauchen und beim Schütteln
  for(const [t0,n,w] of [[1.15,14,190],[1.95,12,150]]){const q=t-t0;if(q>0&&q<0.9)for(let i=0;i<n;i++){const a=-2.8+i*2.5/n;g.globalAlpha=1-q/0.9;tropfen(320+Math.cos(a)*w*q,y-(t0>1.5?70:10)+Math.sin(a)*w*1.7*q+420*q*q,3+i%3)}}
  g.globalAlpha=1;g.restore();
  const X=x=>vx+x*z,Y=q=>vy+q*z;
  if(t>1.6)schrift('DAHEIM!',W/2,Math.max(64,Math.min(H*0.2,Y(105))),Math.min(48,W*0.12)*(1+0.3*Math.exp(-(t-1.6)*8)),'#ffd64a');
  if(t>2.6)blase('RÜLPS!',X(320)+64,Y(366),'#17110d');
  // Aus dem dunklen Tunnel aufblenden
  const a=1-weich(t,0,0.6);if(a>0){g.globalAlpha=a;g.fillStyle='#0e2c3c';g.fillRect(0,0,W,H);g.globalAlpha=1}
}

// ---- Übergang am Ende von Level 3: Der Wanderer entwischt knapp ins Boot, der Biber springt hinterher ----
// Zeiten in Sekunden, seit der Biber am Ziel ist. BOOT: Abstand des Boots vom Ziel, UFER: hier bremst der Biber
const BOOT=208,UFER=52,IM_BOOT=1.25,SPRINGT=3.5,PLATSCHT=4.2,FLUCHT_ENDE=4.7;
function updateFlucht(dt){
  const c=s.chase,vor=c.ende;c.ende+=dt;c.y=Math.max(0,c.y-400*dt);
  for(const [t,n,o] of [[0.05,'schreck'],[0.62,'schnapp'],[IM_BOOT,'wasser',{hoch:1.3,laut:0.6}],[IM_BOOT+0.4,'lacht'],[SPRINGT-1,'wut'],[SPRINGT,'absprung'],[PLATSCHT,'wasser']])if(vor<t&&c.ende>=t)Ton.fx(n,o);
  if(c.ende>=FLUCHT_ENDE){s.geschenkt=0;merken(4,0);startDive()}
}
function zeichneFlucht(t,G,X){
  const L=s.chase.L,weg=Math.max(0,t-IM_BOOT-0.7),bx=X(L+BOOT)+11*weg*weg,wasser=G+16,im=t>=IM_BOOT,
    stoss=im?Math.exp(-(t-IM_BOOT)*3)*Math.cos((t-IM_BOOT)*11):0,ufer=X(L+UFER),ein=X(L+150),k=(t-SPRINGT)/(PLATSCHT-SPRINGT);
  bild(im?'boot'+Math.floor(t*4)%2:'bootleer',bx,wasser+stoss*13+Math.sin(s.t*2)*2,{rot:stoss*0.12});
  // Der Wanderer springt gerade noch rechtzeitig ab
  if(!im){const q=Math.max(0,(t-0.2)/(IM_BOOT-0.2)),x=X(L);bild('flucht'+Math.floor(t*14)%2,x+(bx-4-x)*q,G-(t<0.2?Math.sin(t/0.2*Math.PI)*14:Math.sin(q*Math.PI)*105)+q*10,{s:1.02,rot:-0.25*Math.sin(q*Math.PI)})}
  // Der Biber schnappt ins Leere, tobt am Ufer und springt dann hinterher
  const start=X(L-30);
  if(t<0.7){const q=weich(t,0.1,0.7);laeufer(start+(ufer-start)*q,G-Math.sin(q*Math.PI)*46,'sprung',{auge:0,rot:0.35*Math.sin(q*Math.PI)})}
  else if(t<SPRINGT)laeufer(ufer+Math.max(0,1-(t-0.7)*4)*Math.sin(t*50)*4,G-(t>SPRINGT-1?Math.abs(Math.sin(t*16))*9:0),'steh',{auge:0});
  else if(k<1)laeufer(ufer+(ein-ufer)*k,G-30-Math.sin(k*Math.PI)*95+k*60,'salto',{auge:0,rot:k*6.9});
  for(const [t0,x] of [[IM_BOOT,bx],[PLATSCHT,ein]]){const q=t-t0;if(q>0&&q<0.8)for(let i=0;i<13;i++){const a=-2.7+i*0.19;g.globalAlpha=1-q/0.8;tropfen(x+Math.cos(a)*120*q+(i-6)*3,wasser+Math.sin(a)*230*q+430*q*q,4+i%3)}g.globalAlpha=1}
  if(t<0.6)blase('WAAAH!',X(L)+20,G-150,'#17110d');
  if(t>0.62&&t<1.5)schrift('SCHNAPP!',ufer-6,G-104,26,'#ffd64a');
  if(t>IM_BOOT+0.35&&t<SPRINGT-0.8)blase('KNAPP DANEBEN!',bx,G-128,'#17110d');
  if(t>SPRINGT-1&&t<SPRINGT)blase('MEIN BIER!',ufer+20,G-108,'#d8392f');
}
// ---- Zeichnen ----
const BAU=lade('bau');
function blaeschen(x,y,r){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle='rgba(223,246,248,.85)';g.fill();g.lineWidth=1.6;g.strokeStyle='#17110d';g.stroke();g.beginPath();g.arc(x-r*0.3,y-r*0.35,r*0.28,0,7);g.fillStyle='#fff';g.fill()}
function tropfen(x,y,r){g.beginPath();g.ellipse(x,y,r*0.8,r*1.2,0,0,7);g.fillStyle='#e6f8fa';g.fill();g.lineWidth=1.8;g.strokeStyle='#17110d';g.stroke()}
const strich=(farbe,b)=>{g.strokeStyle=farbe;g.lineWidth=b;g.stroke()};
function beton(x,y,w,h){
  g.fillStyle='#a9b0a8';g.strokeStyle='#17110d';g.lineWidth=4;g.lineJoin='round';g.fillRect(x,y,w,h);g.fillStyle='#7f877f';g.fillRect(x,y+h-9,w,9);g.strokeRect(x,y,w,h);
  g.strokeStyle='#6b726b';g.lineWidth=2;g.beginPath();for(let i=0;i*46<h-24;i++){const X=x+8+(i*37+13)%Math.max(8,w-26),Y=y+14+i*46;g.moveTo(X,Y);g.lineTo(X+8,Y+5);g.lineTo(X+5,Y+12)}g.stroke();
}
// Schwimmender Biber, Körpermitte bei x,y
function schwimmer(x,y,o={}){
  const d=s.dive,sc=d.lad>0||d.duese>0,n=o.auge??(s.rausch>0.85?2:s.rausch>0.5?1:0);
  g.save();g.translate(x,y);g.rotate(o.rot||0);g.scale(0.78,0.78);
  bild(sc?'rase'+Math.floor(s.t*(d.duese>0?14:4))%2:'schwimm'+(d.zug<0.42?Math.floor(d.zug*14)%6:Math.floor(s.t*3)%6),0,0);
  bild('auge'+n,n?35.2:36.4,n?-19.6:-19.2,{rot:n===2?s.t*4:0});
  if(sc)for(let i=0;i<d.lad;i++){g.beginPath();g.arc(46.2+i*11,18.4,3.7,0,7);g.fillStyle='#ffd64a';g.fill();strich('#17110d',1.8)}
  if(o.helm)bild('bierhelm',28.8,-25.6,{s:o.helm*0.92,rot:0.17});
  g.restore();
}
function drawDive(){
  const d=s.dive;if(d.ende!=null)return zeichneBau(d.ende);
  const z=zoom(),VW=W/z,VH=H/z,stopp=s.stopp>0||!!s.aus;
  // Hochkant steht die Kamera fest, quer folgt sie dem Biber nach oben und unten
  let OY=Math.min(VH-475,VH*0.36);
  if(OY<120){const soll=Math.max(VH-470,Math.min(120,VH*0.52-d.y));d.kam=d.kam==null?soll:d.kam+(soll-d.kam)*0.1;OY=d.kam}
  const vorlauf=d.duese>0?30*Math.sin(Math.min(1,(DUESE-d.duese)/0.15)*1.57):0;d.ruck=(d.ruck||0)+(vorlauf-(d.ruck||0))*0.15;
  const cam=d.x-VW*0.27-d.ruck,X=x=>x-cam,Y=y=>y+OY,on=(x,b=0)=>x+b>cam-120&&x<cam+VW+120;
  g.save();
  const wanken=()=>{g.scale(z,z);if(s.rausch>0.12){const r=s.rausch-0.1;g.translate(VW/2,VH/2);g.rotate(Math.sin(s.t*1.5)*0.035*r);g.scale(1+0.1*r,1+0.1*r);g.translate(-VW/2,-VH/2)}};
  wanken();
  // Himmel: Nach der Nacht aus Level 3 geht die Sonne auf
  const q=Math.min(1,d.x/d.L*2.6),tief=Math.min(1,d.x/d.L*1.25);
  RAND.oben=d.x>d.tunnel.a+100?'#6d4a34':misch('#e79a7c','#a4d3e4',q);RAND.unten='#8a633e';
  let v=g.createLinearGradient(0,0,0,OY);v.addColorStop(0,misch('#e79a7c','#a4d3e4',q));v.addColorStop(1,misch('#fbe3b0','#e8f2e0',q));g.fillStyle=v;g.fillRect(-30,-30,VW+60,OY+40);
  if(OY>30){
    g.fillStyle='#fdf3cf';g.beginPath();g.arc(VW*0.8,OY*(1-0.48*q)-10,30,0,7);g.fill();
    const T=tannen(0),b=300,h=182;if(T)for(const [f,k,a] of [[0.12,1.15,0.4],[0.25,0.85,0.85]]){g.globalAlpha=a;for(let x=-((cam*f)%(b*k)+b*k)%(b*k);x<VW+20;x+=b*k)g.drawImage(T,x,OY+8-h*k,b*k+1,h*k);g.globalAlpha=1}
  }
  // Wasser, nach hinten im Level dunkler
  v=g.createLinearGradient(0,OY,0,OY+430);v.addColorStop(0,misch('#7cc7cf','#3a8596',tief));v.addColorStop(0.5,misch('#3f98a8','#1f5f78',tief));v.addColorStop(1,misch('#1f6f86','#143c55',tief));
  g.fillStyle=v;g.fillRect(-30,OY,VW+60,VH-OY+40);
  g.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<Math.ceil(VW/130)+2;i++){const x=i*130-((cam*0.35)%130+130)%130;g.beginPath();g.moveTo(x,OY);g.lineTo(x+48,OY);g.lineTo(x-90,OY+290);g.lineTo(x-155,OY+290);g.fill()}
  // Ferne Hügel unter Wasser
  g.fillStyle='rgba(14,60,78,.28)';g.beginPath();g.moveTo(-30,VH+30);for(let x=-30;x<=VW+30;x+=24){const w=x+cam*0.4;g.lineTo(x,OY+318+38*Math.sin(w*0.011)+18*Math.sin(w*0.027))}g.lineTo(VW+30,VH+30);g.fill();
  // Strömung: helle Striche ziehen dem Biber entgegen
  g.strokeStyle='rgba(230,248,250,.3)';g.lineWidth=2.5;g.lineCap='round';g.beginPath();for(let i=0;i<8;i++){const w=VW+80,x=((i*137-cam*1.25)%w+w)%w-40,y=OY+40+(i*83)%320;g.moveTo(x,y);g.quadraticCurveTo(x+14,y-4,x+30,y)}g.stroke();
  // Boot mit dem Wanderer, ab und zu vorn an der Oberfläche oder über einem fallenden Anker
  const sperrt=d.o.some(o=>['turbine','bruecke','rohr','muehlrad','schleuse','bagger','dampfer'].includes(o.t)&&X(o.x)<VW+(['muehlrad','bagger','dampfer'].includes(o.t)?330:160)&&X(o.x+(o.w||200))>VW*0.4)||d.x>d.tunnel.a-500,ank=d.o.find(o=>o.t==='anker'&&X(o.x)>-120&&X(o.x)<VW+200);
  let bx=null;if(ank)bx=X(ank.x);else if(!sperrt&&d.x%1500<620)bx=VW*0.76+Math.max(0,Math.abs(d.x%1500/620-0.5)-0.32)*900;
  const welle=(ph,h)=>{g.beginPath();for(let x=-30;x<=VW+30;x+=8)g.lineTo(x,OY+h+Math.sin((x+cam)*0.13+ph)*2.6)};
  if(bx!=null&&!s.aus){bild('boot'+Math.floor(s.t*3)%2,bx,OY+Math.sin(s.t*2)*3-2,{s:0.95,rot:Math.sin(s.t*1.7)*0.04});if(!ank&&d.x%1500>150&&d.x%1500<480)schrift('TSCHÜSS!',bx-6,OY-118,16)}
  welle(s.t*2,0);strich('#17110d',5);welle(s.t*2,3.5);strich('#e6f8fa',3);
  zeichneHinten(d,X,Y,on,VW);
  // Flussgrund
  const grund=()=>{g.beginPath();for(let x=-30;x<=VW+40;x+=12)g.lineTo(x,Y(boden(d,x+cam)))},zu=()=>{g.lineTo(VW+40,VH+40);g.lineTo(-30,VH+40);g.closePath()};
  grund();zu();g.fillStyle=misch('#c79a5b','#8f6a48',tief);g.fill();
  g.save();g.clip();grund();strich(misch('#e6c88e','#b38c60',tief),18);
  g.translate(0,64);grund();zu();g.fillStyle='rgba(94,60,32,.34)';g.fill();g.translate(0,-64);
  for(let i=Math.floor(cam/37)-1;i*37<cam+VW+40;i++){const x=i*37+(i*17%19);g.fillStyle=i%2?'rgba(122,80,40,.55)':'rgba(236,206,150,.5)';g.beginPath();g.ellipse(X(x),Y(boden(d,x))+30+Math.abs(i*53%110),4+Math.abs(i*7%6),3+Math.abs(i*5%3),0,0,7);g.fill()}
  g.restore();grund();strich('#17110d',4.5);
  zeichneVorn(d,X,Y,on,VW);
  // Decke des Tunnels
  if(d.tunnel.a-60<cam+VW+40){
    const kante=()=>{g.beginPath();for(let x=Math.max(-30,Math.floor(X(d.tunnel.a-60)));x<=VW+40;x+=12)g.lineTo(x,Y(d.decke(x+cam)))};
    kante();g.lineTo(VW+60,-60);g.lineTo(Math.max(-30,X(d.tunnel.a-60)),-60);g.closePath();g.fillStyle='#6d4a34';g.fill();g.save();g.clip();kante();strich('#8f6545',16);
    for(let i=Math.floor(cam/31)-1;i*31<cam+VW+40;i++)for(let j=0;j<4;j++){const x=i*31+(j*19%23),y=Y(d.decke(x))-26-j*68-Math.abs(i*i*31+i*47)%67;g.fillStyle=(i+j)%2?'#543622':'#8a5f42';g.beginPath();g.ellipse(X(x),y,5+Math.abs(i*3%7),4+Math.abs(i%3),0,0,7);g.fill()}
    g.restore();kante();strich('#17110d',4.5);
    // Wurzeln hängen herunter, am Ende schimmert Licht aus dem Bau
    for(let i=Math.floor(cam/170);i*170<cam+VW+40;i++){const x=i*170+60;if(x<d.tunnel.a+80||x>d.L)continue;const y=Y(d.decke(x));g.beginPath();g.moveTo(X(x),y-4);g.quadraticCurveTo(X(x)-7,y+9,X(x)+1,y+19);g.moveTo(X(x)+9,y-3);g.quadraticCurveTo(X(x)+15,y+6,X(x)+9,y+13);strich('#17110d',7);strich('#a8703c',3)}
    const lx=X(d.L+90),l=g.createRadialGradient(lx,Y(225),10,lx,Y(225),330);l.addColorStop(0,'rgba(255,217,138,.95)');l.addColorStop(1,'rgba(255,217,138,0)');g.fillStyle=l;g.fillRect(-30,-30,VW+60,VH+60);
  }
  for(const o of d.o)if(o.t==='dornen'&&on(o.x,o.w))for(let i=0;i<4;i++){const x=o.x+8+i*21;bild('dorn',X(x),Y(o.oben?d.decke(x):boden(d,x)),{s:0.9,sy:o.oben?-1:1,sx:i%2?1:-1})}
  for(const n of d.nuts)if(on(n.x))bild('flasche',X(n.x),Y(n.y)+Math.sin(s.t*2.6+n.x)*2.5,{s:0.8,rot:Math.sin(s.t*1.8+n.x)*0.12});
  for(const o of d.o)if(o.t==='bagger'&&o.auf!=null&&on(o.x,300))zeichneSchlamm(d,o,X,Y);
  // Blasen steigen vom Biber auf
  const bx0=X(d.x),by0=Y(d.y);
  if(!stopp)for(let i=0;i<5;i++){const k=(s.t*0.7+i/5)%1;g.globalAlpha=(1-k)*0.9;blaeschen(bx0+34-k*70+Math.sin(i*2+s.t*4)*5,by0-14-k*56,1.8+i%3*1.3)}
  // Bierschaum aus dem Scooter
  if(d.duese>0)for(let i=0;i<16;i++){const k=(i/16+s.t*2)%1,r=(1-k*0.6)*(5+i%4*1.6);g.globalAlpha=1-k;g.beginPath();g.arc(bx0-10-k*150,by0+14-d.vy*k*0.16+Math.sin(i*2.7)*(4+k*13),r,0,7);g.fillStyle=i%3?'#fffaf0':'#ffe9a8';g.fill();strich('#17110d',2)}
  g.globalAlpha=1;
  const neig=d.duese>0?Math.max(-0.7,Math.min(0.7,d.vy/480)):Math.max(-0.38,Math.min(0.42,d.vy/420));
  if(!stopp)d.neig=(d.neig||0)+(neig-(d.neig||0))*0.22;
  const biber=()=>{const o={helm:s.schutz?1.12+helmPlopp():0};
    g.globalAlpha=!stopp&&s.hurt>0&&Math.floor(s.hurt*10)%2?0.35:1;
    if(stopp)schwimmer(bx0+Math.sin(s.t*60)*3*Math.max(0,s.stopp)/STOPP,by0,{...o,auge:1,rot:-0.25});else schwimmer(bx0,by0,{...o,rot:d.neig||0});g.globalAlpha=1};
  biber();if(!s.aus)schwips(bx0+26,by0+12);
  g.restore();
  // Gleicher Rausch wie in Level 3: Bild verschwimmt, wankt und sieht doppelt
  rauschBild(0.7);
  if(s.schutz){g.save();wanken();biber();g.restore()}
  if(s.weg)helmWeg(z*X(s.weg.x),z*Y(s.weg.y)-20,s.weg.t);
  const top=anzeigeTauch();
  hinweise(d,z,X,Y,top,VW);
  if(s.splash)splashBild(s.splash,W<=H,0.87);
  else if(s.msgT>0&&!s.aus)schrift(s.msg,W/2,top+82,24,'#ffd64a');
  if(s.aus)ausBild(z*bx0,z*by0,0.25);
}
// Alles, was hinter dem Flussgrund steckt
function zeichneHinten(d,X,Y,on,VW){
  for(const o of d.o){
    const x=X(o.x);
    if(o.t==='bruecke'&&on(o.x,o.w)){beton(x,Y(-62),o.w,26);g.beginPath();g.moveTo(x,Y(-84));g.lineTo(x+o.w,Y(-84));for(let i=0;i<=o.w;i+=43){g.moveTo(x+i,Y(-84));g.lineTo(x+i,Y(-62))}strich('#17110d',4)}
  }
  for(const o of d.o){
    const x=X(o.x);if(!on(o.x,o.w||0))continue;
    if(o.t==='pfeiler'){beton(x,Y(-38),o.w,o.y+38);beton(x-6,Y(o.y-14),o.w+12,14);g.fillStyle='#4f925a';for(let i=0;i<4;i++){g.beginPath();g.ellipse(x+4+i*13,Y(o.y)+5,4,7,0,0,7);g.fill();strich('#17110d',2.2)}}
    else if(o.t==='rohr'){
      // Damm mit Rohr: Drüber und drunter ist kein Durchkommen
      g.fillStyle='#8a5636';g.strokeStyle='#17110d';g.lineWidth=4;g.beginPath();g.moveTo(x+18,Y(o.y));g.lineTo(x+34,Y(-22));g.quadraticCurveTo(x+o.w/2,Y(-36),x+o.w-34,Y(-22));g.lineTo(x+o.w-18,Y(o.y));g.closePath();g.fill();g.stroke();
      g.beginPath();g.moveTo(x+18,Y(o.y+o.h));g.lineTo(x+4,Y(460));g.lineTo(x+o.w-4,Y(460));g.lineTo(x+o.w-18,Y(o.y+o.h));g.closePath();g.fill();g.stroke();
      for(let i=0;i<14;i++){g.fillStyle=i%2?'#6d4028':'#a8703c';g.beginPath();const a=i%7,oben=i<7;g.ellipse(x+48+a*(o.w-96)/6,oben?Y(4+(a*37%Math.max(20,o.y-40))):Y(o.y+o.h+30+(a*29%70)),7,4.5,0,0,7);g.fill()}
      g.fillStyle='#6f9a45';g.beginPath();g.moveTo(x+30,Y(-12));g.quadraticCurveTo(x+o.w/2,Y(-52),x+o.w-30,Y(-12));g.quadraticCurveTo(x+o.w/2,Y(-26),x+30,Y(-12));g.fill();strich('#17110d',3.5);
      g.fillStyle='#214250';g.fillRect(x,Y(o.y),o.w,o.h);
    }
    else if(o.t==='kelp')for(let i=0;i*30<o.w;i++){const w=o.x+12+i*30;g.save();g.translate(X(w),Y(boden(d,w))+6);g.transform(1,0,Math.sin(s.t*1.6+i)*0.08,1,0,0);bild('kelp'+i%3,0,0,{s:o.h/118*(0.9+0.12*(i%3))});g.restore()}
    else if(o.t==='haken'){g.beginPath();g.moveTo(x,Y(o.y-18));g.quadraticCurveTo(x+Math.sin(s.t+o.x)*4,Y(o.y/2),x,Y(2));strich('#fffaf0',2.4);bild('haken',x,Y(o.y))}
    else if(o.t==='anker'&&o.y!=null){
      if(o.ziel<300||o.y<o.ziel){g.beginPath();g.moveTo(x,Y(0));g.lineTo(x,Y(o.y-42));strich('#17110d',7);g.setLineDash([7,5]);strich('#c9d0d4',3.4);g.setLineDash([])}
      bild('anker',x,Y(o.y),{s:0.92,rot:o.y===o.ziel?0:Math.sin(s.t*14)*0.06});
    }
    else if(o.t==='turbine')zeichneTurbine(d,o,x,Y);
    else if(o.t==='muehlrad')zeichneMuehlrad(d,o,x,Y);
    else if(o.t==='schleuse'){for(const i of [20,o.w-20]){beton(x+i-26,Y(-46),52,40);bild('lampe'+(Math.floor(s.t*4)%2),x+i,Y(-47),{s:0.8})}beton(x,Y(-64),o.w,18)}
    else if(o.t==='tor'){const a=o.m-torWeite(d,o)/2,b=o.m+torWeite(d,o)/2;torblatt(x,Y(-20),Y(a),1);torblatt(x,Y(b),Y(boden(d,o.x)+14),-1)}
    else if(o.t==='bagger')zeichneBagger(o,x,Y);
    else if(o.t==='dampfer'){
      const y=Y(Math.sin(s.t*1.6)*2),X0=x+SCHRAUBE.x,Y0=y+SCHRAUBE.y;
      if(d.x<o.x+SCHRAUBE.x+40){g.strokeStyle='rgba(230,248,250,.8)';g.lineWidth=3.4;g.lineCap='round';g.beginPath();for(let i=0;i<9;i++){const q=(s.t*1.4+i*0.37)%1,a=1.35+i*0.24,p=u=>[X0+Math.cos(a+u*0.5)*(30+(1-u)*190),Y0+Math.sin(a+u*0.5)*(30+(1-u)*190)];g.moveTo(...p(q));g.lineTo(...p(Math.min(1,q+0.1)))}g.stroke()}
      bild('dampfer',x,y);bild('rotor',X0,Y0,{s:0.95,rot:s.t*12});
      for(let i=0;i<4;i++){const k=(s.t*0.4+i/4)%1;g.globalAlpha=1-k;g.beginPath();g.arc(x-8+k*70,y-134-k*50,7+k*12,0,7);g.fillStyle='#f3efe6';g.fill();strich('#17110d',2.6)}g.globalAlpha=1;
    }
  }
}
function zeichneMuehlrad(d,o,x,y0){
  const y=y0(o.y);
  // Gestell, das das Rad hält
  for(const i of [-1,1]){g.beginPath();g.moveTo(x+i*46,y0(-50));g.lineTo(x,y);strich('#17110d',17);strich('#7a4a2a',10)}
  brett(x-190,y0(-66),380,20,'#a8703c','#7a4a2a');
  g.save();g.translate(x,y);
  for(const [r,b] of [[RAD-6,1],[SCHAUFEL,0.8]]){g.beginPath();g.arc(0,0,r,0,7);strich('rgba(23,17,13,.6)',9*b);strich('rgba(168,112,60,.75)',4.5*b)}
  for(let i=0;i<BLAETTER;i++){
    g.save();g.rotate(schaufelWinkel(d,o,i));g.beginPath();g.moveTo(0,0);g.lineTo(SCHAUFEL,0);strich('rgba(23,17,13,.7)',9);strich('#8a5636',4.5);
    brett(SCHAUFEL-6,-10,RAD-SCHAUFEL+12,20,'#d9a066','#a8703c');g.restore();
  }
  g.beginPath();g.arc(0,0,17,0,7);g.fillStyle='#5d6670';g.fill();strich('#17110d',4);g.beginPath();g.arc(0,0,5,0,7);g.fillStyle='#ffd64a';g.fill();strich('#17110d',2.5);
  g.restore();
}
// Eisernes Torblatt von a bis b, die Warnkante sitzt an der Öffnung. kante: 1 = unten, -1 = oben
function torblatt(x,a,b,kante){
  const h=b-a;if(h<4)return;
  g.fillStyle='#4f7a5a';g.strokeStyle='#17110d';g.lineWidth=4;g.lineJoin='round';g.fillRect(x-15,a,30,h);
  g.fillStyle='#6f9a78';g.fillRect(x-11,a,7,h);g.beginPath();for(let y=a+20;y<b-20;y+=34){g.moveTo(x-15,y);g.lineTo(x+15,y)}strich('#17110d',2.6);g.lineWidth=4;g.strokeRect(x-15,a,30,h);
  const y=kante>0?b-16:a;g.save();g.beginPath();g.rect(x-19,y,38,16);g.fillStyle='#ffd64a';g.fill();g.clip();g.beginPath();for(let i=-1;i<4;i++){g.moveTo(x-22+i*16,y+18);g.lineTo(x-8+i*16,y-2)}strich('#17110d',5);g.restore();g.lineWidth=4;g.strokeStyle='#17110d';g.strokeRect(x-19,y,38,16);
}
function zeichneBagger(o,x,Y){
  // Schwimmponton mit Kran, darunter der Greifer am Seil
  const w=Math.sin(s.t*1.8)*2;
  g.beginPath();g.moveTo(x+122,Y(-44)+w);g.lineTo(x,Y(-122)+w);strich('#17110d',18);strich('#f0b429',10);
  g.fillStyle='#f0b429';g.strokeStyle='#17110d';g.lineWidth=4;g.lineJoin='round';g.beginPath();g.roundRect(x+100,Y(-74)+w,72,58,6);g.fill();g.stroke();g.fillStyle='#a9d6e6';g.beginPath();g.roundRect(x+108,Y(-66)+w,28,24,4);g.fill();g.stroke();
  brett(x+62,Y(-18)+w,150,30,'#8a5636','#5f3a22');
  g.beginPath();g.moveTo(x,Y(-122)+w);g.lineTo(x,Y(o.y-38));strich('#17110d',7);strich('#c9d0d4',3);
  g.beginPath();g.arc(x,Y(-122)+w,9,0,7);g.fillStyle='#5d6670';g.fill();strich('#17110d',3.5);
  bild('greifer',x,Y(o.y));
}
// Aufgewirbelter Schlamm: nimmt kurz fast die ganze Sicht und legt sich dann wieder
function zeichneSchlamm(d,o,X,Y){
  const t=d.zeit-o.auf,r=weich(t,0,0.45)*(1-weich(t,1.5,2.7));if(r<=0)return;
  const p=[...Array(38)].map((_,i)=>[X(o.x+60+((i*0.618)%1*470-235)*weich(t,0,0.8)),Y(395-i/37*300*weich(t,0,0.9))+Math.sin(s.t*2+i)*5,(40+i*13%24)*r]);
  // Unter dem Flussgrund bleibt es klar
  g.save();g.beginPath();g.moveTo(X(o.x-330),Y(-10));for(let x=o.x-330;x<=o.x+450;x+=26)g.lineTo(X(x),Y(boden(d,x))+3);g.lineTo(X(o.x+450),Y(-10));g.clip();
  for(const [f,b] of [['#17110d',4],['#7d5b3e',0]]){g.fillStyle=f;for(const [x,y,q] of p){g.beginPath();g.arc(x,y,q+b,0,7);g.fill()}}
  g.fillStyle='#96714f';for(const [x,y,q] of p){g.beginPath();g.arc(x-q*0.25,y-q*0.3,q*0.45,0,7);g.fill()}
  g.restore();
  // Die Schaufel selbst bleibt im Schlamm zu sehen, sonst wäre es Glückssache
  bild('greifer',X(o.x),Y(o.y));
}
function zeichneTurbine(d,o,x,Y){
  const an=d.x>o.x-SOG-260&&d.x<o.x+o.w,blink=an&&Math.floor(s.t*5)%2===0;
  for(const [a,b] of o.bloecke){
    if(b>200)for(const i of [22,o.w-22]){g.beginPath();g.moveTo(x+i,Y(b));g.lineTo(x+i,Y(410));strich('#17110d',14);strich('#8a949b',7)}
    beton(x,Y(a),o.w,b-a);const c=Y((Math.max(0,a)+b)/2+2),k=Math.min(1.12,(b-Math.max(0,a)-14)/98);
    // Sogstriche laufen in den Rotor
    if(an&&d.frei!==o.nr){g.strokeStyle='rgba(230,248,250,.8)';g.lineWidth=3.4;g.lineCap='round';g.beginPath();for(let i=0;i<9;i++){const q=(s.t*1.5+i*0.37)%1,h=(i-4)*15,p=u=>[x-6-(1-u)*SOG*0.85,c+h*(1-u*0.72)*1.25];g.moveTo(...p(q));g.lineTo(...p(Math.min(1,q+0.09)))}g.stroke()}
    bild('gehaeuse',x+o.w/2,c,{s:k});bild('rotor',x+o.w/2,c,{s:k,rot:s.t*(an?13:5)});
    if(a<200)for(const i of [22,o.w-22])bild('lampe'+(blink?1:0),x+i,Y(a)-1,{s:0.85});
  }
}
// Alles, was auf dem Grund liegt oder davor schwimmt
function zeichneVorn(d,X,Y,on,VW){
  for(const o of d.o){
    const x=X(o.x);
    if(o.t==='hecht'&&o.y!=null){
      const jagt=o.zeit>0.75;
      if(!jagt){const rx=Math.min(VW-26,x-74);schrift('!',rx,Y(o.y-34)+Math.sin(s.t*18)*3,34,'#ff5a3c');if(x>VW-20)bild('hecht',VW+46-Math.min(1,o.zeit/0.3)*24,Y(o.y),{s:0.8})}
      const px=jagt||x<=VW-20?x:null;if(px!=null&&on(o.x))bild('hecht',px,Y(o.y)+Math.sin(s.t*16)*(jagt?2:0.5),{s:0.8,rot:jagt?Math.sin(s.t*18)*0.04:0});
    }
    if(!on(o.x,o.w||0))continue;
    if(o.t==='stamm')bild('treibholz',x,Y(o.y),{rot:o.rot,s:1.06});
    else if(o.t==='schwarm')for(let i=0;i<34;i++){
      const w=(i*53%o.w),y=schwarmTiefe(d,o,w)+((i*29)%84-42)+Math.sin(s.t*3+i)*4;
      bild('fisch'+Math.floor(s.t*7+i)%2,x+w,Y(y),{s:0.85+i%4*0.1,rot:Math.cos(w/62+d.zeit*1.5+o.ph)*0.5});
    }
    else if(o.t==='ding'){const y=Y(boden(d,o.x));if(o.art==='stein')bild('brocken',x,y-9,{s:0.85});else bild(o.art,x,y+5,{s:0.86})}
    else if(o.t==='strom'){
      const y=Y(boden(d,o.x)),r=o.jetzt||o.r;
      g.beginPath();g.arc(x,y-20,r,0,7);g.fillStyle='rgba(255,233,74,'+(0.2+0.12*Math.sin(s.t*20))+')';g.fill();g.setLineDash([7,8]);g.lineDashOffset=-s.t*40;strich('#fff3a0',3);g.setLineDash([]);
      bild('escooter',x,y,{s:0.8});
      for(let i=0;i<4;i++){const a=i*1.57+Math.floor(s.t*8)*0.9;bild('blitz',x+Math.cos(a)*r*0.8,y-20+Math.sin(a)*r*0.8,{s:0.9,rot:a})}
    }
    else if(o.t==='wels'){
      const G=406,my=boden(d,o.x-104)-34;
      if(o.auf&&(d.saugt||0)>0){g.strokeStyle='rgba(230,248,250,.75)';g.lineWidth=3;g.lineCap='round';g.beginPath();for(let i=0;i<5;i++){const k=(s.t*1.6+i/5)%1,r=200*(1-k)+24;for(const a of [-2.75,-3.0,-3.3]){g.moveTo(X(o.x-104)+Math.cos(a+i*0.07)*r,Y(my)+Math.sin(a+i*0.07)*r);g.lineTo(X(o.x-104)+Math.cos(a+i*0.07)*(r-15),Y(my)+Math.sin(a+i*0.07)*(r-15))}}g.stroke()}
      bild('hoehle',x-6,Y(G),{s:1.02});bild('wels'+(o.auf?1:0),X(o.x-46),Y(my)+Math.sin(s.t*2)*2,{s:0.74});
    }
    else if(o.t==='netz'){
      const b=26,l=x-b/2,teil=(a,e)=>{
        g.beginPath();for(let y=a;y<e-4;y+=15){const n=Math.min(e,y+15);g.moveTo(l,Y(y));g.lineTo(l+b,Y(n));g.moveTo(l+b,Y(y));g.lineTo(l,Y(n))}strich('#17110d',4.6);strich('#e8dfc4',1.9);
        g.beginPath();g.moveTo(l,Y(a));g.lineTo(l,Y(e));g.moveTo(l+b,Y(a));g.lineTo(l+b,Y(e));strich('#17110d',7);strich('#e8dfc4',3)};
      teil(0,o.y);teil(o.y+o.h,boden(d,o.x)+4);
      for(const y of [o.y,o.y+o.h]){g.beginPath();g.moveTo(l-3,Y(y));g.lineTo(l+b+3,Y(y));strich('#17110d',9);strich('#d8392f',4.5)}
      for(const v of [0,b]){g.beginPath();g.arc(l+v,Y(1),6.5,0,7);g.fillStyle='#d8392f';g.fill();strich('#17110d',3)}
    }
    else if(o.t==='rohr'){
      const wand=y=>{g.fillStyle='#b5673a';g.fillRect(x,Y(y),o.w,13);g.strokeStyle='#17110d';g.lineWidth=3.6;g.strokeRect(x,Y(y),o.w,13);g.beginPath();g.moveTo(x+24,Y(y)+5);g.lineTo(x+92,Y(y)+5);g.moveTo(x+130,Y(y)+5);g.lineTo(x+170,Y(y)+5);strich('#e09a62',2.6)};
      wand(o.y-13);wand(o.y+o.h);g.fillStyle='#8e4a2e';g.lineWidth=3.6;for(const v of [x-5,x+o.w-9])for(const y of [o.y-19,o.y+o.h-3]){g.strokeStyle='#17110d';g.fillRect(v,Y(y),14,22);g.strokeRect(v,Y(y),14,22)}
    }
  }
  for(let i=Math.floor((d.x-300)/310);i*310<d.x+VW;i++){const x=i*310+90;if(on(x)&&x<d.tunnel.a&&!d.o.some(o=>['ding','strom','wels'].includes(o.t)&&Math.abs(o.x-x)<(o.t==='wels'?170:75)))bild('kraut',X(x),Y(boden(d,x))+5,{s:0.7+i%3*0.12})}
}
// Vor der Turbine: Pfeil und Finger zeigen, wohin gestrichen wird. Ohne Ladung hilft nur der Weg am Grund
function hinweise(d,z,X,Y,top,VW){
  if(s.aus||tafel)return;
  const o=d.o.find(o=>o.t==='turbine'&&d.x>o.x-SOG-230&&d.x<o.x-10);
  if(o&&d.frei!==o.nr){
    const hy=H<500?H-26:top+116,imSog=d.x>o.x-SOG-60,x=Math.min(W*0.86,z*X(d.x+150)),blink=Math.floor(s.t*6)%2?'#ffd64a':'#fff6dc';
    if(d.lad){
      const f=o.frei[0],dir=f<d.y?-1:1,m=z*Y(d.y)+dir*26;
      if(!imSog)schrift('TURBINE!',W/2,hy,30,'#ff5a3c');
      else{
        schrift(dir<0?'HOCH STREICHEN!':'RUNTER STREICHEN!',W/2,hy,Math.min(28,W*0.07),blink);
        const k=s.t*1.6%1,h=74;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(x,m);g.lineTo(x,m+dir*h);g.moveTo(x-15,m+dir*(h-16));g.lineTo(x,m+dir*h);g.lineTo(x+15,m+dir*(h-16));strich('#17110d',17);strich('#ffd64a',8.5);
        g.beginPath();g.arc(x,m+dir*h*k,12,0,7);g.fillStyle='#fffaf0';g.fill();strich('#17110d',4);
      }
    }else schrift(imSog?'AM GRUND BLEIBEN!':'TURBINE! AB ZUM GRUND',W/2,hy,Math.min(26,W*0.064),blink);
    return;
  }
  if(d.x<d.start[0]+900&&d.zeit<5){schrift('TIPPEN = SCHWIMMZUG NACH OBEN',W/2,H-58,Math.min(17,W*0.043));schrift('SONST SINKT DER BIBER',W/2,H-32,Math.min(17,W*0.043))}
}
// Holzschild: Herz und Bierhelm, Strecke, Biere oder Ladungen des Scooters und Promille
function anzeigeTauch(){
  const d=s.dive,top=Math.max(50,H*0.07),z=Math.min(1,(W-12)/350);
  g.save();g.translate(W/2,top+7);g.scale(z,z);
  for(const [f,b] of [['#17110d',6],['#d9b27a',2.6]]){g.beginPath();g.moveTo(-115,-23);g.lineTo(-115,-200);g.moveTo(115,-23);g.lineTo(115,-200);strich(f,b)}
  bild('schild',0,0);bild(s.lives>0?'herz2':'herz0',-138,-3,{s:1.15});if(s.lives>1)herzZahl(-138,17,15);helmAnzeige(-94,0.95);
  schrift('NOCH '+Math.max(0,Math.ceil((d.L-d.x)/PXM))+' M',6,-6,20);
  bild('scooter',-22,17,{s:0.36,a:d.lad?1:0.4});
  if(d.lad)for(let i=0;i<LADUNGEN;i++){g.beginPath();g.arc(14+i*16,16,5.4,0,7);g.fillStyle=i<d.lad?'#ffd64a':'#4a2c1c';g.fill();strich('#17110d',2.6)}
  else schrift('AB 3,0‰',28,17,11);
  bild('glas'+Math.min(5,Math.ceil(s.rausch*5)),116,-3,{s:0.76});schrift((s.rausch*3).toFixed(1).replace('.',',')+'‰',124,19,11);
  schrift(stufe(),s.rausch>=0.85?92:108,44,12,'#ffd64a');
  g.restore();return top;
}
