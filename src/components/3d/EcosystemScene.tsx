'use client';

import { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export interface EcosystemEntity {
  id: string;
  name: string;
  category: string;
  role: string;
  position: [number, number, number];
  color: string;
  description: string;
  href?: string;
  linkText?: string;
}

export const ECOSYSTEM_ENTITIES: EcosystemEntity[] = [
  {
    id: 'callmedex',
    name: 'CallMedex',
    category: 'Healthcare Business Entity',
    role: 'Flagship Platform Engineered by Xylarc AI',
    position: [-2.6, 0.15, 0.3],
    color: '#168cff',
    description: 'Standalone healthcare technology business orchestrating diagnostics, phlebotomy dispatch, telemedicine & pharmacy networks.',
    href: '/products/callmedex',
    linkText: 'Explore CallMedex',
  },
  {
    id: 'kriya_ai',
    name: 'Kriya AI',
    category: 'Hospital AI SaaS',
    role: 'Specialized SaaS Platform Engineered by Xylarc AI',
    position: [2.6, 0.15, -0.3],
    color: '#54d59a',
    description: 'WhatsApp hospital operating system automating appointments, payment gating, reminders & EMR sync with zero-LLM safety.',
    href: '/products/kriya-ai',
    linkText: 'Explore Kriya AI',
  },
  {
    id: 'custom_systems',
    name: 'Custom AI & Automation',
    category: 'Enterprise Engineering',
    role: 'Bespoke Intelligent Systems for Enterprises',
    position: [0, -1.4, 0.3],
    color: '#8b5cf6',
    description: 'Autonomous agents, workflow orchestration, and high-throughput legacy integration pipelines for enterprise clients.',
    href: '/contact',
    linkText: 'Discuss Custom System',
  },
];

function OrbitPath({ radius, tilt = [0, 0, 0], color }: { radius: number; tilt?: [number, number, number]; color: string }) {
  return (
    <mesh rotation={tilt}>
      <torusGeometry args={[radius, 0.012, 12, 64]} />
      <meshBasicMaterial color={color} transparent opacity={0.25} />
    </mesh>
  );
}

function DataTransferLine({
  start,
  end,
  color,
  active,
}: {
  start: [number, number, number];
  end: [number, number, number];
  color: string;
  active: boolean;
}) {
  const lineGeometry = useMemo(() => {
    const points = [new THREE.Vector3(...start), new THREE.Vector3(...end)];
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [start, end]);

  return (
    <primitive
      object={
        new THREE.Line(
          lineGeometry,
          new THREE.LineBasicMaterial({
            color: active ? '#ffffff' : color,
            transparent: true,
            opacity: active ? 0.85 : 0.25,
            linewidth: active ? 2 : 1,
          })
        )
      }
    />
  );
}

function TransferPulse({
  start,
  end,
  color,
  speed = 1,
  active,
}: {
  start: [number, number, number];
  end: [number, number, number];
  color: string;
  speed?: number;
  active: boolean;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);
  const startVec = useMemo(() => new THREE.Vector3(...start), [start]);
  const endVec = useMemo(() => new THREE.Vector3(...end), [end]);

  useFrame(({ clock }) => {
    if (!pulseRef.current) return;
    const t = (clock.getElapsedTime() * speed * (active ? 1.5 : 1)) % 1;
    pulseRef.current.position.lerpVectors(startVec, endVec, t);
    const scale = active ? 1.4 : 1.0;
    pulseRef.current.scale.set(scale, scale, scale);
  });

  return (
    <mesh ref={pulseRef}>
      <octahedronGeometry args={[0.05, 0]} />
      <meshBasicMaterial color={active ? '#ffffff' : color} transparent opacity={active ? 0.95 : 0.6} />
    </mesh>
  );
}

function EntityNode({
  entity,
  isActive,
  onHover,
  onClick,
}: {
  entity: EcosystemEntity;
  isActive: boolean;
  onHover: (id: string | null) => void;
  onClick: (id: string) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <group position={entity.position}>
      {/* Hit Area */}
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(entity.id);
        }}
        onPointerOut={() => onHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          onClick(entity.id);
        }}
      >
        <sphereGeometry args={[0.45, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {/* Entity Geometry */}
      <mesh ref={meshRef} scale={isActive ? 1.35 : 1.0}>
        <dodecahedronGeometry args={[entity.id === 'callmedex' ? 0.32 : 0.28, 0]} />
        <meshStandardMaterial
          color={entity.color}
          emissive={entity.color}
          emissiveIntensity={isActive ? 0.9 : 0.45}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Structured Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[0.38, 0.014, 8, 32]} />
        <meshBasicMaterial
          color={isActive ? '#ffffff' : entity.color}
          transparent
          opacity={isActive ? 0.85 : 0.35}
        />
      </mesh>

      <DataTransferLine start={[0, 0, 0]} end={entity.position} color={entity.color} active={isActive} />
      <TransferPulse start={[0, 0, 0]} end={entity.position} color={entity.color} active={isActive} speed={0.7} />
    </group>
  );
}

