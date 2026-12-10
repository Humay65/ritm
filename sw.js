const C='ritm-v23';
const ASSETS=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','vendor/supabase.js','mini.html','fonts/fonts.css','fonts/manrope-cyrillic-400-normal.woff2','fonts/manrope-cyrillic-500-normal.woff2','fonts/manrope-cyrillic-600-normal.woff2','fonts/manrope-cyrillic-700-normal.woff2','fonts/manrope-latin-400-normal.woff2','fonts/manrope-latin-500-normal.woff2','fonts/manrope-latin-600-normal.woff2','fonts/manrope-latin-700-normal.woff2','fonts/unbounded-cyrillic-500-normal.woff2','fonts/unbounded-cyrillic-700-normal.woff2','fonts/unbounded-latin-500-normal.woff2','fonts/unbounded-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});

self.addEventListener('push',e=>{
  let d={};try{d=e.data?e.data.json():{}}catch(_){d={title:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.title||'⏰ Напоминание',{body:d.body||'Ритм',tag:d.tag||'ritm-rem',renotify:true,requireInteraction:true,icon:'icon-192.png',badge:'icon-192.png',data:{id:d.id||null}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus()}return self.clients.openWindow('./')}));
});
