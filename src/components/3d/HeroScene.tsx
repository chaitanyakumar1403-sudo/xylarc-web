'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function pseudoRandom(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function CoreGeometry() {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const positions = new Float32Array(600 * 3);
    for (let i = 0; i < 600; i++) {
      const theta = pseudoRandom(i * 3) * Math.PI * 2;
      const phi = Math.acos(2 * pseudoRandom(i * 3 + 1) - 1);
      const r = 2.5 + pseudoRandom(i * 3 + 2) * 1.5;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  const orbitalPoints = useMemo(() => {
    const curves: THREE.Vector3[][] = [];
    for (let ring = 0; ring < 3; ring++) {
      const points: THREE.Vector3[] = [];
      const radius = 2.2 + ring * 0.6;
      const tilt = (ring * Math.PI) / 6;
      for (let i = 0; i <= 64; i++) {
        const angle = (i / 64) * Math.PI * 2;
        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle) * Math.cos(tilt);
        const z = radius * Math.sin(angle) * Math.sin(tilt);
        points.push(new THREE.Vector3(x, y, z));
      }
      curves.push(points);
    }
    return curves;
  }, []);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.08;
      groupRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.05) * 0.1;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = -clock.getElapsedTime() * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Core */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh>
          <icosahedronGeometry args={[1, 1]} />
          <MeshDistortMaterial
            color="#168cff"
            emissive="#168cff"
            emissiveIntensity={0.3}
            roughness={0.2}
            metalness={0.9}
            distort={0.15}
            speed={1.5}
            transparent
            opacity={0.85}
          />
        </mesh>
      </Float>

      {/* Inner wireframe */}
      <mesh>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial color="#55dcff" wireframe transparent opacity={0.15} />
      </mesh>

      {/* Orbital Rings */}
      {orbitalPoints.map((points, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array(points.flatMap((p) => [p.x, p.y, p.z])), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#168cff" transparent opacity={0.2 + i * 0.1} />
        </line>
      ))}

      {/* Particle Field */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial color="#55dcff" size={0.02} transparent opacity={0.5} sizeAttenuation />
      </points>

      {/* Node points on orbitals */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * Math.PI * 2;
        const r = 2.8;
        return (
          <mesh key={i} position={[r * Math.cos(angle), r * Math.sin(angle) * 0.3, r * Math.sin(angle)]}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshBasicMaterial color="#168cff" transparent opacity={0.7} />
          </mesh>
        );
      })}

      {/* Ambient Light */}
      <ambientLight intensity={0.15} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#168cff" />
      <pointLight position={[-5, -3, -5]} intensity={0.3} color="#55dcff" />
    </group>
  );
}

export function HeroScene() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '320px' }}>
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <CoreGeometry />
      </Canvas>
    </div>
  );
}
