/* 旧Service Workerの解除用。旧い登録がこのファイルを読み込んだときだけ働く。 */
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil((async function(){try{var k=await caches.keys();await Promise.all(k.filter(function(x){return /^aelia-/.test(x);}).map(function(x){return caches.delete(x);}));}catch(_){}try{await self.registration.unregister();}catch(_){}})());});
