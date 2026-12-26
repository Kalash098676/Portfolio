/* The map of the universe. Everything in 3D is placed relative to a zone, and
   the camera flies from zone to zone as the page scrolls. */
export const ZONES = {
  home: [0, 0, 0],
  about: [30, -8, -36],
  skills: [-6, -16, -88],
  projects: [-48, -26, -146],
  analytics: [24, -34, -196],
  achievements: [66, -42, -246],
  contact: [12, -52, -300],
}

/* One stop for each section of the page (keys are element ids).
   pos and look are relative to the zone. light is the brightness of the scene. */
export const STOPS = {
  home: {
    zone: 'home',
    wide: { pos: [-2.7, 1.7, 9.6], look: [-2.7, 1.15, 0], light: 1 },
    tall: { pos: [0, -0.7, 15.5], look: [0, -1.2, 0], light: 1 },
  },
  about: {
    zone: 'about',
    wide: { pos: [3.4, 1.9, 8.2], look: [2.9, 0.9, 0], light: 0.9 },
    tall: { pos: [0, 0.4, 15], look: [0, -2.6, 0], light: 0.4 },
  },
  skills: {
    zone: 'skills',
    wide: { pos: [0, 1.4, 21], look: [0, 0.5, 0], light: 1 },
    tall: { pos: [0, 0.6, 12], look: [0, -1.7, 0], light: 1 },
  },
  projects: {
    zone: 'projects',
    wide: { pos: [-4.5, 6.5, 24], look: [-3.6, 3.7, -4], light: 1 },
    tall: { pos: [0, 8, 32], look: [0, 3.6, -4], light: 0.95 },
  },
  'project-list': {
    zone: 'projects',
    wide: { pos: [13, 12, 20], look: [3, -1, -6], light: 0.3 },
    tall: { pos: [8, 12, 26], look: [2, -1, -6], light: 0.22 },
  },
  analytics: {
    zone: 'analytics',
    wide: { pos: [-5.5, 3.6, 13], look: [-5, 0.6, 0], light: 0.4 },
    tall: { pos: [0, 4, 18], look: [0, -1, 0], light: 0.14 },
  },
  achievements: {
    zone: 'achievements',
    wide: { pos: [-5, 2.5, 17], look: [-4.4, 0.2, 0], light: 0.6 },
    tall: { pos: [0, 5, 24], look: [0, -3, 0], light: 0.25 },
  },
  contact: {
    zone: 'contact',
    wide: { pos: [-2.9, 0.2, 10.4], look: [-2.9, 0, 0], light: 1 },
    tall: { pos: [0, 0.4, 15], look: [0, 0, 0], light: 0.36 },
  },
}

/* Ten floating islands, one for each web project, in the order of webProjects. */
export const ISLANDS = [
  [0, 0.9, 2], [-7.4, 0, 0], [7.4, 0.3, 0], [-4, 2.6, -8], [4.2, 2.2, -8.5],
  [-12.4, 2.4, -7.5], [12.4, 2.8, -7.5], [-8.6, 5, -16.5], [0, 5.4, -17.5], [8.8, 5.2, -16.5],
]

/* Six skill planets, in the order of `planets`. */
export const PLANETS = [
  [-9.2, 0.2, 0], [-5.5, 2.5, -1.5], [-1.8, 0.6, 0], [1.8, 2.7, -1.5], [5.5, 0.5, 0], [9.2, 2.3, -1.5],
]

export const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
