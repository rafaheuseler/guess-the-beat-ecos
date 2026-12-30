// Um único registro liga a porta aberta, o saldo e a oferta pendente.
function freshProgress(){
 return {seenLines:[],done:0,infinite:0,notes:0,stock:Array(6).fill(0),offer:null,drafts:{}}
}
let data={...freshProgress(),vol:.75,mix:.48,music:true,keys:true,loop:true,fx:true},canSave=true
try{
 const current=JSON.parse(localStorage.getItem('nilo-v2'))
 if(current)Object.assign(data,current)
 else{
  const old=JSON.parse(localStorage.getItem('nilo-v1'))
  if(old){
   for(let k of ['done','vol','mix','music'])if(old[k]!==undefined)data[k]=old[k]
   data.notes=3*(data.done+Math.floor(data.done/8))
   for(let i=0;i<Math.floor(data.done/2);i++)data.stock[i%6]++
  }
 }
}catch{canSave=false}
if(!data.done&&!data.infinite){
 data.stock=Array(6).fill(0)
 if(data.drafts.p0)data.drafts.p0.active={prism:[]}
}
function save(record=data){
 try{localStorage.setItem('nilo-v2',JSON.stringify(record));canSave=true}
 catch{canSave=false}
 return canSave
}
function askReset(){
 popup('Resetar save?','<p>Você vai voltar à fase 1 e perder o progresso da campanha e do Modo Infinito, as notas, os poderes e os palpites salvos.</p><p>Suas configurações serão mantidas.</p><strong>Não dá para desfazer.</strong>',
  btn('cancelReset','Cancelar')+btn('confirmReset','Apagar progresso'))
 $('#cancelReset').focus()
}
function resetSave(){
 const fresh={...data,...freshProgress()}
 if(!save(fresh)){
  popup('Não foi possível resetar','<p>O jogo não conseguiu salvar a alteração neste dispositivo. Seu progresso foi mantido.</p>',btn('cancelReset','Voltar'))
  return
 }
 data=fresh
 try{localStorage.removeItem('nilo-v1')}catch{}
 modal.close()
 resumePlay=false;heard=false;training=false;history=[];index=0
 home()
 $('#start').focus()
}
let index=0,level,grid,n,mode='',solo=-1,history=[],painting=null,won=false,interacted=false,pausedAt=0,failedAt=-9999
let referenceOn=false
let endless=false,earnings=0,active,keyName,page=0,pageSize=8,heard=false,returnPage=0,fadeId,autoPlay,resumePlay=false,training=false
function volume(){theme()}
// A fanfarra termina no bis. Só a abertura da porta dispara a segunda parte.
victory.addEventListener('ended',()=>{if(scene==='reward'&&music===victory)theme()})
const finaleScore=$('#finaleScore')
finaleScore.addEventListener('ended',()=>{
 if(scene==='end'&&music===finaleScore){
  menuMusic.currentTime=0
  theme()
 }
})
function theme(){
 cancelAnimationFrame(fadeId)
 engine.volume(data.vol)
 if(scene==='title'&&$('.indieSplash'))return
 const film=scene==='film'
 storyScore(film&&data.music&&!document.hidden?filmSequence:null,data.mix,sceneNext?Math.max(0,(performance.now()-sceneStarted)/1000):0)
 const encore=scene==='play'&&mode==='celebrate'
 const arriving=scene==='play'&&!mode&&!heard&&!modal.open&&!won&&music===victory
 const passage=scene==='route'||scene==='play'&&won||arriving||
  scene==='reward'&&music===victory&&!victory.ended
 let track=menuMusic
 if(encore)track=$('#bis'+n/level.div)
 else if(passage)track=victory
 else if(scene==='play'&&modal.open)track=$('#pauseScore')
 else if(scene==='reward')track=$('#rewardScore')
 else if(scene==='end'&&!finaleScore.ended)track=finaleScore
 if(track!==music){
  music.pause();music.volume=0
  music=track
 }
 const quiet=scene==='play'&&!modal.open&&mode!=='celebrate'&&!won
 const audible=!film&&data.music&&!quiet&&!document.hidden
 const balance=encore?.64:track.id==='pauseScore'?.52:scene==='reward'?.78:1
 const goal=audible?data.vol*data.mix*balance:0
 if(film||document.hidden||quiet&&(!arriving||music.paused)){
  music.pause();music.volume=0;return
 }
 if(audible&&music.paused){
  music.volume=goal*(encore?.88:track===victory||track===finaleScore?1:.1)
  music.play().catch(error=>{
   if(error.name==='NotAllowedError'&&!interacted&&$('#wake')){
    $('#wake').title='Toque para começar com música'
   }
  })
 }
 const from=music.volume,at=performance.now()
 const openingNote=track===menuMusic&&music.currentTime<.08
 const duration=quiet?(reduced.matches?100:580):encore||openingNote?80:goal?320:125
 function fade(t){
  music.volume=clamp(from+(goal-from)*clamp((t-at)/duration))
  if(t-at<duration)fadeId=requestAnimationFrame(fade)
  else if(!audible)music.pause()
 }
 fadeId=requestAnimationFrame(fade)
}
function screen(type,html,continuous=false){
 pausedAt=0;main.style.cssText='';main.className=continuous&&type==='play'?'flyIn':'';main.inert=false
 scene=type;endingScene=type==='end'
 document.body.className=type
 main.innerHTML=html;menuMotion(main);terrain();theme();scrollTo(0,0)
 if(!continuous&&type!=='route'&&type!=='play')main.animate([{opacity:0},{opacity:1}],{duration:reduced.matches?0:240})
}
const tools=()=>'<div class="tools">'+btn('sound','','settings','','Configurações')+btn('help','','help','','Como jogar')+btn('quit','Sair','exit','','Sair do jogo')+'</div>'
function home(){
 stopScene();stop();won=false;sector=0;endless=false
 const wave='<span class="wave">'+[5,12,21,9,16,6].map(h=>'<i style="height:'+h+'px"></i>').join('')+'</span>'
 const title='<h1 class="logo">GUESS THE<strong>BEAT</strong></h1><div class="subtitle">'+wave+'ECOS DO ABISMO'+wave+'</div>'
 const buttons=btn('start',data.done===48?'Rever o final':data.done?'Continuar na fase '+num(data.done+1):'Iniciar aventura','play','primary')+btn('map','Mapa de fases','map')+(data.done===48?btn('infinite','Modo Infinito','','mint'):'<button id="infinite" disabled>Modo Infinito</button>')
 screen('title','<div class="home">'+(interacted?tools():'')+'<div class="menu">'+title+(interacted?buttons:btn('wake','Toque para começar','play','primary'))+'</div><div class="foot">'+icon('head')+'Com fones você ouve até o meu motorzinho!</div></div>')
}
function wake(){
 if(!interacted&&!fullscreenChosen&&!nativeFullscreen.matches&&!document.fullscreenElement)enterFullscreen()
 if(beginDive())return
 interacted=true
 if(data.offer){index=data.offer.index;endless=data.offer.endless;presentReward();return}
 home();cue('open')
}
function finish(){
 finaleScore.currentTime=0
 stop();screen('end','<div class="home">'+tools()+'<div class="end"><div class="small">48 portas abertas '+wallet()+'</div><h2>À superfície!</h2><p>Dessa vez Nilo respondeu ao sinal de Tinta e os dois estão tocando até agora.</p>'+btn('infinite','Modo Infinito','play','primary')+' '+btn('home','Menu','home')+'</div></div>')
}
function popup(title,body,foot=''){
 modal.innerHTML='<header><h2>'+title+'</h2>'+btn('close','','close','square','Fechar')+'</header>'+body+(foot?'<footer>'+foot+'</footer>':'')
 if(!modal.open){modal.showModal();theme()}
 modal.scrollTop=0
 menuMotion(modal)
 modal.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:reduced.matches?0:160})
}
modal.addEventListener('close',()=>{
 theme()
 if(!modal.open&&!document.hidden&&scene==='play'&&!pausedAt&&!won&&heard&&!mode&&!engine.running)backgroundBeat()
})
function mapScreen(){progressMap()}
function pauseGame(){
 if(modal.open||won)return
 resumePlay=mode||(!heard?'target':'')
 pausedAt=performance.now();stop()
 main.classList.add('paused')
 pauseMenu()
}
function pauseMenu(){
 popup('Pausa',(endless?'':'<div class="mission">'+sectorTrack(sector)+missionAt(index)+'</div>')+'<p class="facts">'+(endless?'Eco ':'Fase ')+num(index+1)+wallet()+'</p><div class="options">'+btn('resume','Continuar','play','primary')+(!endless&&index<data.done&&data.done<48?btn('backCampaign','Retomar fase '+num(data.done+1),'map'):'')+btn('help','Como jogar','help')+btn('map','Mapa de fases','map')+btn('sound','Configurações','settings')+btn('home','Menu inicial','home')+btn('quit','Sair do jogo','exit')+'</div>')
}
function askQuit(){
 save()
 const message=canSave?'Seu progresso está salvo.':'Não consegui salvar seu progresso neste dispositivo.'
 popup('Sair do jogo?','<p>'+message+'</p>',btn('cancelQuit','Cancelar')+btn('confirmQuit','Sair','exit'))
 $('#cancelQuit').focus()
}
function quitGame(){
 music.pause()
 engine.stop()
 window.close()
 // Uma aba aberta manualmente pode recusar o fechamento pelo jogo.
 setTimeout(()=>{
  if(!modal.open||!$('#confirmQuit'))return
  popup('Jogo encerrado','<p>Você já pode fechar esta aba ou janela.</p>',btn('returnGame','Voltar ao jogo'))
 },250)
}
function dismiss(){
 if(modal.open&&$('#cancelReset')){settings();$('#resetSave').focus();return}
 if(modal.open&&pausedAt&&($('#confirmQuit')||$('#returnGame'))){
  pauseMenu();$('#resume').focus();theme();return
 }
 modal.close();engine.stop()
 if(!pausedAt)return
 arrived+=performance.now()-pausedAt
 if(resumePlay==='celebrate')encoreStarted+=performance.now()-pausedAt
 pausedAt=0;main.classList.remove('paused')
 if(resumePlay==='celebrate')verify(true)
 else if(resumePlay==='guess')verify()
 else if(resumePlay)listen(solo)
}
// Entrada pelo mapa ou menu. Na passagem de andar, a cena vem antes do prêmio.
function campaign(i){
 if(i>data.done||!levels[i])return
 if(i%8===0)chapter(i/8,()=>loadLevel(i))
 else loadLevel(i)
}
let introduced=false
function loadLevel(i,infinite=false,view=null){
 if(infinite&&data.done<48||!infinite&&(i>data.done||!levels[i]))return
 modal.close();stopScene();stop()
 endless=infinite;index=i;level=endless?infiniteLevel(i+1):levels[i];sector=Math.floor(i/8)%6;n=level.rows[0].length
 practiceStart=-1;checks=0;referenceOn=data.loop;introduced=false;page=returnPage=0;heard=false;pausedAt=0;painting=null;failedAt=-9999;arrived=performance.now();departed=0;won=false;solo=-1;history=[]
 keyName=(endless?'i':'p')+i
 let draft=data.drafts[keyName]||{}
 active=draft.active||{prism:[]}
 grid=draft.grid||level.rows.map(()=>Array(n).fill(0))
 training=!endless&&i===0
 powerGuide=!endless&&i===2
 const floor='<span class="floorTag">'+(sector+1)+'º andar</span> '+sectors[sector]
 const hud='<div class="hud"><div class="small">'+floor+'</div><h2>'+'<span class="phaseID">'+(endless?'∞ '+(i+1):num(i+1))+'</span> <span class="phaseName">'+(endless?'Eco':level.name)+'</span></h2>'+(endless?'':sectorTrack(sector))+'</div>'
 const header='<section class="stage">'+hud+'<div class="bank">'+wallet()+'</div>'+btn('pause','','pause','square','Pausar')+'<div class="signal"></div><p class="status" role="status" aria-label="Nilo"></p><div class="lesson"></div></section>'
 const pager='<div id="pager" role="group" aria-label="Páginas da grade">'+btn('prevPage','‹','','pageKey','Página anterior')+'<output id="pageInfo"></output>'+btn('pages','›','','pageKey','Próxima página')+'</div>'
 let transport='<div class="transport">'+btn('target','Tocar','play')+btn('powers','Poderes ('+inventoryCount()+')')+pager+'<span id="tempo">'+level.bpm+' BPM</span></div>'
 let field='<div class="grid"><div class="empty small">Ouvir</div>'
 for(let j=0;j<n;j++)field+='<div data-col="'+j+'" class="step '+(j%level.div?'':'strong')+'">'+(j%level.div?(level.div===2?'&':['','e','&','a'][j%4]):1+j/level.div)+'</div>'
 grid.forEach((r,k)=>{
 field+='<div class="row">'+btn('sample'+k,names[k],'','label','Ouvir timbre de '+names[k])+'</div>'
 r.forEach((_,j)=>{field+='<button data-col="'+j+'" data-row="'+k+'" aria-label="'+names[k]+', passo '+(j+1)+'" class="pad '+(j%level.div?'':'strong')+'"></button>'})
 })
 const actions='<div class="actions">'+btn('undo','','undo','square','Desfazer')+btn('clear','','clear','square','Limpar grade')+btn('verify','Conferir','check','primary')+'</div>'
 screen('play',header+'<section class="deck tracks-'+grid.length+'">'+transport+field+'</div><button class="readout" id="practice" disabled></button>'+actions+'</section>',!!view)
 const savedColumn=Math.max(0,Math.min(n-1,Number(draft.column)||0))
 viewPage(Math.floor(savedColumn/pageSize))
 buildDesk();sync()
 const listenDelay=phaseEntrance(view)
 lock(true);lesson()
 engine.unlock()
 autoPlay=setTimeout(()=>listen(),listenDelay)
}
function paginate(){
 const first=practiceStart>=0?practiceStart:page*pageSize
 const previousSize=practiceSize()
 pageSize=n<=16?n:n/2
 if(innerWidth<700&&innerHeight>=innerWidth&&n>8)pageSize=n===12?6:8
 const el=$('.grid')
 el.style.setProperty('--n',pageSize)
 el.classList.toggle('long',pageSize>8)
 viewPage(Math.min(Math.floor(first/pageSize),n/pageSize-1))
 if(previousSize!==practiceSize()){
  if(practiceStart>=0){
   practiceStart=Math.floor(first/practiceSize())*practiceSize()
   practiceDisplay()
   if(engine.running&&!modal.open)backgroundBeat(true)
  }
  if(modal.open&&$('#whole'))practiceMenu()
 }
}
function viewPage(to){
 page=to
 if(!won&&!mode&&heard&&data.drafts[keyName]&&data.drafts[keyName].column!==page*pageSize){
  data.drafts[keyName].column=page*pageSize;save()
 }
 all('[data-col]').forEach(b=>b.hidden=Math.floor(+b.dataset.col/pageSize)!==page)
 updatePager(!!mode||!heard||won)
}
function updatePager(locked){
 const count=n/pageSize,info=$('#pageInfo')
 $('#pager').classList.toggle('multiple',count>1)
 $('#prevPage').hidden=$('#pages').hidden=count===1
 $('#prevPage').disabled=locked||page===0
 $('#pages').disabled=locked||page===count-1
 info.textContent=count===1?n+' passos':'Página '+(page+1)+' de '+count+', passos '+(page*pageSize+1)+' a '+((page+1)*pageSize)
 info.title=info.textContent
 info.setAttribute('aria-live',locked?'off':'polite')
}
function say(line,once=false){
 const balloon=$('.stage .status')
 if(!line||!balloon||(!balloon.hidden&&balloon.textContent))return
 if(once){
  if(data.seenLines.includes(line))return
  data.seenLines.push(line);save()
 }
 typeBalloon(balloon,line)
 const bank=$('.bank')
 if(!canSave&&bank&&!bank.querySelector('.saveWarning'))bank.insertAdjacentHTML('beforeend','<small class="saveWarning">Não consigo salvar o jogo.</small>')
}
function cursor(j){
 tutorialBeat(j);pulse=j;all('.live').forEach(e=>e.classList.remove('live'))
 if(j>=0){
  if(Math.floor(j/pageSize)!==page)viewPage(Math.floor(j/pageSize))
  all('[data-col="'+j+'"]').forEach(e=>e.classList.add('live'))
 }
}
function stop(){clearTimeout(autoPlay);engine.stop();cursor(-1);mode='';resetNilo()}
function lock(locked){
 painting=null
 $('.grid').inert=locked
 for(let id of ['powers','verify','target'])$('#'+id).disabled=locked
 updatePager(locked)
 $('#undo').disabled=locked||!history.length;$('#clear').disabled=locked||!grid.some(r=>r.some(Boolean))
 $('.deck').classList.toggle('listening',locked)
 transportState(locked)
 const display=$('.readout')
 display.disabled=true;display.removeAttribute('aria-label')
 display.textContent='Ouvindo '+n+' passos'
 if(!locked)practiceDisplay()
}
function listen(k=-1){
 if(won||modal.open||scene!=='play'||!$('.grid'))return
 stop();practiceStart=-1;mode='target';theme();solo=k;returnPage=page
 lock(true);lesson()
 const speed=level.bpm*(active[1]?.7:1)
 $('#tempo').textContent=Math.round(speed)+' BPM'
 if(!introduced){
  introduced=true
  say((!endless&&skillTips[index])||approachLine(),endless)
 }
 const rows=level.rows.map((r,a)=>k===-1||k===a?r:'0'.repeat(n))
 const repeat=referenceOn&&k===-1
 function ready(){
   mode='';heard=true;solo=-1;cursor(-1);viewPage(Math.min(returnPage,n/pageSize-1));lock(false);lesson()
 }
 engine.once(rows,speed,level.div,(j,step)=>{
  if(repeat&&step>=n&&mode)ready()
  if(mode)cursor(j);else if(!modal.open)markBeat(j)
 },()=>{ready();if(!modal.open)backgroundBeat()},repeat)
}
function markBeat(j){
 pulse=j
 $('.step.live')?.classList.remove('live')
 $('.step[data-col="'+j+'"]')?.classList.add('live')
}
function transportState(locked=false){
 const button=$('#target')
 const playing=!locked&&engine.running
 button.classList.toggle('active',playing)
 button.textContent=locked?'Ouvindo':playing?'Parar':'Tocar'
 button.title=locked?'Ouça a sequência':(playing?'Parar':'Tocar')+' a batida da porta'
 button.setAttribute('aria-label',button.title)
}
function toggleReference(){
 if(engine.running){
  referenceOn=false
  engine.stop();markBeat(-1);transportState()
 }else{
  referenceOn=data.loop
  backgroundBeat(true)
 }
}
function backgroundBeat(manual=false){
 const start=practiceStart
 const rows=start<0?level.rows:level.rows.map(r=>r.slice(start,start+practiceSize()))
 if(referenceOn||manual)engine.once(rows,level.bpm*(active[1]?.7:1),level.div,j=>markBeat(j+Math.max(0,start)),()=>{
  markBeat(-1);transportState()
 },referenceOn)
 transportState()
}
function clearResults(buttons=all('.rightNote,.wrongBeat,.restOK')){
 for(const b of buttons){
  b.classList.remove('rightNote','wrongBeat','restOK')
  if(b.matches('.step'))b.removeAttribute('aria-label')
  else b.setAttribute('aria-label',b.getAttribute('aria-label').split(' — ')[0])
 }
}
function sync(){
 all('.pad').forEach(b=>{
  const v=!!grid[b.dataset.row][b.dataset.col]
  if(b.classList.contains('on')!==v){
   const start=Math.floor(+b.dataset.col/level.div)*level.div
   for(let j=start;j<start+level.div;j++)clearResults(all('[data-col="'+j+'"]'))
  }
  b.classList.toggle('on',v);b.setAttribute('aria-pressed',v)
 })
 practiceDisplay()
 grid.forEach((r,k)=>{
 let d=[...level.rows[k]].filter(x=>x==='1').length-r.reduce((s,x)=>s+x,0)
 $('#sample'+k).textContent=names[k]+(active[2]?' '+(d>0?'+':'')+d:'')
 })
 $('#undo').disabled=!history.length;$('#clear').disabled=!grid.some(r=>r.some(Boolean))
 data.drafts[keyName]={grid,active,column:page*pageSize};save();lesson()
}
function remember(){history.push(grid.map(r=>r.slice()));if(history.length>80)history.shift()}
function paint(b,value){
 if(mode||!heard||won)return
 let {row,col}=b.dataset;if(grid[row][col]===value)return
 grid[row][col]=value;sync()
}
function delta(){return grid.flatMap((r,k)=>r.flatMap((v,j)=>v!=level.rows[k][j]?[[k,j]]:[]))}
function verify(encoreOnly=false){
 if(mode||!heard||won)return
 stop();practiceStart=-1;if(!encoreOnly)clearResults();mode='guess';lock(true);lesson();theme()
 $('#target').textContent='Palpite'
 $('#target').setAttribute('aria-label','Nilo toca o palpite')
 $('.readout').textContent='Nilo está tocando'
 spotlightAt=performance.now()
 failedAt=-Infinity
 const missed=delta(),rows=grid.map(r=>r.join(''))
 const firstMiss=Math.min(...missed.map(([,j])=>j))
 function checkGate(step){
  if(step<firstMiss||failedAt!==-Infinity)return
  const now=performance.now()
  gateAtError=gateOpening(now)
  failedAt=now
 }
 let last=encoreOnly?n-1:-1
 const wrong=new Set(missed.map(([,j])=>Math.floor(j/level.div)))
 function reveal(j){
  if((j+1)%level.div)return
  const beat=Math.floor(j/level.div)
  if(wrong.has(beat)){
   const step=$('.step[data-col="'+(beat*level.div)+'"]')
   step.classList.add('wrongBeat')
   step.setAttribute('aria-label','Tempo '+(beat+1)+' — incorreto')
   return
  }
  for(let col=j+1-level.div;col<=j;col++){
   for(const b of all('.pad[data-col="'+col+'"]')){
    b.classList.add(grid[b.dataset.row][col]?'rightNote':'restOK')
    b.setAttribute('aria-label',b.getAttribute('aria-label')+' — tempo correto')
   }
  }
 }
 function celebrate(){
  if(!main.classList.contains('encore')){
   encoreStarted=performance.now()
   main.classList.add('encore')
   $('.deck').inert=true
   main.insertAdjacentHTML('beforeend',btn('skipEncore','Pular bis'))
  }
  const beats=n/level.div,fan=$('#bis'+beats)
  fan.currentTime=0
  fan.preservesPitch=true
  // O decaimento do último toque da bateria não altera o andamento do bis.
  fan.playbackRate=level.bpm*(active[1]?.7:1)/96
  mode='celebrate';spotlightAt=encoreStarted;resetNilo();lesson();theme()
  $('.readout').textContent='Ritmo perfeito!'
  say(encoreLine(),true)
 }
 if(encoreOnly)celebrate()
 // O bis compartilha o relógio da tentativa, sem pausa entre os compassos.
 engine.once(rows,level.bpm*(active[1]?.7:1),level.div,(j,step)=>{
  checkGate(step)
  if(step>=n&&mode==='guess'){
   while(last<n-1)reveal(++last)
   celebrate()
  }
  cursor(j);strikeNilo(j)
  while(last<j)reveal(++last)
 },()=>{
  checkGate(n)
  while(last<n-1)reveal(++last)
  stop()
  if(missed.length){
   cue('error')
   lock(false)
   checks++
   viewPage(Math.floor(firstMiss/pageSize));lesson()
   say(correctionLine(firstMiss),!training)
   backgroundBeat();return
  }
  openDoor()
 },false,missed.length||encoreOnly?1:2)
}

