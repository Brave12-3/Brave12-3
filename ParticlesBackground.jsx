import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'

export default function ParticlesBackground({ count = 600 }){
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++){
      const r = 1.2 + Math.random() * 2.8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i*3 + 0] = r * Math.sin(phi) * Math.cos(theta)
      arr[i*3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i*3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count])

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.05
      ref.current.rotation.x += delta * 0.01
    }
  })

  return (
    <group rotation={[0,0,0]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial transparent size={0.02} sizeAttenuation color="#7c3aed" />
      </Points>
    </group>
  )
}
