const V='boussole-v1';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',
'gpx/11-zagora-boucle-mhamid.gpx','gpx/12-zagora-merzouga.gpx','gpx/13-boucle-merzouga-taouz.gpx','gpx/14-merzouga-zagora.gpx',
'gpx/16-boucle-sidi-kaouki.gpx','gpx/17-sidi-kaouki-agadir.gpx','gpx/18-agadir-mirleft.gpx','gpx/19-mirleft-sidi-kaouki.gpx'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(resp=>{
    const copy=resp.clone(); caches.open(V).then(c=>c.put(e.request,copy)); return resp;
  })));
});
