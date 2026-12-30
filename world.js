// Câmera lateral. Unidades em pixels do mundo, tempo em ms.
let floorY,doorX,arrived=0,departed=0,walk=0,pulse=-1
const clamp=x=>Math.max(0,Math.min(1,x))
let speechAnchor
function room(){
 const stage=$('.stage')
 if(!stage)return
 speechAnchor=stage.querySelector(".status")
 paginate()
 // Preserve o tempo da transição de entrada ao recalcular a escala.
 for(const prop of ['width','min-height','transform-origin','transform'])main.style.removeProperty(prop)
 const scale=Math.min(1,innerHeight/main.offsetHeight)
 if(scale<1){
   main.style.width=(100/scale)+"%"
   main.style.minHeight=(innerHeight/scale)+"px"
   main.style.transformOrigin="top left"
   main.style.transform="scale("+scale+")"
 }
 sea.style.height="100dvh"
 const ratio=stage.clientWidth/stage.clientHeight
 H=back.height=Math.round(Math.max(156,Math.min(248,570/ratio)))
 sea.height=Math.round(H*main.clientHeight/stage.clientHeight)
 W=sea.width=back.width=Math.round(H*ratio)
 p=back.getContext('2d')
 floorY=Y=H-22;Z=1;X=W*.4;doorX=Math.round(W*.77)
 let seed=60+index*103,rand=n=>Math.floor((seed=seed*16807%2147483647)*n/2147483647)
 let shades=[['#11607b','#39dace','#092b40'],['#285180','#83c2fb','#15233d'],['#117068','#b6f67d','#062e35'],['#83494e','#ffb465','#381f39'],['#383f85','#b194ff','#181f42'],['#418ead','#fff2a2','#153950']][sector]
 let grad=p.createLinearGradient(0,0,0,H)
 grad.addColorStop(0,shades[0]);grad.addColorStop(1,shades[2]);box(0,0,W,H,grad)
 shine(W*.57,12,H,shades[1]+'ad')
 for(let i=0;i<24;i++){
 let a=rand(W),b=rand(40)
 for(let j=0;j<H;j++)box(a-j*.48,j,b+j*.14,1,'rgba(189,255,239,'+(.065*(1-j/H))+')')
 }
 for(let i=0;i<165;i++)box(rand(W),rand(18),rand(46),1,'#ddffff20')
 for(let i=0;i<W/15;i++){
 let x=rand(W),y=rand(62)+Y*.34,w=rand(35)+16,c=i<W/30?'#08264155':'#08233880'
 box(x,y,w,H,c);box(x+3,y-4,w-6,4,c);box(x-2,y+5,w+4,3,c)
 for(let j=0;j<4;j++){box(x+4+j*4,y-rand(15)-4,2,16,c);box(x+5,y+13+j*7,w*.55,2,rand(3)?'#9ef4ff2e':'#ffed9466')}
 if(i%2===0)wire(x,y,x-90,y-21,rand(25)+13,c)
 }
 // A estação muda de equipamento e arquitetura a cada setor
 p.save()
 const compactDock=sector===5&&W<370
 p.translate(W*(compactDock?.55:.56),Y-(compactDock?58:68))
 if(compactDock){const s=Math.max(.49,(W*.22-36)/47);p.scale(s,s)}
 let oldX=X,oldW=W;X=56;W=330
 if(sector!==5){p.globalAlpha=.8;if(sector===1){for(let j=-1;j<3;j++){let a=j*18;box(a,-H,16,H,ink);box(a+2,-H,11,H,'#af5936');box(a+4,-H,3,H,'#fbbb74')}}landmark();if(!endless)stationProgress()}
 else{disc(0,10,47,ink);disc(0,10,44,'#527487');disc(0,10,39,ink);disc(0,10,36,index<46?'#0f526e':'#36859b')
 shine(0,3,35,index<46?'#29b6b970':'#fff4b89c')
 if(index>=46){for(let j=0;j<36;j++)box(6-j*.6,-19+j,index===46?3:8,1,'#fff8b1c0')}
 if(index<44){
   p.save();p.translate(3,14);p.scale(2,2);octopus();p.restore()
   if(index===43){box(-13,6,1,12,'#e5f3da');bevel(-15,3,5,5,2,'#fff4dc')}
 }
 wire(-28,5,-9,-16,0,'#a0fcff50',3);wire(-29,13,-20,3,0,'#a0fcff60',2)
 for(let a=0;a<16;a++)box(Math.cos(a*.393)*42-1,9+Math.sin(a*.393)*42,2,2,ink)
 for(let a=0;a<9;a++)box(-26+a*6,25,5,8-a%3,'#61d5dc44')}
 X=oldX;W=oldW;p.restore()
 for(let i=0;i<27;i++){
 let a=rand(W),h=rand(sector===2?82:36)+8
 for(let j=0;j<h;j++){
 let x=a+Math.sin(j*.14+a)*5
 box(x,Y-j,3,1,sector===2?'#113f3a':'#0a2939')
 if(j%10===0)bevel(x-3,Y-j,5,7,2,sector===2?'#237054':'#0a2939')
 }
 }
 // Teto, vigas, cabos de força e colunas do corredor
 for(let x of [0,W*.195,W*.89]){
 box(x,0,14,H,ink);box(x+3,0,7,H,steel);box(x+10,0,1,H,'#407387')
 for(let j=6;j<H;j+=46){box(x-2,j,18,9,ink);box(x-2,j,18,1,'#497284');box(x+3,j+4,2,2,'#456170')}
 }
 for(let i=0;i<7;i++){
 let x=rand(W),end=x+rand(W/3)+45
 wire(x,-7,end,-9,rand(29)+11,ink,rand(3)+1)
 }
 box(0,0,W,6,ink);box(0,6,W,1,steel)
 for(let x=0;x<W;x+=65){box(x,6,41,5,ink);box(x+4,10,31,1,'#294d5a')}
 for(let i=0;i<3;i++){
 let x=W*(.16+i*.33)
 box(x,0,2,19,ink);bevel(x-6,17,14,6,2,ink);box(x-4,22,10,2,shades[1]);shine(x,23,23,shades[1]+'70')
 }
 // Estruturas laterais características de cada setor
 if(sector===1){
 for(let a of [W*.09,W*.83]){
   box(a,0,15,Y*.38,ink);box(a+2,0,10,Y*.37,'#935237');box(a+4,0,3,Y*.35,'#da8541')
   bevel(a-4,Y*.35-7,21,19,5,ink);bevel(a-2,Y*.35-5,17,15,4,'#8c4b36')
   box(a+7,Y*.35-4,38,14,ink);box(a+7,Y*.35-2,38,9,'#b26538');box(a+7,Y*.35-1,38,2,'#ffb059')
 }
 }else if(sector===2){
 for(let i=0;i<28;i++){
  let a=rand(W),length=rand(39)+11
  for(let j=0;j<length;j++){
   let b=a+4*Math.sin(j*.16+i)
   box(b,j,2,1,'#052e30')
   if(j%9===0)bevel(b+(j%2?-4:1),j-2,5,9,2,'#175543')
  }
 }
 }else if(sector===3){
 for(let a of [W*.14,W*.93])for(let j=4;j<Y;j+=7){bevel(a,j,6,9,2,ink);box(a+2,j+2,2,4,'#855248')}
 }else if(sector===4){
 for(let a of [W*.11,W*.84]){
  for(let d of [-1,1])wire(a,Y,a+15*d,24,0,steel,3)
  for(let j=0;j<5;j++)box(a-15+j*2,25+j*10,32-j*4,2,ink)
  box(a-2,18,5,6,'#ff7052');shine(a,20,12,'#ff666699')
 }
 }
 let fog=p.createLinearGradient(0,0,W*.52,0);fog.addColorStop(0,'#04101fc9');fog.addColorStop(1,'#04101f00');box(0,0,W,H,fog)
 p=ctx;drawRoom(performance.now())
}
let gateAtError=0
function gateOpening(t){
 if(won)return reduced.matches||!departed?1:.59+.41*liftProgress(t,departed,210)
 if(mode==='celebrate')return .59
 if(mode!=='guess')return 0
 if(failedAt!==-Infinity)return reduced.matches?0:gateAtError*(1-liftProgress(t,failedAt,160))
 // Reserve o último movimento para o ataque dos metais, depois do bis.
 const stepMs=60000/(level.bpm*level.div*(active[1]?.7:1))
 const step=Number.isFinite(niloBeat)?niloStep+clamp((t-niloBeat)/stepMs):0
 return .09+.50*clamp(step/n)
}
function gate(x,y,t,opening){
 p.save();p.translate(Math.round(x),y)
 const error=mode==='guess'&&failedAt!==-Infinity||t-failedAt<660
 let lamp=error?'#ff583a':opening>0?light:mode&&pulse>=0&&pulse%level.div===0?'#ffe290':'#ff9450'
 if(!reduced.matches&&t-failedAt<320)p.translate(Math.round(Math.sin((t-failedAt)/24)*2),0)
 bevel(-35,-81,70,91,11,ink);bevel(-32,-78,64,85,10,'#43657a');bevel(-30,-76,60,82,9,'#1b394c')
 bevel(-24,-66,48,75,7,ink)
 box(-21,-59,42,60,'#0b2131')
 for(let i=0;i<5;i++)box(-20+i*3,-57+i*4,40-i*6,60,'#58ffe527')
 for(let a of [-1,1]){
 box(a*28-2,-53,4,46,ink)
 for(let i=0;i<8;i++)box(a*28-1,-49+i*5,2,3,i<=index%8?lamp:'#395266')
 }
 p.save();p.beginPath();p.rect(-22,-63,44,63);p.clip()
 for(let a of [-1,1]){
 let dx=a*Math.round(opening*22);p.save();p.translate(dx,0);p.scale(a,1)
 box(0,-63,22,66,'#385569');box(2,-62,18,64,'#254256');box(2,-61,1,60,'#688190')
 box(0,-61,1,62,ink);box(5,-54,12,11,ink)
 for(let j=0;j<3;j++)box(6,-53+j*3,10,2,'#496779')
 for(let i=0;i<4;i++)wire(i*7,-10,i*7-6,-3,0,'#eeac49',3)
 p.restore()
 }
 if(!opening){
 disc(0,-29,12,ink);disc(0,-29,10,'#668799');disc(0,-29,8,'#14293c')
 for(let i=-2;i<=2;i++){let h=2+(mode&&pulse>=0?((i+4+pulse)%4):0);box(i*3-1,-29-h,2,2*h,lamp)}
 }
 p.restore()
 box(-14,-76,28,10,ink);const digits=['7555557','2622227','7117447','7117117','5557111','7447117','7447557','7111222','7557557','7557117']
 for(let [i,d] of [...num(index+1)].entries())for(let j=0;j<7;j++){
  let bits=+digits[d][j]
  for(let k=0;k<3;k++)if(bits&(4>>k))box(-7+i*8+k*2,-75+j,2,1,lamp)
 }
 box(-8,-82,16,2,lamp);shine(0,-81,16,lamp+'78')
 if(opening>0){p.globalAlpha=opening;shine(0,-25,52,'#6fffff9e')}
 p.restore()
}
// A câmera segue o impulso com atraso. As botas só saem do chão após a flexão.
function niloTravel(progress,distance){
 const q=clamp((progress-.09)/.8)
 const travel=q*q*(3-2*q)
 const speed=4*q*(1-q)
 const thrust=clamp((distance-66)/55)
 const rise=Math.sin(Math.PI*q)
 const lift=Math.round(thrust*rise*(10+3*Math.sin(2*Math.PI*q)))
 const crouch=progress<.09?Math.sin(Math.PI*progress/.09):progress>.89?Math.sin(Math.PI*(progress-.89)/.11):0
 const lean=Math.round(speed*(4-6*q))
 const bob=Math.round(2*crouch)
 const camera=progress*progress*(3-2*progress)
 return {travel,camera,lift,lean,bob,speed,thrust}
}
let spotlightAt=0
function stageLight(t,x){
 const encore=mode==='celebrate'
 const age=Math.max(0,t-spotlightAt)
 const drop=encore?1:clamp(age/260)
 const release=encore?clamp(age/850):0
 const radius=47+W*.75*release**2
 const foot=Y*(1-(1-drop)**3)
 p.save()
 p.globalAlpha=(1-release)*clamp(age/100+(encore?1:0))
 box(-W,0,3*W,H,'#02071ec2')
 const light=p.createLinearGradient(x,0,x,Y)
 light.addColorStop(0,'#fffbe798')
 light.addColorStop(.68,'#ffde913f')
 light.addColorStop(1,'#ffce6629')
 p.beginPath()
 p.moveTo(x-radius*.28,0);p.lineTo(x+radius*.28,0)
 p.lineTo(x+radius,foot);p.lineTo(x-radius,foot)
 p.closePath();p.fillStyle=light;p.fill()
 p.beginPath();p.ellipse(x,foot,radius,7,0,0,Math.PI*2)
 p.fillStyle='#ffe2a975';p.fill()
 shine(x,foot-24,58,'#ffda793d')
 for(let i=0;i<24;i++){
  const y=(i*37+t*.014)%Y
  if(y<foot)box(x+Math.sin(i*29+t*.0008)*radius*(.2+.65*y/Y),y,1,1,'#fff6c484')
 }
 p.restore()
}

