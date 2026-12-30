// Da superfície ao fundo em doze tempos. O último quadro coincide com o menu.
let beginDive=()=>false
function opening(){
 scene='title'
 terrain()
 main.innerHTML='<section class="diveStage"><canvas aria-hidden="true"></canvas><h1 class="logo">GUESS THE<strong>BEAT</strong></h1>'+btn('wake','Toque para começar','play','primary')+'<div class="indieSplash"><span>Um jogo indie</span><small>por rheuseler</small></div></section>'
 const stage=$('.diveStage'),layer=stage.querySelector('canvas'),c=layer.getContext('2d')
 let started=null,raf,previous=0,phase=0
 const splash=$('.indieSplash'),button=$('#wake')
 button.disabled=true
 const reveal=splash.animate([{opacity:1,offset:.8,easing:'ease-in-out'},{opacity:0}],{
  duration:4500,fill:'both'
 })
 function showTitle(){
  splash.remove()
  stage.classList.add('ready')
  button.disabled=false
  theme()
 }
 reveal.onfinish=showTitle
 splash.onclick=()=>reveal.finish()
 const station=document.createElement('canvas')
 const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
 const key=e=>{
  if(splash.isConnected&&['Enter','Space','Escape'].includes(e.code)){
   e.preventDefault();e.stopImmediatePropagation()
   if(!e.repeat)reveal.finish()
   return
  }
  if(started!==null&&['Enter','Space','Escape'].includes(e.code)){
   e.preventDefault();e.stopImmediatePropagation()
   if(!e.repeat)finish()
  }
 }
 let hiddenAt=null
 function visibility(){
  if(started===null)return
  if(document.hidden)hiddenAt=performance.now()
  else if(hiddenAt!==null){started+=performance.now()-hiddenAt;hiddenAt=null}
 }
 document.addEventListener('visibilitychange',visibility)
 function finish(){
  document.removeEventListener('visibilitychange',visibility)
  cancelAnimationFrame(raf)
  removeEventListener('keydown',key,true)
  removeEventListener('resize',resize)
  beginDive=()=>false
  stage.remove()
  wake()
 }
 beginDive=()=>{
  if(started!==null){finish();return true}
  started=performance.now()
  interacted=true
  // Absorva a diferença até o pulso mais próximo sem saltar o primeiro quadro.
  if(!music.paused){
   const beats=music.currentTime*128/60
   phase=beats-Math.round(beats)
  }
  theme()
  if(reduced.matches){finish();return true}
  button.disabled=true
  stage.classList.add('diving')
  stage.insertAdjacentHTML('beforeend',btn('skipDive','Pular'))
  $('#skipDive').onclick=e=>{e.stopPropagation();finish()}
  return true
 }
 function resize(){
  layer.width=station.width=W;layer.height=station.height=H
  // Suavize as bordas da estação durante a aproximação.
  const mask=station.getContext('2d')
  mask.drawImage(back,0,0)
  mask.globalCompositeOperation='destination-in'
  for(const axis of [[W,0],[0,H]]){
   const fade=mask.createLinearGradient(0,0,...axis)
   fade.addColorStop(0,'transparent');fade.addColorStop(.20,'black')
   fade.addColorStop(.85,'black');fade.addColorStop(1,'transparent')
   mask.fillStyle=fade;mask.fillRect(0,0,W,H)
  }
  paint(reduced.matches?0:performance.now())
 }
 function paint(t){
  const elapsed=started===null?0:Math.max(0,((hiddenAt??t)-started)*128/60000)
  const beat=elapsed+phase*smooth(elapsed/3)
  if(beat>=12){finish();return}
  // Compartilha as primitivas de pixel art sem alterar o renderizador da estação.
  const saved=p
  p=c
  try{drawDive(t,beat)}finally{p=saved}
 }
 function loop(t){
  raf=requestAnimationFrame(loop)
  if(started!==null||t-previous>31){previous=t;paint(t)}
 }
 addEventListener('keydown',key,true)
 addEventListener('resize',resize)
 resize()
 if(!reduced.matches)raf=requestAnimationFrame(loop)

 function drawDive(t,b){
  const mid=Math.floor(W/2),horizon=166-490*smooth(b/5.9)
  const {sin,cos}=Math
  function gradient(y,end,...colors){
   let g=c.createLinearGradient(0,y,0,end)
   colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
   return g
  }
  if(horizon>0){
   box(0,0,W,H,gradient(horizon-174,horizon,'#091a38','#542f63','#ff8760','#ffcf78'))
   shine(mid,horizon-4,86,'#ffcb7188')
   disc(mid,horizon-4,32,'#fff1aa')
   for(let i=0;i<90;i++){
    let x=(i*57.4+t*.001*(i%4+1))%(W+44)-44,y=horizon-(i*91.2%174)
    if(y<horizon-85)box(x,y,1,1,'#fff8d4aa')
    else box(x,y,8+i%37,1+i%3,'#ffb1906b')
   }
   for(let side of [-1,1])for(let j=0;j<W*.35;j++){
    let height=(12+sin(j*.1)*3+sin(j*.027)*10)*(1-j/(W*.35))
    box(side<0?j:W-j-1,horizon-height,1,height+2,'#492c51')
   }
   let tower=Math.round(W*.15)
   box(tower-4,horizon-42,9,44,ink)
   box(tower-6,horizon-36,13,2,'#433255')
   box(tower-3,horizon-40,7,4,gold)
   box(tower-2,horizon-46,5,4,ink)
   shine(tower,horizon-38,17,'#ffd345bd')
   if(started!==null)for(const when of [0,1]){
    const age=b-when
    if(age<0||age>1.7)continue
    c.save();c.globalAlpha=1-age/1.7
    c.strokeStyle=when?light:gold;c.lineWidth=2
    c.beginPath();c.arc(tower,horizon-38,5+age*66,0,Math.PI*2);c.stroke()
    c.restore()
   }
   for(let i=0;i<5;i++){
    let x=W-((t*.014+i*17+W*.23)%(W+24)),y=horizon-44+sin(i*3+t*.002)*6+i*3
    for(let j=-4;j<=4;j++)box(x+j,y-Math.abs(j)*sin(t*.008+i)*.6,1,1,ink)
   }
  }
  box(0,horizon,W,H-horizon+2,gradient(horizon,horizon+490,'#1e869f','#074768','#021124'))
  for(let i=0;i<130;i++){
   let y=i*29.7%90,x=(i*97.51+t*.008)%(W+25)-25
   box(x,horizon+y,5+i%21,1,'#adf9fc44')
   if(i%2===0)box(mid-21+24*sin(i*4+t*.001)-y*.09,horizon+y,4+i%18,1,i%4?'#ffc779aa':'#ff926488')
  }
  box(0,horizon,W,2,'#fff7c9')
  // Refração, cardumes e águas-vivas em planos com velocidades diferentes.
  let depth=620*smooth(b/9)
  c.globalAlpha=smooth((b-1)/2)
  for(let i=0;i<14;i++){
   let x=(W*i/12+15*sin(i+t*.001))
   for(let y=Math.max(0,horizon+1);y<H;y+=2)box(x-y*.43,y,5+i%13,2,'#9dffe411')
  }
  for(let i=0;i<24;i++){
   let x=W-((i*26+t*.046)%(W+40)),y=360+sin(i*58)*39+i*2-depth*.84+4*sin(t*.005+i)
   bevel(x,y,11,5,2,'#06243b');box(x+10,y,3,5,'#06243b');box(x+2,y+1,1,1,light)
  }
  for(let i=0;i<7;i++){
   let x=W*(.1+i*.14)+sin(i+t*.002)*5,y=625+sin(i*18)*76-depth
   let tint=i%2?'#fc94dc':'#79fff5'
   shine(x,y,33,tint+'72')
   for(let k=-2;k<=2;k++)for(let j=0;j<18+k*3;j++)box(x+k*3+sin(j*.46+t*.006)*1.8,y+j,1,1,tint+'88')
   bevel(x-8,y-7,17,10,4,tint);box(x-8,y,17,4,tint)
   box(x-4,y-5,6,2,'#fff9dc')
  }
  for(let i=0;i<148;i++){
   let x=(i*29.34+sin(t*.002+i)*3+5)%W,y=H-((t*.01+i*78.6+depth*(1+i%3*.44))%(H+10))
   if(i%6===0){
    box(x,y,3,1,'#cfffffcc');box(x-1,y+1,1,3,'#aaffff66');box(x+3,y+1,1,3,'#aaffff66');box(x,y+4,3,1,'#aaffff66')
   }else box(x,y,1,2,'#acfffe77')
  }
  c.globalAlpha=1
  if(b>5){
   // A câmera mantém a plataforma, as botas e o emissor no mesmo espaço.
   const q=smooth((b-5)/5),zoom=.76+.24*q
   c.save()
   c.translate(X,Y+Math.round(H*.74*(1-q)))
   c.scale(zoom,zoom)
   c.translate(-X,-Y)
   c.imageSmoothingEnabled=false
   c.globalAlpha=q
   c.drawImage(station,0,0)
   c.globalAlpha=smooth((b-9.2)/1.35)
   c.drawImage(back,0,0)
   if(b>7){
    const x=X+6*Z,y=Y-39*Z
    c.globalAlpha=smooth((b-7)/1.7)
    nilo(t)
    for(let i=8;i<12;i++){
     const age=b-i
     if(age<0||age>2)continue
     c.globalAlpha=(1-age/2)*.65
     c.strokeStyle=i%2?light:gold;c.lineWidth=2
     c.beginPath();c.arc(x,y,3+age*88,0,Math.PI*2);c.stroke()
    }
    c.globalAlpha=1
    shine(x,y,18+24*(1-b%1),'#ffc84f88')
   }
   c.restore()
   layer.style.opacity=1-smooth(b-11)
  }
 }
}
