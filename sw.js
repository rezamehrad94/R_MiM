const C='rmim-v7',
LIBS=[
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js',
'https://fastly.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js',
'https://gcore.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js',
'https://unpkg.com/@supabase/supabase-js@2/dist/umd/supabase.min.js'],
F=['./','index.html','manifest.webmanifest','app.css',
'tokens/tokens.css','tokens/base.css','tokens/components.css',
'tokens/tokens.js','tokens/base.js','tokens/fusion.js','tokens/components.js',
'icon-192.png','icon-512.png','apple-touch-icon.png',
'fonts/Vazirmatn-Regular.woff2','fonts/Vazirmatn-Medium.woff2','fonts/Vazirmatn-SemiBold.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all([...F.map(u=>c.add(u).catch(()=>{})),fetch(LIBS[0],{mode:'no-cors'}).then(r=>c.put(LIBS[0],r)).catch(()=>{})])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;
if(LIBS.includes(r.url)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x}).catch(()=>m)));return}
if(new URL(r.url).origin!=location.origin)return;
e.respondWith(caches.match(r).then(m=>{const f=fetch(r).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x}).catch(()=>m);return m||f}))});
