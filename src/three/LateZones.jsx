import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { certifications } from '../data/portfolio.js'
import { dataProjects } from '../data/projects.js'
import { openProject } from '../lib/store.js'
import { DustRing } from './HomeZone.jsx'
import { cardTexture, DARK, GLASS, LILAC, NEON, NEON_SOFT } from './materials.js'
import { Drift, Halo, Island, isFree, Screen, Spin, useImage, Zone } from './parts.jsx'

/* --- Business Intelligence Lab --------------------------------------------- */
function Panel({ project, index }) {
  const image = useImage(project.images[0])
  const drawn = useMemo(() => (project.images.length ? null : cardTexture(project.title, project.tool)), [project])
  const a = (index - (dataProjects.length - 1) / 2) * 0.4
  const row = index % 2 ? 2.9 : 0.95
  return (
    <Drift phase={index} height={0.1} position={[Math.sin(a) * 6.6, row, 2.6 - Math.cos(a) * 6.6]} rotation-y={-a}>
      <group onClick={(e) => { if (isFree(e) && e.delta < 6) { e.stopPropagation(); openProject(project) } }}>
        <Screen texture={image ?? drawn} width={2.8} height={1.57} brightness={0.85} />
      </group>
    </Drift>
  )
}

/* Decorative light columns. They do not show data. */
function Columns() {
  const ref = useRef()
  const count = 28
  const o = useMemo(() => new THREE.Object3D(), [])
  useFrame(({ clock }) => {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2
      const h = 0.35 + (Math.sin(clock.elapsedTime * 0.9 + i * 0.9) * 0.5 + 0.5) * 0.9
      o.position.set(Math.cos(a) * 1.3, h / 2, Math.sin(a) * 1.3)
      o.scale.set(0.11, h, 0.11)
      o.updateMatrix()
      ref.current.setMatrixAt(i, o.matrix)
    }
    ref.current.instanceMatrix.needsUpdate = true
  })
  return <instancedMesh ref={ref} args={[undefined, NEON, count]} frustumCulled={false}><boxGeometry /></instancedMesh>
}

export function AnalyticsZone() {
  return (
    <Zone id="analytics" range={66}>
      <Island radius={3} seed={3} position={[0, -1.1, 0.6]}><Columns /></Island>
      {dataProjects.map((project, i) => <Panel key={project.id} project={project} index={i} />)}
      <Halo position={[0, 1, -5]} size={22} opacity={0.35} color="#4338ca" />
      <gridHelper args={[60, 44, '#6d28d9', '#2a1458']} position-y={-4.2} />
    </Zone>
  )
}

/* --- Achievement Station ---------------------------------------------------- */
export function AchievementsZone({ small }) {
  const cards = useMemo(() => certifications.map((c) => cardTexture(c.title, c.issuer)), [])
  return (
    <Zone id="achievements" range={66}>
      <Spin speed={0.06} rotation={[0.32, 0, 0.16]}>
        <mesh material={DARK} rotation-x={Math.PI / 2}><torusGeometry args={[5.4, 0.2, 10, 72]} /></mesh>
        {[5.18, 5.62].map((r) => <mesh key={r} material={NEON} rotation-x={Math.PI / 2} position-y={0.12}><torusGeometry args={[r, 0.02, 6, 110]} /></mesh>)}
        {[0, 1, 2].map((i) => <mesh key={i} material={DARK} rotation={[0, (i * Math.PI) / 3, 0]}><boxGeometry args={[10.6, 0.1, 0.16]} /></mesh>)}
        {Array.from({ length: 12 }, (_, i) => (
          <mesh key={i} material={i % 3 ? NEON_SOFT : LILAC} position={[Math.cos(i * 0.5236) * 5.4, 0.26, Math.sin(i * 0.5236) * 5.4]}><boxGeometry args={[0.3, 0.16, 0.3]} /></mesh>
        ))}
        <mesh material={DARK}><cylinderGeometry args={[0.85, 1.1, 0.7, 8]} /></mesh>
        <mesh material={NEON} position-y={0.5}><octahedronGeometry args={[0.42]} /></mesh>
        <Halo position={[0, 0.6, 0]} size={4} />
        <DustRing inner={5.9} outer={7} count={small ? 400 : 1200} />
      </Spin>
      <Spin speed={0.09} position-y={1.4}>
        {cards.map((map, i) => {
          const a = (i / cards.length) * Math.PI * 2
          return <Screen key={i} texture={map} width={2.1} height={1.18} position={[Math.sin(a) * 4, i % 2 ? 0.5 : -0.1, Math.cos(a) * 4]} rotation-y={a} />
        })}
      </Spin>
    </Zone>
  )
}

/* --- Communication Portal --------------------------------------------------- */
export function ContactZone({ small }) {
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), [])
  useFrame(({ clock }) => { uniforms.uTime.value = clock.elapsedTime })
  return (
    <Zone id="contact" range={66}>
      <mesh position-z={-0.3}>
        <circleGeometry args={[3.75, 72]} />
        <shaderMaterial
          uniforms={uniforms}
          transparent
          depthWrite={false}
          vertexShader="varying vec2 vP; void main() { vP = position.xy / 3.75; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }"
          fragmentShader={/* glsl */ `
            uniform float uTime; varying vec2 vP;
            void main() {
              float r = length(vP), a = atan(vP.y, vP.x);
              float swirl = sin(a * 5.0 + r * 11.0 - uTime * 0.9) * 0.5 + 0.5;
              float fine = sin(a * 13.0 - r * 26.0 + uTime * 1.3) * 0.5 + 0.5;
              float rim = smoothstep(0.35, 1.0, r);
              vec3 color = mix(vec3(0.20, 0.07, 0.50), vec3(0.75, 0.45, 1.0), swirl * rim);
              gl_FragColor = vec4(color, (0.10 + rim * rim * (0.32 + swirl * 0.38 + fine * 0.12)) * smoothstep(1.0, 0.985, r));
            }`}
        />
      </mesh>
      <mesh material={NEON}><torusGeometry args={[3.85, 0.05, 12, 140]} /></mesh>
      <Spin speed={0.4} axis="z"><mesh material={LILAC}><torusGeometry args={[4.12, 0.018, 8, 120, Math.PI * 0.7]} /></mesh></Spin>
      <Spin speed={-0.28} axis="z">
        <mesh material={NEON_SOFT}><torusGeometry args={[4.42, 0.03, 8, 120, Math.PI * 1.3]} /></mesh>
        {Array.from({ length: 8 }, (_, i) => <mesh key={i} material={NEON} position={[Math.cos(i * 0.785) * 4.42, Math.sin(i * 0.785) * 4.42, 0]} rotation-z={i * 0.785}><boxGeometry args={[0.13, 0.34, 0.13]} /></mesh>)}
      </Spin>
      <Spin speed={0.25} axis="z" rotation-x={Math.PI / 2}><DustRing inner={3.95} outer={5} count={small ? 400 : 1500} /></Spin>
      <Halo size={13} opacity={0.4} position-z={-1.5} />
      <mesh material={GLASS} position-z={-0.5}><circleGeometry args={[3.75, 48]} /></mesh>
      <Island radius={2.2} seed={2} position={[0, -5.3, 0]} />
    </Zone>
  )
}
