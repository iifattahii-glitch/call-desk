var C='desk-v1',FILES=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(FILES)}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
 var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(new Promise(function(done){
  var sent=false,t=setTimeout(function(){caches.match(r,{ignoreSearch:true}).then(function(m){if(m&&!sent){sent=true;done(m)}})},4000);
  fetch(r).then(function(res){clearTimeout(t);if(res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}if(!sent){sent=true;done(res)}})
  .catch(function(){clearTimeout(t);caches.match(r,{ignoreSearch:true}).then(function(m){if(!sent){sent=true;done(m||Response.error())}})});
 }));
});
