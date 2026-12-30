const nativeFullscreen=matchMedia('(display-mode: fullscreen)')
let fullscreenChosen=false
function enterFullscreen(){
 if(document.fullscreenEnabled)document.documentElement.requestFullscreen().catch(()=>{})
}
function fullscreenLabel(){
 if(document.fullscreenElement)return 'Sair da tela cheia'
 return nativeFullscreen.matches?'F11 para sair da tela cheia':'Tela cheia'
}
function toggleFullscreen(){
 fullscreenChosen=true
 if(document.fullscreenElement)return document.exitFullscreen().catch(()=>{})
 if(!nativeFullscreen.matches)return enterFullscreen()
 // A tela cheia da janela do Edge é controlada pelo próprio navegador.
 if($('.fullscreenHint'))return
 const hint=document.createElement('div')
 hint.className='fullscreenHint';hint.setAttribute('role','status')
 hint.textContent='Pressione F11 para sair da tela cheia'
 ;(modal.open?modal:document.body).append(hint)
 setTimeout(()=>hint.remove(),2400)
}
function act(id){
 if(id==='wake')return wake()
 if(id==='skip')return finishReel(true)
 if(id==='quit')return askQuit()
 if(id==='confirmQuit')return quitGame()
 if(id==='cancelQuit'||id==='returnGame')return dismiss()
 if(id==='pause')return pauseGame()
 if(id==='close'||id==='gotit'||id==='resume'){cue('back');return dismiss()}
 if(id==='start'){cue('open');return data.done===48?chapter(6,finish):campaign(data.done)}
 if(id==='home'){modal.close();home();return}
 if(id==='infinite'&&data.done===48)return loadLevel(data.infinite,true)
 if(id==='backCampaign'){modal.close();return campaign(data.done)}
 if(id==='whole')return selectPart(-1)
 if(id==='skipEncore'&&mode==='celebrate')return openDoor()
 if(id==='map')return mapScreen()
 if(id==='recap'){
  popup('Cenas da história','<div class="options">'+films.map((_,i)=>'<button data-scene="'+i+'" '+(i*8>data.done?'disabled':'')+'>'+(i===6?'Epílogo':i===0?'Prólogo':sectors[i])+'</button>').join('')+'</div>');return
 }
 if(id==='help'){
  popup('Como jogar','<h3>Como abrir a porta</h3><p>Escute a batida. Quando a grade abrir, copie o ritmo enquanto ele se repete.</p><p>Cada linha representa um instrumento cujo som você pode conhecer tocando no nome dele.</p><p>Toque ou arraste para marcar e apagar notas, seguindo os tempos da esquerda para a direita.</p><p>Use Treinar trecho para escutar só uma parte da batida sem gastar poderes. Para voltar, escolha Trocar e Ouvir tudo.</p><p>Em grades longas, use as setas ao lado do número da página ou deslize sobre os números dos tempos. Mudar de página encerra o treino do trecho.</p><p>Tocar e Parar controlam o som da porta enquanto você edita. Em Conferir, Nilo toca seu palpite. Verde indica acerto. O vermelho marca o tempo inteiro que precisa de revisão. Ao acertar, Nilo toca um bis.</p><h3>Poderes</h3><p>Escolha uma carga grátis a cada duas fases inéditas ou troque Notas Musicais por cargas extras.</p><h3>Teclado</h3><dl class="keys"><dt>F</dt><dd>Tela cheia</dd><dt>Esc</dt><dd>Pausa</dd><dt>Z</dt><dd>Desfazer</dd><dt>Setas</dt><dd>Mover o cursor</dd><dt>Page Up / Down</dt><dd>Voltar ou avançar uma página</dd><dt>Enter</dt><dd>Marcar ou apagar</dd></dl>',btn('gotit','Entendi','','primary'));return
 }
 if(id==='sound')return settings()
 if(id==='resetSave')return askReset()
 if(id==='cancelReset')return dismiss()
 if(id==='confirmReset')return resetSave()
 if(id==='fullscreen')return toggleFullscreen()
 if(['keys','music','fx','loop'].includes(id)){
  data[id]=!data[id];if(id==='loop')referenceOn=data.loop;save();theme();cue('click')
  $('#'+id).setAttribute('aria-checked',data[id])
  return
 }
 if(id==='audition'){engine.stop();engine.unlock();for(let i=0;i<5;i++)engine.play(i,engine.ctx.currentTime+i*.35);return}
 if(mode||!heard||won||scene!=='play')return
 if(id==='practice')return practiceMenu()
 if(id==='target')return toggleReference()
 if(id==='pages'||id==='prevPage'){changePage(page+(id==='pages'?1:-1));return}
 if(id==='powers'){engine.stop();cue('open');return arsenal()}
 if(id.startsWith('sample')){
  engine.preview(+id.slice(6))
  const key=$('#'+id)
  key.classList.add('previewing')
  clearTimeout(key.previewTimer)
  key.previewTimer=setTimeout(()=>key.classList.remove('previewing'),180)
  return
 }
 if(id==='verify')return verify()
 if(id==='undo'||id==='clear'){
  if(id==='clear')remember()
  const previous=id==='undo'?history.pop():null
  if(!previous&&id==='undo')return
  grid.forEach((r,k)=>r.forEach((_,j)=>r[j]=previous?previous[k][j]:0))
  sync()
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return
 let d=b.dataset
 if(scene!=='play'&&b.id!=='wake')cue('click')
 if(d.part!==undefined)return selectPart(+d.part)
 if(d.pick!==undefined)return collect(+d.pick)
 if(d.level!==undefined){modal.close();return campaign(+d.level)}
 if(d.scene!==undefined){modal.close();return chapter(+d.scene,home)}
 if(d.buy!==undefined)return buy(+d.buy)
 if(d.use!==undefined)return use(+d.use)
 if(d.prism!==undefined)return prism(+d.prism)
 if(d.solo!==undefined){if(spend(0)){modal.close();listen(+d.solo)}return}
 if(b.matches('.pad')){if(!e.detail&&!mode&&heard&&!won){remember();paint(b,1-grid[d.row][d.col])}return}
 act(b.id)
})
document.addEventListener('pointerover',e=>{if(interacted&&scene!=='play'&&e.target.matches('button:not(:disabled)'))cue('hover')})
function changePage(to){
 if(scene!=='play'||mode||!heard||won||modal.open||painting!==null||
    to<0||to>=n/pageSize||to===page)return false
 if(practiceStart>=0){
  practiceStart=-1;practiceDisplay()
  if(engine.running)backgroundBeat(true)
 }
 viewPage(to)
 return true
}
// Somente a régua de tempos inicia um deslize. Nos pads, arrastar edita notas.
let originPad=null,pageSwipe=null
document.addEventListener('pointerdown',e=>{
 if(e.isPrimary&&e.button===0&&e.target.matches('.grid .step')&&pageSize<n&&
    !mode&&heard&&!won&&!modal.open&&painting===null){
  pageSwipe={id:e.pointerId,x:e.clientX,y:e.clientY,step:e.target,page}
  e.target.setPointerCapture(e.pointerId)
  return
 }
 const b=e.target.closest('.pad');if(won||mode||!heard||!b||e.button!==0||modal.open||!e.isPrimary)return
 remember();originPad=b;painting=1-grid[b.dataset.row][b.dataset.col];paint(b,painting)
})
document.addEventListener('pointermove',e=>{
 if(painting===null||!e.isPrimary||mode||modal.open)return
 const b=document.elementFromPoint(e.clientX,e.clientY)
 if(!b?.matches('.pad')||b===originPad)return
 let row=b.dataset.row,j=+b.dataset.col,from=+originPad.dataset.col
 if(row===originPad.dataset.row&&j!==from){
  let dir=Math.sign(j-from)
  for(let i=from+dir;i!==j;i+=dir)paint($('.pad[data-row="'+row+'"][data-col="'+i+'"]'),painting)
 }
 paint(b,painting);originPad=b
})
for(let ev of ['pointerup','pointercancel','blur'])window.addEventListener(ev,e=>{
 if(ev!=='blur'&&!e.isPrimary)return
 const swipe=pageSwipe
 pageSwipe=null
 if(ev==='pointerup'&&swipe?.id===e.pointerId&&swipe.step.isConnected&&page===swipe.page){
  const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y
  if(Math.abs(dx)>=30&&Math.abs(dx)>1.5*Math.abs(dy))changePage(page-Math.sign(dx))
 }
 painting=null
})
document.addEventListener('keydown',e=>{
 if(e.repeat||e.altKey||e.metaKey||e.ctrlKey)return
 if(e.code==='KeyF')return toggleFullscreen()
 if(modal.open)return
 if(!interacted&&['Enter','Space'].includes(e.code)){e.preventDefault();return wake()}
 if(sceneNext&&e.code==='Escape'){e.preventDefault();if(!e.repeat)finishReel(true);return}
 if(scene!=='play'||won)return
 if(e.code==='Escape'){e.preventDefault();return pauseGame()}
 if(!heard||mode)return
 if(pageSize<n&&(e.code==='PageDown'||e.code==='PageUp')){
  e.preventDefault()
  const pad=e.target.closest('.pad')
  if(changePage(page+(e.code==='PageDown'?1:-1))&&pad){
   const col=page*pageSize+(+pad.dataset.col%pageSize)
   $('.pad[data-row="'+pad.dataset.row+'"][data-col="'+col+'"]').focus()
  }
  return
 }
 if(e.target.matches('.pad')&&e.key.startsWith('Arrow')){
  e.preventDefault()
  let j=+e.target.dataset.col+(e.key==='ArrowRight')-(e.key==='ArrowLeft'),r=+e.target.dataset.row+(e.key==='ArrowDown')-(e.key==='ArrowUp')
  let b=$('.pad[data-row="'+r+'"][data-col="'+j+'"]')
  if(b&&(!b.hidden||changePage(Math.floor(j/pageSize))))b.focus()
  return
 }
 if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();toggleReference()}
 if(e.code==='KeyZ'&&!e.shiftKey)act('undo')
})
modal.addEventListener('cancel',e=>{e.preventDefault();dismiss()})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&scene==='play'&&!won&&!modal.open)pauseGame()
 theme()
})
opening()
requestAnimationFrame(animate)

