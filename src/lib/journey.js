import { ScrollTrigger } from './gsap.js'
import { STOPS } from './world.js'

export const STOP_IDS = Object.keys(STOPS)

/* How far the page has travelled towards each stop, from 0 to 1.
   The camera reads this on every frame. */
export const journey = {
  progress: STOP_IDS.map((_, i) => (i === 0 ? 1 : 0)),
  velocity: 0,
}

export function connectJourney() {
  const triggers = STOP_IDS.slice(1).map((id, i) =>
    ScrollTrigger.create({
      trigger: `#${id}`,
      start: 'top bottom',
      end: 'top 20%',
      onUpdate: (self) => {
        journey.progress[i + 1] = self.progress
        journey.velocity = self.getVelocity()
      },
      onRefresh: (self) => { journey.progress[i + 1] = self.progress },
    }),
  )
  return () => triggers.forEach((t) => t.kill())
}
