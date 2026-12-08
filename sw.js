/* R4 test shell only. No product update/security implementation. */
'use strict';
const VERSION='SK-DB-LAB-R4.0';
const SCOPE=self.registration.scope;
const SHELL_REVISION='UI.2';
const CACHE='sk-ipad-testlabor:'+SCOPE+':'+VERSION+':'+SHELL_REVISION;
const ASSETS=['./','index.html','style.css','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','boot.js','store-model.js','harness.js','r2_native_harness.js','r3_native_harness.js','lib.js','app.js','sw.js'].map(x=>new URL(x,SCOPE).href);
const allowed=new Set(ASSETS);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload',credentials:'same-origin'})));}
 catch(e){await caches.delete(CACHE);throw e;}
 // Do not skipWaiting: existing clients may still use earlier shell.
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const r=event.request;
 if(r.method!=='GET'||!allowed.has(r.url))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE),saved=await cache.match(r.url);
  if(saved)return saved;
  // Deliberately fail closed instead of silently mixing shell releases.
  return new Response('Test-Shell unvollständig; Offline-Vorbereitung erneut prüfen.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
 })());
});
self.addEventListener('message',event=>{
 if(event.data?.type!=='SK_LAB_STATUS'||!event.ports?.[0])return;
 const port=event.ports[0];event.waitUntil((async()=>{
  try{const c=await caches.open(CACHE),missing=[];for(const url of ASSETS){if(!await c.match(url))missing.push(url.slice(SCOPE.length));}port.postMessage({version:VERSION,shellRevision:SHELL_REVISION,complete:missing.length===0,missing,scope:SCOPE,expected:ASSETS.length});}
  catch(e){port.postMessage({version:VERSION,complete:false,error:String(e)});}
 })());
});
