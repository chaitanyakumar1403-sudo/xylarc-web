'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function ShieldMesh() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y = t * 0.1;
      outerRef.current.rotation.z = Math.sin(t * 0.15) * 0.05;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.2;
    }
  });

  return (
    <group>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        {/* Core Secure Node */}
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.7, 1]} />
          <meshStandardMaterial
            color="#00e5ff"
            emissive="#168cff"
            emissiveIntensity={0.5}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Structured Data Shield Cage */}
        <mesh ref={outerRef}>
          <dodecahedronGeometry args={[1.6, 0]} />
          <meshStandardMaterial
            color="#168cff"
            wireframe
            transparent
            opacity={0.35}
            emissive="#168cff"
            emissiveIntensity={0.2}
          />
        </mesh>
      </Float>

      <ambientLight intensity={0.2} />
      <pointLight position={[4, 4, 4]} intensity={1} color="#00e5ff" />
      <pointLight position={[-4, -4, -4]} intensity={0.4} color="#168cff" />
    </group>
  );
}

export function SecurityShield() {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '350px', position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ShieldMesh />
      </Canvas>
    </div>
  );
}
