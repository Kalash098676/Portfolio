import { createInstruments } from './instruments.js'

/* Background music for a small band: guitar, piano, flute, bells, bass, strings
   and soft percussion. It moves between slow and fast parts and between low and
   high notes. No audio context exists until the visitor turns the music on. */

const VOLUME = 0.9

/* Notes are MIDI numbers (60 is middle C). Each chord goes from bass to top. */
const CHORDS = [
  [48, 52, 55, 62, 67], // Cadd9
  [47, 50, 55, 62, 67], // G/B
  [45, 52, 55, 60, 67], // Am7
  [41, 48, 57, 60, 64], // Fmaj7
  [48, 55, 60, 64, 67], // C
  [43, 50, 55, 59, 67], // G
  [41, 48, 57, 60, 67], // Fadd9
  [43, 50, 55, 60, 62], // Gsus4
]

/* The tune, one row for each chord: [step, note, length in steps]. */
const TUNE = [
  [[0, 76, 4], [4, 79, 3]],
  [[0, 74, 6]],
  [[0, 72, 3], [3, 74, 2], [5, 76, 3]],
  [[0, 72, 6]],
  [[0, 79, 4], [4, 76, 4]],
  [[0, 74, 3], [3, 71, 4]],
  [[0, 69, 3], [3, 72, 4]],
  [[0, 74, 7]],
]

/* Fingerpicking: which string is plucked on each of the eight steps. null is a rest. */
const PICKING = [
  [0, 2, 3, 4, 3, 2, 3, 2],
  [0, 2, 4, 3, 1, 2, 3, 2],
  [0, 3, 2, 4, null, 3, 2, null],
]

/* The parts of the piece. step is the time between two notes in seconds, so a
   smaller number is faster. Add, remove or reorder parts here. */
const PARTS = [
  { name: 'Dawn', bars: 8, step: 0.46, play: ['guitar', 'strings'] },
  { name: 'Flow', bars: 8, step: 0.35, play: ['guitar', 'bass', 'flute'] },
  { name: 'Flight', bars: 16, step: 0.24, play: ['guitar', 'bass', 'bells', 'percussion', 'pianoTune'] },
  { name: 'Drift', bars: 8, step: 0.5, play: ['piano', 'lowStrings', 'flute'] },
]
const TOTAL = PARTS.reduce((sum, part) => sum + part.bars, 0)

/* What each player does during one bar. */
const PLAYERS = {
  guitar: (band, { chord, bar, at, step }) => PICKING[bar % PICKING.length].forEach((string, i) => {
    if (string !== null) band.guitar(chord[string], at(i), string === 0 ? 1 : string === 4 ? 0.85 : 0.6, (8 - i) * step)
  }),
  bass: (band, { chord, at, step }) => {
    band.bass(chord[0] - 12, at(0), 1, step * 3.6)
    band.bass(chord[0] - 5, at(4), 0.7, step * 3.4)
  },
  strings: (band, { chord, at, step }) => [chord[1], chord[2], chord[3]].forEach((note) => band.strings(note, at(0), 1, step * 8)),
  lowStrings: (band, { chord, at, step }) => [chord[0] - 12, chord[0], chord[1]].forEach((note) => band.strings(note, at(0), 1.3, step * 8)),
  flute: (band, { tune, at, step }) => tune.forEach(([i, note, length]) => band.flute(note, at(i), 1, length * step)),
  piano: (band, { chord, at }) => [[0, 0], [2, 2], [3, 3], [4, 4], [6, 3]].forEach(([i, string]) => band.piano(chord[string], at(i), i ? 0.65 : 0.9)),
  pianoTune: (band, { tune, bar, at }) => { if (bar % 16 > 7) tune.forEach(([i, note]) => band.piano(note, at(i), 0.8)) },
  bells: (band, { chord, at }) => [2, 4, 3, 4, 2, 3, 4, 3].forEach((string, i) => { if (i % 4 !== 0) band.bell(chord[string] + 12, at(i), i % 2 ? 0.75 : 0.5) }),
  percussion: (band, { at }) => {
    for (let i = 0; i < 8; i++) band.shaker(0, at(i), i % 2 ? 1 : 0.5)
    band.drum(0, at(0), 1)
    band.drum(0, at(5), 0.55)
  },
}

/* Returns a function that plays one bar and gives back its length in seconds. */
export function createMusic(ctx, output) {
  const band = createInstruments(ctx, output)
  return (bar, start) => {
    let inPart = bar % TOTAL
    let index = 0
    while (inPart >= PARTS[index].bars) inPart -= PARTS[index++].bars
    const part = PARTS[index]
    // The tempo changes gradually over the first two bars of a part.
    const before = bar === 0 ? part.step : PARTS[(index || PARTS.length) - 1].step
    const step = before + (part.step - before) * Math.min(1, (inPart + 1) / 3)
    const scene = {
      bar: inPart,
      step,
      chord: CHORDS[inPart % CHORDS.length],
      tune: TUNE[inPart % TUNE.length],
      // Tiny differences in timing keep it human.
      at: (i) => start + i * step + Math.random() * 0.014,
    }
    part.play.forEach((player) => PLAYERS[player](band, scene))
    return step * 8
  }
}

let ctx
let master
let playBar
let bar = 0
let nextBar = 0
let timer
let wanted = false

function build() {
  ctx = new AudioContext()
  master = ctx.createGain()
  master.gain.value = 0
  master.connect(ctx.destination)
  playBar = createMusic(ctx, master)
  // Be quiet while the visitor is in another tab.
  document.addEventListener('visibilitychange', () => {
    if (wanted) document.hidden ? ctx.suspend() : ctx.resume()
  })
}

function schedule() {
  while (nextBar < ctx.currentTime + 3) {
    nextBar += playBar(bar, nextBar)
    bar += 1
  }
}

export async function setAmbient(on) {
  wanted = on
  clearInterval(timer)
  if (!ctx) {
    if (!on) return
    build()
  }
  if (on) {
    await ctx.resume()
    if (!wanted) return
    nextBar = Math.max(nextBar, ctx.currentTime + 0.1)
    schedule()
    clearInterval(timer)
    timer = setInterval(schedule, 1000)
  }
  const now = ctx.currentTime
  master.gain.cancelScheduledValues(now)
  master.gain.setValueAtTime(master.gain.value, now)
  master.gain.linearRampToValueAtTime(on ? VOLUME : 0, now + (on ? 1.5 : 0.8))
  // Stop using the processor once the fade-out has finished.
  if (!on) setTimeout(() => { if (!wanted) ctx.suspend() }, 1000)
}
