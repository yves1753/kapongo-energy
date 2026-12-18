import { useMemo } from 'react'
import * as THREE from 'three'

export function Strut({
  a,
  b,
  radius = 0.045,
  color = '#8e9398',
}: {
  a: [number, number, number]
  b: [number, number, number]
  radius?: number
  color?: string
}) {
  const { position, quaternion, length } = useMemo(() => {
    const start = new THREE.Vector3(...a)
    const end = new THREE.Vector3(...b)
    const direction = end.clone().sub(start)
    const span = direction.length()
    const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize())
    return { position: start.add(end).multiplyScalar(0.5), quaternion, length: span }
  }, [a, b])

  return (
    <mesh position={position} quaternion={quaternion} castShadow>
      <cylinderGeometry args={[radius, radius, Math.max(length, 0.01), 5]} />
      <meshStandardMaterial color={color} metalness={0.45} roughness={0.48} />
    </mesh>
  )
}

export function Wire({
  a,
  b,
  sag = 0.7,
  radius = 0.02,
}: {
  a: readonly [number, number, number]
  b: readonly [number, number, number]
  sag?: number
  radius?: number
}) {
  const geometry = useMemo(() => {
    const start = new THREE.Vector3(...a)
    const end = new THREE.Vector3(...b)
    const mid = start.clone().lerp(end, 0.5)
    mid.y -= sag
    return new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(start, mid, end), 18, radius, 5, false)
  }, [a, b, sag, radius])

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color="#2a3034" metalness={0.55} roughness={0.42} />
    </mesh>
  )
}

export function Pole({ position, height = 8.2 }: { position: [number, number, number]; height?: number }) {
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.15, height, 7]} />
        <meshStandardMaterial color="#7b6247" roughness={0.9} />
      </mesh>
      <mesh position={[0, height - 0.35, 0]} castShadow>
        <boxGeometry args={[1.7, 0.08, 0.1]} />
        <meshStandardMaterial color="#9aa3aa" metalness={0.35} roughness={0.5} />
      </mesh>
      {[-0.55, 0.55].map((x) => (
        <mesh key={x} position={[x, height - 0.18, 0]}>
          <cylinderGeometry args={[0.045, 0.065, 0.24, 8]} />
          <meshStandardMaterial color="#6e8f84" roughness={0.4} />
        </mesh>
      ))}
    </group>
  )
}
