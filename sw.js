var C='desk-v2',FILES=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(FILES)}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 /* همیشه اول آخرین نسخه از اینترنت؛ فقط بدون اینترنت از حافظه */
 e.respondWith(fetch(r,{cache:'no-store'}).then(function(res){if(res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}return res})
  .catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||Response.error()})}));
});
