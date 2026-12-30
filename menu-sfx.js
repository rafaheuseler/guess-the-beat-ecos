// Formas de onda curtas em PCM. O primeiro gesto libera o contexto do jogo.
const cue = (() => {
  const length = {key:.029,hover:.038,click:.071,back:.117,open:.175,gift:.233,buy:.159,lift:.35,error:.184}
  const cache = new Map()
  let last = -Infinity, active

  function build(ctx,kind) {
    const rate = 32000
    const buffer = ctx.createBuffer(1, Math.ceil(length[kind]*rate), rate)
    const samples = buffer.getChannelData(0)
    let seed = 9577, soft = 0, body = 0
    for (let i=0;i<samples.length;i++) {
      const t = i/rate
      seed = (Math.imul(1664525,seed)+1013904223) >>> 0
      const noise = seed/2147483648-1
      soft += .27*(noise-soft)
      body += .05*(soft-body)
      const air = soft-body
      const sweep = (u,hz,slope) => Math.sin(2*Math.PI*u*(hz+.5*slope*u))
      function strike(delay,hz,fall) {
        const u = t-delay
        if (u < 0) return 0
        return Math.min(1,u*1600)*Math.exp(-fall*u)*
          (sweep(u,hz,-hz*2)+.33*sweep(u,hz*2.61,0)+air*1.8)
      }
      const swell = Math.sin(Math.PI*t/length[kind])
      let v
      switch(kind) {
        case 'key': v=.032*strike(0,885,235)+.018*strike(.012,410,260);break
        case 'hover': v=.042*strike(0,1150,135);break
        case 'click': v=.112*strike(0,680,93)+.061*strike(.022,399,110);break
        case 'back': v=.088*sweep(t,683,-3700)*Math.exp(-24*t)+.054*strike(.06,261,77);break
        case 'open': v=.095*strike(0,410,64)+.21*air*swell+.043*strike(.13,780,83);break
        case 'gift': v=.082*sweep(t,390,3500)*Math.exp(-15*t)+.16*air*swell*(.5+.5*sweep(t,23,120));break
        case 'buy': v=.102*strike(0,1324,40)+.081*strike(.038,1324,37)+.074*strike(.084,295,55);break
        case 'lift': v=swell*(.22*body+.062*sweep(t,101,161)+.041*sweep(t,211,306))+.091*strike(.286,365,52);break
        case 'error': v=.102*swell*Math.tanh(2*sweep(t,165,-215))*(.7+.3*sweep(t,15,0));break
      }
      samples[i] = v*Math.min(1,t*1500,(length[kind]-t)*150)
    }
    return buffer
  }

  return function cue(kind) {
    if (!Object.hasOwn(length,kind)) return
    const silence = () => {
      if (!active) return
      const {source,gain} = active, now = gain.context.currentTime
      gain.gain.setTargetAtTime(0,now,.002)
      source.stop(now+.012)
      active = null
    }
    if (data.fx===false || !data.vol) { silence(); return }
    if (kind==='hover') {
      if (engine.ctx?.state!=='running' || engine.running || active || performance.now()-last<93) return
    } else if (engine.ctx?.state!=='running') {
      engine.unlock().catch(()=>{})
    }
    const ctx = engine.ctx
    if (!ctx || ctx.state==='closed') return
    if(kind==='key'&&active)return
    silence()
    last = performance.now()
    if (!cache.has(kind)) cache.set(kind,build(ctx,kind))
    const gain = ctx.createGain(), source = ctx.createBufferSource()
    gain.gain.value = engine.running ? .46 : 1
    source.buffer = cache.get(kind)
    source.connect(gain).connect(engine.master)
    active = {source,gain}
    source.onended = () => {
      if (active?.source===source) active = null
      source.disconnect()
      gain.disconnect()
    }
    source.start(ctx.currentTime)
  }
})()