function phaseEntrance(view){
 if(reduced.matches)return 150
 const gateTime=view?(view.short?350:570):0
 main.style.setProperty('--gate-time',gateTime+'ms')
 main.classList.add('arrival')
 const title=$('.hud h2')
 title.style.animation='none'
 const r=title.getBoundingClientRect()
 const scale=main.getBoundingClientRect().width/main.offsetWidth
 title.style.setProperty('--dx',(innerWidth/2-r.x-r.width/2)/scale+'px')
 title.style.setProperty('--dy',(innerHeight/2-r.y-r.height/2)/scale+'px')
 title.style.setProperty('--zoom',Math.min(2,innerWidth*.86/r.width))
 title.style.animation=''
 if(view)approachGate(view)
 return gateTime+1150
}
function openDoor(){
 if(won||scene!=='play')return
 victory.currentTime=0
 victory.preservesPitch=true
 victory.playbackRate=level.bpm/96
 stop();won=true;lesson();theme()
 engine.success();earn();delete data.drafts[keyName];save();traverse()
}

function menuMotion(root){
 if(reduced.matches)return
 root.querySelectorAll('.tools button,.options button,.choice,.map button,.settings button,.item,footer button').forEach((el,i)=>{
  el.animate([{opacity:0,translate:'0 9px'},{opacity:1,translate:'0 -2px',offset:.78},{opacity:1,translate:'0 0'}],{duration:280,delay:(i%8)*36,fill:'backwards'})
 })
}