let encoreStarted=0,exitFocus=0,gateOrigin=null
function encoreFocus(t){
 return !reduced.matches&&main.classList.contains('encore')?liftProgress(t,encoreStarted,760):0
}
// O recorte usa o quadro inteiro, incluindo o espaço liberado pela mesa.
function roomCamera(t,x,pan,out){
 const height=sea.height
 const follow=departed&&!reduced.matches?liftProgress(out,0,1490):0
 const focus=departed?exitFocus:encoreFocus(t)
 const close=Math.max(1,Math.min(height/148,W/126))
 const wide=Math.max(1,Math.min(height/200,W/150,1.9))
 const zoom=1+(close-1)*focus*(1-follow)+(wide-1)*follow
 const w=W/zoom,h=height/zoom
 const aimY=Y-25-11*follow
 const weight=focus+(1-focus)*follow
 // Dê espaço à frente do Nilo enquanto a porta entra no quadro.
 const lead=.72*follow*(1-follow)
 const left=Math.min(W-w,Math.max(0,x-pan-w*((x-pan)/W*(1-weight)+(.5-lead)*weight)))
 const top=Math.min(height-h,Math.max(0,aimY-h*(aimY/height*(1-weight)+(.56-.06*follow)*weight)))
 if(departed)gateOrigin={x:(doorX-pan-left)/w,y:(Y-36-top)/h}
 return {left,top,w,h}
}
function drawRoom(t){
 if(pausedAt)t=pausedAt
 const out=departed?Math.max(0,(reelHiddenAt??t)-departed)*1490/exitDuration:0
 const enter=reduced.matches?1:clamp((t-arrived)/1050),cross=reduced.matches?0:clamp((out-290)/1200)
 const open=gateOpening(t)
 const entering=enter<1
 const distance=entering?W*.26:doorX-W*.4
 const motion=niloTravel(entering?enter:cross,distance)
 const {travel,camera,lift,lean,bob,speed,thrust}=motion
 const pan=Math.round((entering?(camera-1)*.085:camera*.11)*W)
 const x=Math.round(W*(entering?.14:.4)+travel*distance)
 const view=roomCamera(t,x,pan,out)
 if(speechAnchor){
  const head=Y-lift-(sector===5&&index>=44?51:43)-(mode==='celebrate'?10:0)
  const speaker=(x-pan-view.left)/view.w
  const portrait=innerWidth<700&&innerWidth<innerHeight
  const center=portrait?Math.max(.33,Math.min(.67,speaker-.06)):Math.max(.36,Math.min(.64,speaker))
  speechAnchor.style.setProperty('--speaker',100*speaker+'%')
  speechAnchor.style.setProperty('--offset',Math.round((speaker-center)*main.clientWidth)+'px')
  speechAnchor.style.bottom='calc('+100*(1-(head-view.top)*sea.height/view.h/H)+'% + 18px)'
 }
 walk=speed>0&&thrust<.5?travel*distance*Math.PI/13:0
 box(0,0,W,sea.height,ink)
 p.save()
 if(!reduced.matches&&mode==='guess'&&failedAt===-Infinity){
  const hit=Math.max(...niloHits)
  const age=Math.max(0,t-hit)
  if(age<160){
   const force=(hit===niloHits[0]?2:1.35)*(1-age/160)
   p.translate(Math.round(force*Math.sin(age/13)),Math.round(force*Math.cos(age/10)))
  }
 }
 p.drawImage(back,Math.round(-pan*.18),0)
 // Canal de manutenção sob a passarela
 if(out||main.classList.contains('encore')||main.classList.contains('intro')||t-arrived<700||main.clientWidth>1180){
 p.save();p.translate(-pan,H)
 for(let j=-W;j<W*2;j+=74){
 box(j,0,67,sea.height,'#081a28')
 box(j,0,6,sea.height,'#1a3545')
 wire(j,0,j+63,72,0,'#163041',6);wire(j+63,0,j,72,0,'#163041',6)
 }
 for(let yy of [21,36,84,110,160,185]){
 box(-W,yy,W*3,15,ink);box(-W,yy+1,W*3,9,'#142e43');box(-W,yy+2,W*3,2,'#214354')
 for(let j=-W;j<W*2;j+=85){box(j+yy,yy-1,8,15,ink);box(j+yy+2,yy,4,12,'#365063')}
 }
 for(let j=-65;j<W+90;j+=110){
 wire(j,0,j+126,0,58,ink,5);wire(j,0,j+132,0,48,ink,2)
 box(j,0,16,sea.height,ink);box(j+2,0,9,sea.height,steel);box(j+2,0,2,sea.height,'#26465a')
 box(j,9,16,12,ink);box(j+4,12,8,3,gold);shine(j+8,13,16,'#ffac3e56')
 }
 let fog=p.createLinearGradient(0,0,0,sea.height-H);fog.addColorStop(0,'#04121a22');fog.addColorStop(1,'#020b17ed');box(-W,0,W*3,sea.height,fog)
 for(let j=0;j<3;j++)wire(doorX+18+j*4,0,doorX-138,25+j*12,52+j*7,ink,5)
 wire(doorX+17,0,doorX-138,24,52,'#78492f',2)
 p.restore()
 }
 for(let i=0;i<70;i++){
 let xx=(i*73+Math.sin(t*.001+i)*5+W-pan*.4)%W,yy=H-(i*17+t*.008*(1+i%3))%H
 box(xx,yy,1,1,'#b4ffef90')
 if(i%5===0){box(xx+1,yy-1,1,1,'#e0fff97a');box(xx+2,yy,1,1,'#e0fff97a')}
 }
 for(let i=0;i<8;i++){
 let a=W-((t*.013+i*17)% (W+30)),b=Y*.38+Math.sin(t/1100+i*1.7)*11
 if(a<W*.23||a>W*.84||Math.abs(a-W*.56)<54&&b>Y-112)continue
 bevel(a,b,7,4,2,'#12384b');box(a+6,b,2,4,'#12384b');box(a+1,b+1,1,1,'#75afa9')
 }
 p.save();p.translate(-pan,0)
 for(let a=-104;a<W+160;a+=25){
  box(a,Y-19,3,20,ink);box(a,Y-19,1,20,'#4a7381')
  box(a,Y-18,25,2,ink);box(a,Y-19,25,1,'#527984');box(a,Y-10,25,1,ink)
 }
 for(let a of [W*.09,W*.13,W*.92]){
 let y=Y-26
 bevel(a-11,y,22,Y-y,2,ink);box(a-9,y+2,18,Y-y-4,steel)
 for(let j=0;j<3;j++)box(a-6,y+5+j*4,12,2,ink)
 box(a-6,y+18,5,2,gold)
 }
 gate(doorX,Y,t,open)
 box(-W,Y,W*3,H-Y,ink);box(-W,Y,W*3,2,'#71a4a8');box(-W,Y+2,W*3,4,'#284858')
 for(let j=-120;j<W+150;j+=20){
 box(j,Y,2,5,ink);box(j+5,Y+3,2,2,'#86a5ad');box(j+1,Y+8,15,5,steel)
 if(j>=W*.4&&j<doorX){let c=out||pulse>=0&&pulse%level.div===0?light:'#ce944c';box(j+3,Y+9,10,2,c);shine(j+8,Y+10,8,c+'62')}
 }
 // Terminal ligado aos pads
 const performing=mode==='guess'||mode==='celebrate'
 if(performing&&!reduced.matches)stageLight(t,x)
 if(!performing){
 let a=Math.floor(W*.49)
 box(a-5,Y-21,10,21,ink);bevel(a-12,Y-30,24,17,2,ink);box(a-10,Y-28,20,11,'#164655')
 for(let i=0;i<8;i++){let h=!mode&&grid?.some(r=>r[i])?4:1;box(a-8+i*2,Y-18-h,1,h,light)}
 wire(a+2,Y-13,a+20,Y,5,ink,2)
 }
 X=x;Z=1
 if(cross<1){
 p.save();p.globalAlpha=1-clamp((cross-.84)/.16)
 if(lift){
  box(X-9,Y-1,18,2,'#05192788')
  p.translate(0,-lift)
  for(let dx of [-5,6]){
   const h=Math.max(1,lift+Math.round(Math.sin(t*.05+dx)*2))
   for(let i=0;i<h;i++)box(X+dx-2-Math.round(lean*i/h),Y+i,4-i*2/h,1,i<3?'#ecfffb':light)
   shine(X+dx,Y,10,'#43ffef99')
   for(let j=0;j<3;j++){
    const f=(t/300+j/3+dx+6)%1
    box(X+dx-25*speed*f,Y+f*(lift-5),2,2,'#82ebff88')
   }
  }
 }
 if(performing)performNilo(t)
 else{
  nilo(t,null,motion)
  if(sector===5&&index>=44){p.translate(lean,bob);tinta(t)}
 }
 p.restore()
 }
 p.restore()
 for(let i=0;i<2;i++){
 let a=i===0?-pan*1.45:W-16-pan*1.45
 box(a,0,19,H,ink);box(a+5,0,5,H,'#102637');box(a+16,0,2,H,'#294151')
 for(let y=9;y<H;y+=52){box(a-2,y,23,7,ink);box(a,y+1,20,1,'#2d5366')}
 }
 p.restore()
 if(view.w<W){
  p.save()
  p.imageSmoothingEnabled=false
  p.drawImage(sea,view.left,view.top,view.w,view.h,0,0,W,sea.height)
  p.restore()
 }
}
let exitDuration=900
function traverse(){
 $('#skipEncore')?.remove()
 exitFocus=encoreFocus(performance.now())
 const short=!earnings&&index%4!==3
 exitDuration=reduced.matches?420:short?600:900
 scrollTo({top:0,behavior:'instant'})
 main.classList.add('leaving')
 $('.deck').inert=true
 $('.bank').innerHTML=wallet()+(earnings?'<strong role="status">+'+earnings+' ♪</strong>':'')
 main.insertAdjacentHTML('beforeend',btn('skip','Pular','','','Pular passagem'))
 sceneStarted=departed=performance.now()
 sceneNext=skipped=>{
  drawRoom(departed+exitDuration)
  departed=0
  if(skipped)return reachDoor()
  afterDoor(short)
 }
 function advance(t){
  if(!document.hidden&&t-sceneStarted>=exitDuration)return finishReel()
  sceneFrame=requestAnimationFrame(advance)
 }
 sceneFrame=requestAnimationFrame(advance)
}