function settings(){
 const slider=(id,title)=>{
  const value=Math.round(data[id]*100)
  return '<label>'+title+' <output>'+value+'%</output><input id="'+id+'" type="range" min="0" max="100" value="'+value+'"></label>'
 }
 const toggle=(id,title)=>'<button role="switch" aria-checked="'+data[id]+'" id="'+id+'">'+title+'</button>'
 popup('Configurações','<section class="settings">'+slider('vol','Volume geral')+slider('mix','Volume da trilha')+
 toggle('music','Música dos menus, vitórias e cenas')+toggle('fx','Efeitos sonoros')+toggle('keys','Som da digitação')+toggle('loop','Repetir batida da fase')+'</section>',
 btn('audition','Testar kit','drum')+(document.fullscreenEnabled?btn('fullscreen',fullscreenLabel()):'')+btn('resetSave','Resetar save','clear'))
 for(let k of ['vol','mix'])$('#'+k).oninput=e=>{data[k]=+e.target.value/100;e.target.previousElementSibling.value=e.target.value+'%';volume();save()}
}
function updateFullscreen(){
 fullscreenChosen=true
 $('.fullscreenHint')?.remove()
 if($('#fullscreen'))$('#fullscreen').textContent=fullscreenLabel()
}
document.addEventListener('fullscreenchange',updateFullscreen)
nativeFullscreen.addEventListener('change',updateFullscreen)

