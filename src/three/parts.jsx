import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { DARK, haloTexture, NEON, ROCK, seeded, windowTexture } from './materials.js'
import { ZONES } from '../lib/world.js'

/* Groups its children at a zone and skips drawing them while the camera is far away. */
export function Zone({ id, range = 78, children }) {
  const ref = useRef()
  const [seen, setSeen] = useState(id === 'home')
  useFrame(({ camera }) => {
    const [x, y, z] = ZONES[id]
    const near = Math.hypot(camera.position.x - x, camera.position.y - y, camera.position.z - z) < range
    ref.current.visible = near
    if (near && !seen) setSeen(true)
  })
  return <group ref={ref} position={ZONES[id]}>{seen && children}</group>
}

/* True when a 3D object should react: it is drawn, and no page control is in the way. */
export const isFree = (event) => {
  for (let o = event.object; o; o = o.parent) if (!o.visible) return false
  return !event.nativeEvent.target.closest?.('a, button, input, textarea, dialog, .panel, .card, .hud')
}

export function Halo({ color = '#8b5cf6', size = 3, opacity = 0.6, ...props }) {
  return (
    <sprite scale={size} {...props}>
      <spriteMaterial map={haloTexture()} color={color} opacity={opacity} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
    </sprite>
  )
}

const rockGeometry = (() => {
  const cache = {}
  return (seed) =>
    (cache[seed] ??= (() => {
      const random = seeded(seed * 97 + 13)
      const geometry = new THREE.ConeGeometry(1, 1.5, 11, 5)
      const p = geometry.attributes.position
      const moved = {}
      for (let i = 0; i < p.count; i++) {
        const key = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`
        moved[key] ??= [0.78 + random() * 0.4, (random() - 0.5) * 0.16]
        const top = p.getY(i) < -0.74
        p.setXYZ(i, p.getX(i) * (top ? 1 : moved[key][0]), p.getY(i) + (top ? 0 : moved[key][1]), p.getZ(i) * (top ? 1 : moved[key][0]))
      }
      geometry.rotateX(Math.PI)
      geometry.computeVertexNormals()
      return geometry
    })())
})()

/* A floating rock with a lit hexagonal deck. The deck surface is at y = 0. */
export function Island({ radius = 2, seed = 1, children, ...props }) {
  return (
    <group {...props}>
      <mesh geometry={rockGeometry(seed % 4)} material={ROCK} position={[0, -0.75 * radius * 0.9 - 0.2, 0]} scale={[radius * 0.96, radius * 0.9, radius * 0.96]} rotation-y={seed} />
      <mesh material={DARK} position-y={-0.1}><cylinderGeometry args={[radius, radius * 0.95, 0.2, 6]} /></mesh>
      <mesh material={NEON} position-y={-0.02} rotation-x={Math.PI / 2} rotation-z={Math.PI / 6}><torusGeometry args={[radius * 1.005, 0.022, 4, 6]} /></mesh>
      {children}
    </group>
  )
}

/* All the buildings of a zone in a single draw call. items: [x, y, z, width, height] */
export function Buildings({ items }) {
  const ref = useRef()
  useEffect(() => {
    const o = new THREE.Object3D()
    items.forEach(([x, y, z, w, h], i) => {
      o.position.set(x, y + h / 2, z)
      o.scale.set(w, h, w)
      o.updateMatrix()
      ref.current.setMatrixAt(i, o.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
    ref.current.computeBoundingSphere()
  }, [items])
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, items.length]}>
      <boxGeometry />
      <meshStandardMaterial color="#1a1038" metalness={0.6} roughness={0.4} emissive="#ffffff" emissiveIntensity={0.95} emissiveMap={windowTexture()} />
    </instancedMesh>
  )
}

/* Loads an image into a texture without suspending the rest of the scene. */
export function useImage(src) {
  const [texture, setTexture] = useState(null)
  useEffect(() => {
    if (!src) return
    let alive = true
    const loaded = new THREE.TextureLoader().load(src, (t) => {
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = 4
      if (alive) setTexture(t)
    })
    return () => { alive = false; loaded.dispose() }
  }, [src])
  return texture
}

/* A holographic screen with a glowing frame. */
export function Screen({ texture, width = 3.2, height = 1.8, brightness = 0.9, frame = NEON, children, ...props }) {
  const bars = useMemo(() => {
    const t = 0.03
    return [[0, height / 2, width + t, t], [0, -height / 2, width + t, t], [-width / 2, 0, t, height + t], [width / 2, 0, t, height + t]]
  }, [width, height])
  return (
    <group {...props}>
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial key={texture ? 'image' : 'empty'} map={texture} color={texture ? new THREE.Color(brightness, brightness, brightness) : '#150a30'} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
      {bars.map(([x, y, w, h], i) => (
        <mesh key={i} position={[x, y, 0]} material={frame}><boxGeometry args={[w, h, 0.03]} /></mesh>
      ))}
      {children}
    </group>
  )
}

/* Bobs gently up and down. */
export function Drift({ height = 0.15, speed = 0.7, phase = 0, children, ...props }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + phase
    ref.current.position.y = Math.sin(t) * height
    ref.current.rotation.z = Math.sin(t * 0.7) * height * 0.08
  })
  return <group {...props}><group ref={ref}>{children}</group></group>
}

export function Spin({ speed = 0.2, axis = 'y', children, ...props }) {
  const ref = useRef()
  useFrame((_, delta) => { ref.current.rotation[axis] += Math.min(delta, 0.05) * speed })
  return <group {...props}><group ref={ref}>{children}</group></group>
}
