import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { nebulaTexture, seeded } from './materials.js'

const STAR_VERTEX = /* glsl */ `
  attribute float aSize; attribute float aSeed; attribute vec3 aColor;
  uniform float uTime, uScale, uAspect, uForce; uniform vec2 uPointer;
  varying float vAlpha; varying vec3 vColor;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vec4 clip = projectionMatrix * mv;
    // Particles near the cursor are pushed away in screen space.
    vec2 to = (clip.xy / clip.w - uPointer) * vec2(uAspect, 1.0);
    float d = length(to);
    float push = smoothstep(0.4, 0.0, d) * uForce;
    clip.xy += to / max(d, 0.001) / vec2(uAspect, 1.0) * push * 0.05 * clip.w;
    gl_Position = clip;
    gl_PointSize = clamp(aSize * uScale / -mv.z, 1.0, 9.0) * (1.0 + push);
    vAlpha = 0.6 + 0.4 * sin(uTime * (0.5 + aSeed) + aSeed * 90.0) + push * 0.4;
    vColor = aColor;
  }`
const STAR_FRAGMENT = /* glsl */ `
  uniform float uOpacity; varying float vAlpha; varying vec3 vColor;
  void main() {
    float a = smoothstep(0.5, 0.05, length(gl_PointCoord - 0.5));
    gl_FragColor = vec4(vColor, a * vAlpha * uOpacity);
  }`

const cloud = (count, place) => {
  const position = new Float32Array(count * 3)
  const color = new Float32Array(count * 3)
  const size = new Float32Array(count)
  const seed = new Float32Array(count)
  const c = new THREE.Color()
  for (let i = 0; i < count; i++) {
    const star = place(i)
    position.set(star.at, i * 3)
    c.set(star.color).convertLinearToSRGB().toArray(color, i * 3)
    size[i] = star.size
    seed[i] = Math.random()
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3))
  geometry.setAttribute('aColor', new THREE.BufferAttribute(color, 3))
  geometry.setAttribute('aSize', new THREE.BufferAttribute(size, 1))
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
  return geometry
}

/* Stars, a spiral galaxy and nebula clouds. They follow the camera closely, so
   they feel endlessly far away wherever the journey goes. */
export default function Sky({ small, pointer }) {
  const root = useRef()
  const galaxy = useRef()
  const { starGeometry, galaxyGeometry, uniforms, nebulae } = useMemo(() => {
    const random = seeded(42)
    const shared = { uTime: { value: 0 }, uScale: { value: 900 }, uAspect: { value: 1 }, uForce: { value: 0 }, uPointer: { value: new THREE.Vector2(9, 9) } }
    return {
      uniforms: [{ ...shared, uOpacity: { value: 0.95 } }, { ...shared, uOpacity: { value: 0.55 } }],
      starGeometry: cloud(small ? 900 : 2400, () => {
        const y = random() * 2 - 1
        const a = random() * Math.PI * 2
        const r = 55 + random() * 60
        const k = Math.sqrt(1 - y * y)
        return {
          at: [Math.cos(a) * k * r, y * r, Math.sin(a) * k * r],
          size: 0.12 + random() ** 5 * 0.55,
          color: random() > 0.7 ? '#c9a5ff' : random() > 0.5 ? '#a9b8ff' : '#f5f3ff',
        }
      }),
      galaxyGeometry: cloud(small ? 4500 : 13000, (i) => {
        const r = random() ** 0.85 * 30
        const arm = ((i % 4) / 4) * Math.PI * 2
        const spread = (random() + random() + random() - 1.5) * (0.5 + 2.2 / (1 + r * 0.25))
        const a = arm + r * 0.19 + spread * 0.42
        const bulge = Math.exp(-r * 0.32) * 4
        return {
          at: [Math.cos(a) * r, (random() - 0.5) * (0.7 + bulge), Math.sin(a) * r],
          size: 0.1 + random() ** 4 * 0.3,
          color: r < 4 ? '#ffe9ff' : r < 12 ? (random() > 0.5 ? '#d8b4fe' : '#c084fc') : random() > 0.4 ? '#8b5cf6' : '#6366f1',
        }
      }),
      nebulae: [
        { at: [34, 14, -78], scale: 92, seed: 5, opacity: 0.34 },
        { at: [-58, -18, -62], scale: 84, seed: 11, opacity: 0.26 },
        { at: [6, -48, -76], scale: 96, seed: 23, opacity: 0.24 },
      ].map((n) => ({ ...n, map: nebulaTexture(n.seed) })),
    }
  }, [small])

  useFrame(({ camera, clock, size, viewport }, delta) => {
    root.current.position.copy(camera.position)
    galaxy.current.rotation.y = clock.elapsedTime * 0.018
    const u = uniforms[0]
    u.uTime.value = clock.elapsedTime
    u.uScale.value = size.height * viewport.dpr * 0.95
    u.uAspect.value = size.width / size.height
    u.uPointer.value.set(pointer.sx, pointer.sy)
    u.uForce.value = THREE.MathUtils.damp(u.uForce.value, pointer.force, 4, delta)
  })

  const points = (geometry, u) => (
    <points geometry={geometry} frustumCulled={false} renderOrder={-2}>
      <shaderMaterial uniforms={u} vertexShader={STAR_VERTEX} fragmentShader={STAR_FRAGMENT} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
  return (
    <group ref={root}>
      {nebulae.map(({ at, scale, map, opacity, seed }) => (
        <sprite key={seed} position={at} scale={[scale, scale * 0.8, 1]} renderOrder={-3}>
          <spriteMaterial map={map} opacity={opacity} transparent depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} />
        </sprite>
      ))}
      {points(starGeometry, uniforms[0])}
      <group position={[-15, 14, -62]} rotation={[0.95, 0, -0.34]}>
        <group ref={galaxy}>{points(galaxyGeometry, uniforms[1])}</group>
      </group>
    </group>
  )
}
