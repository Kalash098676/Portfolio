import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const VERTEX = /* glsl */ `
  varying vec3 vLocal; varying vec3 vN; varying vec3 vWorld;
  void main() {
    vLocal = normalize(position);
    vN = normalize(mat3(modelMatrix) * normal);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }`

const SURFACE = /* glsl */ `
  uniform float uTime, uSeed, uBand, uGlow;
  uniform vec3 uA, uB, uC, uD;
  varying vec3 vLocal; varying vec3 vN; varying vec3 vWorld;
  float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise(vec3 x) {
    vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) { float v = 0.0, a = 0.5; for (int i = 0; i < OCTAVES; i++) { v += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; } return v; }
  void main() {
    vec3 p = vLocal * vec3(1.8, 1.8 * uBand, 1.8) + uSeed * 7.3;
    float warp = fbm(p + uTime * 0.012);
    float land = fbm(p + warp * 2.3);
    float fine = fbm(vLocal * 8.0 + uSeed + warp);
    vec3 color = mix(uA, uB, smoothstep(0.28, 0.55, land));
    color = mix(color, uC, smoothstep(0.42, 0.72, warp * 0.6 + land * 0.45));
    color = mix(color, uD, smoothstep(0.60, 0.82, land * 0.6 + fine * 0.5) * 0.75);
    color *= 0.7 + fine * 0.65;
    vec3 n = normalize(vN), view = normalize(cameraPosition - vWorld);
    float sun = dot(n, normalize(vec3(-0.6, 0.55, 0.6)));
    float lit = smoothstep(-0.25, 0.85, sun);
    color *= mix(0.07, 1.1, lit);
    float veins = smoothstep(0.045, 0.0, abs(fine - 0.5));
    color += uC * veins * 0.35 * (1.0 - smoothstep(-0.2, 0.3, sun));
    float rim = pow(1.0 - max(dot(n, view), 0.0), 3.0);
    color += mix(uB, uD, 0.45) * rim * (0.3 + lit * 0.8 + uGlow * 1.2);
    color *= 1.0 + uGlow * 0.35;
    gl_FragColor = vec4(color, 1.0);
  }`

const AIR = /* glsl */ `
  uniform vec3 uC; uniform float uGlow;
  varying vec3 vLocal; varying vec3 vN; varying vec3 vWorld;
  void main() {
    vec3 n = normalize(vN), view = normalize(cameraPosition - vWorld);
    float glow = pow(smoothstep(0.0, 0.62, max(dot(-n, view), 0.0)), 2.6);
    float side = smoothstep(-0.8, 0.8, dot(n, normalize(vec3(-0.6, 0.55, 0.6))));
    gl_FragColor = vec4(uC, glow * (0.18 + side * 0.55 + uGlow * 0.5));
  }`

/* A planet with procedural clouds, continents and an atmosphere. No image is downloaded.
   `glow` can be a ref so the highlight animates without re-rendering. */
export default function Planet({ radius = 1, colors, seed = 1, band = 1, octaves = 4, segments = 48, spin = 0.06, glow, ...props }) {
  const body = useRef()
  const uniforms = useMemo(() => {
    const [a, b, c, d] = colors.map((value) => new THREE.Color(value).convertLinearToSRGB())
    return {
      uTime: { value: 0 }, uSeed: { value: seed }, uBand: { value: band }, uGlow: { value: 0 },
      uA: { value: a }, uB: { value: b }, uC: { value: c }, uD: { value: d },
    }
  }, [colors, seed, band])
  useFrame(({ clock }) => {
    uniforms.uTime.value = clock.elapsedTime
    if (glow) uniforms.uGlow.value = glow.current
    body.current.rotation.y = clock.elapsedTime * spin + seed
  })
  return (
    <group {...props}>
      <mesh ref={body} scale={radius} rotation-z={0.3}>
        <sphereGeometry args={[1, segments, segments]} />
        <shaderMaterial uniforms={uniforms} vertexShader={VERTEX} fragmentShader={SURFACE} defines={{ OCTAVES: octaves }} />
      </mesh>
      <mesh scale={radius * 1.2}>
        <sphereGeometry args={[1, 40, 40]} />
        <shaderMaterial uniforms={uniforms} vertexShader={VERTEX} fragmentShader={AIR} side={THREE.BackSide} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  )
}
