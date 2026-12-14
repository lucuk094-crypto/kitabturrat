/* Mujadid Turats: jaringan tetap yang utama; cadangan dari perangkat hanya dipakai saat tanpa internet (agar aplikasi & kitab unduhan terbuka offline) */
var CN='mt-shell-v1';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil((async function(){try{var ks=await caches.keys();await Promise.all(ks.filter(function(k){return /^mt-shell-/.test(k)&&k!==CN}).map(function(k){return caches.delete(k)}))}catch(x){}await self.clients.claim()})())});
function layak(u,req){
 if(req.method!=='GET'||req.headers.get('range'))return false;
 var d=req.destination;if(d==='video'||d==='audio')return false;
 if(u.origin===location.origin){var p=u.pathname;if(/\/api\//.test(p)||/\/(ver|whatsnew)\.json$/.test(p)||/\/sw\.js$/.test(p))return false;return true}
 return u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'}
self.addEventListener('fetch',function(e){var req=e.request,u=new URL(req.url);if(!layak(u,req))return;
 e.respondWith((async function(){
  if(u.origin!==location.origin){
   var c=await caches.open(CN),m=await c.match(req);
   if(m){fetch(req).then(function(r){if(r&&(r.ok||r.type==='opaque'))c.put(req,r.clone()).catch(function(){})}).catch(function(){});return m}
   var r=await fetch(req);if(r&&(r.ok||r.type==='opaque'))c.put(req,r.clone()).catch(function(){});return r}
  try{
   var r2=await fetch(req);
   if(r2&&r2.status===200&&r2.type==='basic'&&!r2.redirected){caches.open(CN).then(function(c2){return c2.put(req,r2.clone())}).catch(function(){})}
   return r2}
  catch(err){
   var c3=await caches.open(CN),m2=await c3.match(req);
   if(!m2)m2=await c3.match(req,{ignoreSearch:true});
   if(!m2&&req.mode==='navigate')m2=(await c3.match('index.html',{ignoreSearch:true}))||(await c3.match('./',{ignoreSearch:true}));
   if(m2)return m2;throw err}
 })())});
