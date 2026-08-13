'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function OrbitNodes() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.1;
    }
    if (ringRef1.current) {
      ringRef1.current.rotation.z = t * 0.15;
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.z = -t * 0.12;
      ringRef2.current.rotation.x = Math.sin(t * 0.2) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Xylarc Node */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh>
          <octahedronGeometry args={[0.9, 2]} />
          <meshStandardMaterial
            color="#168cff"
            emissive="#168cff"
            emissiveIntensity={0.4}
            metalness={0.9}
            roughness={0.1}
            wireframe
          />
        </mesh>
        <mesh scale={0.7}>
          <octahedronGeometry args={[0.9, 0]} />
          <meshStandardMaterial color="#55dcff" emissive="#168cff" emissiveIntensity={0.6} />
        </mesh>
      </Float>

      {/* Orbit Ring 1 - CallMedex Node */}
      <mesh ref={ringRef1} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.2, 0.015, 16, 64]} />
        <meshBasicMaterial color="#168cff" transparent opacity={0.3} />
      </mesh>

      {/* CallMedex Satellite */}
      <group position={[2.2 * Math.cos(0), 2.2 * Math.sin(0), 0]}>
        <mesh>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="#55dcff" emissive="#168cff" emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* Orbit Ring 2 - Kriya AI Node */}
      <mesh ref={ringRef2} rotation={[-Math.PI / 3, Math.PI / 6, 0]}>
        <torusGeometry args={[3.0, 0.015, 16, 64]} />
        <meshBasicMaterial color="#00e5ff" transparent opacity={0.3} />
      </mesh>

      {/* Kriya AI Satellite */}
      <group position={[3.0 * Math.cos(Math.PI * 0.7), 3.0 * Math.sin(Math.PI * 0.7), 0]}>
        <mesh>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* Lights */}
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#168cff" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#00e5ff" />
    </group>
  );
}

export function ProductOrbit() {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '350px', position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <OrbitNodes />
      </Canvas>
    </div>
  );
}
