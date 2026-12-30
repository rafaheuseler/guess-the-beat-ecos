// Cada membro tem seu próprio tempo de retorno, mesmo em acordes.
const niloHits=Array(5).fill(-Infinity)
const niloNext=Array(5).fill(Infinity)
let niloBeat=-Infinity
let niloStep=0
function resetNilo(){
 niloHits.fill(-Infinity)
 niloNext.fill(Infinity)
 niloBeat=-Infinity
 niloStep=0
 if(reduced.matches&&scene==='play')drawRoom(performance.now())
}
function strikeNilo(j){
 const now=performance.now()
 const step=60000/(level.bpm*level.div*(active[1]?.7:1))
 niloBeat=now
 niloStep=j
 grid.forEach((row,k)=>{
  if(+row[j])niloHits[k]=now
  else if(reduced.matches)niloHits[k]=-Infinity
  niloNext[k]=+row[j+1]?now+step:Infinity
 })
 if(reduced.matches)drawRoom(now)
}
// A dança segue o tempo inteiro, mesmo quando há quatro subdivisões ou uma pausa.
function encore(t,pose){
 pose.happy=true
 const bpm=level.bpm*(active[1]?.7:1)
 const beat=reduced.matches||!Number.isFinite(niloBeat)?0:niloStep/level.div+Math.max(0,t-niloBeat)*bpm/60000
 const rise=Math.sin(Math.PI*beat)**2
 pose.dx+=Math.round(2*Math.sin(Math.PI*beat))
 pose.dy-=Math.round(4*rise)
 pose.tap=Math.round(3*rise)
 p.save();p.translate(X,Y)
 // Faíscas e corações sobem dos dois lados, fora da área de leitura do balão.
 for(let side of [-1,1]){
  for(let i=0;i<5;i++){
   const q=(beat*.5+i*.2+(side>0?.13:0))%1
   const x=side*Math.round(18+i*6+4*Math.sin(q*6.28))
   const y=-Math.round(19+q*37)
   p.globalAlpha=Math.min(1,q*6,(1-q)*5)
   if(i===1){
    shine(x,y,8,'#ff729061')
    box(x-3,y-2,3,3,'#ff6684');box(x+1,y-2,3,3,'#ff6684')
    box(x-2,y,5,2,'#ff6684');box(x-1,y+2,3,1,'#ff6684');box(x,y+3,1,1,'#ff6684')
    box(x-2,y-1,1,1,'#fff4dd')
   }else{
    const r=1+Math.round(Math.sin(q*Math.PI))
    box(x-r,y,r*2+1,1,i%2?light:gold);box(x,y-r,1,r*2+1,i%2?light:gold)
    box(x,y,1,1,'#fff4dd')
   }
  }
 }
 p.restore()
}
function performNilo(t){
 const still=reduced.matches, round=Math.round
 // O gesto prepara a próxima nota. Só o pulso recebido do áudio acende o instrumento.
 const power=niloHits.map((hit,k)=>{
  if(still)return Number(isFinite(hit))
  const q=clamp((t-hit-35)/[185,130,96,172,150][k])
  return (1-q)**2*(1+2*q)
 })
 const [kick,snare,hat,tom,clap]=power.map((v,k)=>{
  if(still)return 0
  const windup=clamp(1-(niloNext[k]-t)/90)
  return v-.6*windup*(1-v)
 })
 const nod=still?0:Math.sin(Math.PI*clamp((t-niloBeat)/190))
 const pose={boot:round(5*kick),dx:round(2*snare+hat-3*tom),dy:round(2*kick+clap-2*hat+nod),look:round(tom-snare-hat)}
 const white='#fff7dc'
 function rod(x,y,u,v,w,c){
  const n=Math.max(1,Math.abs(u-x),Math.abs(v-y))
  for(let i=0;i<=n;i++)box(round(x+(u-x)*i/n),round(y+(v-y)*i/n),w,w,c)
 }
 function spark(k,x,y){
  if(!power[k])return
  shine(x,y,15,colors[k]+'92')
  if(still)return
  const h=round(7*(1-power[k]))
  for(let d of [-1,0,1]){
   let a=x+d*(4+h),b=y-4-h+2*Math.abs(d)
   rod(a,b,a+d,b-1,2,colors[k])
  }
 }
 function stand(x,y){
  box(x-2,y,4,-y,ink);box(x-1,y,1,-y,'#6c96a2')
  box(x-5,-2,10,2,ink);box(x-4,-2,8,1,steel)
 }
 function drum(k,x,y,h){
  bevel(x-9,y-1,18,h+2,2,ink)
  box(x-7,y+1,14,h-2,steel)
  for(let i=-6;i<=6;i+=4)box(x+i,y+2,1,h-3,colors[k])
  box(x-8,y+h-2,16,1,colors[k])
  box(x-8,y,16,2,power[k]>.25?white:colors[k])
  spark(k,x,y)
 }
 p.save();p.translate(X,Y)
 if(grid.length>=3){
  stand(40,-40)
  for(let i=0;i<2;i++){
   const y=i?-34:-38+round(hat*3)
   bevel(31,y-1,18,4,1,ink);box(32,y,16,1,power[2]>.25?white:colors[2])
   box(36,y-1,8,1,colors[2])
  }
  spark(2,40,-38)
 }
 if(grid.length>=4){stand(-30,-14);drum(3,-30,-16+round(2*tom),11)}
 stand(33,-20)
 drum(1,30,-27+round(snare*2),7)
 // Pedal e pele frontal do bumbo.
 box(9,-2,16,2,ink)
 disc(25,-10,10,ink);disc(25,-10,9,colors[0]);disc(25,-10,8,steel)
 disc(25,-10,4+round(3*kick),power[0]>.25?white:colors[0]);disc(25,-10,2,ink)
 const hammer=12+round(kick*6)
 rod(14,-3,hammer,-9,2,'#88a3b5');disc(hammer,-9,2,gold)
 if(power[0])shine(25,-10,15,colors[0]+'77')
 p.restore()
 if(mode==='celebrate')encore(t,pose)
 nilo(t,pose)
 if(sector===5&&index>=44){p.save();p.translate(pose.dx,pose.dy);tinta(t);p.restore()}
 p.save();p.translate(X,Y)
 function stick(k,x,y,u,v){
  const a=Math.sign(x)*8+pose.dx,b=-12+pose.dy
  rod(a-1,b-1,x-1,y-1,4,ink);rod(a,b,x,y,2,'#7296a5')
  rod(x-1,y-1,u-1,v-1,4,ink);rod(x,y,u,v,2,white)
  disc(x,y,3,ink);disc(x,y,2,colors[k]);box(x-1,y-1,2,1,white)
 }
 if(grid.length>=3)stick(2,18+round(hat*5),-24-round(hat*3),30+round(hat*9),-44+round(hat*8))
 stick(1,14+round(snare*3),-13-round(snare*2),18+round(11*snare),-30+round(snare*4))
 if(grid.length>=4)stick(3,-15,-11-round(tom*2),-23-round(tom*7),-26+round(tom*11))
 if(power[4]||clap){
  for(let d of [-1,1]){
   const x=d*(3+round(6*(1-clap)))
   rod(d*8+pose.dx,-11+pose.dy,x,-12,3,steel)
   bevel(x-3,-15,6,9,2,ink);bevel(x-2,-14,4,7,1,colors[4])
   box(x-1,-14,1,4,white)
  }
  spark(4,0,-12)
 }
 // A fechadura recebe um sinal colorido para cada som do palpite.
 if(!still)niloHits.forEach((hit,k)=>{
  const q=clamp((t-hit)/255)
  if(q===1)return
  const origin=Math.min(48,(doorX-X)*.55)
  const x=round(origin+(doorX-X-origin)*q)
  const y=round(-29+(k-2)*5*(1-q)-Math.sin(q*Math.PI)*(7+k*3))
  shine(x,y,8,colors[k]+'a0')
  box(x-4,y,6,1,colors[k]);box(x,y-1,2,3,white)
 })
 p.restore()
}
