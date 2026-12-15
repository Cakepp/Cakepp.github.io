import base64,os,re
D=os.path.dirname(os.path.abspath(__file__))+'/'
d={}
for k in ['b_cream','b_gold','b_grey','b_mint','b_pink','b_plum','b_sky','f_hud','f_panel','f_slot','f_slotdark']:
    d[k]='data:image/png;base64,'+base64.b64encode(open(D+'ui/'+k+'.png','rb').read()).decode()
css=open(D+'pui.css').read()
for k,v in d.items(): css=css.replace('{'+k+'}',v)
s=open(D+'p1.html').read()
blk='<style id="pui">'+css+'</style>'
if '<style id="pui">' in s: s=re.sub(r'<style id="pui">.*?</style>',lambda m:blk,s,flags=re.S)
else:
    i=s.find('</style>')+len('</style>'); s=s[:i]+blk+s[i:]
open(D+'p1.html','w').write(s)
