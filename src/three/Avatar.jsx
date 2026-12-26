import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { DARK, HULL, LILAC, NEON } from './materials.js'
import { Halo } from './parts.jsx'

const { damp } = THREE.MathUtils

function Arm({ side }) {
  return (
    <group position={[side * 0.62, 0.32, 0]} rotation={[0.1, 0, side * 0.32]}>
      <mesh material={HULL}><sphereGeometry args={[0.2, 24, 24]} /></mesh>
      <mesh material={DARK} position-y={-0.33}><capsuleGeometry args={[0.095, 0.26, 6, 16]} /></mesh>
      <group position={[0, -0.58, 0]} rotation={[-0.75, 0, side * -0.45]}>
        <mesh material={HULL} position-y={-0.2}><capsuleGeometry args={[0.125, 0.26, 6, 20]} /></mesh>
        <mesh material={NEON} position-y={-0.05} rotation-x={Math.PI / 2}><torusGeometry args={[0.13, 0.014, 8, 32]} /></mesh>
        <mesh material={DARK} position-y={-0.45}><sphereGeometry args={[0.115, 20, 20]} /></mesh>
      </group>
    </group>
  )
}

/* A hovering robot developer with headphones. Head and body follow the cursor. */
export default function Avatar({ pointer, ...props }) {
  const root = useRef()
  const head = useRef()
  const eyes = useRef()
  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime
    root.current.position.y = Math.sin(t * 1.1) * 0.09
    root.current.rotation.y = damp(root.current.rotation.y, -0.28 + pointer.x * 0.28, 3, delta)
    head.current.rotation.y = damp(head.current.rotation.y, pointer.x * 0.5, 5, delta)
    head.current.rotation.x = damp(head.current.rotation.x, -pointer.y * 0.3 + 0.04, 5, delta)
    // A quick blink every few seconds.
    eyes.current.scale.y = t % 4.2 < 0.13 ? 0.1 : 1
  })
  return (
    <group {...props}>
      <group ref={root}>
        <group ref={head} position-y={1.12}>
          <mesh material={HULL} scale={[0.56, 0.5, 0.52]}><sphereGeometry args={[1, 48, 48]} /></mesh>
          <mesh material={DARK} position={[0, -0.02, 0.13]} scale={[0.47, 0.35, 0.425]}><sphereGeometry args={[1, 48, 48]} /></mesh>
          <group ref={eyes} position={[0, -0.01, 0.535]}>
            {[-0.165, 0.165].map((x) => (
              <mesh key={x} material={LILAC} position-x={x} rotation-y={x * 1.6}><capsuleGeometry args={[0.042, 0.085, 6, 14]} /></mesh>
            ))}
          </group>
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.555, -0.02, 0]} rotation-z={Math.PI / 2}>
              <mesh material={DARK}><cylinderGeometry args={[0.2, 0.2, 0.13, 32]} /></mesh>
              <mesh material={NEON} position-y={side * -0.075} rotation-x={Math.PI / 2}><torusGeometry args={[0.145, 0.026, 10, 40]} /></mesh>
            </group>
          ))}
          <mesh material={DARK} position-y={-0.02}><torusGeometry args={[0.585, 0.035, 10, 48, Math.PI]} /></mesh>
        </group>

        <mesh material={DARK} position-y={0.62}><cylinderGeometry args={[0.13, 0.17, 0.2, 24]} /></mesh>
        <mesh material={HULL} position-y={0.14} scale={[1, 1, 0.78]}><capsuleGeometry args={[0.43, 0.28, 12, 36]} /></mesh>
        <mesh material={DARK} position={[0, 0.2, 0.265]} scale={[1, 1, 0.35]}><sphereGeometry args={[0.22, 32, 32]} /></mesh>
        <mesh material={NEON} position={[0, 0.2, 0.335]}><torusGeometry args={[0.12, 0.022, 10, 40]} /></mesh>
        <mesh material={LILAC} position={[0, 0.2, 0.33]}><sphereGeometry args={[0.05, 16, 16]} /></mesh>
        <mesh material={DARK} position-y={-0.5} rotation-x={Math.PI}><coneGeometry args={[0.31, 0.62, 32]} /></mesh>
        <mesh material={NEON} position-y={-0.27} rotation-x={Math.PI / 2}><torusGeometry args={[0.31, 0.02, 8, 48]} /></mesh>
        <Halo position={[0, -0.88, 0]} size={1.3} opacity={0.75} color="#a855f7" />
        <Arm side={-1} />
        <Arm side={1} />
      </group>
    </group>
  )
}
