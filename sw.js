/* All release assets are verified before activation. A failed install never touches
   the cache of the active release. External resources are not cached by RESET. */
const VERSION='1.19.2';
const HASHES={"index.html":"4f6f2bae788d78054fae29927237af7d63ea91b50892adaa09ac77cbb7ae8357","manifest.json":"d65dc883054a32a6726ddae4efcea272ef22dbbc43cdb93dc2cbbc232091feb7","icon-192.png":"0468fd9007d2001e2493e0153e60e1aff22e4fd6598d76ee6aa7a4e856d7b664","icon-512.png":"3549f07acc7b795456d014af99fab8e1d194d3f4a5d6c2dd8113fd015e799638","assets/mountains.webp":"63039c373e170661b3be9d26e3e30e895fd97867d4a84ef4f5e9efd5fd9c96f2"};
const ROOT=new URL('./',self.registration.scope), HOME=new URL('index.html',ROOT).href;
const PREFIX='reset-scope-'+encodeURIComponent(ROOT.href)+'-release-', CACHE=PREFIX+VERSION+'-build1';
const ASSETS=new Map(Object.entries(HASHES).map(([name,hash])=>[new URL(name,ROOT).href,hash]));
async function verify(url,res){
 if(!res||!res.ok||res.type==='opaque')throw Error('Missing or invalid asset');
 const bytes=await res.clone().arrayBuffer();
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');
 if(digest!==ASSETS.get(url))throw Error('Asset integrity check failed');
 if(url===HOME&&!new TextDecoder().decode(bytes).includes('name="reset-version" content="'+VERSION+'"'))throw Error('Release version mismatch');
 return res;
}
async function freshAsset(url){let fresh=new URL(url);fresh.searchParams.set('reset-check',VERSION+'-'+Date.now());return verify(url,await fetch(new Request(fresh.href,{cache:'no-store'})))}
async function verifyCache(){const cache=await caches.open(CACHE);for(const url of ASSETS.keys())await verify(url,await cache.match(url));return cache}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{const results=await Promise.allSettled([...ASSETS.keys()].map(async url=>cache.put(url,await freshAsset(url))));if(results.some(r=>r.status==='rejected'))throw Error('Asset preparation failed');await verifyCache()}
 catch(e){await caches.delete(CACHE);throw e}
})()));
self.addEventListener('message',event=>{
 if(event.data?.type==='RESET_VERSION')event.waitUntil((async()=>{try{await verifyCache();event.ports?.[0]?.postMessage({version:VERSION,ready:true})}catch{event.ports?.[0]?.postMessage({version:null,ready:false})}})());
 if(event.data?.type==='RESET_ACTIVATE'&&event.data.version===VERSION)event.waitUntil((async()=>{await verifyCache();await self.skipWaiting()})());
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{await verifyCache();await self.clients.claim();
 // Keep the most recent prior release for recovery; do not delete other cache families.
 const keys=(await caches.keys()).filter(k=>k!==CACHE&&k.startsWith(PREFIX)&&/^\d+\.\d+\.\d+-build\d+$/.test(k.slice(PREFIX.length)));
 const parts=k=>k.slice(PREFIX.length).match(/\d+/g).map(Number);keys.sort((a,b)=>{let x=parts(a),y=parts(b);for(let i=0;i<4;i++)if(x[i]!==y[i])return y[i]-x[i];return 0});
 await Promise.allSettled(keys.slice(1).map(k=>caches.delete(k)));
})()));
async function serve(url){const cache=await caches.open(CACHE);let cached=await cache.match(url);if(cached)return cached;
 // A cache eviction must never load a different release as if it were the active one.
 try{let res=await freshAsset(url);try{await cache.put(url,res.clone())}catch{}return res}catch{return new Response('RESET: сохранённый комплект недоступен. Подключитесь к сети и откройте приложение повторно. Данные не удалены.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}
}
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 if(u.searchParams.has('reset-check')){event.respondWith((async()=>{try{return await fetch(r,{cache:'no-store'})}catch{return new Response('Offline',{status:503,headers:{'Content-Type':'text/plain'}})}})());return}
 if(r.mode==='navigate'&&(u.pathname===ROOT.pathname||u.pathname===new URL(HOME).pathname)){event.respondWith(serve(HOME));return}
 if(ASSETS.has(u.href))event.respondWith(serve(u.href));
});
