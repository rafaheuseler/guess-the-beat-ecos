const VERSION='1684aee6c09d387bc955',FILES=["style.css","station.css","assets/nilo.ico","assets/farol.wav","assets/farol-4.wav","assets/farol-6.wav","assets/farol-8.wav","assets/farol-saida.wav","assets/mare-loop.wav","assets/sinal-de-volta.wav","assets/vitoria-ascensao.wav","adventure.css","extras.css","intro.css","tutorial.css","levels.js","cinematic.js","audio.js","menu-sfx.js","art.js","world.js","performance.js","film-art.js","console.js","game.js","story-score.js","progression.js","session.js","powers.js","passage.js","journey.js","type.js","intro.js","tutorial.js","controls.js","fonts/Jersey10-Regular.ttf","fonts/PixelifySans-Medium.woff2","fonts/OFL.txt","fonts/PixelifySans-OFL.txt","app.webmanifest","nilo-180.png","nilo-192.png","nilo-512.png","index.html"]
const prefix='gtb-ecos-'
const cacheName=prefix+VERSION
const base=self.registration.scope
const paths=new Set(FILES.map(f=>new URL(f,base).href))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll([...paths].map(url=>new Request(url,{cache:'reload'})))
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name)
 await clients.claim()
})()))
// Safari solicita partes dos arquivos de áudio, inclusive durante a reprodução offline.
async function serve(request,url){
 const cache=await caches.open(cacheName)
 const full=await cache.match(url)
 if(!full)return fetch(request)
 const range=request.headers.get('Range')
 if(!range)return full
 const match=/^bytes=(\d*)-(\d*)$/.exec(range)
 if(!match)return full
 const blob=await full.blob(),size=blob.size
 const start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]))
 const end=match[1]&&match[2]?Math.min(size-1,Number(match[2])):size-1
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
 return new Response(blob.slice(start,end+1),{status:206,headers:{
 'Content-Type':blob.type||'audio/wav','Content-Range':'bytes '+start+'-'+end+'/'+size,
 'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}})
}
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const url=new URL(event.request.url)
 url.search=''
 if(url.href===base)url.pathname+='index.html'
 if(paths.has(url.href))event.respondWith(serve(event.request,url.href))
})
