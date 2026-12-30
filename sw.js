const CACHE="st-a77172e939";
const FILES=["./", "index.html", "sfsc30.json", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "p-095c8a03ecb8db53b85e930ca1574c30.jpg", "p-273fe1e7d5145a7191dad116deba3cd7.jpg", "p-370e214766cb879b50b66603e200627f.jpg", "p-37738c8fd03c875e86b828518e7a447e.jpg", "p-420fd74da07d8dd442826987bd5952aa.jpg", "p-42d64a57e258a0c0b19f6a0e2853c92f.jpg", "p-49164608ace67c2a3a6ad37e9b007c1a.jpg", "p-505eedb517b452b164d806b8e66d1db3.jpg", "p-6003f8468fcfe6b7c8a01dbb37858400.jpg", "p-89330d2f5a3ea3ac961534c5c84c4d0a.jpg", "p-9c12f3994de0ee953968318dc31156c4.jpg", "p-a3a76465ab06191ab81b3ccd9e6e7b50.jpg", "p-cdbd6be869a8f2009e2199c223a000a1.jpg", "p-ec87edb9cb64e812dd195a3de3fcb6d9.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith("st-")).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    // app files: cached copy first (works offline), fresh copy fetched in the background
    e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{
      const net=fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok)c.put(r,res.clone());return res;}).catch(()=>hit);
      return hit||net;})));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open("st-fonts").then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{c.put(r,res.clone());return res;}))));
  }
});
