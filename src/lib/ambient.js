/* A soft generated space pad. Nothing is downloaded, and no audio context
   exists until the visitor turns sound on. */
let ctx
let master

function build() {
  ctx = new AudioContext()
  master = ctx.createGain()
  master.gain.value = 0

  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 520
  filter.connect(master)
  master.connect(ctx.destination)

  const sweep = ctx.createOscillator()
  const sweepDepth = ctx.createGain()
  sweep.frequency.value = 0.05
  sweepDepth.gain.value = 220
  sweep.connect(sweepDepth).connect(filter.frequency)
  sweep.start()

  ;[55, 82.41, 110, 164.81, 246.94].forEach((frequency, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = i % 2 ? 'sine' : 'triangle'
    osc.frequency.value = frequency
    osc.detune.value = i * 3 - 6
    gain.gain.value = 0.22 / (i + 1)
    osc.connect(gain).connect(filter)
    osc.start()
  })
}

export async function setAmbient(on) {
  if (!ctx) {
    if (!on) return
    build()
  }
  if (on) await ctx.resume()
  const now = ctx.currentTime
  master.gain.cancelScheduledValues(now)
  master.gain.setValueAtTime(master.gain.value, now)
  master.gain.linearRampToValueAtTime(on ? 0.22 : 0, now + (on ? 2 : 0.6))
}
