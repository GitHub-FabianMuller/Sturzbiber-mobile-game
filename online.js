// ---- Gemeinsame Bestenliste und Spielstand auf dem Server ----
// Läuft nur, wenn das Spiel vom eigenen Server kommt (server/worker.js). Sonst bleibt alles wie bisher auf dem Handy.
const SPIELER=document.querySelector('meta[name=spieler]');
if(SPIELER){
  const AUSTAUSCH=/^biber_(level[234]_|best_|laeufe$)/;
  const eigene=()=>{const a={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(AUSTAUSCH.test(k))a[k]=localStorage.getItem(k)}return a};
  const senden=async(weg,daten)=>{
    const r=await fetch('/api/'+weg,daten?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(daten)}:{});
    if(!r.ok)throw Error(r.status);return r.json();
  };
  // Hat vorher jemand anderes auf diesem Handy gespielt, wird dessen Stand beiseitegelegt und nicht vermischt
  try{
    const wer=SPIELER.content,vor=localStorage.getItem('biber_person');
    if(vor&&vor!==wer){
      const weg=eigene();localStorage.setItem('biber_ablage_'+vor,JSON.stringify(weg));
      for(const k in weg)localStorage.removeItem(k);
      for(const [k,v] of Object.entries(JSON.parse(localStorage.getItem('biber_ablage_'+wer))||{}))localStorage.setItem(k,v);
    }
    localStorage.setItem('biber_person',wer);
  }catch(e){}
  let laeuft=null,nochmal=false;
  // Schickt den Spielstand und übernimmt, was auf dem Server besser ist
  async function abgleich(){
    if(laeuft){nochmal=true;return laeuft}
    laeuft=(async()=>{
      do{
        nochmal=false;
        const vorher=eigene(),{daten}=await senden('spielstand',{daten:vorher});
        // Was sich inzwischen geändert hat, geht beim nächsten Mal mit
        for(const k in daten)if(AUSTAUSCH.test(k)&&localStorage.getItem(k)===(vorher[k]??null))localStorage.setItem(k,daten[k]);
      }while(nochmal);
      if($('menu').style.display!=='none'){rekord();levelwahl()}
    })();
    try{await laeuft}finally{laeuft=null}
  }
  // Ohne Netz bleibt alles auf dem Handy und geht beim nächsten Abgleich mit
  const still=()=>abgleich().catch(()=>{});
  geaendert=still;addEventListener('online',still);still();

  const kopf=document.createElement('div');kopf.id='listeOnline';
  kopf.innerHTML='<form id="nameForm"><input id="nameFeld" maxlength="16" autocomplete="off" aria-label="Dein Spitzname"><button>Speichern</button></form>';
  $('listeLaeufe').before(kopf);
  if(SPIELER.dataset.admin){const a=document.createElement('button');a.textContent='Einladungen verwalten';a.onclick=()=>location.href='/verwaltung';$('closeListe').before(a)}
  $('nameForm').onsubmit=async e=>{
    e.preventDefault();$('nameFeld').blur();
    try{await senden('name',{name:$('nameFeld').value});await alleZeigen()}catch(x){$('listeAlt').textContent='Der Name wurde nicht gespeichert. Bitte noch einmal versuchen.'}
  };
  async function alleZeigen(){
    const {name,liste}=await senden('bestenliste');
    $('liste').className='alle';$('nameFeld').value=name;
    $('listeLaeufe').replaceChildren(...liste.map((e,i)=>{
      const li=document.createElement('li'),b=document.createElement('b'),m=document.createElement('span'),p=document.createElement('b'),n=document.createElement('strong');
      b.textContent=i+1+'.';n.textContent=e.name;p.textContent=zahl(e.p);
      m.append(n,document.createElement('br'),zahl(e.m)+' m · '+zahl(e.b)+(e.b===1?' Bier':' Biere'));
      if(e.ich)li.className='ich';li.append(b,m,p);return li;
    }));
    $('listeAlt').textContent=liste.length?'':'Noch hat niemand Punkte. Stürz dich vom Baum!';
  }
  $('openListe').onclick=async()=>{
    $('liste').className='';zeigeListe();$('listeAlt').textContent='Bestenliste wird geladen …';
    try{await abgleich();await alleZeigen()}
    catch(e){$('liste').className='';zeigeListe();$('listeAlt').textContent='Keine Verbindung. Das sind deine eigenen Läufe auf diesem Handy.'}
  };
}
