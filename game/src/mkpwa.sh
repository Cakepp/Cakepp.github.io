#!/bin/bash
# Build installable PWA folder from game/index.html -> $1 (default /tmp/pwa)
set -e; O=${1:-/tmp/pwa}; IN="$(cd "$(dirname "$0")/.." && pwd)/index.html"; V=$(md5sum "$IN" | cut -c1-8)
python3 - "$O" "$IN" <<'PY'
import sys;O=sys.argv[1];s=open(sys.argv[2]).read()
head='<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#ff9fbf"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Cloudling"><link rel="apple-touch-icon" href="icons/icon-192.png"><link rel="icon" href="icons/icon-192.png">'
assert '<title>' in s; s=s.replace('<title>',head+'<title>',1)
reg="<script>if('serviceWorker' in navigator&&/^https?:/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))</script>"
i=s.rindex('</body>') if '</body>' in s else len(s); s=s[:i]+reg+s[i:]
open(O+'/index.html','w').write(s)
PY
cat > "$O/sw.js" <<JS
const C='puffpuff-$V',CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-512-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(r.mode==='navigate'||u.origin===location.origin){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
 if(/fonts\.(googleapis|gstatic)\.com/.test(u.host))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res})))});
JS
echo "pwa built in $O (cache puffpuff-$V)"
