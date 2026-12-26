import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { journey, STOP_IDS } from '../lib/journey.js'
import { getState, subscribe, TOUR } from '../lib/store.js'
import { add, PLANETS, STOPS, ZONES } from '../lib/world.js'

const { clamp, damp, lerp, smootherstep } = THREE.MathUtils
const KEYS = ['px', 'py', 'pz', 'lx', 'ly', 'lz', 'light']

const absolute = Object.fromEntries(
  STOP_IDS.map((id) => [id, Object.fromEntries(['wide', 'tall'].map((layout) => {
    const { pos, look, light } = STOPS[id][layout]
    const zone = ZONES[STOPS[id].zone]
    return [layout, [...add(zone, pos), ...add(zone, look), light]]
  }))]),
)

/* Flies the camera. Scrolling blends between the section stops. In Explore mode
   it visits the tour stops instead, and dragging or zooming orbits around them. */
export default function CameraRig({ still, pointer }) {
  const { camera, gl, size, invalidate } = useThree()
  const view = useRef(null)
  const goal = useRef({})
  const orbit = useRef({ yaw: 0, pitch: 0, zoom: 1, drag: null })
  const warp = useRef(0)
  const shift = useRef(0)

  useEffect(() => {
    const o = orbit.current
    let last = getState()
    const stopListening = subscribe(() => {
      const now = getState()
      if (now.stop !== last.stop || now.explore !== last.explore) Object.assign(o, { yaw: 0, pitch: 0, zoom: 1, drag: null })
      last = now
      invalidate()
    })
    const down = (e) => {
      if (getState().explore && !getState().project && !e.target.closest('.hud button, .hud a, dialog')) o.drag = [e.clientX, e.clientY]
    }
    const move = (e) => {
      if (e.pointerType !== 'touch') {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1
        pointer.y = 1 - (e.clientY / window.innerHeight) * 2
        pointer.force = 1
      }
      if (!o.drag) return
      o.yaw = clamp(o.yaw - (e.clientX - o.drag[0]) * 0.005, -1.3, 1.3)
      o.pitch = clamp(o.pitch + (e.clientY - o.drag[1]) * 0.004, -0.3, 0.8)
      o.drag = [e.clientX, e.clientY]
      invalidate()
    }
    const up = () => { o.drag = null }
    const wheel = (e) => {
      if (!getState().explore || getState().project) return
      o.zoom = clamp(o.zoom + e.deltaY * 0.0008, 0.6, 1.6)
      invalidate()
    }
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    window.addEventListener('wheel', wheel, { passive: true })
    return () => {
      stopListening()
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      window.removeEventListener('wheel', wheel)
    }
  }, [invalidate, pointer])

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const g = goal.current
    const { explore, stop, planet } = getState()
    const tall = size.width / size.height < 1 || size.width <= 820
    const layout = tall ? 'tall' : 'wide'

    if (explore) {
      const { pos, look } = TOUR[stop]
      const o = orbit.current
      const v = new THREE.Vector3(...pos).sub(new THREE.Vector3(...look)).multiplyScalar(o.zoom * (tall ? 1.7 : 1))
      const s = new THREE.Spherical().setFromVector3(v)
      s.theta += o.yaw
      s.phi = clamp(s.phi - o.pitch, 0.4, 2)
      v.setFromSpherical(s)
      Object.assign(g, { px: look[0] + v.x, py: look[1] + v.y, pz: look[2] + v.z, lx: look[0], ly: look[1], lz: look[2], light: 1 })
    } else {
      STOP_IDS.forEach((id, i) => {
        const t = still ? (i ? 0 : 1) : i === 0 ? 1 : smootherstep(journey.progress[i], 0, 1)
        absolute[id][layout].forEach((value, k) => { g[KEYS[k]] = lerp(g[KEYS[k]] ?? value, value, t) })
      })
      // On phones the camera slides along to the selected planet.
      if (tall) {
        const i = STOP_IDS.indexOf('skills')
        const near = smootherstep(journey.progress[i], 0, 1) * (1 - smootherstep(journey.progress[i + 1], 0, 1))
        shift.current = still ? 0 : damp(shift.current, PLANETS[planet][0], 5, delta)
        g.px += shift.current * near
        g.lx += shift.current * near
        g.py += (PLANETS[planet][1] - 0.4) * near
        g.ly += (PLANETS[planet][1] - 0.4) * near
      }
    }

    // Long flights in Explore mode are slower and smoother than scrolling.
    if (!view.current || still) view.current = { ...g }
    const v = view.current
    for (const k of KEYS) v[k] = damp(v[k], g[k], explore ? 2.3 : 3.4, delta)

    pointer.sx = damp(pointer.sx, pointer.x, 3, delta)
    pointer.sy = damp(pointer.sy, pointer.y, 3, delta)
    journey.velocity *= Math.exp(-5 * delta)
    const speed = Math.hypot(g.px - v.px, g.py - v.py, g.pz - v.pz)
    warp.current = damp(warp.current, Math.min(speed / 60, 1), 5, delta)
    camera.fov = 45 + warp.current * 14
    camera.updateProjectionMatrix()
    camera.position.set(v.px + pointer.sx * 0.3, v.py + pointer.sy * 0.2, v.pz)
    camera.lookAt(v.lx, v.ly, v.lz)
    gl.domElement.style.opacity = v.light.toFixed(3)
  }, -1)

  return null
}
