from PIL import Image;import glob,os,json,base64,io
SC=0.42;A='/mnt/project-files/puffpuff-isle/art/'
items=[]
for f in sorted(glob.glob(A+'final/body/*.png')+glob.glob(A+'final/outfits/*.png')+glob.glob(A+'final/head/*.png')):
    im=Image.open(f).convert('RGBA');im=im.resize((int(128*SC),int(128*SC)),Image.LANCZOS)
    bb=im.getbbox();items.append((os.path.basename(f)[:-4],im.crop(bb),bb[0],bb[1]))
for f in sorted(glob.glob(A+'parts/weapons/*.png')):
    im=Image.open(f).convert('RGBA');w,h=im.size;s=0.25*SC;im=im.resize((max(1,round(w*s)),max(1,round(h*s))),Image.LANCZOS)
    bb=im.getbbox() or (0,0,1,1);c=im.crop(bb);items.append((os.path.basename(f)[:-4],c,None,None))
# clean alpha: binarize alpha to keep pixel look
out=[]
for n,im,ox,oy in items:
    px=im.load()
    for y in range(im.size[1]):
        for x in range(im.size[0]):
            r,g,b,a=px[x,y];px[x,y]=(r,g,b,255 if a>=110 else 0)
    out.append((n,im,ox,oy))
W=512;x=y=rowh=0;M={}
for n,im,ox,oy in sorted(out,key=lambda t:-t[1].size[1]):
    w,h=im.size
    if x+w>W:x=0;y+=rowh+1;rowh=0
    M[n]=[x,y,w,h,ox,oy];x+=w+1;rowh=max(rowh,h)
H=y+rowh;sheet=Image.new('RGBA',(W,H))
for n,im,ox,oy in out:sheet.paste(im,(M[n][0],M[n][1]))
b=io.BytesIO();sheet.save(b,'PNG',optimize=True);sheet.save('/tmp/art/atlas.png')
open('/tmp/art/atlas.js','w').write('const ART_SC='+str(SC)+',ART_IMG="data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()+'",ART_MAP='+json.dumps(M,separators=(',',':'))+';\n')
print(len(M),W,H,len(b.getvalue()))
