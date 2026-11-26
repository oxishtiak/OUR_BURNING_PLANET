import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Instance, Instances } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

const rnd = (i) => {
  const v = Math.sin(i * 45.233 + 2.71) * 9876.5432
  return v - Math.floor(v)
}

function Bubbles() {
  const ref = useRef(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(90 * 3)
    for (let i = 0; i < 90; i += 1) {
      arr[i * 3] = (rnd(i + 1) - 0.5) * 10
      arr[i * 3 + 1] = rnd(i + 2) * 6
      arr[i * 3 + 2] = (rnd(i + 3) - 0.5) * 6
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    const pos = ref.current?.geometry?.attributes?.position
    if (!pos) return
    for (let i = 0; i < 90; i += 1) {
      const y = pos.array[i * 3 + 1] + delta * 0.18
      pos.array[i * 3 + 1] = y > 6 ? 0 : y
    }
    pos.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.055} color="#bae6fd" transparent opacity={0.55} sizeAttenuation />
    </points>
  )
}

function Fish() {
  const group = useRef(null)
  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y = state.clock.elapsedTime * 0.12
  })
  return (
    <group ref={group} position={[0, 1.1, 0]}>
      {Array.from({ length: 7 }, (_, i) => {
        const angle = (i / 7) * Math.PI * 2
        const r = 2.2 + rnd(i) * 1.8
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * r, 0.2 + rnd(i + 9) * 1.4, Math.sin(angle) * r]}
            rotation={[0, -angle + Math.PI / 2, 0]}
            scale={[0.34, 0.14, 0.1]}
          >
            <coneGeometry args={[1, 2, 5]} />
            <meshStandardMaterial color={i % 2 ? '#fbbf24' : '#38bdf8'} roughness={0.6} />
          </mesh>
        )
      })}
    </group>
  )
}

function Debris() {
  const cleaned = useStore((s) => s.cleaned)
  const items = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        x: (rnd(i + 2) - 0.5) * 9,
        y: 0.4 + rnd(i + 4) * 3.4,
        z: (rnd(i + 6) - 0.5) * 5,
        r: rnd(i + 8) * Math.PI,
        s: 0.06 + rnd(i + 10) * 0.1,
      })),
    [],
  )

  if (cleaned) return null

  return (
    <Instances limit={70} range={70}>
      <boxGeometry args={[1, 0.06, 0.7]} />
      <meshStandardMaterial color="#e2e8f0" transparent opacity={0.78} roughness={0.35} metalness={0.1} />
      {items.map((d, i) => (
        <Instance key={i} position={[d.x, d.y, d.z]} rotation={[d.r, d.r * 1.6, d.r * 0.4]} scale={d.s * 2} />
      ))}
    </Instances>
  )
}

export default function PlasticScene({ active = true }) {
  return (
    <Canvas
      style={{ position: 'absolute', inset: 0 }}
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 2.4, 8], fov: 46 }}
      onCreated={({ camera }) => camera.lookAt(0, 1.2, 0)}
    >
      <color attach="background" args={['#042f4a']} />
      <fog attach="fog" args={['#042f4a', 6, 18]} />
      <ambientLight intensity={1.1} />
      <directionalLight position={[2, 9, 4]} intensity={2.2} color="#bae6fd" />
      <directionalLight position={[-4, 2, -3]} intensity={0.5} color="#0891b2" />
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]}>
        <circleGeometry args={[9, 64]} />
        <meshStandardMaterial color="#0b2a3a" roughness={1} />
      </mesh>
      <Fish />
      <Debris />
      <Bubbles />
    </Canvas>
  )
}
