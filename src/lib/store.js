import { useSyncExternalStore } from 'react'
import { webProjects } from '../data/projects.js'
import { add, ISLANDS, STOPS, ZONES } from './world.js'

/* State shared by the page and the 3D scene. */
let state = {
  scene: 'loading', // 'loading' | 'ready' | 'failed'
  explore: false,
  stop: 0, // index in TOUR
  planet: 0, // selected skill planet
  project: null, // project shown in the detail window
}
const listeners = new Set()

export const getState = () => state
export function setState(patch) {
  state = { ...state, ...patch }
  listeners.forEach((listener) => listener())
}
export const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export const useStore = (select) => useSyncExternalStore(subscribe, () => select(state))

/* The stops of Explore mode: each world, plus every project island. */
const place = (id, title, text, pos, look) => ({
  id, title, text, pos: add(ZONES[STOPS[id].zone], pos), look: add(ZONES[STOPS[id].zone], look),
})
export const TOUR = [
  place('home', 'Home Island', 'Where the journey starts. Drag to look around, and use the arrows to fly on.', [0, 1.8, 9.5], [0, 1.1, 0]),
  place('about', 'Identity Station', 'My digital workspace, with live screens.', [0, 2, 8.5], [0, 1, 0]),
  place('skills', 'Technology Galaxy', 'Six planets of skills. Select one to see its technologies.', [0, 3, 19], [0, 1, 0]),
  ...webProjects.map((project, i) => ({
    id: 'projects',
    title: project.title,
    text: project.description,
    project,
    pos: add(ZONES.projects, add(ISLANDS[i], [0, 2.3, 7.6])),
    look: add(ZONES.projects, add(ISLANDS[i], [0, 1.5, 0])),
  })),
  place('analytics', 'Business Intelligence Lab', 'Dashboards built in Power BI and Tableau.', [0, 3.4, 13], [0, 1.6, 0]),
  place('achievements', 'Achievement Station', 'Experience, education and certifications in orbit.', [0, 3, 16], [0, 0.4, 0]),
  place('contact', 'Communication Portal', 'The last stop. Send me a message.', [0, 0.6, 11], [0, 0, 0]),
]

export const startExplore = (stop = 0) => setState({ explore: true, stop })
export const stopExplore = () => setState({ explore: false })
export const moveTour = (step) => setState({ stop: (state.stop + step + TOUR.length) % TOUR.length })
export const openProject = (project) => setState({ project })
