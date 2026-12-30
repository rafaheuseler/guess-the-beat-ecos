// Cada andar tem um objetivo, uma mudança na metade do caminho e uma descoberta.
const missions=[
 ['Ache a saída da estação','Siga o som nos canos','Chegamos ao cano de onde veio a resposta!'],
 ['Siga a resposta pelo encanamento','Abra o dreno da casa de bombas','A água baixou e agora dá pra ver o ralo!'],
 ['Procure pistas de Tinta no jardim','Encontre a panela do almoço','Vou tocar o nosso sinal do almoço!'],
 ['Siga o rastro de Tinta','Ligue o gerador da estação','Conseguimos ligar o gerador!'],
 ['Leve energia até a torre','Use o sonar pra encontrar Tinta','O sonar encontrou um sinal na doca!'],
 ['Abra a passagem até Tinta','Leve Tinta à cápsula de resgate','Vamos subir juntos até a superfície!']
]
const skillTips={
 1:'Ouvi duas batidas seguidas no bumbo!',
 2:'O chiado curtinho no fim é o chimbal!',
 8:'Agora eu conto até seis antes de recomeçar.',
 9:'Ouvi o mesmo ritmo com um tom no final!',
 16:'Cada tempo ocupa quatro teclas agora.',
 17:'Ouvi o bumbo logo antes do tempo três!',
 24:'A palma soa mais seca que a caixa.',
 25:'O bumbo e o chimbal tocam juntos na mesma coluna!',
 26:'Desta vez o chimbal também toca junto com a caixa.',
 32:'A segunda metade soa igual à primeira!',
 33:'O final mudou um pouquinho dessa vez.',
 40:'Vou escutar o que mudou na segunda metade.',
 44:'No fim ouvi três sons diferentes seguidos!',
 47:'Vamos montar a última batida de dois em dois tempos?'
}
function missionAt(i){
 return missions[Math.floor(i/8)][i%8<4?0:1]
}
function sectorTrack(floor){
 const total=Math.min(8,Math.max(0,data.done-floor*8))
 const slots=Array.from({length:8},(_,i)=>'<i class="'+(i<total?'lit':i===total?'current':'')+'"></i>').join('')
 return '<span class="sectorTrack" role="img" aria-label="'+total+' de 8 portas abertas">'+slots+'</span>'
}
function progressMap(){
 const blocks=sectors.map((name,floor)=>{
  const start=floor*8,done=Math.min(8,Math.max(0,data.done-start))
  const task=done===8?'Andar concluído':start>data.done?'Abra a porta '+num(start)+' para entrar':missionAt(data.done)
  const keys=Array.from({length:8},(_,a)=>{
   const i=start+a
   const state=i>data.done?'disabled':i===data.done?'class="primary"':'class="mint"'
   return '<button data-level="'+i+'" title="'+levels[i].name+'" aria-label="Fase '+(i+1)+', '+levels[i].name+'" '+state+'>'+num(i+1)+'</button>'
  }).join('')
  return '<section class="floorBlock"><h3><span class="floorTag">'+(floor+1)+'º</span> '+name+'<span>'+done+'/8</span></h3><p>'+task+'</p><div class="map">'+keys+'</div></section>'
 }).join('')
 popup('Mapa de fases','<div class="mapSummary">'+data.done+' de 48 portas abertas '+wallet()+'</div>'+blocks,btn('recap','Cenas da história','play'))
 const current=modal.querySelector('[data-level="'+Math.min(data.done,47)+'"]')
 current.focus({preventScroll:true})
 if(current.offsetTop>modal.clientHeight-80)modal.scrollTop=current.closest('section').offsetTop-82
}
function approachLine(){
 if(endless)return 'Vamos descobrir o que mudou neste eco?'
 if(index%8===7)return ['Só mais uma porta até o cano!','Vou soltar a água pelo dreno!','Já consigo ver a panela!','Falta uma porta até o gerador!','O sonar está logo ali!','Segura firme, Tinta!'][sector]
 if(index===44)return 'Finalmente estamos juntos, Tinta!'
 if(index%8===0||index%8===4)return [
  ['Preciso achar a saída daqui!','Acho que o som vem dos canos.'],
  ['Quem será que respondeu?','Vou abrir o dreno pra água baixar.'],
  ['O que a colher do Tinta faz aqui?','Cadê a panela que a gente usava?'],
  ['Vou seguir o rastro do Tinta.','Se eu ligar o gerador, a luz volta!'],
  ['Precisamos levar a energia até a torre.','Será que o sonar encontra o Tinta?'],
  ['Tinta, já vou abrir essa passagem!','Vamos entrar na cápsula!']
 ][sector][index%8===4?1:0]
 return ''
}
function rewardPreview(){
 if(endless)return 'A seguir • Eco '+(data.infinite+1)
 if(index===47)return 'Você abriu as 48 portas e liberou o Modo Infinito!'
 const next=index+1
 const topic={2:'Estreia do chimbal',8:'Seis tempos',16:'Quatro passos por tempo',24:'Primeira palma',32:'Duas metades',44:'Oito tempos'}[next]
 return 'A seguir · '+num(next+1)+' — '+(topic||levels[next].name)
}

