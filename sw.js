const CACHE="central-v4";
const FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","por-do-sol.html","pdf.min.js","pdf.worker.min.js"].map(f=>new URL(f,self.location).href);
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
// Apaga só versões antigas da própria central, nunca os dados dos outros aplicativos
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("central-")&&n!==CACHE).map(n=>caches.delete(n))))));
self.addEventListener("fetch",e=>{
 const url=e.request.url.split(/[?#]/)[0];
 if(!FILES.includes(url))return;
 e.respondWith(fetch(e.request).then(r=>{
  if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(url,copy))}
  return r;
 }).catch(()=>caches.match(url)));
});
