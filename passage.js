// Corte lateral do andar. O fundo e as estruturas fixas ficam em uma camada própria.
let routeCache
function passageLayout(c,step,floor){
 const width=innerWidth,height=innerHeight
 const scale=Math.min(width/280,height/260,width/(width<height?304:540))
 const w=c.canvas.width=Math.round(width/scale),h=c.canvas.height=Math.round(height/scale)
 const layer=document.createElement('canvas');layer.width=w;layer.height=h
 p=layer.getContext('2d')
 const compact=w<380
 const upper=Math.round(h*(compact?.36:.405)),lower=Math.round(h*(compact?.728:.78))
 const left=Math.round(w*.076),right=w-left
 const path=[[left,lower]]
 for(let i=0;i<8;i++)path.push([Math.round(w*(.20+.2*(i<4?i:7-i))),i<4?lower:upper])
 path.push([left,upper])
 const colors=[
 ['#15586e','#47ffea','#063047'],['#285078','#6bc3f3','#122743'],['#0d665f','#acff9d','#073533'],
 ['#693649','#fca576','#371834'],['#272f68','#b59ffb','#171b39'],['#347a8c','#ffe9aa','#0e344a']
 ][floor]
 let seed=142+floor*99
 const rand=m=>Math.floor(((seed=seed*16807%2147483647)/2147483647)*m)
 let sky=p.createLinearGradient(0,0,0,h)
 sky.addColorStop(0,colors[0]);sky.addColorStop(.75,colors[2]);sky.addColorStop(1,ink)
 box(0,0,w,h,sky)
 shine(w*.59,-5,h*.81,colors[1]+'a0')
 for(let i=0;i<21;i++){
  let sx=rand(w*1.4),span=rand(w*.048)+3
  for(let y=0;y<h*.76;y++)box(sx-y*.54,y,span+y*.05,1,'rgba(185,255,245,'+(.07*(1-y/h/.76))+')')
 }
 for(let i=0;i<180;i++)box(rand(w),rand(h*.12),rand(34)+2,1,'#e0ffff18')
 for(let i=0;i<w/15;i++){
  let a=rand(w),y=rand(h*.55)+h*.18,b=13+rand(40)
  const col=i<w/27?'#041c3044':'#05233580'
  box(a,y,b,h,col);box(a-2,y+2,b+4,4,col);box(a+4,y-5,b-8,5,col)
  for(let j=0;j<4;j++)box(a+6+j*4,y-6-rand(20),2,18,col)
  if(i%2)wire(a,y,a-85,y-11,rand(36)+8,col)
  for(let j=0;j<4;j++)box(a+5,y+12+j*6,b*.56,2,rand(4)?'#74e2db28':'#fbd48265')
 }
 // Canal de força e contrapesos do elevador
 for(let shaft of [left,right]){
  box(shaft-12,0,24,h,'#081e2c');box(shaft-8,0,16,h,'#123448')
  for(let i=0;i<h;i+=9)box(shaft-10,i,20,2,'#071521')
  for(let d of [-1,1]){
   const a=shaft+d*12
   box(a-3,0,6,h,ink);box(a-2,0,3,h,'#285065');box(a-2,0,1,h,'#52788a')
   for(let y=0;y<h;y+=38){box(a-4,y,9,6,ink);box(a-3,y+1,7,1,'#43647a');box(a,y+3,2,2,'#7193a4')}
  }
 }
 for(let i=0;i<6;i++){
  let a=rand(w),b=a+rand(w*.38)+52
  wire(a,-5,b,-4,12+rand(Math.max(11,upper-83)),ink,rand(2)+1)
 }
 for(let a of [0,w-10]){
  box(a,0,10,h,ink);box(a+2,0,4,h,'#173347')
  for(let y=4;y<h;y+=36){box(a-2,y,14,9,ink);box(a,y,10,2,'#254557')}
 }
 for(let x=0;x<w;x+=63){box(x,0,64,5,ink);box(x,4,44,4,ink);box(x+2,7,36,1,'#41616e')}
 for(let y of [upper,lower]){
  for(let x=left+14;x<right-19;x+=21){
   box(x,y-17,2,17,ink);box(x,y-17,1,17,'#4a7182')
   box(x,y-17,21,2,ink);box(x,y-17,21,1,'#4d7a83');box(x,y-9,21,1,ink)
  }
  for(let i=0;i<4;i++){
   let x=path[i+1][0],d=path[2][0]-path[1][0]
   wire(x-14,y+7,x+.6*d,y+7,18,ink,2)
   wire(x-10,y+8,x+.66*d,y+8,11,'#081923',2)
   wire(x-10,y+8,x+.66*d,y+8,10,'#405262')
   wire(x-16,y+5,x-4,y+21,0,ink,4);wire(x+16,y+5,x+4,y+21,0,ink,4)
   const a=x+d*.47
   if(i!==3){box(a-5,y-12,10,12,ink);box(a-4,y-11,8,8,'#22485a');box(a-3,y-10,5,1,'#74a4ad')}
  }
  box(0,y,w,12,ink);box(0,y,w,2,'#7499a1');box(0,y+2,w,5,'#23485d')
  for(let x=0;x<w;x+=14){box(x,y,1,7,ink);box(x+4,y+3,2,2,'#67909a');box(x+2,y+9,10,1,'#22485a')}
 }
 for(let x=0;x<w;x+=12){
  let a=rand(44)+13
  for(let j=0;j<a;j++)box(x+Math.sin(j/8+x)*4,h-j,3,1,ink)
 }
 const top=p.createLinearGradient(0,0,0,h*.24)
 top.addColorStop(0,'#021120cf');top.addColorStop(1,'#02112000');box(0,0,w,h*.24,top)
 const bottom=p.createLinearGradient(0,lower+15,0,h)
 bottom.addColorStop(0,'#04111d00');bottom.addColorStop(.85,'#04111dfc')
 box(0,lower+15,w,h,bottom)
 return {w,h,width,height,layer,path,upper,lower,right,left,floor,step,compact}
}
function mapGate(x,y,id,status,t,compact){
 p.save();p.translate(x,y)
 const open=status==='done',next=status==='next',shineColor=next?'#ffbd50':open?'#66ebd6':'#537489'
 if(next)shine(0,-15,30,'#ffb8484a')
 bevel(-18,-43,36,45,6,ink);bevel(-16,-41,32,40,5,next?'#c06c2d':'#41657b')
 bevel(-14,-39,28,40,4,'#173546');bevel(-12,-34,24,34,3,ink)
 if(open){
  box(-10,-30,20,30,'#13616b');box(-8,-28,16,28,'#209798');box(-6,-26,12,26,'#5ae4d5')
  box(-5,-24,10,24,'#2ebbb2');shine(0,-8,18,'#3ffee860')
  wire(-5,-14,-2,-11,0,ink,2);wire(-2,-11,4,-18,0,ink,2)
 }else{
  for(let d of [-1,1]){
   let a=d===1?1:-10
   box(a,-30,9,30,next?'#805038':'#294253')
   box(a+1,-29,7,28,next?'#ac6233':'#314c5e')
   for(let j=0;j<3;j++)box(a+1,-27+j*2,7,1,ink)
   for(let j=0;j<2;j++)wire(a+4+j*4,-6,a+j*4,-2,0,next?gold:'#7e9493',2)
  }
  disc(0,-14,7,ink);disc(0,-14,6,next?gold:'#73909c');disc(0,-14,5,'#112333')
  if(next){
    for(let i=-1;i<=1;i++){let a=Math.round(1+Math.abs(Math.sin(t/200+i))*3);box(2*i,-14-a,1,2*a,gold)}
  }else{bevel(-2,-17,5,5,1,'#a2bec1');box(-1,-16,3,3,ink);box(-3,-14,7,3,'#a2bec1')}
 }
 for(let d of [-1,1]){
  box(14*d-1,-26,2,18,ink);for(let i=0;i<4;i++)box(14*d-1,-25+i*4,2,2,shineColor)
 }
 box(-7,-43,14,2,shineColor)
 if(next)shine(0,-43,10,'#ffca5577')
 box(-8,-40,16,8,ink)
 // Número da porta
 const digits=['7555557','2622227','7117447','7117117','5557111','7447117','7447557','7111222','7557557','7557117']
 let str=String(id).padStart(2,'0').slice(-2)
 for(let i=0;i<2;i++)for(let j=0;j<7;j++)for(let k=0;k<3;k++)if(+digits[str[i]][j]&(4>>k))box(-7+i*8+k*2,-40+j,2,1,next?'#ffdb85':open?light:'#c3dbe0')
 p.restore()
}
function liftProgress(t,start,duration){
 const u=clamp((t-start)/duration)
 return u*u*(3-2*u)
}
// A posição e o tamanho da escotilha ligam a sala ao mapa sem um corte.
function routeCamera(c,map,roomView,origin,step,u,short){
 const {w,h,path}=routeCache
 if(c.canvas.width!==w||c.canvas.height!==h){c.canvas.width=w;c.canvas.height=h}
 const [ax,ay]=path[step],[bx,by]=path[step+1]
 const zoom=short?1.86:1
 const left=Math.max(w*(1-zoom),Math.min(0,w/2-(ax+bx)*zoom/2))
 const top=Math.max(h*(1-zoom),Math.min(0,h/2-(ay-16)*zoom))
 const startZoom=Math.max(zoom+1.4,w*origin.x/ax,w*(1-origin.x)/(w-ax),h*(1-origin.y)/(h-ay+18))
 const retreat=(1-u)**2
 const z=zoom+(startZoom-zoom)*retreat
 const x=left+(origin.x*w-ax*startZoom-left)*retreat
 const y=top+(origin.y*h-(ay-18)*startZoom-top)*retreat
 c.imageSmoothingEnabled=false
 c.clearRect(0,0,w,h)
 if(u<1){
  const cx=x+ax*z,cy=y+(ay-18)*z
  const rw=w*(1-.46*u),rh=h*(1-.46*u)
  c.save()
  c.translate(cx,cy)
  c.scale(rw,rh)
  c.drawImage(roomView,-origin.x,-origin.y,1,1)
  // A borda da sala se dissolve primeiro, mantendo a luz da porta no centro.
  c.globalCompositeOperation='destination-in'
  const radius=1.7*(1-u)**3+.10
  const iris=c.createRadialGradient(0,0,0,0,0,radius)
  iris.addColorStop(0,'white');iris.addColorStop(.65,'white');iris.addColorStop(1,'transparent')
  c.globalAlpha=1-liftProgress(u,.43,.5)
  c.fillStyle=iris;c.fillRect(-1,-1,2,2)
  c.restore()
 }
 c.globalCompositeOperation='destination-over'
 c.drawImage(map,x,y,w*z,h*z)
 c.fillStyle=ink;c.fillRect(0,0,w,h)
 c.globalCompositeOperation='source-over'
 const side=step<4?-1:1
 const offset=side*Math.round(Math.min(38,w*.10))
 return {canvas:c.canvas,x:(left+bx*zoom)/w,y:(top+(by-21)*zoom)/h,short,zoom,offset}
}
function approachGate({canvas,x,y,short,zoom,offset}){
 // Reserve espaço para Nilo no lado de chegada, sem depender do tamanho do título.
 const halfWidth=Math.abs(offset)*.76+27
 const scale=Math.min(canvas.height*.66/45,canvas.width/(2*halfWidth))/zoom
 const focus=x+offset*.24*zoom/canvas.width
 canvas.removeAttribute('id')
 canvas.className='gateZoom'
 canvas.style.setProperty('--pan-x',(.5-focus*scale)*100+'%')
 canvas.style.setProperty('--pan-y',(.5-y*scale)*100+'%')
 canvas.style.setProperty('--mag',scale)
 main.append(canvas)
 canvas.onanimationend=canvas.onanimationcancel=()=>canvas.remove()
}
function travel(c,t,step,floor){
 const old=[p,X,Y,Z,walk,scene,endingScene]
 try{
 if(!routeCache||routeCache.layer===c.canvas||routeCache.canvas!==c.canvas||routeCache.width!==innerWidth||routeCache.height!==innerHeight){
  routeCache=passageLayout(c,step,floor);routeCache.canvas=c.canvas
 }
 const {w,h,layer,path,upper,lower,right,left,compact}=routeCache
 p=c;p.drawImage(layer,0,0)
 for(let i=0;i<82;i++){
   const a=(i*i*79+i*37)%w,b=h-(i*53+t*.011*(1+i%3))%h
   if(a<left+20||a>right-21||Math.abs(b-upper)<25||Math.abs(b-lower)<24)continue
   box(a,b,1,1,'#a5fff2a8')
   if(i%6===0){box(a+1,b-1,1,1,'#a5fff2a0');box(a+2,b,1,1,'#a5fff2a0')}
 }
 const f=clamp((t-180)/1550),q=f*f*(3-2*f)
 for(let i=1;i<=8;i++){
  const [x,y]=path[i]
  mapGate(x,y,index-step+1+i,i<=step?'done':i===step+1?'next':'locked',t,compact)
 }
 // Marcadores luminosos no piso
 for(let i=1;i<=9;i++){
  let [x,y]=path[i-1],[u,v]=path[i]
  if(i===5)continue
  let length=Math.abs(u-x)
  for(let j=0;j<length;j+=7){
    const a=x+Math.sign(u-x)*j
    box(a-1,y+3,4,2,i<=step||i===step+1&&j/length<q?light:'#112233')
  }
 }
 let [ax,ay]=path[step],[bx,by]=path[step+1]
 let dx=step<4?1:-1
 bx-=step===8?0:Math.round(dx*Math.min(38,w*.10))
 let x=ax+q*(bx-ax),y=ay
 if(step===4){
   x=q<.29?ax+(right-ax)*q/.29:q>.71?right+(bx-right)*(q-.71)/.29:right
   y=lower+(upper-lower)*clamp((q-.29)/.42)
 }
 // Após a oitava porta, embarque, pare e suba até sair pelo topo.
 const boarding=liftProgress(t,180,940)
 const ascent=liftProgress(t,1320,1660)
 if(step===8){
  x=ax+(left-ax)*boarding
  y=Math.round(upper-(upper+12)*ascent)
 }
 for(let a of [left,right]){
   const liftY= a===right&&step===4||a===left&&step===8?y:a===left?upper:lower
   box(a-15,liftY,30,6,ink);box(a-15,liftY,30,2,gold)
   for(let j=0;j<4;j++)box(a-13+j*7,liftY+3,4,2,'#b46b32')
   for(let j=0;j<3;j++){let v=liftY-44-j*10;wire(a-4,v,a,v-4,0,j===Math.floor(t/240)%3?light:'#437482',2);wire(a,v-4,a+4,v,0,j===Math.floor(t/240)%3?light:'#437482',2)}
 }
 X=Math.round(x);Y=Math.round(y);Z=1;walk=step===8?(boarding>0&&boarding<1?(ax-x)*.22:0):q>0&&q<1&&!(step===4&&q>.29&&q<.71)?x*.19:0
 scene=(step===4?q<.5:dx>0)?'play':'title';endingScene=false
 if(q<.3)shine(X,Y-14,19,'#8dfff276')
 nilo(t)
 if(index===43&&!endless){
  // Tinta sai da porta e alcança Nilo no elevador.
  const jump=liftProgress(t,220,920)
  const u=Math.round(ax+(X-3-ax)*jump)
  const v=Math.round(lower-10+(Y-38-lower+10)*jump-27*Math.sin(Math.PI*jump))
  p.save();p.translate(u,v);octopus()
  if(jump>.7){wire(-4,1,-10,6,0,'#b9dbe4');bevel(-12,5,4,4,1,'#fffbdd')}
  p.restore()
 }else if(index>43&&!endless)tinta(t)
 if(step===8&&ascent>0)shine(left,Y+5,19,'#ffb94655')
 }finally{[p,X,Y,Z,walk,scene,endingScene]=old}
}
