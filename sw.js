/* 把工具存在瀏覽器裡：打開比較快，沒有網路也能用。背景檢查新版，下次打開就會換上 */
const C='buyer-app';
const fresh=async()=>{const c=await caches.open(C),j=await fetch('version.json',{cache:'no-store'});if(!j.ok)return;const{v}=await j.json(),o=await c.match('./v');if(!/^[0-9a-f]{12}$/.test(v)||o&&await o.text()==v)return;const r=await fetch('./',{cache:'reload'});if(!r.ok||!(await r.clone().text()).includes("WEBV='"+v+"'"))return;await c.put('./',r);await c.put('./v',new Response(v))};
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(fresh().catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),b=new URL('./',self.registration.scope).pathname;if(e.request.mode!='navigate'||u.origin!=location.origin||u.pathname!=b&&u.pathname!=b+'index.html')return;
e.respondWith(caches.open(C).then(c=>c.match('./')).then(r=>r||fetch(e.request)));e.waitUntil(fresh().catch(()=>{}))});
