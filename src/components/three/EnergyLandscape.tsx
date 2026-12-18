import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Link } from 'react-router-dom'
import * as THREE from 'three'
import { Pole, Strut, Wire } from './parts'

const LINE: readonly [readonly [number, number, number], readonly [number, number, number]][] = [
  [[0.2, 7.55, 0], [-1.2, 7.55, -8]],
  [[-1.2, 7.55, -8], [-2.2, 7.55, -16]],
  [[-2.2, 7.55, -16], [-3.1, 7.55, -24]],
  [[0.9, 7.55, 0], [5.5, 7.55, -6]],
  [[5.5, 7.55, -6], [8.5, 7.55, -14]],
]

function curveFrom(a: readonly [number, number, number], b: readonly [number, number, number]) {
  const start = new THREE.Vector3(...a)
  const end = new THREE.Vector3(...b)
  const mid = start.clone().lerp(end, 0.5)
  mid.y -= 0.7
  return new THREE.QuadraticBezierCurve3(start, mid, end)
}

function Terrain() {
  const geometry = useRef<THREE.PlaneGeometry>(null)
  useEffect(() => {
    const mesh = geometry.current
    if (!mesh) return
    const position = mesh.attributes.position
    for (let index = 0; index < position.count; index += 1) {
      const x = position.getX(index)
      const y = position.getY(index)
      const height = Math.sin(x * 0.045) * Math.cos(y * 0.035) * 0.7 + Math.sin(x * 0.13 + y * 0.08) * 0.18
      position.setZ(index, height)
    }
    position.needsUpdate = true
    mesh.computeVertexNormals()
  }, [])

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, -8]} receiveShadow>
      <planeGeometry ref={geometry} args={[170, 170, 40, 40]} />
      <meshStandardMaterial color="#b88456" roughness={1} />
    </mesh>
  )
}

function Tower({ position }: { position: [number, number, number] }) {
  const height = 14
  const base = 1.8
  const top = 0.32
  const feet: [number, number, number][] = [
    [-base, 0, -base],
    [base, 0, -base],
    [base, 0, base],
    [-base, 0, base],
  ]
  const caps: [number, number, number][] = [
    [-top, height, -top],
    [top, height, -top],
    [top, height, top],
    [-top, height, top],
  ]
  return (
    <group position={position}>
      {feet.map((foot, index) => (
        <Strut key={index} a={foot} b={caps[index]} radius={0.05} />
      ))}
      {[4.5, 9].map((y) => {
        const t = y / height
        const w = base + (top - base) * t
        const ring: [number, number, number][] = [
          [-w, y, -w],
          [w, y, -w],
          [w, y, w],
          [-w, y, w],
        ]
        return ring.map((point, index) => <Strut key={`${y}-${index}`} a={point} b={ring[(index + 1) % 4]} radius={0.03} />)
      })}
      <mesh position={[0, height + 0.15, 0]}>
        <boxGeometry args={[2.4, 0.08, 0.08]} />
        <meshStandardMaterial color="#a7b0b6" metalness={0.4} roughness={0.45} />
      </mesh>
    </group>
  )
}

function Transformer() {
  return (
    <group position={[1.15, 0, 0]}>
      <mesh position={[0, 3.15, 0]} castShadow>
        <boxGeometry args={[1.8, 0.08, 0.9]} />
        <meshStandardMaterial color="#c8c2b6" roughness={0.7} />
      </mesh>
      {[-0.7, 0.7].map((x) => (
        <mesh key={x} position={[x, 1.6, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 3.1, 6]} />
          <meshStandardMaterial color="#9aa3aa" metalness={0.4} roughness={0.45} />
        </mesh>
      ))}
      <mesh position={[0, 4.15, 0]} castShadow>
        <boxGeometry args={[1.25, 1.55, 0.9]} />
        <meshStandardMaterial color="#7f878d" metalness={0.62} roughness={0.38} />
      </mesh>
      {[-0.34, 0, 0.34].map((x) => (
        <mesh key={x} position={[x, 5.15, 0]}>
          <cylinderGeometry args={[0.07, 0.09, 0.42, 8]} />
          <meshStandardMaterial color="#e6e0d2" roughness={0.35} />
        </mesh>
      ))}
    </group>
  )
}

