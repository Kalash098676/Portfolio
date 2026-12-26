import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { webProjects } from '../data/projects.js'
import { openProject } from '../lib/store.js'
import { ISLANDS } from '../lib/world.js'
import { cardTexture, labelTexture, LILAC, NEON, NEON_SOFT, seeded } from './materials.js'
import { Buildings, Drift, Halo, Island, isFree, Screen, useImage, Zone } from './parts.jsx'

function ProjectIsland({ project, index }) {
  const [hover, setHover] = useState(false)
  const sign = useRef()
  const image = useImage(project.images[0])
  const drawn = useMemo(() => (project.images.length ? null : cardTexture(project.title, project.subtitle)), [project])
  const label = useMemo(() => labelTexture(project.title, { width: 640, height: 110, size: 60 }), [project])
  const towers = useMemo(() => {
    const random = seeded(index * 31 + 5)
    return Array.from({ length: 9 }, (_, i) => {
      const a = Math.PI + (i / 8) * Math.PI
      const r = 1.15 + random() * 0.75
      return [Math.cos(a) * r, 0, Math.sin(a) * r * 0.85 - 0.1, 0.2 + random() * 0.24, 0.5 + random() * 1.7]
    })
  }, [index])
  useFrame((_, delta) => {
    sign.current.scale.setScalar(THREE.MathUtils.damp(sign.current.scale.x, hover ? 1.12 : 1, 7, delta))
  })

  return (
    <Drift height={0.16} speed={0.55} phase={index * 1.3} position={ISLANDS[index]}>
      <Island radius={2.15} seed={index}>
        <Buildings items={towers} />
        {/* Projector */}
        <mesh material={NEON_SOFT} position={[0, 0.05, 0.55]}><cylinderGeometry args={[0.3, 0.42, 0.1, 6]} /></mesh>
        <Halo position={[0, 0.25, 0.55]} size={1.5} opacity={0.6} />
      </Island>
      <group
        ref={sign}
        position={[0, 1.75, 0.75]}
        onPointerOver={(e) => { if (isFree(e)) { setHover(true); document.body.style.cursor = 'pointer' } }}
        onPointerOut={() => { setHover(false); document.body.style.cursor = '' }}
        onClick={(e) => { if (isFree(e) && e.delta < 6) { e.stopPropagation(); openProject(project) } }}
      >
        <Screen texture={image ?? drawn} width={3.1} height={1.74} brightness={hover ? 1 : 0.78} frame={hover ? LILAC : NEON} />
        <mesh position={[0, -1.13, 0.02]}>
          <planeGeometry args={[2.6, 0.447]} />
          <meshBasicMaterial map={label} transparent depthWrite={false} toneMapped={false} />
        </mesh>
      </group>
    </Drift>
  )
}

/* Light bridges between neighbouring islands. */
const LINKS = [[0, 1], [0, 2], [1, 3], [2, 4], [1, 5], [2, 6], [3, 4], [5, 7], [3, 7], [4, 8], [4, 9], [6, 9], [7, 8], [8, 9]]
function CityBridges() {
  const geometry = useMemo(() => {
    const at = []
    for (const [a, b] of LINKS) {
      const p = new THREE.Vector3(...ISLANDS[a])
      const q = new THREE.Vector3(...ISLANDS[b])
      const curve = new THREE.QuadraticBezierCurve3(p, p.clone().lerp(q, 0.5).add(new THREE.Vector3(0, -0.8, 0)), q)
      curve.getPoints(16).forEach((v, i, list) => { if (i) at.push(...list[i - 1].toArray(), ...v.toArray()) })
    }
    return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(at, 3))
  }, [])
  return <lineSegments geometry={geometry}><lineBasicMaterial color="#a855f7" transparent opacity={0.75} toneMapped={false} /></lineSegments>
}

export default function ProjectsZone() {
  return (
    <Zone id="projects" range={64}>
      {webProjects.slice(0, ISLANDS.length).map((project, i) => <ProjectIsland key={project.id} project={project} index={i} />)}
      <CityBridges />
      <Halo position={[0, -2, -10]} size={44} opacity={0.3} color="#5b21b6" />
    </Zone>
  )
}
