'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function ArchitectureLayers() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.15) * 0.25;
    }
  });

  const layers = [
    { y: 1.5, color: '#00e5ff', opacity: 0.6, label: 'Experience & Interface' },
    { y: 0.75, color: '#168cff', opacity: 0.7, label: 'AI & Decision Engine' },
    { y: 0, color: '#3b82f6', opacity: 0.8, label: 'Workflow Orchestration' },
    { y: -0.75, color: '#1d4ed8', opacity: 0.7, label: 'API & Integration Mesh' },
    { y: -1.5, color: '#0f172a', opacity: 0.9, label: 'Data Governance & Isolation' },
  ];

  return (
    <group ref={groupRef} rotation={[0.3, 0, 0]}>
      {layers.map((layer, index) => (
        <group key={index} position={[0, layer.y, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[3.2, 2.0]} />
            <meshStandardMaterial
              color={layer.color}
              transparent
              opacity={layer.opacity * 0.3}
              side={THREE.DoubleSide}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>

          {/* Wireframe border */}
          <lineSegments rotation={[-Math.PI / 2, 0, 0]}>
            <edgesGeometry args={[new THREE.PlaneGeometry(3.2, 2.0)]} />
            <lineBasicMaterial color={layer.color} transparent opacity={0.6} />
          </lineSegments>
        </group>
      ))}

      {/* Vertical Data Pillars */}
      {[-1.2, 0, 1.2].map((x, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array([x, 1.5, 0, x, -1.5, 0]), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#55dcff" transparent opacity={0.3} />
        </line>
      ))}

      <ambientLight intensity={0.3} />
      <pointLight position={[3, 4, 3]} intensity={1} color="#168cff" />
      <pointLight position={[-3, -4, -3]} intensity={0.5} color="#00e5ff" />
    </group>
  );
}

export function ArchitectureScene() {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '380px', position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ArchitectureLayers />
      </Canvas>
    </div>
  );
}
