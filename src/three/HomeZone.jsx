import { useMemo } from 'react'
import * as THREE from 'three'
import Avatar from './Avatar.jsx'
import Planet from './Planet.jsx'
import { NEON, NEON_SOFT, seeded } from './materials.js'
import { Buildings, Drift, Halo, Island, Spin, Zone } from './parts.jsx'

const BIG = ['#0c0524', '#4c1d95', '#8b5cf6', '#e9d5ff']
const MOON = ['#0b0a24', '#3730a3', '#818cf8', '#e0e7ff']
const TOWERS = [[-1.15, 0, -0.75, 0.3, 1.0], [-1.5, 0, -0.25, 0.26, 0.6], [1.2, 0, -0.8, 0.32, 1.25], [1.55, 0, -0.3, 0.24, 0.7], [0.75, 0, -1.3, 0.26, 0.85], [-0.7, 0, -1.35, 0.3, 0.7]]

/* A ring made of single grains of light. */
export function DustRing({ inner, outer, count, size = 0.03, color = '#c084fc' }) {
  const geometry = useMemo(() => {
    const random = seeded(count)
    const at = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = inner + ((random() + random()) / 2) * (outer - inner)
      const a = random() * Math.PI * 2
      at.set([Math.cos(a) * r, (random() - 0.5) * 0.06, Math.sin(a) * r], i * 3)
    }
    return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(at, 3))
  }, [inner, outer, count])
  return (
    <points geometry={geometry}>
      <pointsMaterial size={size} color={color} transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
    </points>
  )
}

export default function HomeZone({ small, pointer }) {
  return (
    <Zone id="home" range={70}>
      <Drift height={0.07}>
        <Island radius={1.95} seed={2}><Buildings items={TOWERS} /></Island>
      </Drift>
      <Avatar pointer={pointer} position={[0, 1.5, 0.35]} scale={1.12} />
      <Halo position={[0, 1.6, -1.2]} size={7.5} color="#7c3aed" opacity={0.55} />
      <pointLight position={[0, 1.2, 1.8]} color="#c084fc" intensity={9} distance={7} />

      {/* Energy rings around the character */}
      <group position={[0, 1.55, 0.2]}>
        <Spin speed={0.5} rotation={[0.35, 0, 0.18]}>
          <mesh material={NEON} rotation-x={Math.PI / 2}><torusGeometry args={[2.05, 0.016, 8, 110, Math.PI * 1.55]} /></mesh>
          <DustRing inner={2.0} outer={2.45} count={small ? 260 : 800} />
        </Spin>
        <Spin speed={-0.35} rotation={[-0.42, 0, -0.5]}>
          <mesh material={NEON_SOFT} rotation-x={Math.PI / 2}><torusGeometry args={[2.5, 0.012, 8, 110, Math.PI * 1.2]} /></mesh>
          <mesh position={[2.5, 0, 0]} material={NEON}><octahedronGeometry args={[0.09]} /></mesh>
        </Spin>
      </group>

      <Planet radius={4.6} colors={BIG} seed={3} band={2} octaves={small ? 3 : 5} segments={small ? 40 : 72} spin={0.02} position={[10.5, 4.6, -27]} />
      <group position={[10.5, 4.6, -27]} rotation={[0.42, 0, -0.34]}>
        <Spin speed={0.03}><DustRing inner={6.2} outer={8.6} count={small ? 1500 : 4200} size={0.075} color="#a78bfa" /></Spin>
      </group>
      <Planet radius={0.85} colors={MOON} seed={8} octaves={3} segments={32} position={[-12.5, -7.4, -15]} />
      <Planet radius={0.5} colors={MOON} seed={5} octaves={3} segments={24} position={[2.4, 6.2, -16]} />
      <Drift phase={2} height={0.3} position={[7.4, -2.6, -7]}><Island radius={0.9} seed={3}><Buildings items={[[0, 0, 0, 0.28, 0.9], [0.35, 0, 0.2, 0.2, 0.5]]} /></Island></Drift>
    </Zone>
  )
}
