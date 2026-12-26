import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { profile } from '../data/portfolio.js'
import { webProjects } from '../data/projects.js'
import { DARK, HULL, labelTexture, LILAC, NEON } from './materials.js'
import { Drift, Halo, Island, Screen, Spin, useImage, Zone } from './parts.jsx'

const CODE = [
  ['const', ' developer = {'],
  ['  name:', ` '${profile.name}',`],
  ['  field:', " 'Information Technology',"],
  ['  builds:', " ['web apps', 'dashboards'],"],
  ['  stack:', " ['React', 'Node.js', 'MongoDB'],"],
  ['  analyses:', " ['Power BI', 'Tableau'],"],
  ['  exploring:', " 'machine learning',"],
  ['}', ''],
  ['', ''],
  ['export default', ' developer'],
]
const TERMINAL = ['$ whoami', profile.name.toLowerCase().replace(' ', '.'), '$ ls projects', ...webProjects.slice(0, 5).map((p) => p.title), '$ npm run build', 'ready.']

/* Text that types itself onto a canvas about eleven times a second. */
function useTyping(lines, { width, height, size, code }) {
  const { canvas, texture } = useMemo(() => {
    const el = document.createElement('canvas')
    el.width = width
    el.height = height
    const t = new THREE.CanvasTexture(el)
    t.colorSpace = THREE.SRGBColorSpace
    return { canvas: el, texture: t }
  }, [width, height])
  const clock = useRef({ next: 0, chars: 0 })
  const total = useMemo(() => lines.reduce((sum, l) => sum + (code ? l[0].length + l[1].length : l.length) + 1, 0), [lines, code])
  useEffect(() => () => texture.dispose(), [texture])
  useFrame(({ clock: { elapsedTime } }) => {
    if (elapsedTime < clock.current.next) return
    clock.current.next = elapsedTime + 0.09
    // Hold the finished text for a while, then start again.
    clock.current.chars = clock.current.chars > total + 90 ? 0 : clock.current.chars + 2
    let left = clock.current.chars
    const c = canvas.getContext('2d')
    c.fillStyle = '#0c0620'
    c.fillRect(0, 0, width, height)
    c.fillStyle = '#1e1140'
    c.fillRect(0, 0, width, 40)
    ;['#f472b6', '#c084fc', '#818cf8'].forEach((dot, i) => {
      c.fillStyle = dot
      c.beginPath()
      c.arc(24 + i * 24, 20, 7, 0, 7)
      c.fill()
    })
    c.font = `500 ${size}px ui-monospace, Consolas, monospace`
    lines.forEach((line, i) => {
      if (left <= 0) return
      const y = 40 + (i + 1.15) * size * 1.5
      const [a, b] = code ? line : [line, '']
      c.fillStyle = code ? '#c084fc' : line.startsWith('$') ? '#f5f3ff' : '#a78bfa'
      const first = a.slice(0, left)
      c.fillText(first, 26, y)
      if (left > a.length) {
        c.fillStyle = '#e4dcff'
        c.fillText(b.slice(0, left - a.length), 26 + c.measureText(a).width, y)
      }
      left -= a.length + b.length + 1
    })
    texture.needsUpdate = true
  })
  return texture
}

function ProjectMonitor() {
  const covers = webProjects.filter((p) => p.images.length)
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % Math.min(covers.length, 5)), 4500)
    return () => clearInterval(timer)
  }, [covers.length])
  return <Screen texture={useImage(covers[index].images[0])} width={2.0} height={1.13} position={[1.95, 1.62, -0.05]} rotation-y={-0.5} />
}

function FloatingTech() {
  const names = ['React', 'Node.js', 'MongoDB', 'Python', 'Power BI', 'Tableau']
  const textures = useMemo(() => names.map((n) => labelTexture(n, { width: 320, height: 104, size: 44, pill: true })), [])
  return names.map((name, i) => {
    const a = (i / names.length) * Math.PI * 2
    return (
      <sprite key={name} position={[Math.cos(a) * 3.3, Math.sin(i * 2.1) * 0.7, Math.sin(a) * 3.3]} scale={[1.0, 0.325, 1]}>
        <spriteMaterial map={textures[i]} transparent depthWrite={false} toneMapped={false} />
      </sprite>
    )
  })
}

export default function AboutZone({ small }) {
  const code = useTyping(CODE, { width: 768, height: 480, size: 26, code: true })
  const terminal = useTyping(TERMINAL, { width: 512, height: 480, size: 24 })
  return (
    <Zone id="about">
      <Drift height={0.06}>
        <Island radius={2.9} seed={1} />
        {/* Desk */}
        <mesh material={DARK} position={[0, 0.72, 0.35]}><boxGeometry args={[3.5, 0.08, 1.15]} /></mesh>
        <mesh material={NEON} position={[0, 0.72, 0.93]}><boxGeometry args={[3.5, 0.025, 0.012]} /></mesh>
        {[-1.55, 1.55].map((x) => <mesh key={x} material={DARK} position={[x, 0.34, 0.35]}><boxGeometry args={[0.1, 0.7, 0.9]} /></mesh>)}
        {/* Keyboard, mouse and mug */}
        <mesh material={DARK} position={[-0.1, 0.78, 0.66]}><boxGeometry args={[1.05, 0.05, 0.34]} /></mesh>
        <mesh material={NEON} position={[-0.1, 0.807, 0.66]}><boxGeometry args={[0.97, 0.006, 0.26]} /></mesh>
        <mesh material={HULL} position={[0.72, 0.79, 0.68]} scale={[0.07, 0.04, 0.11]}><sphereGeometry args={[1, 16, 16]} /></mesh>
        <mesh material={HULL} position={[-1.35, 0.86, 0.5]}><cylinderGeometry args={[0.1, 0.09, 0.2, 24]} /></mesh>
        {/* Holographic monitors */}
        <Screen texture={code} width={2.35} height={1.47} position={[0, 1.78, -0.3]} />
        <Screen texture={terminal} width={1.35} height={1.27} position={[-1.95, 1.62, -0.05]} rotation-y={0.5} />
        <ProjectMonitor />
        <mesh material={DARK} position={[0, 0.88, -0.32]}><cylinderGeometry args={[0.05, 0.22, 0.3, 24]} /></mesh>
        <pointLight position={[0, 1.7, 1.2]} color="#a855f7" intensity={7} distance={6} />
      </Drift>
      <Halo position={[0, 1.6, -1.8]} size={8} opacity={0.4} color="#6d28d9" />
      {!small && <Spin speed={0.12} position={[0, 1.7, 0]}><FloatingTech /></Spin>}
      {/* Rotating frame around the station */}
      <Spin speed={0.22} axis="z" position={[0, 1.4, -1.6]}>
        <mesh material={NEON}><torusGeometry args={[3.3, 0.018, 8, 6]} /></mesh>
        {[0, 1, 2].map((i) => <mesh key={i} material={LILAC} position={[Math.cos(i * 2.094) * 3.3, Math.sin(i * 2.094) * 3.3, 0]}><octahedronGeometry args={[0.08]} /></mesh>)}
      </Spin>
    </Zone>
  )
}
