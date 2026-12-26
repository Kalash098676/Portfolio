import { useEffect, useMemo, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { Environment, Lightformer, PerformanceMonitor } from '@react-three/drei'
import { setState } from '../lib/store.js'
import AboutZone from './AboutZone.jsx'
import Bridges from './Bridges.jsx'
import CameraRig from './CameraRig.jsx'
import HomeZone from './HomeZone.jsx'
import { AchievementsZone, AnalyticsZone, ContactZone } from './LateZones.jsx'
import ProjectsZone from './ProjectsZone.jsx'
import SkillsZone from './SkillsZone.jsx'
import Sky from './Sky.jsx'

/* With reduced motion nothing loops: a frame is drawn only after something changes. */
function StillFrames() {
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => {
    const timers = [200, 900, 2200].map((ms) => setTimeout(invalidate, ms))
    return () => timers.forEach(clearTimeout)
  }, [invalidate])
  return null
}

export default function Universe({ small, still }) {
  const pointer = useMemo(() => ({ x: 0, y: 0, sx: 0, sy: 0, force: 0 }), [])
  const [dpr, setDpr] = useState(Math.min(window.devicePixelRatio, small ? 1.25 : 1.6))
  return (
    <Canvas
      dpr={dpr}
      frameloop={still ? 'demand' : 'always'}
      gl={{ antialias: !small, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 45, near: 0.1, far: 260, position: [0, 2, 12] }}
      eventSource={document.getElementById('root')}
      eventPrefix="client"
      onCreated={() => setState({ scene: 'ready' })}
    >
      <fogExp2 attach="fog" args={['#05030a', 0.0165]} />
      <ambientLight intensity={0.35} color="#8f7bd6" />
      <directionalLight position={[-6, 8, 7]} intensity={1.5} color="#efe4ff" />
      <Environment resolution={64} frames={1} environmentIntensity={0.7}>
        <Lightformer intensity={3} color="#a855f7" position={[5, 1, 2]} scale={[3, 6, 1]} target={[0, 0, 0]} />
        <Lightformer intensity={2.2} color="#e9ddff" position={[-4, 4, 4]} scale={[4, 3, 1]} target={[0, 0, 0]} />
        <Lightformer intensity={2} color="#4f46e5" position={[0, -4, -3]} scale={[8, 2, 1]} target={[0, 0, 0]} />
      </Environment>

      <CameraRig still={still} pointer={pointer} />
      <Sky small={small} pointer={pointer} />
      <Bridges small={small} />
      <HomeZone small={small} pointer={pointer} />
      <AboutZone small={small} />
      <SkillsZone small={small} />
      <ProjectsZone />
      <AnalyticsZone />
      <AchievementsZone small={small} />
      <ContactZone small={small} />

      {still ? <StillFrames /> : (
        // Devices that cannot keep up get a lower resolution, step by step.
        <PerformanceMonitor onDecline={() => setDpr((value) => Math.max(0.7, value * 0.8))} />
      )}
    </Canvas>
  )
}
