/* Every instrument is simulated in the browser. No recordings are downloaded. */

export const hertz = (note) => 440 * 2 ** ((note - 69) / 12)

/* One plucked nylon string (Karplus-Strong): a short burst of soft noise runs
   around a loop as long as the string, losing a little brightness each time. */
export function pluckString(rate, frequency) {
  const seconds = 4.5
  const out = new Float32Array(Math.floor(rate * seconds))
  const period = rate / frequency - 0.5 // the averaging below adds half a sample
  const whole = Math.floor(period)
  const part = period - whole

  // The burst is smoothed like a fingertip, and shaped by where the string is plucked.
  const burst = new Float32Array(whole)
  let soft = 0
  let softer = 0
  for (let i = 0; i < whole; i++) {
    soft += (Math.random() * 2 - 1 - soft) * 0.32
    softer += (soft - softer) * 0.45
    burst[i] = softer
  }
  const pick = Math.floor(whole * 0.22)
  const mean = burst.reduce((sum, v) => sum + v, 0) / whole
  const loss = 10 ** (-3 / (frequency * (frequency < 150 ? 5.5 : 4.2)))
  const at = (n) => (n < 0 ? 0 : out[n])
  let peak = 0
  for (let n = 0; n < out.length; n++) {
    const input = n < whole ? burst[n] - mean - 0.8 * (burst[(n - pick + whole) % whole] - mean) : 0
    const now = at(n - whole) * (1 - part) + at(n - whole - 1) * part
    const before = at(n - whole - 1) * (1 - part) + at(n - whole - 2) * part
    out[n] = input + loss * 0.5 * (now + before)
    peak = Math.max(peak, Math.abs(out[n]))
  }
  const fadeIn = rate * 0.003
  const fadeOut = rate * 0.4
  for (let n = 0; n < out.length; n++) out[n] *= Math.min(1, n / fadeIn, (out.length - n) / fadeOut) / peak
  return out
}

const noise = (ctx, seconds) => {
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  return buffer
}

/* Connects all instruments to a shared soft room. Each one is a function that
   plays a single note: (note, start in seconds, strength from 0 to 1, length in seconds). */