function CentralParentCore({ activeId }: { activeId: string | null }) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const latticeRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.07;
    }
    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.12;
      coreRef.current.rotation.y = t * 0.15;
    }
    if (latticeRef.current) {
      latticeRef.current.rotation.y = -t * 0.1;
      latticeRef.current.rotation.z = Math.sin(t * 0.15) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        {/* Parent Xylarc Core */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.62, 1]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#168cff"
            emissiveIntensity={activeId ? 0.8 : 0.5}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Engineering Lattice Cage */}
        <mesh ref={latticeRef} scale={1.2}>
          <icosahedronGeometry args={[0.7, 1]} />
          <meshStandardMaterial
            color="#00e5ff"
            wireframe
            transparent
            opacity={0.35}
            emissive="#168cff"
            emissiveIntensity={0.2}
          />
        </mesh>

        <OrbitPath radius={1.2} tilt={[Math.PI / 4, 0, 0]} color="#168cff" />
        <OrbitPath radius={1.55} tilt={[-Math.PI / 3, Math.PI / 6, 0]} color="#54d59a" />
        <OrbitPath radius={1.9} tilt={[Math.PI / 6, -Math.PI / 4, 0]} color="#8b5cf6" />
      </Float>
    </group>
  );
}

function EcosystemContent({
  activeId,
  onHover,
  onClick,
}: {
  activeId: string | null;
  onHover: (id: string | null) => void;
  onClick: (id: string) => void;
}) {
  const containerRef = useRef<THREE.Group>(null);

  useFrame(({ pointer }) => {
    if (containerRef.current) {
      containerRef.current.rotation.y = THREE.MathUtils.lerp(containerRef.current.rotation.y, pointer.x * 0.25, 0.05);
      containerRef.current.rotation.x = THREE.MathUtils.lerp(containerRef.current.rotation.x, -pointer.y * 0.2, 0.05);
    }
  });

  return (
    <group ref={containerRef} position={[0, -0.05, 0]}>
      <ambientLight intensity={0.35} />
      <pointLight position={[6, 6, 6]} intensity={1.4} color="#168cff" />
      <pointLight position={[-6, -6, -6]} intensity={0.9} color="#54d59a" />
      <pointLight position={[0, 5, -4]} intensity={0.8} color="#8b5cf6" />

      <CentralParentCore activeId={activeId} />

      {ECOSYSTEM_ENTITIES.map((entity) => (
        <EntityNode
          key={entity.id}
          entity={entity}
          isActive={activeId === entity.id}
          onHover={onHover}
          onClick={onClick}
        />
      ))}
    </group>
  );
}

export function EcosystemScene() {
  const [selectedId, setSelectedId] = useState<string>('callmedex');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const currentId = hoveredId || selectedId;
  const activeEntity = ECOSYSTEM_ENTITIES.find((e) => e.id === currentId) || ECOSYSTEM_ENTITIES[0];

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '480px',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 'var(--radius-xl)',
        background: 'linear-gradient(180deg, rgba(10, 15, 25, 0.8) 0%, rgba(6, 9, 16, 0.95) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        overflow: 'hidden',
        boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
      }}
      aria-label="Xylarc AI 3D Technology Ecosystem Visualizer"
    >
      {/* Top Bar */}
      <div
        style={{
          position: 'absolute',
          top: 'var(--space-3)',
          left: 'var(--space-4)',
          right: 'var(--space-4)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 10,
          pointerEvents: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#168cff',
              boxShadow: '0 0 10px #168cff',
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--text-1)',
              fontWeight: 600,
            }}
          >
            XYLARC AI // Technology Group Architecture
          </span>
        </div>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            color: 'var(--text-3)',
            background: 'rgba(255, 255, 255, 0.04)',
            padding: '2px 8px',
            borderRadius: '4px',
            border: '1px solid var(--line)',
          }}
        >
          Engineering Parent → Product Ecosystem
        </span>
      </div>

      {/* 3D WebGL Canvas */}
      <div style={{ position: 'relative', width: '100%', height: '340px', flexShrink: 0 }}>
        <Canvas
          camera={{ position: [0, 0, 6.0], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <EcosystemContent
            activeId={currentId}
            onHover={setHoveredId}
            onClick={setSelectedId}
          />
        </Canvas>
      </div>

      {/* Interactive Entity Information Card */}
      <div
        style={{
          padding: 'var(--space-4) var(--space-5)',
          background: 'rgba(7, 12, 20, 0.88)',
          backdropFilter: 'blur(12px)',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-2)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '2px',
                backgroundColor: activeEntity.color,
              }}
            />
            <span style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--text-0)' }}>
              {activeEntity.name}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                color: activeEntity.color,
                background: 'rgba(255, 255, 255, 0.06)',
                padding: '2px 8px',
                borderRadius: '4px',
                border: `1px solid ${activeEntity.color}40`,
              }}
            >
              {activeEntity.category}
            </span>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-2)' }}>
            Relationship: <strong style={{ color: 'var(--text-1)' }}>{activeEntity.role}</strong>
          </span>
        </div>

        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-2)', margin: 0, lineHeight: 1.5 }}>
          {activeEntity.description}
        </p>

        {/* Quick Selector Pills */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            paddingTop: 'var(--space-2)',
            scrollbarWidth: 'none',
          }}
          role="tablist"
          aria-label="Xylarc AI Ecosystem Platforms"
        >
          {ECOSYSTEM_ENTITIES.map((entity) => (
            <button
              key={entity.id}
              onClick={() => setSelectedId(entity.id)}
              style={{
                fontSize: '11px',
                fontFamily: 'var(--font-mono)',
                padding: '4px 10px',
                borderRadius: '4px',
                border: entity.id === currentId ? `1px solid ${entity.color}` : '1px solid var(--line)',
                background: entity.id === currentId ? `${entity.color}20` : 'rgba(255, 255, 255, 0.02)',
                color: entity.id === currentId ? 'var(--text-0)' : 'var(--text-3)',
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
              role="tab"
              aria-selected={entity.id === currentId}
            >
              {entity.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
