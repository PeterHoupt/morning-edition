// Cache the complete local app shell; prefer fresh published files when online.
// Bump CACHE_VERSION when changing the shell or adding required assets.
const CACHE_VERSION = 'morning-edition-v12';
const LOCAL_FILES = [
  './', './index.html', './manifest.json',
  './assets/icons/icon-192.png', './assets/icons/icon-512.png', './assets/icons/maskable-512.png',
  './content/words.json', './content/spanish.json', './content/wisdom.json',
  './content/mechanics.json', './content/movement_notes.json', './content/tech_talk_lessons.json', './content/tech_talk_topics.json'
];
const LOCAL_URLS = new Set(LOCAL_FILES.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE_VERSION).then(cache=>cache.addAll(LOCAL_FILES)));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('morning-edition-')&&key!==CACHE_VERSION).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  // Do not intercept weather, external media, or other websites.
  if(request.method!=='GET'||!LOCAL_URLS.has(request.url))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE_VERSION);
    try{
      const response=await fetch(request);
      if(!response.ok)throw new Error('Network response failed');
      await cache.put(request,response.clone());
      return response;
    }catch(error){
      const cached=await cache.match(request);
      if(cached)return cached;
      if(request.mode==='navigate'){
        const fallback=await cache.match('./index.html');
        if(fallback)return fallback;
      }
      return new Response('Not available offline',{status:503});
    }
  })());
});