export function createInstruments(ctx, output) {
  const filter = (type, frequency, q = 0.4, gain = 0) => {
    const node = ctx.createBiquadFilter()
    node.type = type
    node.frequency.value = frequency
    node.Q.value = q
    node.gain.value = gain
    return node
  }

  const mix = filter('lowpass', 5200)
  mix.connect(output)
  const length = Math.floor(ctx.sampleRate * 2.8)
  const room = ctx.createBuffer(2, length, ctx.sampleRate)
  for (let side = 0; side < 2; side++) {
    const data = room.getChannelData(side)
    let smooth = 0
    for (let i = 0; i < length; i++) {
      smooth += (Math.random() * 2 - 1 - smooth) * 0.3
      data[i] = smooth * Math.min(1, i / 700) * (1 - i / length) ** 3
    }
  }
  const reverb = ctx.createConvolver()
  reverb.buffer = room
  reverb.connect(mix)

  // A channel has its own place from left to right and its own amount of room.
  const channel = (position, echo, ...effects) => {
    const pan = ctx.createStereoPanner()
    const send = ctx.createGain()
    pan.pan.value = position
    send.gain.value = echo
    pan.connect(mix)
    pan.connect(send).connect(reverb)
    return effects.reduceRight((next, node) => { node.connect(next); return node }, pan)
  }

  const tone = (type, frequency, start, stop, target, shape, tune) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(frequency, start)
    gain.gain.setValueAtTime(0, start)
    shape(gain.gain)
    tune?.(osc)
    osc.connect(gain).connect(target)
    osc.start(start)
    osc.stop(stop)
    osc.onended = () => gain.disconnect()
  }
  const struck = (level, start, attack, fade) => (g) => {
    g.linearRampToValueAtTime(level, start + attack)
    g.exponentialRampToValueAtTime(0.0001, start + fade)
  }

  const guitarOut = channel(-0.2, 0.32, filter('peaking', 190, 0.9, 3.5), filter('lowpass', 3200))
  const pianoOut = channel(0.18, 0.5, filter('lowpass', 2600))
  const fluteOut = channel(0.1, 0.65, filter('lowpass', 3000))
  const bellOut = channel(0.4, 0.6)
  const bassOut = channel(0, 0.05, filter('lowpass', 520))
  const stringsOut = channel(-0.1, 0.5, filter('lowpass', 780))
  const shakerOut = channel(0.3, 0.12, filter('bandpass', 4300, 0.8))
  const drumOut = channel(0, 0.12)

  const hiss = noise(ctx, 1)
  const cache = new Map()
  const string = (note) => {
    if (!cache.has(note)) {
      const data = pluckString(ctx.sampleRate, hertz(note))
      const buffer = ctx.createBuffer(1, data.length, ctx.sampleRate)
      buffer.copyToChannel(data, 0)
      cache.set(note, buffer)
    }
    return cache.get(note)
  }
  const burst = (buffer, start, seconds, target, shape) => {
    const source = ctx.createBufferSource()
    const gain = ctx.createGain()
    source.buffer = buffer
    source.loop = buffer === hiss
    gain.gain.setValueAtTime(0, start)
    shape(gain.gain)
    source.connect(gain).connect(target)
    source.start(start)
    source.stop(start + seconds)
    source.onended = () => gain.disconnect()
  }

  return {
    guitar(note, start, strength, hold) {
      burst(string(note), start, hold + 2.2, guitarOut, (g) => {
        g.setValueAtTime(strength * 0.3, start)
        g.setTargetAtTime(0, start + hold, 0.35)
      })
    },
    piano(note, start, strength) {
      ;[[1, 1, 3.4], [2, 0.24, 1.6], [3, 0.06, 0.8]].forEach(([overtone, level, fade]) =>
        tone('sine', hertz(note) * overtone, start, start + fade, pianoOut, struck(0.15 * strength * level, start, 0.018, fade - 0.05)))
    },
    flute(note, start, strength, hold) {
      const end = start + hold
      const breathe = (level) => (g) => {
        g.linearRampToValueAtTime(level, start + 0.12)
        g.setValueAtTime(level, Math.max(start + 0.12, end - 0.12))
        g.linearRampToValueAtTime(0, end + 0.18)
      }
      // The vibrato grows slowly, as a player's breath does.
      const vibrato = (osc) => {
        const wave = ctx.createOscillator()
        const depth = ctx.createGain()
        wave.frequency.value = 4.8
        depth.gain.setValueAtTime(0, start)
        depth.gain.linearRampToValueAtTime(9, start + 0.9)
        wave.connect(depth).connect(osc.detune)
        wave.start(start)
        wave.stop(end + 0.2)
      }
      tone('sine', hertz(note), start, end + 0.2, fluteOut, breathe(0.075 * strength), vibrato)
      tone('triangle', hertz(note) * 2, start, end + 0.2, fluteOut, breathe(0.01 * strength), vibrato)
      burst(hiss, start, hold + 0.2, fluteOut, breathe(0.0022 * strength))
    },
    bell(note, start, strength) {
      tone('sine', hertz(note), start, start + 1.7, bellOut, struck(0.13 * strength, start, 0.005, 1.6))
      tone('sine', hertz(note) * 2.76, start, start + 0.35, bellOut, struck(0.02 * strength, start, 0.004, 0.3))
    },
    bass(note, start, strength, hold) {
      const shape = (level) => (g) => {
        g.linearRampToValueAtTime(level, start + 0.03)
        g.exponentialRampToValueAtTime(level * 0.35, start + hold)
        g.linearRampToValueAtTime(0, start + hold + 0.12)
      }
      tone('triangle', hertz(note), start, start + hold + 0.15, bassOut, shape(0.17 * strength))
      tone('sine', hertz(note) * 2, start, start + hold + 0.15, bassOut, shape(0.06 * strength))
    },
    strings(note, start, strength, hold) {
      for (const drift of [-5, 5])
        tone('sawtooth', hertz(note), start, start + hold + 1.3, stringsOut, (g) => {
          g.linearRampToValueAtTime(0.042 * strength, start + hold * 0.45)
          g.setValueAtTime(0.042 * strength, start + hold)
          g.linearRampToValueAtTime(0, start + hold + 1.2)
        }, (osc) => { osc.detune.value = drift })
    },
    shaker(_, start, strength) {
      burst(hiss, start, 0.12, shakerOut, struck(0.16 * strength, start, 0.02, 0.11))
    },
    drum(_, start, strength) {
      tone('sine', 95, start, start + 0.35, drumOut, struck(0.2 * strength, start, 0.006, 0.32), (osc) => osc.frequency.exponentialRampToValueAtTime(52, start + 0.12))
    },
  }
}
