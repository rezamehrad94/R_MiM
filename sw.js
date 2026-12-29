const C='rmim-v7-data-jalali-fix',L='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js',
F=['./','index.html','manifest.webmanifest','tokens.css','app.css','icon-192.png','icon-512.png','apple-touch-icon.png','fonts/Vazirmatn-Regular.woff2','fonts/Vazirmatn-Medium.woff2','fonts/Vazirmatn-SemiBold.woff2','design/tokens/tokens.css','design/tokens/base.css','design/tokens/components.css','design/tokens/base.js','design/tokens/tokens.js','design/tokens/fusion.js','design/tokens/components.js','design/tokens/navigation.js','design/fonts/Vazirmatn-Regular.woff2','design/fonts/Vazirmatn-Medium.woff2','design/fonts/Vazirmatn-SemiBold.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all([...F.map(u=>c.add(u).catch(()=>{})),fetch(L,{mode:'no-cors'}).then(r=>c.put(L,r)).catch(()=>{})])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;
if(r.url==L){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x})));return}
if(new URL(r.url).origin!=location.origin)return;
e.respondWith(caches.match(r).then(m=>{const f=fetch(r).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x}).catch(()=>m);return m||f}))});
