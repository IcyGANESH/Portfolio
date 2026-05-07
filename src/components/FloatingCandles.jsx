import { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useThemeStore } from '../hooks/useThemeStore'

/**
 * Floating Candle component for Three.js scene
 * Creates realistic candle objects with flickering flames
 */
const Candle = ({ position, scale = 1 }) => {
  const groupRef = useRef(null)

  useFrame((state) => {
    if (groupRef.current) {
      // Subtle floating animation
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.3
      
      // Gentle rotation
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Candle body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.3, 0.35, 1.2, 32]} />
        <meshStandardMaterial 
          color="#ede7b5" 
          metalness={0.1} 
          roughness={0.4}
        />
      </mesh>

      {/* Candle top - wax pool */}
      <mesh position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.32, 0.3, 0.1, 32]} />
        <meshStandardMaterial 
          color="#d4cfa0" 
          metalness={0.0} 
          roughness={0.6}
        />
      </mesh>

      {/* Flame - glowing sphere with emissive material */}
      <mesh position={[0, 1.0, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial 
          color="#ff9500"
          emissive="#ff9500"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Flame outer glow */}
      <mesh position={[0, 0.95, 0]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshBasicMaterial 
          color="#ffb700"
          transparent={true}
          opacity={0.4}
          emissive="#ffb700"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Wick */}
      <mesh position={[0, 0.75, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Light source */}
      <pointLight 
        position={[0, 1.0, 0]} 
        intensity={1.2} 
        color="#ff9500"
        distance={8}
        decay={2}
      />
    </group>
  )
}

/**
 * CandleScene component - renders multiple floating candles in Three.js
 */
const CandleScene = () => {
  return (
    <Canvas
      camera={{ position: [0, 0, 15], fov: 75 }}
      style={{ width: '100%', height: '100%' }}
    >
      {/* Ambient light for overall scene illumination */}
      <ambientLight intensity={0.4} color="#ffffff" />
      
      {/* Point lights to create depth */}
      <pointLight position={[10, 10, 10]} intensity={0.3} color="#f4a339" />
      <pointLight position={[-10, 10, -10]} intensity={0.3} color="#10b981" />

      {/* Fog for atmospheric effect */}
      <fog attach="fog" args={['#0f1219', 5, 25]} />

      {/* Floating candles arranged in a pattern */}
      <Candle position={[-6, 2, -2]} scale={1.2} />
      <Candle position={[-2, 5, 0]} scale={0.9} />
      <Candle position={[3, 3, -3]} scale={1.1} />
      <Candle position={[7, 6, 1]} scale={0.85} />
      <Candle position={[1, 1, -5]} scale={1.0} />
      <Candle position={[-5, 7, 2]} scale={0.95} />
      <Candle position={[5, 2, 3]} scale={1.15} />
      <Candle position={[0, 4, -1]} scale={1.0} />
    </Canvas>
  )
}

/**
 * FloatingCandles component - React wrapper for the Three.js candle scene
 */
export const FloatingCandles = () => {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden -z-10">
      <CandleScene />
    </div>
  )
}

export default FloatingCandles
