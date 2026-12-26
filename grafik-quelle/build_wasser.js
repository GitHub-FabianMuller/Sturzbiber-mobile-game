// Erzeugt assets/wasser.webp, assets/wasser.js und assets/bau.webp für Level 4: node build_wasser.js ../assets
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const OUT=process.argv[2],D=2.5,B=160,Q=__dirname+'/',b=p=>fs.readFileSync(p).toString('base64');
const im={};for(const k of ['main','side','back'])im[k]='data:image/png;base64,'+b(Q+`b_${k}.png`);
const code=['lib.js','pose_g.js','game_sprites.js','wasser.js'].map(x=>fs.readFileSync(Q+x,'utf8')).join('\n');
(async()=>{
  const br=await chromium.launch(),g=await br.newPage({viewport:{width:640,height:700},deviceScaleFactor:D});
  g.on('pageerror',e=>{console.error(e.message);process.exitCode=1});
  await g.setContent('<style>body{margin:0;background:transparent}svg{display:block}</style><div id=o></div><script>const IMG='+JSON.stringify(im)+';'+code+'</script>');
  const foto=async(w,h)=>(await g.screenshot({omitBackground:true,clip:{x:0,y:0,width:w,height:h}})).toString('base64');
  const bilder=[];
  for(const n of await g.evaluate(()=>Object.keys(NASS))){
    await g.evaluate(([n,B])=>{o.innerHTML=one(NASS[n](),-B,-B,2*B,2*B)},[n,B]);await g.waitForTimeout(60);bilder.push([n,await foto(2*B,2*B)]);
  }
  await g.evaluate(()=>{o.innerHTML=one(bau(),0,0,640,700)});await g.waitForTimeout(100);const bau=await foto(640,700);
  // Zuschneiden, dicht packen und als WebP speichern
  const r=await g.evaluate(async([bilder,bau,D,B])=>{
    const lade=async s=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();return i},teile=[];
    for(const [n,s] of bilder){
      const i=await lade(s),c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);
      const d=x.getImageData(0,0,c.width,c.height).data;let l=1e9,t=1e9,re=-1,u=-1;
      for(let y=0;y<c.height;y++)for(let z=0;z<c.width;z++)if(d[(y*c.width+z)*4+3]){l=Math.min(l,z);re=Math.max(re,z);t=Math.min(t,y);u=Math.max(u,y)}
      teile.push({n,c,l,t,w:re-l+1,h:u-t+1});
    }
    teile.sort((a,b)=>b.h-a.h);const W=1536,at={};let x=0,y=0,rh=0;
    for(const q of teile){if(x+q.w+4>W){x=0;y+=rh+4;rh=0}at[q.n]=[x,y,q.w,q.h,+(q.l/D-B).toFixed(2),+(q.t/D-B).toFixed(2)];x+=q.w+4;rh=Math.max(rh,q.h)}
    const S=document.createElement('canvas');S.width=W;S.height=y+rh;const z=S.getContext('2d');
    for(const q of teile){const a=at[q.n];z.drawImage(q.c,q.l,q.t,q.w,q.h,a[0],a[1],q.w,q.h)}
    const K=document.createElement('canvas');K.width=1280;K.height=1400;const kx=K.getContext('2d');kx.imageSmoothingQuality='high';kx.drawImage(await lade(bau),0,0,1280,1400);
    return {at,S:S.toDataURL('image/webp',.88),K:K.toDataURL('image/webp',.84),mass:[W,S.height]};
  },[bilder,bau,D,B]);
  const speichern=(n,u)=>fs.writeFileSync(path.join(OUT,n),Buffer.from(u.split(',')[1],'base64'));
  speichern('wasser.webp',r.S);speichern('bau.webp',r.K);
  fs.writeFileSync(path.join(OUT,'wasser.js'),'// Automatisch erzeugt: Position jedes Bildes in wasser.webp, Aufbau wie in figuren.js. Die 1 am Ende heißt: aus wasser.webp\nObject.assign(BILDER,'+JSON.stringify(Object.fromEntries(Object.entries(r.at).map(([k,v])=>[k,[...v,1]])))+');\n');
  console.log(r.mass,bilder.length);await br.close();
})();
