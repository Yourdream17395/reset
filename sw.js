/* All release assets are verified before activation. A failed install never touches
   the cache of the active release. External resources are not cached by RESET. */
const VERSION='1.19.10';
const HASHES={"index.html":"9141fefd4b38096cff9739f8e738eb2794348632b51a2684bc5efc45873047e7","manifest.json":"d65dc883054a32a6726ddae4efcea272ef22dbbc43cdb93dc2cbbc232091feb7","icon-192.png":"0468fd9007d2001e2493e0153e60e1aff22e4fd6598d76ee6aa7a4e856d7b664","icon-512.png":"3549f07acc7b795456d014af99fab8e1d194d3f4a5d6c2dd8113fd015e799638","assets/rpg-mini-3.webp":"6a1a1bacb3c08c16979a38dfa2451e2ea10e37433e6036a82dc2b0c4441a0cf9","assets/rpg-mini-4.webp":"9a016a7dc09f9f780f0d14cf46a9ef4d23da988bc14b3a99ba9b10b5e8c2f4d3","assets/rpg-mini-1.webp":"168d1c70e7cc1bda20a55ecf7e6165de9dbe4b7b88f657242de88601b69179df","assets/rpg-turn-mini-2.webp":"14fd21ed81c0eb85e15373fc2073f4d27646d5948717b2179285af6c7b15b953","assets/rpg-turn-mini-4.webp":"7888ef9e2420b85df2490f1b828dc158042d47610456c04e5f44d906678ad6c9","assets/rpg-turn-mini-3.webp":"c62184cd3afd8941a96ee026f280e715eba04ca1a23086b7b07b3dd3629db89d","assets/rpg-turn-4.webp":"fa2c143c80a1dca6f42be46831ecd690ee6d9e7d6d83b5979759535e5c78b4a1","assets/rpg-medal-silver.webp":"55d1f6b3cf46a91d0ea393f2c58c5466f898edffec0bf2f7a07fa865bee8e257","assets/rpg-mini-0.webp":"f8b8440f56da534cb1b833d672364d5c4cb21bd69e00203d0852867e4c2a0585","assets/rpg-face-5.webp":"a8183d3b6a0d63418dcf75055a148de5ddd03dc7ef53c6f6768dc7471e935ff2","assets/rpg-face-1.webp":"cb4ac2c8c274841736cafb4d4c7e2bd1f98c59de3cde7b380dec7e5101c5231b","assets/rpg-medal-gold.webp":"351af5b422223fda5bd66f1ca5ea10c5bfa405facfd582698fb43f0b3f67ed63","assets/world-city.webp":"bf5a994e6777fb062d3f68298f48aec606988b5d59814a7022405f1013e0fafd","assets/rpg-face-3.webp":"03f1d5a52ac6e2d40d8e363e5377c08488c61f1c90887d4558202d77285961ac","assets/world-ocean.webp":"032ef6ca9bd471383134e3d29dc0d033eaf2540a4327c3372fb9e211391e2368","assets/rpg-turn-1.webp":"493164357e694d8190085b1de060469295c2c3cb302c2a445389c99f8f9075de","assets/rpg-mini-5.webp":"df680b2684e28fd72a6f373010dbff98d6628acd84cb1cc161f2c21fe84bae3f","assets/rpg-turn-mini-5.webp":"3d9d07ffb2a50b8d084faec5e24b81ab1f509e61b4b5c4c4aabaaace2a470d6a","assets/world-space.webp":"51e9a8ca5e5d55db90d209d5cdbc9a314cb1bf85f923f860e1071d7a944513b5","assets/rpg-mini-2.webp":"c8eaab2bc959ab8dae406a0315bb61ceff310d3c1c372e465b12168000685e74","assets/rpg-turn-mini-0.webp":"e22a518bedf2e588a6f75a1ad8242d1b7c1c2a01ae15880caca089f73d89913e","assets/rpg-face-4.webp":"7057be1fd1fa8fdbd6aa6726c82c7e2dd4d0f1a9708a9d81f854112aac34acce","assets/rpg-medal-aurora.webp":"0564a365f7c30ce5809943ba9294af0edfa772b49e012212710028d49d05f879","assets/rpg-medal-origin.webp":"6578626f79068ee1e7c846816a307adb225974a6a5ab1c77f9e1130896e78af8","assets/rpg-face-2.webp":"54fd96bac4400c7d6d8a1a8d38318ba80231afd387a16601dbe7ce2f95db113b","assets/rpg-turn-3.webp":"4297bbf244c215351977f92ffbf8753e8c170dcda95e9f8ffc246d0e3444419e","assets/rpg-turn-2.webp":"497741fa94e41257e925c0246d1ea96d047205b3bc6c0d61ee0382089f6348d3","assets/rpg-face-0.webp":"affe907a5afe185ed1d1c7e93f6a213e7116ab1b52623cb1d33cece685d76af8","assets/mountains.webp":"63039c373e170661b3be9d26e3e30e895fd97867d4a84ef4f5e9efd5fd9c96f2","assets/rpg-turn-5.webp":"82d5262d00c6b65518c869f066ea9c3a3811f11d538f9a31b9d6589f11cdd395","assets/rpg-turn-mini-1.webp":"35e7da3650021fd5b3857e278daba7ce83604f34d4e9d68bbc9da2c68f66c687","assets/rpg-medal-zenith.webp":"3379a527a845142ac507909d893e07583b5df666d5782ef8969c5662664b6f1f","assets/world-abstract.webp":"1fecf6964d1ff4013df61dfe05455a645762bb2a966e8846d810bb6f34eb4b6c","assets/rpg-turn-0.webp":"d85da3302273e9703a9c890ac2d286ebd73a1b8857cfaa8f64009b3a1d0bdfce","assets/world-forest.webp":"c7702bb6128ced08e3f7173fb4a158c30e788c57583bd40dddbbdef72f0ab8ab"};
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
