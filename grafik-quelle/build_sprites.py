import base64,json,io,os,sys
from PIL import Image
from playwright.sync_api import sync_playwright
OUT=sys.argv[1]; D=2.5; os.makedirs(OUT,exist_ok=True)
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
im={k:'data:image/png;base64,'+b(f'b_{k}.png') for k in('main','side','back')}
open('g.html','w').write('<meta charset=utf-8><style>body{margin:0;background:transparent}svg{display:block}</style><div id=o></div><script>const IMG='+json.dumps(im)+';'+''.join(open(x).read() for x in('lib.js','pose_g.js','game_sprites.js'))+'</script>')
at={};pics=[]
with sync_playwright() as p:
    B=p.chromium.launch(executable_path=os.environ.get('CHROME'));g=B.new_page(viewport={'width':800,'height':760},device_scale_factor=D)
    g.on('pageerror',lambda e:print('ERR',e));g.goto(f'file://{os.getcwd()}/g.html')
    shot=lambda w,h:Image.open(io.BytesIO(g.screenshot(omit_background=True,clip=dict(x=0,y=0,width=w,height=h)))).convert('RGBA')
    for n in g.evaluate('Object.keys(SPR)'):
        g.evaluate(f'o.innerHTML=one(SPR["{n}"](),-340,-160,740,320)');g.wait_for_timeout(60)
        i=shot(740,320)
        if n[:3] in('ast','mor','win') and n[:4]!='wand': i=i.crop((0,0,int((340+300)*D),i.height))
        x=i.getbbox();pics.append((n,i.crop(x),x[0]/D-340,x[1]/D-160))
    for n in g.evaluate('Object.keys(BIG)'):
        w,h=g.evaluate(f'BIG["{n}"].slice(0,2)')
        g.evaluate(f'o.innerHTML=one(BIG["{n}"][2](),0,0,{w},{h})');g.wait_for_timeout(100)
        i=shot(w,h)
        if n!='stamm': i=i.resize((w*2,h*2),Image.LANCZOS)
        i.save(f'{OUT}/{n}.webp',quality=86,method=6)
pics.sort(key=lambda q:-q[1].height);W=2048;x=y=rh=0;S=Image.new('RGBA',(W,4096))
for n,i,l,t in pics:
    if x+i.width+4>W:x=0;y+=rh+4;rh=0
    S.paste(i,(x,y));at[n]=[x,y,i.width,i.height,round(l,2),round(t,2)];x+=i.width+4;rh=max(rh,i.height)
S=S.crop((0,0,W,y+rh));S.save(f'{OUT}/figuren.webp',quality=88,method=6)
open(f'{OUT}/figuren.js','w').write('// Automatisch erzeugt: Position jedes Bildes in figuren.webp [x, y, Breite, Höhe, Versatz x, Versatz y]\nconst BILDER='+json.dumps(at,separators=(',',':'))+';\nconst BILD_DICHTE='+str(D)+';\n')
print(S.size,len(pics))
