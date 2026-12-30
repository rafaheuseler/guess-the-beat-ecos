// Partituras originais. Quatro compassos curtos por quadro, com a duração da tomada.
// Cada linha traz timbre, colcheias por compasso, harmonia, melodia e percussão.
const shotSeconds=6.48
const storyScore=(()=>{
 const sheets={
  blackout:['deep',4,['Dm','Bb','Gm','A5'],[0,62,3,57,6,53,7,52,10,50,14,45],[0,1,8]],
  door:['wood',6,['Dm','C','Gm','A5'],[0,62,2,65,3,69,7,67,9,64,12,62,14,58,15,62,18,64,21,69],[0,2,3,9,12,14,15,21]],
  pipe:['tube',5,['Em','Am','Em','B5'],[0,71,1,67,4,64,6,72,7,69,9,64,11,71,12,67,14,64,16,66,17,71],[2,5,8,13,15,18]],
  pumps:['wood',6,['Em','G','D','Am'],[0,52,2,59,4,64,6,55,7,59,10,67,12,57,14,62,15,66,17,69,19,72,21,69,22,64],[0,3,5,6,9,12,15,17,18,21]],
  spoon:['silver',4,['F','Dm','Bb','C'],[1,81,2,84,4,77,7,74,8,82,9,77,11,74,13,76,14,79],[0,5,10,12]],
  garden:['reed',6,['F','C','Dm','Bb'],[0,69,1,72,3,77,5,76,6,72,9,67,10,64,12,65,14,69,15,74,16,77,18,74,21,70,22,69],[0,4,6,10,12,16,18,22]],
  pan:['silver',6,['G','Em','C','D'],[0,67,2,71,4,74,6,76,7,79,9,76,11,71,12,72,14,76,16,79,18,81,19,78,21,74,22,69],[0,2,4,7,9,10,12,14,16,19,21,22]],
  duct:['tube',5,['Gm','Eb','F','D'],[0,67,3,62,5,63,6,67,9,70,11,69,13,65,15,66,17,62,18,57],[0,1,4,7,10,11,14,17]],
  engine:['brass',7,['Gm','Bb','C','D'],[0,55,2,62,5,67,7,70,10,65,12,62,14,64,15,67,17,72,19,76,21,74,23,69,25,66,26,69],[0,2,4,7,9,11,14,16,18,21,23,25,27]],
  tower:['reed',5,['Am','C','D','E'],[0,64,2,69,3,72,5,76,8,72,10,74,11,78,13,81,15,80,17,76,19,71],[0,3,5,8,10,13,15]],
  sonar:['ping',4,['Am','G','F','Em'],[0,81,3,76,5,79,7,74,8,77,10,72,12,76,15,71],[0,4,8,12]],
  glass:['silver',5,['F','Am','G','C'],[0,77,3,72,4,69,6,71,7,72,9,76,10,79,13,74,15,76,17,72],[1,6,11,16]],
  capsule:['brass',8,['Dm','F','G','A'],[0,62,2,65,3,69,6,74,8,72,11,69,12,72,14,77,16,79,18,74,20,71,21,74,24,76,26,81,28,85,30,88],[0,3,6,8,11,14,16,19,22,24,26,28,29,30]],
  sunrise:['reed',6,['D','G','A','D'],[0,62,2,66,3,69,5,74,6,79,8,78,9,74,12,73,13,76,15,81,17,76,18,78,20,74],[0,2,3,6,10,12,14,15,18]]
 }
 // No primeiro compasso dessas tomadas, o sinal substitui a melodia.
 // A resposta ganha brilho a cada encontro. No amanhecer, Tinta chama primeiro.
 const signals={
  door:[[0,'tube',62,.16],[3,'deep',69,.07],[4,'deep',76,.06]],
  pipe:[[0,'tube',64,.17],[3,'ping',71,.092],[4,'ping',78,.083]],
  spoon:[[0,'tube',65,.14],[2,'silver',72,.12],[3,'silver',79,.11]],
  pan:[[0,'wood',67,.17],[3,'silver',74,.15],[4,'silver',81,.14]],
  sonar:[[0,'ping',69,.16],[2,'silver',76,.16],[3,'silver',83,.15]],
  glass:[[0,'silver',72,.15],[1,'silver',79,.15],[3,'tube',65,.16]],
  sunrise:[[0,'silver',69,.16],[1,'silver',76,.16],[3,'tube',62,.18],[3,'silver',74,.12]]
 }
 // Farol volta uma vez por capítulo. A cada cena muda a tonalidade ou o registro.
 // Compasso, tônica, terça, timbre. A última chamada resolve em ré maior.
 const farol={
  blackout:[0,50,3,'deep'],pumps:[0,64,3,'wood'],garden:[2,62,3,'reed'],
  duct:[0,55,3,'tube'],tower:[0,57,3,'reed'],glass:[1,57,3,'silver'],
  sunrise:[3,62,4,'reed']
 }
 const roots={C:48,D:50,E:52,F:53,G:55,A:45,B:47}
 // Ataque, duração, componentes harmônicos e inarmônicos.
 const voices={
  deep:[.08,1.8,[[1,1],[.5,.45],[2.01,.18]]],
  wood:[.006,.5,[[1,1],[2,.26],[4.13,.09]]],
  tube:[.012,.84,[[1,1],[2.73,.25],[4.9,.08]]],
  silver:[.003,.78,[[1,.87],[2.01,.26],[3.72,.14]]],
  reed:[.04,.72,[[1,1],[2,.16],[3,.12]]],
  brass:[.024,.56,[[1,1],[2,.32],[3,.19],[4,.08]]],
  ping:[.012,1.1,[[1,1],[1.006,.18]]],
  pad:[.16,1.8,[[1,1],[1.004,.36]]],
  bass:[.02,1.14,[[1,1],[2,.26]]]
 }
 let live
 return function storyScore(sequence,volume=0,elapsed=0){
  if(live){
   const now=engine.ctx.currentTime
   if(sequence===live.sequence){
    live.bus.gain.setTargetAtTime(volume,now,.018)
    return
   }
   clearInterval(live.timer)
   const {bus}=live
   bus.gain.cancelScheduledValues(now)
   bus.gain.setTargetAtTime(0,now,.035)
   setTimeout(()=>{bus.disconnect()},220)
   live=null
  }
  if(!sequence)return
  engine.unlock()
  const ctx=engine.ctx,bus=ctx.createGain()
  bus.gain.value=0
  bus.gain.setTargetAtTime(volume,ctx.currentTime,.025)
  bus.connect(engine.master)
  // Um relógio para o capítulo inteiro. A reverberação atravessa o corte.
  const origin=ctx.currentTime+.025-elapsed
  const end=origin+sequence.length*shotSeconds
  bus.gain.setValueAtTime(volume,Math.max(ctx.currentTime,end-.32))
  bus.gain.linearRampToValueAtTime(0,Math.max(ctx.currentTime,end))
  const parts=sequence.map(({shot},i)=>part(sheets[shot],origin+i*shotSeconds,signals[shot],farol[shot]))
  function schedule(){for(const run of parts)run()}
  schedule()
  live={sequence,bus,timer:setInterval(schedule,65)}
  function part(sheet,start,signal,theme){
   const echo=ctx.createDelay(),wet=ctx.createGain()
   const [voice,meter,chords,line,drums]=sheet,steps=meter*4,dt=shotSeconds/steps
   echo.delayTime.value=dt*1.5
   wet.gain.value=voice==='ping'?.4:.16
   echo.connect(wet).connect(bus)
   function note(kind,pitch,at,strength,hold=0){
    const [attack,length,partials]=voices[kind]
    for(const [ratio,level] of partials){
     const osc=ctx.createOscillator(),env=ctx.createGain()
     osc.frequency.value=440*2**((pitch-69)/12)*ratio
     env.gain.setValueAtTime(0,at)
     env.gain.linearRampToValueAtTime(strength*level,at+(hold?Math.min(attack,.016):attack))
     if(hold)env.gain.exponentialRampToValueAtTime(strength*level*.58,at+hold)
     const end=at+(hold?hold+.09:length)
     env.gain.exponentialRampToValueAtTime(.0001,end)
     osc.connect(env).connect(bus)
     if(kind===voice)env.connect(echo)
     osc.start(at);osc.stop(end+.01)
    }
   }
   let next=0
   return function schedulePart(){
    const now=ctx.currentTime
    next=Math.max(next,Math.ceil((now-start)/dt))
    while(next<steps&&start+next*dt<now+.22){
     const step=next,at=start+next++*dt
     if(step%meter===0){
      const chord=chords[step/meter],root=roots[chord[0]]-(chord.includes('b')?1:0)
      note('bass',root-12,at,.18)
      const third=chord.endsWith('5')?12:chord.endsWith('m')?3:4
      for(const interval of [0,third,7])note('pad',root+interval,at,.057)
     }
     if(signal&&step<meter){
      for(const [tick,kind,pitch,gain] of signal)if(step===tick)note(kind,pitch,at,gain)
      continue
     }
     if(theme&&Math.floor(step/meter)===theme[0]){
      if(step%meter===0){
       const [,root,third,kind]=theme,q=shotSeconds/16
       for(const [pos,interval,len,gain] of [[0,7,.62,.14],[.75,7,.17,.11],[1,12+third,.86,.16],[2,14,.38,.12],[2.5,12,1.16,.14]]){
        note(kind,root+interval,at+pos*q,gain,len*q)
       }
      }
     }else for(let i=0;i<line.length;i+=2)if(line[i]===step)note(voice,line[i+1],at,.16)
     if(drums.includes(step)){
      const hit=ctx.createBufferSource(),gain=ctx.createGain()
      const down=step%meter===0
      hit.buffer=engine.samples[down?0:voice==='silver'?2:3]
      gain.gain.value=down?.23:.145
      hit.connect(gain).connect(bus);hit.start(at)
     }
    }
   }
  }
 }
})()
