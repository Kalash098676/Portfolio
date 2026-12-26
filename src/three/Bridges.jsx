import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ZONES } from '../lib/world.js'

/* One long bridge of light that links every world. A pulse runs along it. */
export default function Bridges({ small }) {
  const ref = useRef()
  const count = small ? 260 : 460
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), [])
  const steps = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(Object.values(ZONES).map(([x, y, z]) => new THREE.Vector3(x, y - 3.4, z)), false, 'centripetal')
    return Float32Array.from({ length: count }, (_, i) => i / count)
      .reduce((list, t) => { list.push({ t, at: curve.getPointAt(t), toward: curve.getTangentAt(t) }); return list }, [])
  }, [count])
  useEffect(() => {
    const o = new THREE.Object3D()
    steps.forEach(({ at, toward }, i) => {
      o.position.copy(at)
      o.lookAt(at.x + toward.x, at.y + toward.y, at.z + toward.z)
      o.updateMatrix()
      ref.current.setMatrixAt(i, o.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  }, [steps])
  useFrame(({ clock }) => { uniforms.uTime.value = clock.elapsedTime })
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      <boxGeometry args={[1.5, 0.05, 0.34]}>
        <instancedBufferAttribute attach="attributes-aT" args={[Float32Array.from(steps, (s) => s.t), 1]} />
      </boxGeometry>
      <shaderMaterial
        uniforms={uniforms}
        transparent
        depthWrite={false}
        vertexShader={/* glsl */ `
          attribute float aT; varying float vT; varying float vX; varying float vDepth;
          void main() {
            vT = aT; vX = position.x;
            vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
            vDepth = -mv.z; gl_Position = projectionMatrix * mv;
          }`}
        fragmentShader={/* glsl */ `
          uniform float uTime; varying float vT; varying float vX; varying float vDepth;
          void main() {
            float pulse = pow(fract(vT * 7.0 - uTime * 0.16), 7.0);
            float edge = smoothstep(0.6, 0.75, abs(vX));
            vec3 color = mix(vec3(0.20, 0.09, 0.46), vec3(0.78, 0.55, 1.0), max(pulse, edge * 0.75));
            float fade = exp(-pow(vDepth * 0.017, 2.0)) * smoothstep(2.0, 7.0, vDepth);
            gl_FragColor = vec4(color, (0.4 + pulse * 0.6 + edge * 0.3) * fade);
          }`}
      />
    </instancedMesh>
  )
}
