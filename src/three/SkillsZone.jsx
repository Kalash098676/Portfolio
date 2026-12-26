import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { planets } from '../data/portfolio.js'
import { PLANETS } from '../lib/world.js'
import { setState, useStore } from '../lib/store.js'
import { DustRing } from './HomeZone.jsx'
import { labelTexture, NEON_SOFT } from './materials.js'
import { isFree, Spin, Zone } from './parts.jsx'
import Planet from './Planet.jsx'

const { damp } = THREE.MathUtils

function System({ planet, index, small }) {
  const active = useStore((s) => s.planet === index)
  const group = useRef()
  const moons = useRef()
  const glow = useRef(0)
  const labels = useMemo(() => planet.tech.map((n) => labelTexture(n, { width: 360, height: 112, size: 46, pill: true })), [planet])
  const orbit = 1.95

  useFrame(({ clock }, delta) => {
    glow.current = damp(glow.current, active ? 1 : 0, 6, delta)
    group.current.scale.setScalar(0.82 + glow.current * 0.36)
    const count = planet.tech.length
    moons.current.children.forEach((moon, i) => {
      const a = clock.elapsedTime * 0.28 + (i / count) * Math.PI * 2
      moon.position.set(Math.cos(a) * orbit, Math.sin(a * 2 + index) * 0.42 + (i % 2 ? 0.42 : -0.42), Math.sin(a) * orbit)
      // Technologies unfold around the selected planet only.
      moon.material.opacity = glow.current * (0.55 + 0.45 * Math.sin(a))
      moon.visible = glow.current > 0.02
    })
  })

  return (
    <group ref={group} position={PLANETS[index]}>
      <Planet radius={1.05} colors={planet.colors} seed={index * 2.7 + 1} band={index % 2 ? 2.4 : 1} octaves={3} segments={small ? 32 : 48} glow={glow} />
      <mesh
        onPointerOver={(e) => isFree(e) && e.pointerType === 'mouse' && setState({ planet: index })}
        onClick={(e) => isFree(e) && setState({ planet: index })}
        visible
      >
        <sphereGeometry args={[1.35, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <group rotation={[0.3 + index * 0.1, 0, index % 2 ? 0.35 : -0.3]}>
        <mesh material={NEON_SOFT} rotation-x={Math.PI / 2}><torusGeometry args={[1.5, 0.008, 6, 90]} /></mesh>
        {active && <Spin speed={0.7}><DustRing inner={1.35} outer={2.0} count={small ? 200 : 520} size={0.035} color={planet.colors[2]} /></Spin>}
      </group>
      <group ref={moons}>
        {labels.map((map, i) => (
          <sprite key={planet.tech[i]} scale={[1.18, 0.367, 1]}>
            <spriteMaterial map={map} transparent opacity={0} depthWrite={false} toneMapped={false} />
          </sprite>
        ))}
      </group>
    </group>
  )
}

export default function SkillsZone({ small }) {
  return <Zone id="skills">{planets.map((planet, i) => <System key={planet.name} planet={planet} index={i} small={small} />)}</Zone>
}
