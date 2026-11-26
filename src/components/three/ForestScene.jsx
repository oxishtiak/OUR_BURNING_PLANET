import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Instance, Instances } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

const rnd = (i) => {
  const v = Math.sin(i * 78.233 + 1.234) * 12345.6789
  return v - Math.floor(v)
}

const MAX = 150

function Forest() {
  const cut = useStore((s) => s.forestCut)
  const count = Math.max(2, Math.round(MAX * (1 - cut)))
  const light = useRef(null)

  const trees = useMemo(
    () =>
      Array.from({ length: MAX }, (_, i) => {
        const a = rnd(i + 1)
        const b = rnd(i + 3)
        const c = rnd(i + 5)
        const angle = rnd(i + 7) * Math.PI * 2
        const radius = 1.2 + a * 5.4
        return {
          x: Math.cos(angle) * radius,
          z: Math.sin(angle) * radius,
          y: 0.32 + b * 0.1,
          s: 0.7 + c * 0.9,
        }
      }),
    [],
  )

  useFrame((state) => {
    if (light.current) {
      const t = state.clock.elapsedTime
      light.current.intensity = (cut > 0.5 ? 2.6 : 1.9) + Math.sin(t * 0.6) * 0.06
    }
  })

  return (
    <>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[8, 64]} />
        <meshStandardMaterial color={cut > 0.5 ? '#3b2a17' : '#14301f'} roughness={1} />
      </mesh>

      <Instances limit={MAX} range={count} castShadow>
        <coneGeometry args={[0.26, 0.85, 6]} />
        <meshStandardMaterial color={cut > 0.55 ? '#9a6b2f' : '#2f9e5a'} roughness={0.9} />
        {trees.slice(0, count).map((t, i) => (
          <Instance key={i} position={[t.x, t.y + 0.42 * t.s, t.z]} scale={t.s} />
        ))}
      </Instances>

      <Instances limit={MAX} range={count}>
        <cylinderGeometry args={[0.045, 0.06, 0.35, 5]} />
        <meshStandardMaterial color="#4a3421" roughness={1} />
        {trees.slice(0, count).map((t, i) => (
          <Instance key={i} position={[t.x, t.y - 0.05, t.z]} scale={t.s} />
        ))}
      </Instances>

      <ambientLight intensity={0.9} />
      <directionalLight ref={light} position={[4, 8, 4]} intensity={2} color={cut > 0.5 ? '#f59e0b' : '#dbeafe'} />
      <directionalLight position={[-5, 3, -5]} intensity={0.35} color="#22c55e" />
    </>
  )
}

export default function ForestScene({ active = true }) {
  return (
    <Canvas
      style={{ position: 'absolute', inset: 0 }}
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 3.6, 8.4], fov: 46 }}
      shadows
      onCreated={({ camera }) => {
        camera.lookAt(0, 0.5, 0)
        THREE.ColorManagement.enabled = true
      }}
    >
      <color attach="background" args={['#08130d']} />
      <fog attach="fog" args={['#08130d', 9, 21]} />
      <Forest />
    </Canvas>
  )
}
