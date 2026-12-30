// O mesmo banco de amostras serve à senha, à prévia e à tentativa.
class Engine {
  constructor() {
    this.level = 0.8
    this.voices = new Set()
  }

  unlock() {
    if (!this.ctx) {
      const ctx = this.ctx = new AudioContext({latencyHint:'interactive'})
      this.master = ctx.createGain()
      this.master.gain.value = this.level
      const limiter = ctx.createWaveShaper()
      limiter.curve = Float32Array.from({length:4097}, (_,i) => .9*Math.tanh((i-2048)/512))
      // A entrada do WaveShaper é limitada a [-1,1].
      this.bus = ctx.createGain()
      this.bus.gain.value = 0.24
      this.bus.connect(limiter).connect(this.master).connect(ctx.destination)
      this.samples = this.makeKit()
    }
    if (this.ctx.state !== 'running') return this.ctx.resume()
    return Promise.resolve()
  }

  volume(value) {
    this.level = Math.min(1,Math.max(0,value))
    if (this.ctx) this.master.gain.setTargetAtTime(this.level,this.ctx.currentTime,0.008)
  }

  makeKit() {
    const ctx = this.ctx
    // Manter a banda de ruído constante. O navegador reamostra na saída.
    const sr = 32000
    const tau = Math.PI * 2
    let seed = 2393
    function sample(seconds, generate) {
      const buffer = ctx.createBuffer(1, Math.ceil(sr*seconds), sr)
      const data = buffer.getChannelData(0)
      let prev = 0, low = 0, mid = 0, body = 0
      for (let i=0;i<data.length;i++) {
        const t = i / sr
        seed = Math.imul(seed,1664525)+1013904223 >>> 0
        const noise = seed/2147483648-1
        low += 0.08*(noise-low)
        mid += 0.42*(noise-mid)
        body += 0.3*((mid-low)-body)
        const edge = Math.min(1,t*2000,(seconds-t)*160)
        data[i] = edge*generate(t, noise-low, noise-prev, mid-low, low, body)
        prev = noise
      }
      return buffer
    }
    // Fase integrada para o ataque grave e a queda de afinação dos tambores.
    const drum = (t,hz,drop,time) => Math.sin(tau*(hz*t+drop*time*(1-Math.exp(-t/time))))
    const decay = (t,rate) => Math.exp(-rate*t)
    return [
      sample(.37,(t,n) => .74*drum(t,56,145,.026)*decay(t,12)
        + .24*drum(t,112,290,.026)*decay(t,22)
        + .23*drum(t,224,580,.026)*decay(t,29) + n*.19*decay(t,240)),
      sample(.21,(t,n,h,band) => (.51*n+.3*band)*decay(t,27)+.5*drum(t,216,118,.012)*decay(t,30)),
      sample(.10,(t,n,high) => (.20*high+.23*n
        + .12*Math.sin(tau*5831*t)+.09*Math.sin(tau*7297*t)+.07*Math.sin(tau*9157*t))*decay(t,48)),
      sample(.34,t => .67*drum(t,143,100,.037)*decay(t,13)
        + .28*drum(t,218,160,.037)*decay(t,21)
        + .16*drum(t,422,112,.019)*decay(t,31)),
      sample(.28,(t,n,h,band,low,body) => (body*2.2+.35*band)
        *(t<.054?decay(t%.018,155):decay(t-.054,24))),
      // Trava pneumática com dois estalos de metal e pressão escapando.
      sample(.78,(t,n,high,band,low) => {
        const latch = t<.134?t:t-.134
        const hiss = Math.max(0,t-.14)
        return (.42*drum(latch,302,580,.004)+.6*band)*decay(latch,54)
          + (low + band*.19)*Math.min(1,hiss*12)*decay(hiss,5)
          + (t>.46?.35*drum(t-.46,68,120,.018)*decay(t-.46,19):0)
      })
    ]
  }

  play(index, time) {
    const source = this.ctx.createBufferSource()
    source.buffer = this.samples[index]
    const gain = this.ctx.createGain()
    source.connect(gain).connect(this.bus)
    this.voices.add(source)
    source.onended = () => {
      this.voices.delete(source)
      source.disconnect()
      gain.disconnect()
    }
    source.fadeOut = t => {
      gain.gain.setTargetAtTime(0,t,.002)
      source.stop(t+.012)
    }
    source.start(time)
  }

  preview(row) {
    this.unlock()
    this.play(row,this.ctx.currentTime)
  }

  success() {
    this.stop()
    this.unlock()
    this.play(5,this.ctx.currentTime)
  }

  stop() {
    clearInterval(this.timer)
    cancelAnimationFrame(this.frame)
    this.running = false
    for (const voice of this.voices) voice.fadeOut(this.ctx.currentTime)
    this.voices.clear()
  }

  // Inclui o tempo de decaimento do último toque.
  cycleDuration(count,step) {
    return (count-1)*step+Math.max(step,.38)
  }

  // O relógio de áudio governa a reprodução e a passagem para a edição.
  once(rows,bpm,division,callback,complete,loop=false,cycles=1) {
    this.stop()
    this.unlock()
    const ctx = this.ctx
    const count = rows[0].length
    if (!Number.isFinite(bpm) || bpm <= 0 || ![4,6,8,12,16,24,32].includes(count) || ![2,4].includes(division)) throw RangeError('Grade inválida')
    const end=loop?Infinity:count*cycles
    const duration = 60 / (bpm * division)
    const origin = ctx.currentTime + .024
    let next = 0, shown = -1
    this.running = true
    const schedule = () => {
      const now = ctx.currentTime
      // Se a aba congelar, pule as notas vencidas para evitar uma rajada.
      next = Math.max(next,Math.ceil((now-origin)/duration))
      while (next<end && origin+next*duration < now+.075) {
        const time = origin+next*duration
        rows.forEach((row,i) => {
          if (+row[next%count] === 1) this.play(i,time)
        })
        next++
      }
    }
    const draw = () => {
      this.frame = requestAnimationFrame(draw)
      if (ctx.state !== 'running') return
      const stamp = ctx.getOutputTimestamp?.()
      const heard = stamp?.performanceTime
        ? stamp.contextTime+(performance.now()-stamp.performanceTime)/1000
        : ctx.currentTime-(ctx.outputLatency||0)
      const step = Math.floor((Math.min(ctx.currentTime,heard)-origin)/duration)
      if(step>=end && heard>=origin+this.cycleDuration(end,duration)){
        this.stop()
        complete()
      }else if(step<end && step>shown){
        shown=step
        callback(step%count,step)
      }
    }
    schedule()
    this.timer = setInterval(schedule,18)
    this.frame = requestAnimationFrame(draw)
  }
}

