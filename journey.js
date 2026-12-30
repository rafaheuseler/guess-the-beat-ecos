// Interlúdios. Toda cena usa o mesmo tamanho lógico da estação.
let sceneFrame,sceneStarted,sceneNext,filmShot,filmSequence
let reelHiddenAt=null
document.addEventListener('visibilitychange',()=>{
 if(!sceneNext)return
 if(document.hidden)reelHiddenAt=performance.now()
 else if(reelHiddenAt!==null){
  const pause=performance.now()-reelHiddenAt
  sceneStarted+=pause
  if(departed)departed+=pause
  reelHiddenAt=null
 }
})
function stopScene(){
 reelHiddenAt=null
 if(typing)typing()
 cancelAnimationFrame(sceneFrame)
 sceneNext=null
 filmSequence=null
}
function reel(kind,top,caption,paint,next,seconds,sequence=null){
 stopScene();stop()
 filmSequence=sequence
 const skip=btn('skip','Pular','','','Pular cena')
 screen(kind,'<section class="cinema"><header><span>'+top+'</span>'+(sequence?skip:'')+'</header><canvas id="movie" width="420" height="190"></canvas><footer><p aria-live="polite">'+caption+'</p>'+(sequence?'':skip)+'</footer></section>')
 const c=$('#movie').getContext('2d')
 sceneNext=next;sceneStarted=performance.now()
 function frame(t){
  const ms=Math.max(0,(reelHiddenAt??t)-sceneStarted)
  const done=ms>=seconds*1000&&!document.hidden
  c.save()
  paint(c,Math.min(ms,seconds*1000))
  c.restore()
  if(done)return finishReel()
  if(sceneNext)sceneFrame=requestAnimationFrame(frame)
 }
 frame(sceneStarted)
}
function finishReel(skipped=false){
 const next=sceneNext
 if(!next)return
 stopScene();next(skipped)
}
function chapter(id,next){
 const sequence=films[id],duration=shotSeconds*1000
 let current=-1
 const title=id===6?'Epílogo':id===0?'Prólogo':'Interlúdio '+id
 reel('film',title,'',(c,ms)=>{
  const i=Math.min(sequence.length-1,Math.floor(ms/duration))
  const local=ms-i*duration
  if(i!==current){
   current=i
   if(typing)typing()
   filmShot=sequence[i].shot
   const subtitle=$('.cinema p')
   subtitle.textContent=sequence[i].caption
   typeLine(subtitle,26)
  }
  drawShot(c,filmShot,reduced.matches?3200:local)
  if(!reduced.matches){
   const edge=Math.min(local,duration-local)
   if(edge<220){
    c.fillStyle='rgba(2,12,23,'+(1-edge/220)+')'
    c.fillRect(0,0,420,190)
   }
  }
 },next,sequence.length*shotSeconds,sequence)
}
// A porta é o ponto de referência comum aos dois cenários.
function afterDoor(short=false){
 const step=index%8+1,floor=sector
 const lift=step===8,half=step===4
 const pull=reduced.matches?0:short?400:700
 const walkTime=reduced.matches?850:lift?3450:half?2050:short?720:1150
 const roomView=document.createElement('canvas')
 roomView.width=sea.width;roomView.height=sea.height
 roomView.getContext('2d').drawImage(sea,0,0)
 const origin=scene==='play'&&gateOrigin?gateOrigin:{x:.5,y:.5}
 const map=document.createElement('canvas').getContext('2d')
 const caption=lift?(index===47&&!endless?'Cápsula de resgate':'Próximo andar'):half&&!endless?missionAt(index+1):''
 const heading='<div class="mapHeading"><div class="small">'+(floor+1)+'º andar</div><h2>'+sectors[floor]+'</h2>'+(endless?'':sectorTrack(floor))+'</div>'
 if(half||lift)cue('lift')
 let destination
 reel('route',heading,caption,(c,t)=>{
  const progress=reduced.matches?1:clamp((t-pull)/walkTime)
  const clock=lift?progress*3100:180+progress*1700
  travel(map,clock,step,floor)
  destination=routeCamera(c,map.canvas,roomView,origin,step,pull?liftProgress(t,0,pull):1,short&&!reduced.matches)
 },skipped=>reachDoor(!skipped&&!lift&&!reduced.matches?destination:null),(pull+walkTime)/1000)
 main.classList.toggle('quickRoute',short)
 main.style.setProperty('--pull',pull+'ms')
}
function reachDoor(view=null){
 if(data.offer)presentReward(view)
 else onward(false,view)
}
function onward(sceneSeen=false,view=null){
 if(endless)return loadLevel(data.infinite,true,view)
 const dest=index+1
 const go=()=>dest===48?finish():loadLevel(dest,false,view)
 if(!sceneSeen&&dest%8===0)chapter(dest/8,go)
 else go()
}
