import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { ServiceId } from '@/data/content'
import { cabinetParts } from '@/data/content'
import { Pole, Wire } from './parts'

function Building() {
  return (
    <group>
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[9.5, 0.16, 6.5]} />
        <meshStandardMaterial color="#d9d3c8" roughness={0.9} />
      </mesh>
      <mesh position={[0, 3.1, 0]}>
        <boxGeometry args={[9.2, 0.12, 6.2]} />
        <meshStandardMaterial color="#cfc8bc" roughness={0.85} />
      </mesh>
      <mesh position={[-4.55, 2.2, 0]}>
        <boxGeometry args={[0.16, 4.2, 6.4]} />
        <meshStandardMaterial color="#e7e1d6" />
      </mesh>
      <mesh position={[0, 2.2, -3.15]}>
        <boxGeometry args={[9.2, 4.2, 0.16]} />
        <meshStandardMaterial color="#efeae1" />
      </mesh>
      <mesh position={[4.55, 2.2, 0]}>
        <boxGeometry args={[0.16, 4.2, 6.4]} />
        <meshStandardMaterial color="#e7e1d6" />
      </mesh>
      <mesh position={[0, 2.85, -2.7]}>
        <boxGeometry args={[7.2, 0.12, 0.35]} />
        <meshStandardMaterial color="#8d98a1" metalness={0.35} roughness={0.45} />
      </mesh>
      <mesh position={[-3.2, 1.7, -2.6]}>
        <boxGeometry args={[0.12, 2.6, 0.12]} />
        <meshStandardMaterial color="#2178B5" />
      </mesh>
      <mesh position={[-3.2, 1.5, -2.85]}>
        <boxGeometry args={[0.7, 0.9, 0.18]} />
        <meshStandardMaterial color="#d5d8dc" metalness={0.2} roughness={0.5} />
      </mesh>
      <mesh position={[2.4, 0.55, 0.4]}>
        <boxGeometry args={[1.6, 1.1, 1.1]} />
        <meshStandardMaterial color="#7d868d" metalness={0.4} roughness={0.45} />
      </mesh>
      <mesh position={[1.2, 0.7, -1.1]}>
        <boxGeometry args={[1.5, 0.08, 0.08]} />
        <meshStandardMaterial color="#2178B5" />
      </mesh>
      {[-2.2, 0, 2.2].map((x) => (
        <mesh key={x} position={[x, 2.9, 0]}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshStandardMaterial color="#f7f1df" emissive="#f0d7a2" emissiveIntensity={0.35} />
        </mesh>
      ))}
    </group>
  )
}

