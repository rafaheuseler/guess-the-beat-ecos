const powers=[
 ['Solo','Isole um instrumento pra ouvir só a parte dele.',6,'◉'],
 ['Câmera lenta','Ouça a batida 30% mais devagar pra localizar cada nota.',6,'»'],
 ['Sonar','Veja quantas notas faltam ou sobram em cada pista.',6,'≋'],
 ['Prisma','Revele as notas e pausas de um tempo à sua escolha.',6,'◇'],
 ['Âncora','Corrija até duas teclas erradas da grade.',12,'+'],
 ['Dublê','Complete a pista com mais erros.',12,'≡']
]
const inventoryCount=()=>data.stock.reduce((a,b)=>a+b,0)
function badge(i){return '<b class="powerGlyph g'+i+'">'+powers[i][3]+'</b>'}
function wallet(){return '<span class="wallet" aria-label="'+data.notes+' Notas Musicais">♪ '+data.notes+'</span>'}
function reward(view=null){
 const offer=data.offer
 const choices=offer.pair.map(i=>'<button class="choice" data-pick="'+i+'">'+badge(i)+'<strong>'+powers[i][0]+'</strong><small>'+powers[i][1]+'</small><em>Guardar +1<small>Em estoque · '+data.stock[i]+'</small></em></button>').join('')
 screen('reward','<section class="loot"><div class="small">'+wallet()+'</div><h2>Escolha um poder</h2><p>'+rewardPreview()+'</p><div class="choices">'+choices+'</div></section>',!!view)
 if(view){
  view.canvas.className='rewardMap'
  main.prepend(view.canvas)
  view.canvas.destination=view
 }
 cue('gift')
}
function collect(i){
 if(!data.offer?.pair.includes(i))return
 const seen=data.offer.sceneSeen
 const view=$('.rewardMap')?.destination
 data.stock[i]++;data.offer=null;save();cue('buy');onward(seen,view)
}
function presentReward(view=null){
 const offer=data.offer
 if(!offer||offer.endless||(offer.index+1)%8||offer.sceneSeen)return reward(view)
 chapter((offer.index+1)/8,()=>{
  offer.sceneSeen=true
  save();reward()
 })
}
function earn(){
 earnings=0
 let done=endless?data.infinite:data.done
 if(index!==done)return
 if(endless)data.infinite++;else data.done++
 earnings=(index+1)%8===0?6:3
 data.notes+=earnings
 if((index+1)%2===0){
  const schedule=[[0,1],[2,3],[4,5],[0,3],[1,2],[5,4],[0,2],[1,3],[4,5]]
  data.offer={pair:schedule[Math.floor(index/2)%schedule.length],index,endless}
 }
}
function charges(){
 $('#powers').textContent='Poderes ('+inventoryCount()+')'
 $('.bank').innerHTML=wallet()
}
function arsenal(message=''){
 const items=powers.map(([title,desc,cost],i)=>{
   let enabled=active[i],use=!!data.stock[i]||enabled
   const label=enabled?(i===0?'Isolar':'Ativo'):'Usar'
   return '<div class="item">'+badge(i)+'<div><b>'+title+' <em>×'+data.stock[i]+'</em></b><small>'+desc+'</small></div><button data-use="'+i+'" '+(!use||enabled&&i!==0?'disabled':'')+'>'+label+'</button><button title="Comprar uma carga de '+title+'" data-buy="'+i+'" '+(data.notes<cost?'disabled':'')+'>+1 ♪'+cost+'</button></div>'
 }).join('')
 popup('Poderes','<div class="purse">'+wallet()+' Notas Musicais</div><p class="tip">'+(message||'A cada duas portas novas eu trago dois poderes pra você escolher um.')+'</p>'+items)
 if(powerGuide)powerTutorial()
}
function buy(i){
 let cost=powers[i][2]
 if(data.notes<cost)return
 data.notes-=cost;data.stock[i]++;save();charges();cue('buy')
 arsenal('Guardei uma carga de '+powers[i][0]+'.')
}
function spend(i){
 if(active[i])return i===0
 if(!data.stock[i])return false
 data.stock[i]--
 if(i<3)active[i]=true
 charges();save();return true
}
function use(i){
 if(!data.stock[i]&&!active[i])return
 if(i===0){
  popup('Solo','<p>Até abrir esta porta, você pode ouvir qualquer pista separadamente.</p><div class="options">'+grid.map((_,k)=>'<button data-solo="'+k+'">'+names[k]+'</button>').join('')+'</div>')
  return
 }
 if(i===3){
  let times=Array.from({length:n/level.div},(_,j)=>'<button data-prism="'+j+'" '+(active.prism.includes(j)?'disabled':'')+'>'+num(j+1)+'</button>').join('')
  popup('Prisma','<p>Escolha o tempo que o Prisma deve preencher.</p><div class="map">'+times+'</div>');return
 }
 if(i>=4&&!delta().length)return arsenal('Deixe que eu toque agora pra gente poupar essa carga!')
 if(!spend(i))return
 modal.close()
 if(i===1){listen();return}
 if(i===2){sync();say('Marquei com + o que falta e com − o que sobra.');return}
 let errors=delta()
 if(i===4)errors=errors.slice(0,2)
 if(i===5){
   const counts=grid.map((_,k)=>errors.filter(([a])=>a===k).length)
   const k=counts.indexOf(Math.max(...counts));errors=errors.filter(([a])=>a===k)
 }
 assist(errors,'Ajustei '+(errors.length===1?'uma tecla':errors.length+' teclas')+' com '+(i===4?'a Âncora.':'o Dublê.'))
}
function assist(errors,msg){
 remember()
 for(let [k,j] of errors)grid[k][j]=+level.rows[k][j]
 viewPage(Math.floor(errors[0][1]/pageSize));sync();say(msg);cue('buy')
}
function prism(j){
 if(active.prism.includes(j))return
 const errors=delta().filter(([,col])=>Math.floor(col/level.div)===j)
 if(!errors.length)return arsenal('Guardei a carga porque você já acertou esse tempo.')
 if(!spend(3))return
 active.prism.push(j);modal.close()
 assist(errors,'Usei o Prisma pra completar o tempo '+(j+1)+'!')
}
