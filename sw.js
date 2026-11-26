const V='aec-v3';
const A=['./','index.html','styles.css','app.js','games.js','jorge.js','enem.js','manifest.json','icon.svg','fonts/fredoka.woff2','fonts/lexend.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(A)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>caches.match(e.request)));});
