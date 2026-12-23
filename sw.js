// Zil Gmor : fonctionnement hors connexion
const V="zilgmor-v2";
const BOOKS="Gn Ex Lv Nb Dt Jos Jg 1S 2S 1R 2R Is Jr Ez Os Jl Am Ab Jon Mi Na Ha So Ag Za Ml Ps Pr Jb Ct Rt Lm Qo Est Dn Esd Ne 1Ch 2Ch".split(" ");
const SHELL=["./","index.html","manifest.webmanifest","css/app.css","js/moteur.js","js/textes.js","js/lexique.js","js/savoir.js","js/dessins.js","js/app.js","data/calendrier.json","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(async c=>{await c.addAll(SHELL);await Promise.all(BOOKS.map(b=>c.add("tanakh/"+b+".json").catch(()=>{})))}).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("zilgmor-")&&k!=V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);if(e.request.method!="GET")return;
  const put=r=>{if(r.ok||r.type=="opaque"){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r};
  // les textes et les polices : copie d'abord ; l'application : réseau d'abord, pour recevoir les mises à jour
  if(u.pathname.includes("/tanakh/")||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(put)));
  else if(u.origin==location.origin)e.respondWith(fetch(e.request).then(put).catch(()=>caches.match(e.request).then(m=>m||caches.match("index.html"))));
});