function House({ position, roof = '#a24b38', lit = 0.2 }: { position: [number, number, number]; roof?: string; lit?: number }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.6, 2.3, 2.3]} />
        <meshStandardMaterial color="#e7e2d8" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.55, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[2.15, 1.15, 4]} />
        <meshStandardMaterial color={roof} roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.2, 1.16]}>
        <boxGeometry args={[0.55, 0.7, 0.04]} />
        <meshStandardMaterial color="#f4e2c0" emissive="#e7b56a" emissiveIntensity={lit} />
      </mesh>
    </group>
  )
}

function Warehouse() {
  return (
    <group position={[-20, 0, -6]}>
      <mesh position={[0, 2.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[11, 4.6, 6.5]} />
        <meshStandardMaterial color="#d9d4cb" roughness={0.86} />
      </mesh>
      <mesh position={[0, 4.7, 0]}>
        <boxGeometry args={[11.4, 0.22, 6.9]} />
        <meshStandardMaterial color="#8b949c" metalness={0.35} roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.3, 3.28]}>
        <boxGeometry args={[2.2, 2.4, 0.08]} />
        <meshStandardMaterial color="#5e6a72" roughness={0.6} />
      </mesh>
    </group>
  )
}

function Acacia({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.12, 1.8, 6]} />
        <meshStandardMaterial color="#6d533c" roughness={1} />
      </mesh>
      <mesh position={[0, 2.05, 0]} scale={[1.7, 0.55, 1.7]} castShadow>
        <sphereGeometry args={[0.9, 10, 8]} />
        <meshStandardMaterial color="#748255" roughness={1} />
      </mesh>
    </group>
  )
}

const sceneTags: { label: string; to: string; position: [number, number, number] }[] = [
  { label: 'Transformer Infrastructure', to: '/services/power-distribution', position: [1.2, 6.4, 0.2] },
  { label: 'Power Distribution', to: '/services/power-distribution', position: [-2, 8.8, -14] },
  { label: 'Industrial Electrical Systems', to: '/services/building-industrial', position: [-20, 6.4, -6] },
  { label: 'Community Electrification', to: '/services/power-distribution', position: [-15, 4.6, -16] },
]