// O treino toca apenas a referência. A conferência sempre usa a grade inteira.
let practiceStart=-1,checks=0
function practiceSize(){return n===12||pageSize===12?3*level.div:2*level.div}
function practiceLabel(start){
 const first=1+start/level.div
 return 'Tempos '+first+(practiceSize()===3*level.div?' a '+(first+2):' e '+(first+1))
}
function practiceMenu(){
 engine.stop();markBeat(-1)
 const size=practiceSize()
 let buttons=''
 for(let j=0;j<n;j+=size){
  const selected=practiceStart===j
  const review=all('.wrongBeat').some(b=>+b.dataset.col>=j&&+b.dataset.col<j+size)
  buttons+='<button data-part="'+j+'" class="'+(selected?'mint':'')+'">'+practiceLabel(j)+'<small>'+(review?'Revisar':'Passos '+(j+1)+'–'+(j+size))+'</small></button>'
 }
 popup('Treinar trecho','<p>Escolha um trecho para ouvir enquanto edita. Você pode treinar de graça e conferir o ritmo inteiro quando quiser.</p><div class="parts">'+buttons+'</div>',btn('whole','Ouvir tudo','play','primary'))
}
function practiceDisplay(){
 const screen=$('.readout')
 if(!screen||mode||!heard||won)return
 const errors=all('.wrongBeat').length
 const hint=practiceStart>=0?practiceLabel(practiceStart):errors?errors+(errors===1?' tempo errado':' tempos errados'):''
 screen.textContent=(hint?hint+'  ·  ':'')+(practiceStart>=0?'Trocar':'Treinar trecho')+' ›'
 screen.disabled=false
 screen.setAttribute('aria-label',screen.textContent+' Escolher trecho para treinar')
}
function selectPart(start){
 modal.close()
 practiceStart=start
 if(start>=0)viewPage(Math.floor(start/pageSize))
 practiceDisplay()
 referenceOn=data.loop
 backgroundBeat(true)
}

function correctionLine(j){
 if(checks===2)return 'Quer treinar só os '+practiceLabel(Math.floor(j/practiceSize())*practiceSize()).toLowerCase()+'?'
 if(checks===1)return 'O vermelho mostra qual tempo revisar.'
}
function encoreLine(){
 if(checks)return 'Agora encaixou, vamos tocar de novo!'
 if(endless)return 'Quer ouvir como ficou o nosso eco?'
 if(index===25)return 'Conseguimos tocar os dois sons juntos!'
 if(index===32)return 'As duas metades ficaram iguais!'
 if(index%8===7)return missions[sector][2]
 return 'Essa eu quero tocar de novo!'
}

// Sinais permanentes no cenário do andar, entre a quarta porta e o elevador.
function stationProgress(){
 const steps=index%8
 if(steps<4)return
 if(sector===0){
  wire(-65,3,0,18,15,ink,4);wire(-65,4,0,19,15,light,1)
  for(const [x,y] of [[-58,11],[-33,26],[-9,24]]){box(x,y,4,3,gold);shine(x,y,9,'#ffcd6277')}
 }else if(sector===1){
  const water=24+(steps-4)*8
  box(-16,water,51,65-water,'#42ecff70');box(-16,water,51,2,light)
  for(let j=0;j<5;j++)box(-14+j*10,water+4+j%2*3,5,1,'#c9fffa')
 }else if(sector===2){
  bevel(-20,33,40,25,5,ink);bevel(-17,35,34,20,4,'#c45834')
  box(-26,32,52,5,ink);box(-20,32,40,2,gold);box(-14,39,4,11,'#ffbc77')
  box(-4,28,8,5,ink);shine(0,36,25,'#ffaf4f55')
 }else if(sector===3){
  bevel(-19,-4,38,21,3,ink)
  for(let j=0;j<8;j++)box(-15+j*4,0,3,12,j<steps?light:steel)
 }else if(sector===4){
  disc(-7,40,3,'#fa96df');shine(-7,40,18,'#ff9af48c')
  for(let j=0;j<steps-3;j++)box(8+j*4,22-j*2,2,2,light)
 }
}
