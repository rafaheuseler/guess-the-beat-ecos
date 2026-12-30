// O poço de maré. Cenário estático em uma camada e sprites em outra.
const sea=document.querySelector('canvas'),ctx=sea.getContext('2d'),back=document.createElement('canvas')
let p=ctx, W,H,X,Y,Z,sector=0,endingScene=false,scene='home',frame=0
const ink='#041420',steel='#193849',light='#8affef',gold='#ffc34f'
function box(x,y,w,h,c){p.fillStyle=c;p.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
function bevel(x,y,w,h,r,c){box(x+r,y,w-2*r,h,c);box(x,y+r,w,h-2*r,c);for(let i=1;i<r;i++)box(x+i,y+r-i,w-2*i,h-2*r+i*2,c)}
function shine(x,y,r,c){let g=p.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'transparent');box(x-r,y-r,2*r,2*r,g)}
function wire(x,y,x2,y2,bend,c,w=1){for(let a=0;a<=1;a+=.002)box(x+(x2-x)*a,y+(y2-y)*a+4*bend*a*(1-a),w,w,c)}
function terrain(){
 if(scene==="play")return room();sea.style.height=""
 walk=0
 const game=scene==='play',mobile=innerWidth<700&&innerHeight>innerWidth&&!game
 W=back.width=sea.width=game? Math.round(80*sea.clientWidth/sea.clientHeight):Math.round(290*innerWidth/innerHeight)
 H=back.height=sea.height=game?80:290
 X=Math.round(W*(game?.84:mobile?.54:.72));Y=game?68:mobile?138:219;Z=game?1:mobile?2:3
 p=back.getContext('2d')
 let seed=53+sector,rand=n=>{seed=seed*16807%2147483647;return Math.floor(seed*n/2147483647)}
 let col=['#158d9b','#2b76aa','#269577','#825675','#395da0','#369db0','#ffb565'][endingScene?6:sector]
 let g=p.createLinearGradient(0,0,0,H);g.addColorStop(0,col);g.addColorStop(.65,'#073146');g.addColorStop(1,ink);box(0,0,W,H,g)
 shine(X-10,0,H*.96,endingScene?'#fff5ab':'#52fff6ad')
 for(let i=0;i<18;i++){
 let x=X-100+rand(260),w=rand(31)+1
 for(let y=0;y<H;y++)box(x-y*.47,y,w+y*.08,1,'rgba(155,255,250,'+(.055*(1-y/H))+')')
 }
 for(let i=0;i<210;i++)box(rand(W),rand(H*.14),rand(25)+1,1,'#adfffa19')
 if(endingScene){
 let sky=p.createLinearGradient(0,0,0,Y)
 sky.addColorStop(0,'#514f88');sky.addColorStop(.65,'#ff9773');sky.addColorStop(1,'#ffc875')
 box(0,0,W,Y,sky)
 let sun=X-27*Z,water=Y-17*Z
 shine(sun,water,100,'#ffdc87');disc(sun,water-6*Z,14*Z,'#fff4b8')
 for(let j=0;j<32;j++)box(rand(W),rand(water),rand(46)+5,2,'#fff2d047')
 box(0,water,W,H,'#26557b')
 for(let i=0;i<240;i++)box(rand(W),water+rand(110),rand(33),1,'#fbd8ac55')
 for(let i=0;i<50;i++)box(sun-10*Z+rand(16*Z),water+rand(72),rand(12*Z)+1,1,'#ffcf84')
 }else{
 // Torres de pressão, cabos e passarelas
 for(let i=0;i<23;i++){
 let x=rand(W),y=H*.33+rand(H*.5),w=10+rand(25)
 let c=i<12?'#0b536477':'#073348ad'
 box(x,y,w,H,c);box(x-2,y+3,w+4,2,c);box(x+4,y-5,w-8,5,c)
 box(x+6,y-20,1,17,c);box(x+6,y-21,1,1,'#91ebd7')
 if(i%2)wire(x,y,x-75,y-22,19,c)
 for(let a=0;a<6;a++)if(rand(3))box(x+3,y+9+a*6,rand(w/2),2,rand(4)?'#42c9c23b':'#ffd66a88')
 }
 for(let i=0;i<55;i++){
 let x=rand(W),y=H*.56+rand(H*.4)
 for(let j=0;j<8;j++)box(x+rand(10),y+rand(32),10+rand(20),H,'#07263a')
 }
 for(let i=0;i<60;i++){
 let x=rand(W),h=5+rand(44)
 for(let j=0;j<h;j++)box(x+3*Math.sin(j*.13),H-j,2+Math.sin(j*.31),1,ink)
 }
 if(game)landmark()
 if(!game){
 for(let i=0;i<5;i++)wire(X-160+i*27,-20,X+160,rand(70)-36,rand(45)+10,'#082739',rand(3)+1)
 for(let a of [0,W-29]){
 box(a,0,29,H,ink);box(a+4,0,15,H,'#102d40');box(a+16,0,2,H,'#245066')
 for(let i=0;i<H;i+=49){box(a,i,28,8,ink);box(a,i,26,2,steel);box(a+6,i+4,2,2,'#446077')}
 }
 for(let i=0;i<50;i++){
 let x=rand(W),y=rand(11);box(x,0,rand(64)+9,y,ink)
 }
 }
 }
 let xx=X-22*Z
 box(xx,Y,W,Y,ink);box(xx-2,Y,W,2,'#66bfbd');box(xx,Y+2,W,5,'#30556a')
 box(xx+3,Y+8,W,1,'#102d40')
 for(let i=xx+3;i<W;i+=13){box(i,Y+3,2,2,ink);box(i,Y+3,2,1,'#86b6bd');box(i,Y+12,8,4,'#193849');if(rand(4)==1)box(i,Y+12,8,2,gold)}
 for(let i=xx+10;i<W;i+=39){box(i,Y+21,30,45,'#0d2534');box(i,Y+24,30,2,steel);box(i+3,Y+29,4,29,ink)}
 for(let i=0;i<6;i++)wire(xx+6+rand(60),Y+16,xx-170,H+10,rand(64),ink,2+rand(4))
 for(let j=0;j<2;j++){
 let x=xx+5+j*Z*34;box(x,Y-10,3,10,ink);box(x-1,Y-12,5,5,ink);box(x,Y-11,3,3,gold);shine(x,Y-10,12,'#ff901877')
 }
 if(!game){
 for(let j=0;j<24;j++){let x=rand(W),y=rand(15);box(x,H-y,rand(64)+4,20,ink)}
 }
 g=p.createLinearGradient(0,0,W,0);g.addColorStop(0,'#031020f9');g.addColorStop(.32,'#031527df');g.addColorStop(.67,'#03132500');g.addColorStop(1,'#03132555');box(0,0,W,H,g)
 if(mobile){g=p.createLinearGradient(0,120,0,200);g.addColorStop(0,'#03102000');g.addColorStop(1,'#031020');box(0,120,W,H,g)}
 p=ctx;draw(0)
}
function disc(x,y,r,c){
 for(let j=-r;j<=r;j++){let w=Math.round(Math.sqrt(r*r-j*j));box(x-w,y+j,2*w+1,1,c)}
}
function landmark(){
 let x=X-Math.min(58,W*.17),y=42
 const pipe='#204052',rim='#426777',rust='#c36e45'
 function ring(x,y,r){
 disc(x,y,r,ink);disc(x,y,r-2,rim);disc(x,y,r-4,pipe);disc(x,y,r-7,ink)
 for(let i=0;i<12;i++)box(x+Math.sin(i*.524)*(r-4),y+Math.cos(i*.524)*(r-4),2,2,'#8bb7b9')
 }
 function gear(x,y,r){
 for(let i=0;i<12;i++)box(x-3+Math.sin(i*.524)*r,y-3+Math.cos(i*.524)*r,7,7,pipe)
 ring(x,y,r);disc(x,y,r-8,rust);disc(x,y,r-10,ink);disc(x,y,5,pipe)
 }
 if(sector===0){
 box(x-24,y-23,48,60,ink);box(x-20,y-26,40,4,pipe);ring(x,y,20)
 disc(x,y,12,pipe);box(x-1,y-12,2,25,ink);box(x-12,y,25,2,ink)
 disc(x,y,6,rust);disc(x,y,4,ink);box(x-5,y-24,10,2,gold)
 }else if(sector===1){
 for(let i=-1;i<3;i++){let a=x+i*18;box(a,0,16,H,ink);box(a+2,0,11,H,rust);box(a+4,0,3,H,'#f9a457');for(let k=0;k<3;k++)box(a-1,k*26,18,6,pipe)}
 ring(x+9,y,15);disc(x+9,y,8,'#fbe1a4');wire(x+9,y,x+15,y-4,0,ink,2)
 }else if(sector===2){
 for(let a=0;a<13;a++)for(let j=0;j<65;j++){
 let b=X-94+a*13+Math.sin(j*.13+a)*5,h=84-j*(.7+.4*Math.sin(a))
 box(b,h,3,2,'#064140');if(j%13===0){bevel(b-4,h-6,7,9,3,'#218569');box(b-3,h-5,2,4,'#97eeaf')}
 }
 }else if(sector===3){
 gear(x-9,y-10,23);gear(x+21,y+18,16)
 }else if(sector===4){
 box(x-4,0,8,H,ink);box(x+1,0,2,H,rim);ring(x,y,24);disc(x,y,17,'#14494f')
 for(let r of [6,11,16]){disc(x,y,r,'#4caaaa');disc(x,y,r-1,'#14494f')}
 wire(x,y,x+11,y-11,0,light);box(x-9,y-3,3,3,gold)
 }else{
 box(X-81,0,165,80,pipe);ring(X,44,45)
 disc(X,43,37,index>45?'#ffd483':'#51bbca')
 for(let j=0;j<10;j++)box(X-30+j*6,19-j%3*2,4,14+j%4*4,'#fff5ac46')
 for(let i of [-1,1]){box(X+i*50-6,0,12,80,ink);for(let a=0;a<6;a++)box(X+i*50-3,7+a*12,6,5,a<index-39?gold:pipe)}
 }
}
function nilo(t,pose,motion){
 p.save();p.translate(X,Y);p.scale(scene==='play'?-Z:Z,Z)
 const speed=motion?.speed??(walk?1:0),stride=walk?speed:0
 const lean=motion?.lean??Math.round(stride)
 const swing=Math.round(4*stride*Math.sin(walk))
 const bounce=Math.round(1.5*stride*Math.cos(walk)**2)
 let b=Math.round(Math.sin(t/550)*.65),orange='#f18326',rust='#a44121'
 function plate(x,y,w,h,r,c){bevel(x-1,y-1,w+2,h+2,r+1,ink);bevel(x,y,w,h,r,c)}
 for(let x of [-9,2]){
 p.save()
 if(pose&&x<0)p.translate(-pose.boot,0)
 if(pose?.tap&&x>0)p.translate(0,-pose.tap)
 if(walk){
  const phase=walk+(x>0?0:Math.PI)
  p.translate(Math.round(5*stride*Math.sin(phase)),-Math.round(stride*Math.max(0,-Math.cos(phase))*4))
 }
 plate(x,-7,6,6,1,steel);box(x+1,-6,2,4,'#517080')
 plate(x-2,-4,9,4,1,orange);box(x-2,-2,9,2,rust);box(x-1,-4,4,1,gold);p.restore()
 }
 if(pose)p.translate(-pose.dx,pose.dy)
 p.translate(-Math.round(lean*.5),b-bounce+(motion?.bob??0))
 plate(6,-18,6,13,1,'#476174');box(8,-17,3,10,steel)
 plate(-9,-16,16,10,2,orange);box(-8,-10,14,3,rust)
 plate(-6,-13,7,5,1,steel);box(-5,-12,4,1,light);box(-5,-10,1,1,gold)
 p.save();p.translate(-swing+lean,-Math.round(Math.abs(swing)*.4))
 plate(4,-14,6,8,2,gold);box(7,-13,3,6,orange);plate(4,-8,6,4,1,steel)
 p.restore()
 for(let i=0;i<16+6*speed;i++){
  const y=-17+Math.sin(i*.31-t/175)*(1.2+i*.06)-speed*i*.19
  box(8+i,y,1,4-i/8,'#9a2336');box(8+i,y,1,2,'#ff5035')
 }
 plate(-9,-16,18,2,1,'#ed4430');box(-7,-16,8,1,'#ff9970')
 p.translate(Math.round(lean*.5)-lean,0)
 box(5,-38,2,7,ink);plate(4,-40,4,3,1,'#ff5434');box(5,-40,2,1,'#ffedaa');shine(6,-39,6,'#ff503688')
 plate(-13,-34,26,18,4,rust);bevel(-13,-34,25,16,4,orange);bevel(-12,-34,22,13,3,gold)
 box(-9,-34,15,1,'#fff7aa');box(-11,-32,5,1,'#fff7aa');box(5,-33,2,4,orange)
 plate(-14,-30,21,12,3,'#446174');bevel(-14,-29,20,10,2,ink);bevel(-13,-29,17,4,2,'#143547')
 if(pose?.happy){
  // Os olhos arqueados e o sorriso cabem nos nove pixels do visor.
  for(let x of [-11,-2]){
   box(x,-25,1,2,light);box(x+1,-26,3,2,light);box(x+4,-25,1,2,light)
   box(x+1,-22,3,1,'#ff8d7c');shine(x+2,-25,5,'#58ffed72')
  }
  box(-7,-23,1,2,light);box(-6,-22,3,2,light);box(-3,-23,1,2,light)
 }else for(let x of [-11,-4]){
  const blink=t%4200>4060||scene==='play'&&t-failedAt<390
  const gaze=pose?.look??(speed>.3?-1:0)
  box(x+gaze,blink?-23:-26,3,blink?1:5,light);shine(x+gaze+1,-24,6,'#48fff54a')
 }
 plate(8,-29,6,10,2,steel);box(10,-28,3,8,'#486173');box(10,-26,2,4,gold)
 box(-13,-27,1,2,'#5d8a95');box(-11,-29,3,1,'#5d8a95')
 if(!pose&&scene==='play'&&!endless&&index>=16&&index<44){
 let a=index>=40?-17:10,y=index>=40?-5:-14
 box(a,y,1,7,'#c7e2e8');box(a-1,y+2,2,1,'#aab7c7');bevel(a-2,y-4,5,5,2,ink);bevel(a-1,y-3,3,3,1,'#f8f5db')
 }
 p.restore()
}
function draw(t){if(scene==='film'||scene==='route')return;
 if(scene==="play")return drawRoom(t)
 p.drawImage(back,0,0)
 if(!endingScene){
 for(let i=0;i<92;i++){
 let x=(i*71.7+Math.sin(t/1800+i)*3)%W,y=H-((t*.008*(1+i%3)+i*29.31)%H)
 if(scene==='play'&&x<W*.66)continue
 if(i%7===0){box(x,y,2,1,'#bfffff80');box(x-1,y+1,1,2,'#bfffff60');box(x+2,y+1,1,2,'#bfffff60');box(x,y+3,2,1,'#bfffff50')}
 else box(x,y,1,1,'#acffed66')
 }
 for(let i=0;i<10;i++){
 let x=W-((t*.009+i*19+i%3*9)%(W+40)),y=H*.27+Math.sin(i*37+t/2000)*11
 if(scene==='play'&&(x<W*.67||sector===5))continue
 bevel(x,y,8,4,2,'#0a4352');box(x+7,y,2,4,'#0a4352');box(x+2,y+1,1,1,'#66bdbb')
 }
 }
 nilo(t)
 if(endingScene)tinta(t)
}
function tinta(t){
 {
 p.save();let atop=endingScene||index>=44
 p.translate(X+(scene==='play'?1:-1)*Z*(atop?3:21),Y-Z*(atop?38:10)+(atop?Math.round(Math.sin(t/550)*.65)*Z:Math.sin(t/330)*2));p.scale(Z,Z)
 octopus()
 wire(-4,1,-10,6,0,'#b9dbe4');bevel(-13,5,5,5,2,ink);bevel(-12,6,3,3,1,'#fffbdd')
 p.restore()
 }
}
function octopus(){
 bevel(-6,-7,12,11,4,ink);bevel(-5,-6,10,9,3,'#be70de');box(-3,-5,4,1,'#ffc3ed');box(-3,-3,2,3,ink);box(1,-3,2,3,ink)
 for(let i=0;i<4;i++)box(-5+i*3,2,2,2+i%2,'#dd86ec')
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function animate(t){if(!pausedAt&&(!reduced.matches||departed)&&t-frame>32){draw(t);frame=t}requestAnimationFrame(animate)}
addEventListener('resize',terrain)



