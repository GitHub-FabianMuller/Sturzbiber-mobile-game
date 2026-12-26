// Kleine Seiten außerhalb des Spiels, im Stil des Menüs
const kopf = titel => `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><meta name="theme-color" content="#12a9be"><title>${titel}</title><link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png?v=2"><link rel="icon" href="/assets/icons/favicon-48.png?v=2"><style>
@font-face{font-family:Flasche;src:url(/assets/londrina-900.woff2) format('woff2');font-display:swap}
@font-face{font-family:Etikett;src:url(/assets/work-sans-600.woff2) format('woff2');font-display:swap}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:#12a9be;color:#141412;font:16px/1.4 Etikett,sans-serif;display:flex;flex-direction:column;align-items:center;gap:26px;padding:calc(24px + env(safe-area-inset-top)) 24px calc(24px + env(safe-area-inset-bottom))}
.karte{width:100%;max-width:420px;background:linear-gradient(90deg,#f7f7fa,#d6d8e5);border:5px solid #141412;border-radius:22px;box-shadow:0 0 0 7px #12a9be,0 0 0 11px #141412;padding:20px 16px;display:flex;flex-direction:column;gap:14px;text-align:center}
h1{margin:0;font:900 36px/1 Flasche,sans-serif}p{margin:0}
button,input{font:900 22px/1 Flasche,sans-serif;min-height:50px;border:4px solid #141412;border-radius:14px;padding:0 14px;color:#141412;background:#eeeef4;width:100%}
input{font:16px Etikett,sans-serif;background:#fff}button{cursor:pointer}button.haupt{background:#ab6057;color:#fff}
button:focus-visible,input:focus-visible{outline:4px solid #f4f69e;outline-offset:3px}
form{display:flex;flex-direction:column;gap:10px}
ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px;text-align:left}
li{background:#fff;border:3px solid #141412;border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:8px;overflow-wrap:anywhere}
li div{display:flex;gap:8px}li button{font-size:18px;min-height:44px;border-width:3px;padding:0 6px}li.zu{background:#d6d8e5}li b{font:900 23px/1.1 Flasche,sans-serif}
a{color:inherit}</style></head><body>`;

export const KEINE_EINLADUNG = kopf('Sturzbiber') + `<img src="/assets/logo.webp" alt="Logo der Brauerei Sturzbiber" width="230" height="228">
<div class="karte"><h1>Nur mit Einladung</h1><p>Öffne bitte deinen persönlichen Einladungslink. Oder füge ihn hier ein:</p>
<form id="f"><input id="l" aria-label="Einladungslink" autocomplete="off" autocapitalize="off" placeholder="Einladungslink"><button class="haupt">Los geht’s</button></form><p id="m" role="status"></p></div>
<script>document.getElementById('f').onsubmit=e=>{e.preventDefault();const t=/([a-z2-9]{20})\\/?\\s*$/i.exec(document.getElementById('l').value);if(t)location.href='/e/'+t[1].toLowerCase();else document.getElementById('m').textContent='Das ist kein vollständiger Einladungslink.'}</script></body></html>`;

export const VERWALTUNG = kopf('Einladungen') + `<div class="karte"><h1>Einladungen</h1>
<form id="f"><input id="n" aria-label="Spitzname" maxlength="16" autocomplete="off" placeholder="Spitzname"><button class="haupt">Neuen Link erzeugen</button></form>
<p id="m" role="status"></p><p id="z"></p><ul id="u"></ul><a href="/">Zurück zum Spiel</a></div>
<script>
const $=id=>document.getElementById(id),sag=t=>$('m').textContent=t;
async function hol(weg,daten={}){
  const r=await fetch('/api/verwaltung/'+weg,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(daten)});
  const a=await r.json();if(!r.ok)throw Error(a.fehler);return a;
}
async function teilen(p){
  const url=location.origin+'/e/'+p.code;
  try{
    if(navigator.share)await navigator.share({text:'Hier ist dein Link zum Sturzbiber-Spiel. Er gehört nur dir, bitte nicht weitergeben.',url});
    else{await navigator.clipboard.writeText(url);sag('Link für '+p.name+' ist kopiert.')}
  }catch(e){if(e.name!=='AbortError')sag(url)}
}
const knopf=(text,tun)=>{const b=document.createElement('button');b.textContent=text;b.onclick=tun;return b};
async function zeigen(){
  const {personen}=await hol('liste');
  $('z').textContent=personen.length+(personen.length===1?' Person':' Personen');
  $('u').replaceChildren(...personen.map(p=>{
    const li=document.createElement('li'),b=document.createElement('b'),i=document.createElement('span'),d=document.createElement('div');
    b.textContent=p.name;i.textContent=p.admin?'Verwaltet Einladungen. Diesen Link nie weitergeben.':p.gesperrt?'Gesperrt':p.punkte?p.punkte.toLocaleString('de-DE')+' Punkte':'Noch keine Punkte';
    li.className=p.gesperrt?'zu':'';
    if(!p.gesperrt)d.append(knopf('Link teilen',()=>teilen(p)));
    if(!p.admin)d.append(knopf(p.gesperrt?'Freigeben':'Sperren',()=>hol('sperren',{id:p.id,gesperrt:!p.gesperrt}).then(zeigen).catch(fehler)));
    li.append(b,i,d);return li;
  }));
}
const fehler=e=>sag('Das hat nicht geklappt: '+e.message);
$('f').onsubmit=async e=>{e.preventDefault();try{const p=await hol('neu',{name:$('n').value});$('n').value='';sag('Link für '+p.name+' ist fertig. Tippe unten auf „Link teilen“.');await zeigen()}catch(x){fehler(x)}};
zeigen().catch(fehler);
</script></body></html>`;
