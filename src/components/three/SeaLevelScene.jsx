import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

const rnd = (i) => {
  const v = Math.sin(i * 12.9898 + 4.1414) * 43758.5453
  return v - Math.floor(v)
}

function City() {
  const water = useRef(null)
  const wave = useRef(0)

  const items = useMemo(
    () =>
      Array.from({ length: 76 }, (_, i) => {
        const a = rnd(i + 1)
        const b = rnd(i + 11)
        const c = rnd(i + 21)
        const angle = (i / 76) * Math.PI * 2 + a * 0.25
        const radius = 2.1 + a * 4.6
        return {
          x: Math.cos(angle) * radius,
          z: Math.sin(angle) * radius,
          h: 0.45 + b * 2.6,
          w: 0.2 + c * 0.28,
          tree: i % 9 === 0,
        }
      }),
    [],
  )

  useFrame((state, delta) => {
    const level = useStore.getState().seaLevel
    wave.current += delta
    const y = -0.55 + level * 0.46 + Math.sin(wave.current * 0.9) * 0.012
    if (water.current) water.current.position.y = y
  })

  return (
    <>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.58, 0]} receiveShadow>
        <circleGeometry args={[10, 64]} />
        <meshStandardMaterial color="#1f2a2f" roughness={1} />
      </mesh>

      {items.map((item, i) =>
        item.tree ? (
          <group key={i} position={[item.x, -0.58 + item.h * 0.35, item.z]}>
            <mesh position={[0, 0.12, 0]}>
              <cylinderGeometry args={[0.04, 0.055, 0.28, 5]} />
              <meshStandardMaterial color="#4a3421" roughness={1} />
            </mesh>
            <mesh position={[0, 0.36, 0]} castShadow>
              <coneGeometry args={[0.18, 0.5, 6]} />
              <meshStandardMaterial color="#2f7d4f" roughness={0.9} />
            </mesh>
          </group>
        ) : (
          <mesh key={i} position={[item.x, -0.58 + item.h / 2, item.z]} castShadow>
            <boxGeometry args={[item.w, item.h, item.w]} />
            <meshStandardMaterial
              color={i % 8 === 0 ? '#f59e0b' : '#94a3b8'}
              roughness={0.75}
              metalness={0.08}
            />
          </mesh>
        ),
      )}

      <mesh ref={water} rotation-x={-Math.PI / 2} position={[0, -0.3, 0]}>
        <circleGeometry args={[10, 72]} />
        <meshStandardMaterial
          color="#0ea5e9"
          transparent
          opacity={0.72}
          roughness={0.16}
          metalness={0.45}
          emissive="#082f49"
          emissiveIntensity={0.5}
        />
      </mesh>
    </>
  )
}

export default function SeaLevelScene({ active = true }) {
  return (
    <Canvas
      style={{ position: 'absolute', inset: 0 }}
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 3.4, 8.2], fov: 44 }}
      gl={{ antialias: true }}
      onCreated={({ camera }) => camera.lookAt(0, 0.2, 0)}
    >
      <color attach="background" args={['#041b2e']} />
      <fog attach="fog" args={['#041b2e', 8, 22]} />
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 7, 5]} intensity={2.4} castShadow />
      <directionalLight position={[-5, 2, -4]} intensity={0.5} color="#38bdf8" />
      <City />
    </Canvas>
  )
}
