const CACHE='daily-v1';
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','manifest.json','icon.png'])));
});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// 앱 파일만 처리(동기화 요청은 그대로 통과). 온라인이면 새 파일, 오프라인이면 저장본
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