function Network({ active, reduced }: { active: boolean; reduced: boolean }) {
  const windows = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#f6e7c8', emissive: new THREE.Color('#e8b86a'), emissiveIntensity: 0.05 }),
    [],
  )
  useFrame(({ clock }) => {
    windows.emissiveIntensity = active ? (reduced ? 0.55 : 0.35 + Math.sin(clock.elapsedTime * 1.4) * 0.2) : 0.05
  })
  return (
    <group position={[34, 0, 0]}>
      <Pole position={[0, 0, 0]} height={6.4} />
      <Pole position={[4.5, 0, -1]} height={6.2} />
      <Pole position={[8.2, 0, 0.4]} height={6} />
      <Wire a={[0, 5.7, 0]} b={[4.5, 5.5, -1]} sag={0.35} />
      <Wire a={[4.5, 5.5, -1]} b={[8.2, 5.3, 0.4]} sag={0.35} />
      <mesh position={[2.2, 3.5, 0]} castShadow>
        <boxGeometry args={[0.8, 0.7, 0.55]} />
        <meshStandardMaterial color="#80888e" metalness={0.5} roughness={0.4} />
      </mesh>
      {[
        [6.5, 0, 2.2],
        [9.2, 0, 2.6],
        [7.6, 0, 4.2],
      ].map((position) => (
        <group key={position.join()} position={position as [number, number, number]}>
          <mesh position={[0, 0.7, 0]}>
            <boxGeometry args={[1.5, 1.4, 1.3]} />
            <meshStandardMaterial color="#efeae2" />
          </mesh>
          <mesh position={[0, 0.75, 0.66]} material={windows}>
            <planeGeometry args={[0.38, 0.46]} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Cabinet({ part }: { part: string }) {
  const highlight = (id: string) => (part === id ? 0.45 : 0)
  return (
    <group position={[-30, 0, 0]}>
      <mesh position={[0.7, 1.7, 0]} rotation={[0, -0.7, 0]}>
        <boxGeometry args={[1.5, 3.1, 0.08]} />
        <meshStandardMaterial color="#d5d8dc" metalness={0.25} roughness={0.45} />
      </mesh>
      <mesh position={[0, 1.7, -0.15]}>
        <boxGeometry args={[1.7, 3.2, 0.7]} />
        <meshStandardMaterial color="#c5c8cc" metalness={0.3} roughness={0.5} />
      </mesh>
      <mesh position={[0, 2.55, 0.25]}>
        <boxGeometry args={[1.15, 0.7, 0.28]} />
        <meshStandardMaterial color="#4d5963" emissive="#35B8F4" emissiveIntensity={highlight('breaker')} />
      </mesh>
      <mesh position={[0, 1.85, 0.28]}>
        <boxGeometry args={[1.2, 0.28, 0.16]} />
        <meshStandardMaterial color="#8a6a32" metalness={0.6} roughness={0.35} emissive="#35B8F4" emissiveIntensity={highlight('busbar')} />
      </mesh>
      <mesh position={[0, 1.15, 0.25]}>
        <boxGeometry args={[1.25, 0.7, 0.22]} />
        <meshStandardMaterial color="#edf0f2" emissive="#35B8F4" emissiveIntensity={highlight('ways')} />
      </mesh>
      <mesh position={[0.85, 2.3, 0.3]}>
        <boxGeometry args={[0.28, 0.4, 0.12]} />
        <meshStandardMaterial color="#f4f7f8" emissive="#35B8F4" emissiveIntensity={highlight('meter')} />
      </mesh>
    </group>
  )
}

function Rig({ focus }: { focus: ServiceId }) {
  const look = useRef(new THREE.Vector3())
  const desired = useRef(new THREE.Vector3())
  const lookTarget = useRef(new THREE.Vector3())
  useFrame((state, delta) => {
    const frames = {
      building: { pos: [0.2, 3.4, 11.5], look: [0, 2, 0] },
      distribution: { pos: [38, 4.6, 12], look: [36.5, 2, 0.5] },
      maintenance: { pos: [-30, 2.4, 7.2], look: [-29.6, 1.7, 0] },
    }[focus]
    desired.current.set(frames.pos[0], frames.pos[1], frames.pos[2])
    lookTarget.current.set(frames.look[0], frames.look[1], frames.look[2])
    const blend = 1 - Math.pow(0.08, delta)
    state.camera.position.lerp(desired.current, blend)
    look.current.lerp(lookTarget.current, blend)
    state.camera.lookAt(look.current)
  })
  return null
}

export function ServiceStage({
  focus,
  part,
  active,
  reduced,
}: {
  focus: ServiceId
  part: string
  active: boolean
  reduced: boolean
}) {
  const title = focus === 'building' ? 'Building cutaway' : focus === 'distribution' ? 'Distribution network' : 'Cabinet study'
  const activePart = cabinetParts.find((item) => item.id === part)
  return (
    <div className="absolute inset-0">
    <Canvas
      camera={{ position: [0.2, 3.4, 11.5], fov: 35, near: 0.1, far: 120 }}
      dpr={[1, 1.4]}
      frameloop={active ? 'always' : 'demand'}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      onCreated={({ gl, invalidate }) => {
        gl.toneMappingExposure = 1.08
        invalidate()
      }}
      aria-hidden="true"
    >
      <color attach="background" args={['#102433']} />
      <hemisphereLight args={['#d5e4f2', '#6d5a48', 0.8]} />
      <directionalLight position={[8, 12, 6]} intensity={2.1} color="#fff4e6" />
      <ambientLight intensity={0.35} />
      <Building />
      <Network active={focus === 'distribution'} reduced={reduced} />
      <Cabinet part={part} />
      <Rig focus={focus} />
    </Canvas>
    <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-4 p-4">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-volt">{title}</p>
      {focus === 'maintenance' && activePart && (
        <p className="max-w-[16rem] text-right text-xs text-paper/80">{activePart.title}</p>
      )}
    </div>
    </div>
  )
}
