// Planos em pixels nativos. O palco do jogo continua intacto durante os cortes.
function drawShot(context,shot,t){
 const state=[p,X,Y,Z,walk,scene,endingScene]
 p=context
 p.save()
 try{
 p.setTransform(1,0,0,1,0,0)
 scene='film';walk=0;endingScene=false
 const sin=Math.sin,cos=Math.cos,b=Math.round(sin(t/410)*2),pulse=.5+.5*cos(t/168)
 let seed=327,rand=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n)
 const rim='#52778c',rust='#b34e2a',aqua='#32b4b9',pale='#fff1bd',dark='#0b2535'
 function sky(a,c){
 let g=p.createLinearGradient(0,0,0,190);g.addColorStop(0,a);g.addColorStop(1,c);box(0,0,420,190,g)
 }
 function ease(start,duration){
 const u=clamp((t-start)/duration)
 return u*u*(3-2*u)
 }
 function ring(x,y,age,color=light,radius=38){
 if(age<0||age>800)return
 p.save();p.globalAlpha=1-age/800
 const r=3+age/800*radius
 for(let j=0;j<r*6.4;j++)box(x+r*cos(j/r),y+r*sin(j/r),2,2,color)
 p.restore()
 }
 function gleam(x,y,r){
 r=Math.round(r)
 if(r<1)return
 box(x-r,y,1+2*r,1,pale);box(x,y-r,1,1+2*r,pale);shine(x,y,2*r,'#ffedac88')
 }
 function friendAt(x,y,z,tilt=0){
 p.save();p.translate(Math.round(x),Math.round(y));p.rotate(tilt);p.scale(z,z);octopus();p.restore()
 }
 function hero(x,y,z,friend=false,happy=false){
 X=Math.round(x);Y=Math.round(y);Z=z;endingScene=friend
 nilo(t,happy?{happy:true,boot:0,dx:0,dy:0}:null)
 if(friend)tinta(t)
 }
 function tube(x,w,c=steel){
 box(x,0,w,190,ink);box(x+3,0,w-7,190,c);box(x+6,0,w/5,190,'#f9f4d841')
 for(let y=9;y<190;y+=70){
 box(x-3,y,w+6,13,ink);box(x-2,y+1,w+4,8,steel);box(x-2,y+1,w+4,2,rim)
 for(let i=2;i<w;i+=10)box(x+i,y+4,2,2,'#85a8af')
 }
 }
 function port(x,y,r,c){
 disc(x,y,r,ink);disc(x,y,r-4,rim);disc(x,y+2,r-6,steel)
 for(let a=0;a<6.2;a+=Math.PI/8){
 let u=x+sin(a)*(r-9),v=y+cos(a)*(r-9)
 disc(u,v,2,ink);box(u-1,v-1,2,2,'#91b2b9')
 }
 disc(x,y,r-14,ink);disc(x,y,r-17,c)
 }
 function deck(y){
 box(0,y,420,90,ink);box(0,y,420,2,'#85c4c0');box(0,y+2,420,6,steel)
 for(let x=3;x<420;x+=19){box(x,y+4,3,2,rim);box(x,y+12,14,6,x%3?steel:rust)}
 }
 function spoon(x,y,s,angle){
 p.save();p.translate(x,y);p.rotate(angle);p.scale(s,s)
 bevel(-2,-3,5,29,2,ink);box(-1,0,3,25,'#91b1c2');box(-1,0,1,24,pale);box(2,20,1,5,'#a8cdd6')
 bevel(-5,-7,11,15,5,ink);bevel(-4,-6,9,13,4,'#acd4dc');bevel(-2,-4,6,9,3,rim);box(-3,-4,2,7,'#fffbdd');box(-1,-5,3,1,pale)
 p.restore()
 }
 function ping(x,y){
 for(let i=0;i<3;i++){
 let d=(t/28+i*14)%42
 p.globalAlpha=1-d/42
 for(let k=-10;k<=10;k++)box(x+d*cos(k/13),y+d*sin(k/13),2,2,pale)
 }
 p.globalAlpha=1
 }
 const sunset=shot==='sunrise',garden=shot==='garden'||shot==='pan'
 sky(garden?'#268b79':shot==='tower'?'#466eaf':'#16788d',ink)
 shine(240,5,177,garden?'#aaf99aab':'#5ff6ecaa')
 for(let i=0;i<13;i++){
 const x=140+rand(260),w=rand(29)
 for(let y=0;y<150;y+=2)box(x-y*.55,y,w+1,2,'#ceffff0a')
 }
 for(let i=0;i<35;i++){
 let x=rand(420),y=107+rand(60)
 box(x,y,20,100,'#09273b85');box(x+4,y-4,13,7,dark);box(x+7,y-19,1,17,dark);box(x+7,y-19,1,2,light)
 }
 if(!sunset&&shot!=='capsule'){
 for(let j=0;j<4;j++)wire(-10,-19,430,-rand(70),27+rand(40),dark,rand(4)+1)
 tube(4,19);tube(390,31)
 }
 if(garden){
 for(let i=0;i<45;i++){
 let x=rand(420),h=rand(118)+18
 for(let j=0;j<h;j++){
 let u=x+sin(j/15+i+t/800)*7
 box(u,190-j,3,2,'#084541')
 if(j%15===0){bevel(u-3,180-j,9,12,4,'#19846c');box(u-1,181-j,2,5,'#96db88')}
 }
 }
 }
 switch(shot){
 case 'blackout':
 for(let i=0;i<5;i++){
 let x=50+i*77,c=t<350+i*154?light:'#481e26'
 box(x,0,28,24,ink);box(x+3,18,22,4,c);if(c===light)shine(x+14,22,60,'#b5fffac0')
 }
 box(0,0,420,190,'rgba(2,9,22,'+Math.min(.79,t/1650)+')')
 deck(157)
 for(let i=0;i<16;i++){
 const age=t-980-i*22
 if(age>0&&age<790)box(218+sin(i*3)*age*.086,21+age*age*.00025,2,3,gold)
 }
 hero(210,157-Math.round(9*sin(Math.PI*clamp((t-1000)/440))),3)
 if(t>1470){shine(228,40,24+pulse*35,'#fb663977');ring(228,40,(t-1470)%1800,gold,32)}
 break
 case 'door':
 bevel(72,8,159,173,12,ink);bevel(77,12,149,165,10,steel)
 port(151,93,66,rim)
 box(149,45,5,97,ink);box(103,91,97,5,ink);disc(151,93,19,ink);disc(151,93,15,rust);disc(151,93,9,gold)
 shine(151,93,30+pulse*53,'#ffc631ad')
 for(let i=0;i<8;i++)box(100+i*13,21,10,5,i===Math.floor(t/310)%8?light:rim)
 ring(151,93,t%2480,gold,65);ring(151,93,t%2480-620,gold,65)
 ping(215,92);deck(165);hero(306,165,3)
 ring(324,48,t%2480-1240,light,32);ring(324,48,t%2480-1860,light,32)
 break
 case 'pipe':
 tube(60,56);tube(125,49,rust);port(151,93,43,dark);disc(151,93,14,ink)
 {
 const beat=t%3240
 deck(167);hero(254,167,3)
 const tap=Math.max(0,1-Math.abs(beat-400)/230)
 const hand=203-21*tap
 wire(236,132,hand,98,4,ink,10);wire(237,132,hand,98,4,rim,6)
 bevel(hand-5,91,14,16,3,ink);bevel(hand-3,93,10,12,2,gold)
 ring(185,98,beat-400,gold)
 for(const when of [1480,1980]){
 ring(151,93,beat-when,'#ef96ff',52)
 if(beat>when&&beat<when+250)shine(151,93,40,'#ef96ffbb')
 }
 break
 }
 case 'pumps':
 for(let j=0;j<6;j++)tube(43+j*39,35,j%2?steel:rust)
 for(let j=0;j<2;j++){
 let x=101+j*114
 port(x,83,48,pale);for(let k=-5;k<=5;k++)box(x+sin(k/3)*25,83-cos(k/3)*25,2,2,rust)
 let a=sin(t/416+j)*1.2
 wire(x,83,x+sin(a)*20,83-cos(a)*20,0,ink,3);disc(x,83,5,rust)
 }
 for(let i=0;i<6;i++){
 const y=138+Math.round(13*sin(t/320+i))
 box(47+i*39,y,26,6,ink);box(48+i*39,y+1,23,2,light)
 }
 deck(161);walk=t<3400?t/95:0;hero(387-110*ease(0,3400),161,2);break
 case 'spoon':
 port(203,97,90,dark)
 for(let i=-4;i<=4;i++){
 let h=Math.floor(Math.sqrt(73*73-i*i*225))
 box(199+i*15,97-h,8,h*2,ink);box(199+i*15,97-h,2,h*2,rim)
 }
 shine(177,54,76,'#ffd57772');spoon(174,58,4,-.7+.06*sin(t/130)*(1-ease(850,1400)))
 for(let x=0;x<420;x+=2){
 const water=25+172*ease(0,2600)+3*sin(x/17+t/180)
 box(x,water,2,195-water,'#0c668aca');box(x,water,2,2,'#9af6ef')
 }
 gleam(166,47,11*Math.max(0,sin((t-860)/310)));break
 case 'garden':
 for(let i=0;i<8;i++){let x=58+rand(283),y=37+rand(70)+b;bevel(x,y,13,6,3,dark);box(x+11,y-1,3,8,dark);box(x+3,y+1,2,2,light)}
 // Um retrato de Tinta na lembrança de Nilo.
 {
 const y=88+b+50*(1-ease(120,1300))
 shine(150,y,102,'#ffeab587')
 for(let i=0;i<8;i++){
 const a=i*Math.PI/4+.12*sin(t/240+i)
 const x=150+sin(a)*61,v=y+cos(a)*58
 wire(150,y,x,v,6,'#833799',5);wire(150,y,x,v,5,'#d178df',3)
 spoon(x,v,1.45,Math.PI-a)
 }
 friendAt(150,y,4,sin(t/425)*.13)
 hero(308,173,2,false,true)
 for(let j=0;j<4;j++){box(9,8+j,402,1,'#ffdda977');box(9,181-j,402,1,'#ffdda977')}
 }
 break
 case 'pan':
 deck(154);box(67,114,145,10,ink);bevel(82,102,115,52,10,ink);bevel(86,106,107,44,7,rust);box(93,114,10,31,'#f69249')
 box(78,99,123,11,ink);box(80,100,119,5,gold)
 {
 const beat=t%3240
 const hit=Math.max(0,1-Math.min(Math.abs(beat-500),Math.abs(beat-1040))/240)
 hero(292,154,3)
 const angle=-.9-hit*1.29
 const x=222+sin(angle)*49
 wire(266,114,222,72,-4,ink,10);wire(266,114,222,72,-4,rim,6)
 spoon(x,72-cos(angle)*49,2,angle)
 bevel(218,66,13,14,3,gold)
 for(const when of [500,1040])ring(174,99,beat-when,gold)
 for(const when of [1880,2420])ring(71,33,beat-when,'#ff9cea',46)
 friendAt(71,9+12*ease(1350,320)+3*sin(t/100),2.5)
 }
 break
 case 'duct':
 box(0,28,420,115,ink);box(0,34,420,100,steel);box(0,40,420,14,rim);box(0,119,420,14,dark)
 for(let x=28;x<420;x+=124){box(x,24,17,124,ink);box(x+2,25,12,120,rim);for(let y=32;y<144;y+=28)disc(x+7,y,3,ink)}
 for(let i=0;i<19&&t>i*138;i++){
 let x=47+i*18,y=82+Math.round(19*sin(i*.65))
 disc(x,y,6,'#ad7dbb');disc(x,y,4,steel);disc(x,y,2,'#b08dc8');ring(x,y,t-i*138,'#f2aafc',11)
 }
 break
 case 'engine':
 for(let i=0;i<3;i++)tube(50+i*54,42,rust)
 bevel(44,33,169,116,10,ink);bevel(48,37,161,108,7,steel)
 for(let i=0;i<7;i++){
 let y=48+i*13
 box(63,y,130,10,ink);box(66,y+2,124,5,t>i*140?light:rim)
 }
 shine(127,92,48+40*ease(0,1000),'#60ffe086');deck(159);hero(298,159,3)
 wire(189,35,270,25,-4,ink,5)
 for(let i=0;i<9;i++){
 const x=190+i*9
 box(x,34-i*1.15-4*sin(i/8*Math.PI),8,4,t>1100+i*105?light:steel)
 if(t>1100+i*105)shine(x,26,5+pulse*3,'#38ffd885')
 }
 ring(270,25,(t-2000)%1620,light,29);break
 case 'tower':
 for(let i=-1;i<=1;i+=2)wire(209,60,210+i*230,60,45,dark,4)
 tube(192,36);bevel(174,29,72,94,8,ink);port(210,76,43,'#146864')
 box(208,6,4,30,ink);disc(210,9,4,gold);shine(210,9,34,'#ffba4377')
 for(let i=0;i<3;i++)ring(210,76,(t+i*720)%2160,light,133)
 wire(210,76,210+cos(t/450)*22,76+sin(t/450)*22,0,light,2)
 deck(165);hero(332,165,2);break
 case 'sonar':
 port(201,97,93,'#105054')
 for(let r=18;r<74;r+=18){disc(201,97,r,'#347d75');disc(201,97,r-1,'#105054')}
 box(201,22,1,150,'#347d75');box(126,97,150,1,'#347d75')
 for(let i=0;i<15;i++){
 let a=t/460-i*.04;wire(201,97,201+cos(a)*74,97+sin(a)*74,0,i?'#99ffcb12':light)
 }
 if(t>1450){
 for(let i=0;i<7;i++){
 const a=i*.82
 if(t>1500+115*i)disc(171+19*cos(a),69+19*sin(a),2,gold)
 }
 friendAt(171,69,1.5);ring(171,69,(t-1450)%1440,gold,31)
 shine(171,69,17+pulse*14,'#ffd27865')
 }
 break
 case 'glass':
 port(142,89,79,'#207e9a');shine(142,82,53,'#55dadaaf')
 friendAt(128+36*ease(900,1800),91+b,5,-.14*ease(1000,1200))
 for(let x of [122,135])for(let i=0;i<74;i++)box(x-i*.46,43+i,6,1,'#c6ffff52')
 deck(171);hero(294,171,3,false,t>2100)
 {
 const lift=ease(380,1450),y=147-49*lift
 wire(271,132,243,y,2,ink,10);wire(271,132,243,y,2,rim,6)
 spoon(221,y-43,2,-.46);bevel(239,y-5,12,14,4,gold)
 gleam(214,y-50,8*lift*pulse);ring(199,72,(t-2400)%1800,pale,19)
 }
 break
 case 'capsule':{
 let h=32-48*ease(800,2300)-222*ease(4350,2120)+b
 for(let i=0;i<18;i++){
 const y=(i*31+t*(.013+.072*ease(900,3600)))%220
 box(i*79%420,y,2,5+15*ease(1300,3100),'#87edff66')
 }
 p.save();p.translate(0,h)
 bevel(140,-8,140,216,50,ink);bevel(145,-3,130,206,45,rust);bevel(150,0,115,190,44,gold)
 port(210,83,69,dark);hero(210,127,2,true)
 for(let x of [151,252]){bevel(x,148,17,40,5,ink);box(x+3,184,11,9+Math.round(24*ease(600,1200))+b,light);shine(x+8,188,22+pulse*7,"#84fff9a6")}
 p.restore();break
 }
 case 'sunrise':
 sky('#514f88','#ff9773');shine(135,115,145,'#ffdc87');disc(135,132-48*ease(0,5100),39,pale)
 for(let i=0;i<31;i++)box(rand(420),rand(92),rand(50)+5,2,'#fff2d047')
 box(0,113,420,90,'#26557b')
 for(let i=0;i<170;i++)box(rand(420)+b,113+rand(77),rand(30),1,'#fbd8ac55')
 for(let i=0;i<60;i++)box(95+rand(51)+b,113+rand(77),rand(35),1,'#ffcf84')
 bevel(203,161+b,177,72,20,ink);bevel(208,166+b,167,72,18,rust);box(226,164+b,130,4,gold)
 {
 const beat=t%1620,hit=Math.max(0,1-Math.abs(beat-630)/225)
 hero(291,162+b,3,false,true)
 friendAt(281,47+b-5*hit,3,.08*sin(t/190))
 spoon(238,40+b+19*hit,1.4,-1.32)
 ring(240,60+b,beat-630,pale,34);gleam(240,60+b,8*hit)
 }
 break
 }
 if(!sunset)for(let j=0;j<70;j++){
 const x=(j*79.4+sin(j+t/800)*4)%420,y=190-((j*57.2+t*(shot==='capsule'?-.042:.016)+19000)%190)
 if(j%7)box(x,y,1,1,'#cefff482')
 else{disc(x,y,3,'#befff942');disc(x,y,2,'#06324b65');box(x-1,y-2,2,1,'#c7fff3')}
 }
 const vignette=p.createLinearGradient(0,0,420,0)
 vignette.addColorStop(0,'#010b19ba');vignette.addColorStop(.23,'#010b1900');vignette.addColorStop(.77,'#010b1900');vignette.addColorStop(1,'#010b19ba')
 box(0,0,420,190,vignette)
 }finally{
 p.restore()
 ;[p,X,Y,Z,walk,scene,endingScene]=state
 }
}

