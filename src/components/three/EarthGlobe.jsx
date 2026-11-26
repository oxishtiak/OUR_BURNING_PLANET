import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

const ATMO_VERT = `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const ATMO_FRAG = `
  varying vec3 vNormal;
  uniform vec3 uColor;
  void main() {
    float intensity = pow(0.72 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
    gl_FragColor = vec4(uColor, 1.0) * intensity;
  }
`

function Atmosphere() {
  const uniforms = useMemo(() => ({ uColor: { value: new THREE.Color('#38bdf8') } }), [])
  return (
    <mesh scale={1.06}>
      <sphereGeometry args={[1, 48, 48]} />
      <shaderMaterial
        vertexShader={ATMO_VERT}
        fragmentShader={ATMO_FRAG}
        uniforms={uniforms}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
        transparent
        depthWrite={false}
      />
    </mesh>
  )
}

function Globe() {
  const group = useRef(null)
  const spinner = useRef(null)
  const clouds = useRef(null)
  const heat = useRef(null)
  const smoothed = useRef(0)

  const [day, normal, spec, cloudMap] = useTexture([
    '/textures/earth-day.jpg',
    '/textures/earth-normal.jpg',
    '/textures/earth-specular.jpg',
    '/textures/earth-clouds.png',
  ])

  useMemo(() => {
    day.colorSpace = THREE.SRGBColorSpace
    cloudMap.colorSpace = THREE.SRGBColorSpace
    day.anisotropy = 4
    normal.anisotropy = 4
  }, [day, normal, cloudMap])

  const { pointer } = useThree()

  useFrame((_, delta) => {
    const target = useStore.getState().progress
    smoothed.current += (target - smoothed.current) * 0.06
    const p = smoothed.current

    if (group.current) {
      group.current.scale.setScalar(1 - p * 0.2)
      group.current.position.y = 0.32 - p * 0.4
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, pointer.y * 0.16, 0.05)
      group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -pointer.x * 0.1, 0.05)
    }
    if (spinner.current) spinner.current.rotation.y += delta * 0.052
    if (clouds.current) clouds.current.rotation.y += delta * 0.074
    if (heat.current) heat.current.material.opacity = p * 0.34
  })

  return (
    <group ref={group} position={[0.55, 0.3, 0]}>
      <mesh ref={spinner}>
        <sphereGeometry args={[1, 96, 96]} />
        <meshStandardMaterial
          map={day}
          normalMap={normal}
          normalScale={[0.75, 0.75]}
          roughnessMap={spec}
          roughness={0.85}
          metalness={0.04}
        />
      </mesh>

      <mesh ref={clouds} scale={1.012}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          map={cloudMap}
          alphaMap={cloudMap}
          transparent
          opacity={0.32}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh ref={heat} scale={1.022}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color="#ff4d00"
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <Atmosphere />
    </group>
  )
}

export default function EarthGlobe({ active = true }) {
  const small = typeof window !== 'undefined' && window.innerWidth < 760

  return (
    <Canvas
      style={{ position: 'absolute', inset: 0 }}
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 3.35], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={1.15} />
      <directionalLight position={[5, 2.5, 4.5]} intensity={2.6} />
      <directionalLight position={[-4, -1, -3]} intensity={0.4} color="#3b82f6" />
      <Suspense fallback={null}>
        <Globe />
      </Suspense>
      <Stars
        radius={85}
        depth={45}
        count={small ? 900 : 2200}
        factor={3.2}
        saturation={0}
        fade
        speed={0.4}
      />
    </Canvas>
  )
}
