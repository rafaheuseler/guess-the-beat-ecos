// Uma camada transparente reserva o espaço da frase até a última letra.
let typing=null
function typeLine(el,delay=31,onDone){
 if(!el)return
 if(reduced.matches){onDone?.();return}
 const full=el.textContent
 if(!full)return
 const tail=document.createElement('span'),visible=document.createTextNode('')
 tail.className='unwritten';tail.textContent=full
 el.replaceChildren(visible,tail)
 el.setAttribute('aria-label',full)
 let pos=0,timer,ended=false
 function cancel(){
  ended=true
  clearTimeout(timer)
  el.onclick=null
  if(typing===finish)typing=null
 }
 function finish(){
  if(ended)return
  cancel()
  el.textContent=full
  onDone?.()
 }
 function tick(){
  if(!el.isConnected)return cancel()
  if(document.hidden||modal.open){timer=setTimeout(tick,100);return}
  if(data.keys&&/\S/.test(full[pos]))cue('key')
  if(++pos>=full.length)return finish()
  visible.data=full.slice(0,pos);tail.textContent=full.slice(pos)
  timer=setTimeout(tick,delay*(',;.!?'.includes(full[pos-1])?4:1))
 }
 if(scene==='film')typing=finish
 el.onclick=finish
 tick()
 return cancel
}

function typeBalloon(el,line){
 if(!el.hidden&&el.textContent===line)return
 el.cancelSpeech?.()
 el.hidden=false
 el.textContent=line
 el.removeAttribute('aria-label')
 let frame,animation
 if(!reduced.matches)animation=el.animate(
  [{scale:'.86',opacity:0},{scale:'1.035',offset:.72},{scale:'1',opacity:1}],
  {duration:185,easing:'ease-out'})
 const cancelTyping=typeLine(el,won?19:26,()=>{
  let remaining=1950,last=performance.now()
  function read(now){
   if(!el.isConnected)return
   if(!document.hidden&&!modal.open)remaining-=Math.min(100,now-last)
   last=now
   if(remaining>0){frame=requestAnimationFrame(read);return}
   if(reduced.matches){el.hidden=true;return}
   animation=el.animate([{opacity:1,scale:'1'},{opacity:0,scale:'.92'}],{duration:240,easing:'ease-in'})
   animation.onfinish=()=>{el.hidden=true}
  }
  frame=requestAnimationFrame(read)
 })
 el.setAttribute('aria-label','Nilo: '+line)
 el.cancelSpeech=()=>{
  cancelTyping?.()
  cancelAnimationFrame(frame)
  if(animation){animation.onfinish=null;animation.cancel()}
 }
}
