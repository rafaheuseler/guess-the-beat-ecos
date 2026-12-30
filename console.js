// A geometria dos botões acessíveis também define as áreas de toque do instrumento.
function buildDesk(){
 const desk=$('.deck'),panel=document.createElement('canvas')
 desk.append(panel);panel.className='hardware';panel.setAttribute('aria-hidden','true')
 const g=panel.getContext('2d')
 let dirty=true,scheduled=false
 const invalidate=()=>{dirty=true;if(!scheduled){scheduled=true;requestAnimationFrame(render)}}
 const observer=new MutationObserver(invalidate)
 observer.observe(desk,{subtree:true,attributes:true,childList:true,characterData:true,attributeFilter:['class','disabled','hidden']})
 const resize=new ResizeObserver(invalidate);resize.observe(desk)
 for(let e of ['pointerover','pointerout','pointerdown','pointerup','focusin','focusout'])desk.addEventListener(e,invalidate)
 document.fonts.ready.then(invalidate)
 function render(){
 scheduled=false
 if(!desk.isConnected){observer.disconnect();resize.disconnect();return}
 if(!dirty)return
 dirty=false
 const canvasRect=desk.getBoundingClientRect(),width=desk.clientWidth,height=desk.clientHeight,small=innerWidth<700||innerHeight<=530
 const unit=small?1:2
 if(panel.width!==width||panel.height!==height){panel.width=width;panel.height=height}
 function area(el){
 const r=el.getBoundingClientRect(),scale=canvasRect.width/desk.offsetWidth
 return [Math.round((r.left-canvasRect.left)/scale),Math.round((r.top-canvasRect.top)/scale-desk.clientTop),Math.round(r.width/scale),Math.round(r.height/scale)]
 }
 function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 function cut(x,y,w,h,c,s=unit){rect(x+s,y,w-2*s,h,c);rect(x,y+s,w,h-2*s,c)}
 function label(text,x,y,size,color,max=width,align='center'){
 g.fillStyle=color;g.textAlign=align;g.textBaseline='middle';g.font=size+'px Jersey';g.fillText(text,Math.round(x),Math.round(y)+1,max)
 }
 function bolt(x,y){
 cut(x-5,y-5,10,11,'#08141d');cut(x-4,y-5,8,8,'#80929a');rect(x-3,y-2,6,2,'#233948')
 }
 function socket(x,y,w,h){
 cut(x-2,y-2,w+4,h+5,'#52707b',4);cut(x-2,y-3,w+4,h+4,'#06121c',4)
 }
 const black='#05121a',cream='#fff0cd',aqua='#73f4d3'
 rect(0,0,width,height,'#243f4e')
 rect(0,0,width,unit*2,'#587683')
 rect(0,unit*2,width,unit,'#102531')
 if(!small)for(let sign of [1,-1]){
 let l=sign===1?0:width-24
 rect(l,0,24,height,'#142934');rect(l+2,0,19,height,'#355160')
 for(let y of [16,height-16])bolt(l+12,y)
 for(let j=0;j<7;j++)rect(l+5,height/2+j*7-23,13,4,black)
 }
 let [gx,gy,gw,gh]=area($('.grid'))
 socket(gx,gy,gw,gh);rect(gx,gy,gw,gh,'#0a1c28')
 const [sx,sy,sw,sh]=area($('.readout'))
 socket(sx,sy+2,sw,sh-4);cut(sx,sy+2,sw,sh-4,'#08272c')
 for(let i=sy+3;i<sy+sh-2;i+=3)rect(sx,i,sw,1,'#12404655')
 const display=$('.readout'),caption=display.textContent
 if(!display.disabled){
  const edge=display.matches(':focus-visible')?cream:display.matches(':hover')?gold:practiceStart>=0?gold:'#49b7aa'
  for(const a of [sx,sx+sw-3])rect(a,sy+4,3,sh-8,edge)
 }
 const font=Math.min(sh-7,small?19:23)
 g.font=font+'px Jersey'
 const gap=Math.floor((sw-g.measureText(caption).width)/2)-16
 label(caption,sx+sw/2,sy+sh/2,font,aqua,sw-12)
 const count=Math.min(n,Math.floor(gap/7))
 for(let i=0;i<count;i++){
  const lit=pulse>=0&&i===Math.floor(pulse*count/n)
  const h=lit?sh*.52:i%level.div===0?10:5
  for(const dx of [8+i*7,sw-12-(count-1-i)*7])rect(sx+dx,sy+(sh-h)/2,4,h,lit?gold:'#296063')
 }
 let [tx,ty,tw,th]=area($('#tempo'))
 if(tw){
 let right=area($('#pager')),a=right[0]+right[2]+18
 socket(tx-6,ty-3,tw+12,th+6);label($('#tempo').textContent,tx+tw/2,ty+th/2,21,gold)
 for(let i=a;i<tx-26;i+=10){rect(i,ty+2,5,th-3,'#102330');rect(i,ty+3,2,th-5,black)}
 }
 const [px,py,pw,ph]=area($('#pager'))
 const [ix,,iw]=area($('#pageInfo'))
 const multiple=n>pageSize
 cut(px,py,pw,ph,black,3)
 if(multiple){
  const total=n/pageSize
  const title=(iw>=105?'Página ':iw>=58?'Pág. ':'')+(page+1)+'/'+total
  label(title,ix+iw/2,py+ph/2-4,small?18:22,cream,iw-4)
  const segment=Math.min(23,Math.floor((iw-6)/total))
  for(let i=0;i<total;i++)rect(ix+iw/2+(i-total/2)*segment+1,py+ph-8,segment-2,3,i===page?aqua:'#426270')
 }else label($('#pageInfo').textContent,px+pw/2,py+ph/2,small?19:23,'#aec7cc',pw-6)
 const listening=desk.classList.contains('listening')
 const heading=desk.querySelector('.empty')
 const [hx,hy,hw,hh]=area(heading)
 if(hw&&!listening)label(heading.textContent.toUpperCase(),hx+hw/2,hy+hh/2,small?16:18,aqua,hw)
 for(let col of all('.step')){if(col.hidden)continue
 let [x,y,w,h]=area(col)
 let active=col.classList.contains('live'),strong=col.classList.contains('strong')
 if(!endless&&mode==='target'&&index===16&&+col.dataset.col<4)rect(x,y,w,2,gold)
 if(!endless&&mode==='target'&&index===8)rect(x,y,w,2,+col.dataset.col<6?aqua:gold)
 if(practiceStart>=0&&+col.dataset.col>=practiceStart&&+col.dataset.col<practiceStart+practiceSize()){
  rect(x,y,w,2,gold)
 }
 if(col.classList.contains('wrongBeat')){
  const last=desk.querySelector('.step[data-col="'+(+col.dataset.col+level.div-1)+'"]')
  const [end,,width]=area(last)
  cut(x,y,end+width-x,h,'#84293e')
  rect(x,y+h-3,end+width-x,3,'#ff8791')
  label('× '+col.textContent,x+w/2,y+h/2-1,small?16:20,cream,w)
  continue
 }
 if(active){cut(x,y,w,h,'#473820');rect(x+2,y+h-3,w-4,2,gold)}
 label(col.textContent,x+w/2,y+h/2-1,small?18:21,active?gold:strong?cream:'#81a0af')
 }
 for(let el of desk.querySelectorAll('button:not(.readout)')){
 if(!el.getClientRects().length)continue
 let [x,y,w,h]=area(el),cx=x+w/2,cy=y+h/2
 const has=k=>el.classList.contains(k),pressed=el.matches(':active'),hover=el.matches(':hover')&&!el.disabled
 let focus=el.matches(':focus-visible');if(focus&&!has('pad'))rect(x-2,y-2,w+4,h+4,'white')
 if(has('pad')){
 let k=+el.dataset.row,j=+el.dataset.col,c=colors[k]
 let on=mode!=='target'&&has('on'),live=has('live'),edge=live?'#fff8dc':hover?'#7fadb7':black
 if(j%level.div===0&&j>0)rect(x-(small?2:4),y,unit,h,'#426270')
 cut(x,y,w,h,edge)
 let base=on?c:has('strong')?'#385668':'#263f51'
 if(mode!=='target'&&has('rightNote'))base='#50ed9f'
 if(mode!=='target'&&has('restOK'))base='#225548'
 let d=unit,down=on?1:3
 cut(x+d,y+d,w-2*d,h-2*d,on?'#070b10':'#102532')
 cut(x+d,y+d,w-2*d,h-(down+1)*d,base)
 rect(x+2*d,y+d,w-4*d,d,on?'#ffffff90':'#ffffff26')
 let mark=Math.max(4,Math.round(w*.24))
 if(mode!=='target'&&has('rightNote')){
  const u=Math.max(1,Math.min(3,Math.floor(Math.min(w,h)/10)))
  const glyph=['00001','00010','10100','01000']
  glyph.forEach((line,r)=>[...line].forEach((v,a)=>{if(+v)rect(cx+(a-2.5)*u,cy+(r-2.5)*u,u,u,on?black:cream)}))
 }else if(on){cut(cx-mark/2,cy-3,mark,6,'#091c27',1);rect(cx-1,cy-4,2,8,black)}
 if(focus)for(let l of [x,x+w-5])for(let t of [y,y+h-5])rect(l,t,5,5,'#ff7dec')
 if(on&&live)rect(x+d,y+h-3*d,w-2*d,d,cream)
 if(!mode&&(has('hint')||has('demo'))){for(let a=x+2;a<x+w-4;a+=6){rect(a,y+1,4,3,on?black:gold);rect(a,y+h-5,4,3,on?black:gold)}}
 continue
 }
 if(has('label')){
 const track=+el.id.slice(6)
 const c=colors[track]
 const beat=!endless&&mode==='target'&&pulse>=0&&level.rows[track][pulse]==='1'&&
    (([2,9,24].includes(index)&&track===grid.length-1)||index===25&&pulse===0)
 if(listening){
  if(beat)cut(x,y,w,h,c)
  else rect(x,cy-8,3,16,c)
  label(el.textContent,x+7,cy,small?18:23,beat?black:c,w-10,'left')
  continue
 }
 const lit=pressed||has('previewing'),ink=lit?black:c
 const depth=lit?0:2
 cut(x,y,w,h,hover||focus?cream:c,2)
 cut(x+1,y+1,w-2,h-2,black,2)
 cut(x+1,y+1,w-2,h-2-depth,lit?c:hover||focus?'#39596b':'#203b4e',2)
 cy-=depth/2
 // Alto-falante em pixels, dentro da mesma tecla que o nome.
 const s=w>=90?2:1
 const left=x+(s===2?7:4)
 const speaker=['0000100100','0001100010','1111101001','1111101001','1111101001','0001100010','0000100100']
 speaker.forEach((line,r)=>[...line].forEach((v,i)=>{
  if(v==='1')rect(left+i*s,cy+(r-3.5)*s,s,s,ink)
 }))
 const start=left+13*s
 label(el.textContent,start,cy,small?18:23,ink,x+w-start-3,'left')
 continue
 }
 let active=has('active'),mainKey=el.id==='verify'||el.id==='powers'&&inventoryCount()>0,muted=el.disabled
 if(has('pageKey')){
  const direction=el.id==='pages'?1:-1
  const offset=pressed&&!muted?2:0
  cut(x+1,y+1+offset,w-2,h-2-offset,muted?'#1a3545':'#277e79',3)
  cut(x+1,y+1+offset,w-2,h-5,muted?'#294657':hover||focus?cream:aqua,3)
  for(let i=-3;i<=3;i++)rect(cx+direction*(3-2*Math.abs(i))-2,cy+2*i-2+offset,5,2,muted?'#7392a1':black)
  continue
 }
 let face=active?aqua:mainKey?gold:has('solo')?'#294252':'#466379'
 let textColor=active||mainKey?black:muted?'#aec7cc':cream
 if(muted&&!active&&mainKey){face='#425565';textColor='#bed1d7'}
 if(hover&&!active&&!mainKey)face='#416379'
 const u=unit,offset=pressed?2*u:0
 cut(x,y,w,h,black,3*u)
 cut(x+u,y+u+offset,w-2*u,h-2*u,active?'#258678':mainKey?'#c56b27':'#172735',2*u)
 cut(x+u,y+u+offset,w-2*u,h-4*u,face,2*u)
 rect(x+3*u,y+u+offset,w-6*u,u,'#ffffff42')
 cy+=offset-u
 let title=el.textContent
 let symbol={clear:'0111110/1111111/0000000/1101011/1101011/1101011/0111110',undo:'0010000/0110000/1111110/0110011/0010011/0000011/0000110',verify:'0000001/0000011/0000110/1001100/1111000/0110000',hint:'0011100/0100010/1000001/1000001/0100010/0011100/0000000/0011100',target:'110000/111100/111111/111111/111100/110000',powers:'0001000/0011100/0111110/1111111/0111110/0011100/0001000'}[el.id]
 if(el.id==='target'&&(el.disabled||mode==='celebrate'))symbol=null
 if(active&&el.id==='target')symbol='111111/111111/111111/111111/111111/111111'
 if(small&&title){symbol=null;if(active&&el.id==='target'){rect(cx-6,y+h-6,12,2,black);rect(cx-2,y+3,4,4,black)}}
 let s=small?2:2,space=symbol&&title?22:0
 if(symbol){let rows=symbol.split('/');rows.forEach((r,j)=>[...r].forEach((v,i)=>{if(v==='1')rect((title?x+13:cx-7)+i*s,cy-rows.length+j*s,s,s,textColor)}))}
 label(title,cx+space/2,cy,has('solo')||el.id.startsWith('zoom')?18:mainKey?small?23:28:small?19:24,textColor,w-space-(has('solo')?4:8))
 }
 }
 invalidate()
}



