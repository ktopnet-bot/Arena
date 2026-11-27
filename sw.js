'use strict';
var CACHE='spool-v3.1-static';
var FILES=['./','./index.html','./manifest.webmanifest','./favicon.svg','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES);}));self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));}));self.clients.claim();});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(resp){if(resp&&resp.status===200&&new URL(e.request.url).origin===self.location.origin){var copy=resp.clone();caches.open(CACHE).then(function(c){c.put(e.request,copy);});}return resp;}).catch(function(){return caches.match('./index.html');});}));});
