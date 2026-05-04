'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

// Floating wireframe geometry
function FloatingGeometry() {
  const meshRef = useRef<THREE.Mesh>(null)
  const mesh2Ref = useRef<THREE.Mesh>(null)
  const mesh3Ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.5
      meshRef.current.rotation.y = t * 0.2
      meshRef.current.position.y = Math.sin(t * 0.5) * 0.3
    }
    if (mesh2Ref.current) {
      mesh2Ref.current.rotation.x = -t * 0.15
      mesh2Ref.current.rotation.z = t * 0.25
      mesh2Ref.current.position.y = Math.cos(t * 0.4) * 0.4
    }
    if (mesh3Ref.current) {
      mesh3Ref.current.rotation.y = t * 0.3
      mesh3Ref.current.rotation.x = Math.sin(t * 0.2) * 0.3
      mesh3Ref.current.position.y = Math.sin(t * 0.6 + 1) * 0.25
    }
  })

  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#22d3ee',
        wireframe: true,
        transparent: true,
        opacity: 0.18,
      }),
    []
  )

  const material2 = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#34d399',
        wireframe: true,
        transparent: true,
        opacity: 0.12,
      }),
    []
  )

  const material3 = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#22d3ee',
        wireframe: true,
        transparent: true,
        opacity: 0.08,
      }),
    []
  )

  return (
    <>
      <mesh ref={meshRef} position={[2, 0, 0]} material={material}>
        <icosahedronGeometry args={[1.4, 1]} />
      </mesh>
      <mesh ref={mesh2Ref} position={[-2, 0.5, -1]} material={material2}>
        <octahedronGeometry args={[1, 0]} />
      </mesh>
      <mesh ref={mesh3Ref} position={[0.5, -1, -2]} material={material3}>
        <torusGeometry args={[0.8, 0.25, 8, 16]} />
      </mesh>
    </>
  )
}

// Particle field
function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null)
  const count = 2000

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return arr
  }, [])

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.04
      pointsRef.current.rotation.x = state.clock.getElapsedTime() * 0.02
    }
  })

  return (
    <Points ref={pointsRef} positions={positions} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#22d3ee"
        size={0.025}
        sizeAttenuation
        depthWrite={false}
        opacity={0.5}
      />
    </Points>
  )
}

// Grid plane
function GridPlane() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      // Slow drift
      meshRef.current.position.z = (state.clock.getElapsedTime() * 0.3) % 1
    }
  })

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
      <planeGeometry args={[40, 40, 20, 20]} />
      <meshBasicMaterial
        color="#22d3ee"
        wireframe
        transparent
        opacity={0.04}
      />
    </mesh>
  )
}

// Mouse-following camera rig
function CameraRig() {
  const { camera, mouse } = useThree()

  useFrame(() => {
    camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.05
    camera.position.y += (mouse.y * 0.3 - camera.position.y) * 0.05
    camera.lookAt(0, 0, 0)
  })

  return null
}

export function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 65 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
      style={{ background: 'transparent' }}
    >
      <CameraRig />
      <ParticleField />
      <FloatingGeometry />
      <GridPlane />
      <ambientLight intensity={0.5} />
    </Canvas>
  )
}