function TagTracker({ nodes }: { nodes: RefObject<(HTMLAnchorElement | null)[]> }) {
  const point = useRef(new THREE.Vector3())
  useFrame(({ camera, size }) => {
    sceneTags.forEach((tag, index) => {
      const node = nodes.current?.[index]
      if (!node) return
      point.current.set(tag.position[0], tag.position[1], tag.position[2])
      point.current.project(camera)
      const x = (point.current.x * 0.5 + 0.5) * size.width
      const y = (-point.current.y * 0.5 + 0.5) * size.height
      node.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`
      node.style.visibility = point.current.z < 1 ? 'visible' : 'hidden'
    })
  })
  return null
}

function World({ progress, reduced, detailed }: { progress: number; reduced: boolean; detailed: boolean }) {
  const look = useRef(new THREE.Vector3(0.4, 4.2, -1))
  const desired = useRef(new THREE.Vector3(8.2, 3.6, 13.5))
  const desiredLook = useRef(new THREE.Vector3(0.4, 4.2, -1))
  const pointer = useRef({ x: 0, y: 0 })
  const pulse = useRef<THREE.Mesh>(null)
  const route = useMemo(() => curveFrom([0.2, 7.55, 0], [-3.1, 7.55, -24]), [])
  const trees: [number, number, number][] = [
    [7, 0, 4],
    [12, 0, -2],
    [-8, 0, 6],
    [-12, 0, -8],
    [4, 0, -20],
    [-8, 0, -22],
    [14, 0, -16],
    [-18, 0, -16],
    [9, 0, 10],
    [-6, 0, 12],
  ]

  useEffect(() => {
    if (reduced || !detailed) return
    const onMove = (event: PointerEvent) => {
      if (window.matchMedia('(pointer: coarse)').matches) return
      pointer.current.x = (event.clientX / window.innerWidth - 0.5) * 0.7
      pointer.current.y = (event.clientY / window.innerHeight - 0.5) * 0.25
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced, detailed])

  useFrame((state, delta) => {
    const blend = 1 - Math.pow(0.04, delta)
    const p = reduced ? 0.12 : progress
    const frames = [
      { pos: [8.4, 3.5, 13.2], look: [0.6, 4.3, -1] },
      { pos: [3.2, 5.4, 4.2], look: [-1.2, 3.8, -14] },
      { pos: [-10.5, 6.2, -8], look: [-16, 2.6, -16] },
    ]
    const scaled = p * (frames.length - 1)
    const index = Math.min(frames.length - 2, Math.floor(scaled))
    const t = scaled - index
    const smooth = t * t * (3 - 2 * t)
    const from = frames[index]
    const to = frames[index + 1]
    desired.current.set(
      from.pos[0] + (to.pos[0] - from.pos[0]) * smooth + pointer.current.x,
      from.pos[1] + (to.pos[1] - from.pos[1]) * smooth + pointer.current.y,
      from.pos[2] + (to.pos[2] - from.pos[2]) * smooth,
    )
    desiredLook.current.set(
      from.look[0] + (to.look[0] - from.look[0]) * smooth,
      from.look[1] + (to.look[1] - from.look[1]) * smooth,
      from.look[2] + (to.look[2] - from.look[2]) * smooth,
    )
    state.camera.position.lerp(desired.current, blend)
    look.current.lerp(desiredLook.current, blend)
    state.camera.lookAt(look.current)
    if (pulse.current && !reduced) {
      pulse.current.position.copy(route.getPoint((state.clock.elapsedTime * 0.07) % 1))
    }
  })

  const windowGlow = 0.18 + progress * 0.7

  return (
    <>
      <color attach="background" args={['#9dc3de']} />
      <fog attach="fog" args={['#c5d7e6', 26, 88]} />
      <hemisphereLight args={['#e7f2fa', '#b47a4e', 0.85]} />
      <ambientLight intensity={0.25} />
      <directionalLight
        position={[30, 38, 16]}
        intensity={2.5}
        color="#fff3e2"
        castShadow={detailed}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={90}
        shadow-camera-left={-28}
        shadow-camera-right={28}
        shadow-camera-top={28}
        shadow-camera-bottom={-28}
      />
      <Terrain />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2, 0.02, -6]} receiveShadow>
        <planeGeometry args={[7, 46]} />
        <meshStandardMaterial color="#9a6846" roughness={1} />
      </mesh>
      {detailed && <Tower position={[-5.5, 0, 7]} />}
      <Pole position={[0, 0, 0]} height={8.6} />
      <Pole position={[2.3, 0, 0]} height={8.6} />
      <Transformer />
      <Pole position={[-1.2, 0, -8]} />
      <Pole position={[-2.2, 0, -16]} />
      <Pole position={[-3.1, 0, -24]} />
      {detailed && <Pole position={[5.5, 0, -6]} />}
      {detailed && <Pole position={[8.5, 0, -14]} />}
      {LINE.slice(0, detailed ? LINE.length : 3).map(([a, b]) => (
        <Wire key={`${a.join()}-${b.join()}`} a={a} b={b} />
      ))}
      <mesh ref={pulse}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial color="#7ec8ea" emissive="#35B8F4" emissiveIntensity={0.7} />
      </mesh>
      <Warehouse />
      <House position={[-15, 0, -18]} lit={windowGlow} />
      <House position={[-18.5, 0, -12]} roof="#3d6f8a" lit={windowGlow * 0.8} />
      {detailed && <House position={[-13.5, 0, -25]} lit={windowGlow} />}
      {(detailed ? trees : trees.slice(0, 5)).map((position) => (
        <Acacia key={position.join()} position={position} />
      ))}
    </>
  )
}

export function EnergyLandscape({
  progress,
  active,
  reduced,
  detailed,
}: {
  progress: number
  active: boolean
  reduced: boolean
  detailed: boolean
}) {
  const tags = useRef<(HTMLAnchorElement | null)[]>([])
  return (
    <div className="absolute inset-0">
    <Canvas
      shadows={detailed}
      dpr={detailed ? [1, 1.5] : [1, 1]}
      camera={{ position: [8.4, 3.5, 13.2], fov: 38, near: 0.1, far: 180 }}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: detailed, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.05
      }}
      style={{ pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <World progress={progress} reduced={reduced} detailed={detailed} />
      {detailed && <TagTracker nodes={tags} />}
    </Canvas>
    {detailed && (
      <div className="pointer-events-none absolute inset-0 z-10">
        {sceneTags.map((tag, index) => (
          <Link
            key={tag.label}
            to={tag.to}
            ref={(node) => {
              tags.current[index] = node
            }}
            className="tech-tag pointer-events-auto absolute left-0 top-0"
          >
            {tag.label}
          </Link>
        ))}
      </div>
    )}
    </div>
  )
}
