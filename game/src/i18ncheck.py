import re,json,sys,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
en=json.load(open(D+'en.json'))
src=''.join(open(D+f).read() for f in ['p1.html','p2.js','p3.js','p4a.js','p4b.js','p4c.js','p4d.js','p4e.js','p4f.js','p4g.js','p4h.js','p4i.js','p4j.js','p4k.js','p5a.js','p5b.js','p5c.js'])
RUN=re.compile(r'[฀-๿](?:[฀-๿ ]*[฀-๿])?')
m=sorted(x for x in set(RUN.findall(src)) if x not in en and x!='ภาษาไทย')
print(json.dumps(m,ensure_ascii=False));sys.exit(1 if m else 0)
