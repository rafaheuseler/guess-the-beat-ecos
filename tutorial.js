let powerGuide=false
/* Os dois tutoriais apontam para os próprios controles da mesa. */
function lesson(){
 if(scene!=='play'||(!training&&!powerGuide))return
 const deck=$('.deck'),coach=$('.lesson')
 if(!coach||!deck)return
 if(coach.parentNode!==deck){
  deck.append(coach)
  coach.innerHTML='<div class="coachText" aria-live="polite" aria-atomic="true"></div><div class="coachRow"></div><div class="coachTime"></div><div aria-hidden="true" class="coachKey"></div>'
 }
 coach.hidden=won||mode==='celebrate'||checks>0||powerGuide&&(!heard||!!mode)
 if(coach.hidden)return
 const tip=coach.querySelector('.coachText')
 if(powerGuide){
  coach.dataset.phase='powers'
  tip.innerHTML=icon('note')+' Toque em Poderes'
  coachMark($('#powers'),'#ffda79','')
  return
 }
 if(mode&&mode!=='target'){
  coach.dataset.phase='check'
  tip.innerHTML='<span>✓ Acerto</span><span>× Tempo errado</span>'
  coach.style.setProperty('--center','50%')
  return
 }
 if(mode||!heard){
  coach.dataset.phase='listen'
  tip.innerHTML=icon('sound')+' Ouça e siga as luzes'
  coach.style.setProperty('--center','50%')
  coach.style.setProperty('--ink','#8bf8ef')
  return
 }
 // Corrija primeiro um toque extra. Depois percorra a grade na ordem da música.
 const next=delta().sort(([k,j],[r,s])=>grid[r][s]-grid[k][j]||j-s)[0]
 if(!next){
  coach.dataset.phase='ready'
  tip.innerHTML=icon('check')+' Confira com o robô!'
  coachMark($('#verify'),'#ffda79','')
  return
 }
 const [k,j]=next,erase=!!grid[k][j],beat=1+Math.floor(j/level.div)
 coach.dataset.phase=erase?'erase':'add'
 tip.innerHTML=icon(k?'drum':'kick')+(erase?' Toque de novo para apagar':' Marque '+names[k].toLowerCase()+' no tempo '+beat)
 coachMark($('.pad[data-row="'+k+'"][data-col="'+j+'"]'),erase?'#ff9991':colors[k],erase?'×':'')
}

function coachMark(key,ink,mark){
 const coach=$('.lesson'),frame=coach.getBoundingClientRect()
 const scale=frame.width/coach.offsetWidth||1
 function place(selector,target){
  const el=coach.querySelector(selector),box=target.getBoundingClientRect()
  el.style.left=(box.left-frame.left)/scale+'px'
  el.style.top=(box.top-frame.top)/scale+'px'
  el.style.width=box.width/scale+'px'
  el.style.height=box.height/scale+'px'
  return (box.left-frame.left+box.width/2)/scale
 }
 coach.style.setProperty('--ink',ink)
 coach.querySelector('.coachKey').textContent=mark
 const center=place('.coachKey',key)
 if(key.matches('.pad')){
  place('.coachRow',$('#sample'+key.dataset.row))
  place('.coachTime',$('.step[data-col="'+key.dataset.col+'"]'))
 }
 if(coach.dataset.phase!=='listen')coach.style.setProperty('--center',center+'px')
}

function tutorialBeat(j){
 if(!training||mode!=='target'||scene!=='play')return
 const coach=$('.lesson')
 if(coach?.dataset.phase!=='listen')return
 const k=level.rows.findIndex((row,i)=>row[j]==='1'&&(solo===-1||i===solo))
 coach.classList.toggle('sounding',k>=0)
 if(k>=0)coachMark($('.pad[data-row="'+k+'"][data-col="'+j+'"]'),colors[k],'♪')
}
window.addEventListener('resize',()=>{
 if((training||powerGuide)&&scene==='play'&&!won)requestAnimationFrame(lesson)
})

function powerTutorial(){
 powerGuide=false
 $('.lesson').hidden=true
 const stocked=data.stock.findIndex((count,i)=>count>0&&!active[i])
 const i=stocked>=0?stocked:Math.max(0,powers.findIndex((_,k)=>!active[k]))
 const use=modal.querySelector('[data-use="'+i+'"]')
 const buy=modal.querySelector('[data-buy="'+i+'"]')
 const tip=document.createElement('div')
 tip.className='coachText powerTip'
 tip.setAttribute('aria-live','polite')
 use.closest('.item').before(tip)
 function point(button,text,last){
  use.classList.remove('coachTarget')
  button.classList.add('coachTarget')
  tip.innerHTML='<span>'+text+'</span>'+btn('nextPowerTip',last?'Entendi':'Próximo')
  const next=$('#nextPowerTip')
  next.onclick=()=>{
   if(!last)return recharge()
   buy.classList.remove('coachTarget')
   tip.remove()
   $('#close').focus()
  }
  next.focus({preventScroll:true})
  tip.scrollIntoView({block:'nearest'})
  button.closest('.item').scrollIntoView({block:'nearest'})
 }
 function recharge(){
  point(buy,'Com +1, troque '+powers[i][2]+' ♪ por uma carga.',true)
 }
 point(use,stocked<0?'Com uma carga, você libera o botão Usar.':
  'Usar gasta uma carga de '+powers[i][0]+'. Você pode guardá-la para depois.',false)
}
