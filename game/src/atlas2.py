from PIL import Image;import glob,os,json,base64,io
A='/mnt/project-files/puffpuff-isle/art/';F=['idle_0','walk_0','walk_1','attack_1','hit_0']
items=[]
def add(n,im,keep=True):
    bb=im.getbbox()
    if not bb: return
    items.append((n,im.crop(bb),bb[0],bb[1]))
P=A+'final/px64/'
for b in ['boy','girl']:
    for f in F: add(f'body_{b}_{f}',Image.open(P+f'body/body_{b}_{f}.png').convert('RGBA'))
for o in sorted(set('_'.join(os.path.basename(x).split('_')[:-2]) for x in glob.glob(P+'outfits/outfit_*.png'))):
    for f in F:
        add(f'{o}_{f}',Image.open(P+f'outfits/{o}_{f}.png').convert('RGBA'))
        mp=P+f'outfits/skinmask/{o}_{f}.png'
        if os.path.exists(mp):
            m=Image.open(mp).convert('L')
            if m.size!=(64,64): m=m.resize((64,64),Image.NEAREST)
            im=Image.new('RGBA',(64,64),(255,255,255,0));im.putalpha(m.point(lambda v:255 if v>127 else 0));add('m_'+o+'_'+f,im)
for h in sorted(glob.glob(P+'head/hair_*.png')):
    n=os.path.basename(h)[:-4];add(n,Image.open(h).convert('RGBA'))
    for f in ['attack_1','hit_0']:
        pp=P+f'head/poses/{n}_{f}.png'
        if os.path.exists(pp): add(f'{n}_{f}',Image.open(pp).convert('RGBA'))
for b in ['boy','girl']:
    for f in F:
        im=Image.open(A+f'final/ref-test/ref_{b}_{f}.png').convert('RGBA').resize((72,72),Image.NEAREST);add(f'ref_{b}_{f}',im)
import json as _j
WJ=_j.load(open(A+'final/px64/weapons/weapons.json'))['weapons']
for f in sorted(glob.glob(A+'final/px64/weapons/*.png')):
    n=os.path.basename(f)[:-4];im=Image.open(f).convert('RGBA');items.append((n,im,None,None))
open('/tmp/art/wgrip.js','w').write('const WGRIP='+_j.dumps({k:v['grip'] for k,v in WJ.items()},separators=(',',':'))+';\n')
W=1024;x=y=rowh=0;M={}
for n,im,ox,oy in sorted(items,key=lambda t:-t[1].size[1]):
    w,h=im.size
    if x+w>W:x=0;y+=rowh+1;rowh=0
    M[n]=[x,y,w,h,ox,oy];x+=w+1;rowh=max(rowh,h)
H=y+rowh;sheet=Image.new('RGBA',(W,H))
for n,im,ox,oy in items:sheet.paste(im,(M[n][0],M[n][1]))
b=io.BytesIO();sheet.save(b,'PNG',optimize=True);sheet.save('/tmp/art/atlas2.png')
open('/tmp/art/atlas.js','w').write('const ART_SC=0.5,ART_IMG="data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()+'",ART_MAP='+json.dumps(M,separators=(',',':'))+';\n')
print(len(M),W,H,len(b.getvalue()), sum(1 for k in M if k.startswith('m_')))
