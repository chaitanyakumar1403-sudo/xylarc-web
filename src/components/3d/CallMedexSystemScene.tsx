'use client';

import { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export interface HealthcareNode {
  id: string;
  name: string;
  category: string;
  position: [number, number, number];
  color: string;
  description: string;
  metric: string;
}

export const HEALTHCARE_NODES: HealthcareNode[] = [
  {
    id: 'diagnostics',
    name: 'Diagnostics',
    category: 'Lab Intelligence',
    position: [-2.2, 0.7, 0.3],
    color: '#168cff',
    description: 'Automated lab test booking, specimen chain-of-custody tracking & AI report interpretation.',
    metric: 'Tamper-Evident Tracking',
  },
  {
    id: 'home_healthcare',
    name: 'Home Healthcare',
    category: 'Spatial Dispatch',
    position: [2.2, 0.7, -0.3],
    color: '#00e5ff',
    description: 'PostGIS real-time phlebotomist dispatch with GPS proximity matching and live patient ETA.',
    metric: 'PostGIS Live Routing',
  },
  {
    id: 'telemedicine',
    name: 'Telemedicine',
    category: 'Clinical Video',
    position: [2.4, -0.5, 0.3],
    color: '#55dcff',
    description: 'Verified doctor video consultation with live translated captions and instant e-prescriptions.',
    metric: 'NMC Registry Verified',
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy Fulfillment',
    category: 'Dark-Store Network',
    position: [-2.4, -0.5, -0.3],
    color: '#38bdf8',
    description: 'Geofenced dark-store pharmacy matching with DrugShield Schedule X validation.',
    metric: 'DrugShield Safety',
  },
  {
    id: 'patient_whatsapp',
    name: 'Patient Dual Access',
    category: 'Web + WhatsApp',
    position: [0, -1.05, 0.4],
    color: '#60a5fa',
    description: 'Zero-friction patient entry via web portal and native WhatsApp for instant booking.',
    metric: 'Zero-App Barrier',
  },
  {
    id: 'abdm_records',
    name: 'ABDM / FHIR',
    category: 'National Interoperability',
    position: [0, 1.05, -0.4],
    color: '#34d399',
    description: 'ABHA-linked digital health records, M1/M2 milestone integration & FHIR R4 standard data exchange.',
    metric: 'ABHA Integrated',
  },
];

function ConnectionLine({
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
    <primitive object={new THREE.Line(
      lineGeometry,
      new THREE.LineBasicMaterial({
        color: active ? '#ffffff' : color,
        transparent: true,
        opacity: active ? 0.85 : 0.25,
        linewidth: active ? 2 : 1,
      })
    )} />
  );
}

function DataPulse({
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
      <sphereGeometry args={[0.045, 8, 8]} />
      <meshBasicMaterial color={active ? '#ffffff' : color} transparent opacity={active ? 0.95 : 0.6} />
    </mesh>
  );
}

function NodeMesh({
  node,
  isActive,
  onHover,
  onClick,
}: {
  node: HealthcareNode;
  isActive: boolean;
  onHover: (id: string | null) => void;
  onClick: (id: string) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = clock.getElapsedTime() * 0.5;
    }
  });

  return (
    <group position={node.position}>
      {/* Interactive Hit Area */}
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(node.id);
        }}
        onPointerOut={() => onHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          onClick(node.id);
        }}
      >
        <sphereGeometry args={[0.35, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {/* Node Core Geometry */}
      <mesh ref={meshRef} scale={isActive ? 1.3 : 1.0}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color={node.color}
          emissive={node.color}
          emissiveIntensity={isActive ? 0.9 : 0.4}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Clinical Orbital Indicator */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[0.26, 0.012, 8, 24]} />
        <meshBasicMaterial
          color={isActive ? '#ffffff' : node.color}
          transparent
          opacity={isActive ? 0.8 : 0.35}
        />
      </mesh>

      {/* Connection & Pulse into Center */}
      <ConnectionLine start={node.position} end={[0, 0, 0]} color={node.color} active={isActive} />
      <DataPulse start={node.position} end={[0, 0, 0]} color={node.color} active={isActive} speed={0.75} />
    </group>
  );
}

function CoreSystem({ activeNodeId }: { activeNodeId: string | null }) {
  const groupRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const outerCageRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.08;
    }
    if (coreMeshRef.current) {
      coreMeshRef.current.rotation.x = t * 0.15;
      coreMeshRef.current.rotation.y = t * 0.2;
    }
    if (outerCageRef.current) {
      outerCageRef.current.rotation.y = -t * 0.1;
      outerCageRef.current.rotation.z = Math.sin(t * 0.2) * 0.1;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Healthcare Intelligence Core */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        {/* Core Heart */}
        <mesh ref={coreMeshRef}>
          <dodecahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial
            color="#168cff"
            emissive="#168cff"
            emissiveIntensity={activeNodeId ? 0.75 : 0.45}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>

        {/* Outer Hex Lattice / Shield */}
        <mesh ref={outerCageRef} scale={1.2}>
          <icosahedronGeometry args={[0.7, 1]} />
          <meshStandardMaterial
            color="#55dcff"
            wireframe
            transparent
            opacity={0.35}
            emissive="#168cff"
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Concentric System Rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[1.2, 0.015, 12, 48]} />
          <meshBasicMaterial color="#168cff" transparent opacity={0.4} />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 3, Math.PI / 6, 0]}>
          <torusGeometry args={[1.55, 0.012, 12, 48]} />
          <meshBasicMaterial color="#00e5ff" transparent opacity={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

function SceneContent({
  activeNodeId,
  onHover,
  onClick,
}: {
  activeNodeId: string | null;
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
      <pointLight position={[-6, -6, -6]} intensity={0.8} color="#00e5ff" />
      <pointLight position={[0, 4, -4]} intensity={0.6} color="#ffffff" />

      {/* Central Orchestration Core */}
      <CoreSystem activeNodeId={activeNodeId} />

      {/* 6 Connected Healthcare Nodes */}
      {HEALTHCARE_NODES.map((node) => (
        <NodeMesh
          key={node.id}
          node={node}
          isActive={activeNodeId === node.id}
          onHover={onHover}
          onClick={onClick}
        />
      ))}
    </group>
  );
}

export function CallMedexSystemScene() {
  const [selectedId, setSelectedId] = useState<string>('home_healthcare');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const currentId = hoveredId || selectedId;
  const activeNode = HEALTHCARE_NODES.find((n) => n.id === currentId) || HEALTHCARE_NODES[0];

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '480px',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 'var(--radius-xl)',
        background: 'linear-gradient(180deg, rgba(10, 16, 26, 0.7) 0%, rgba(6, 9, 15, 0.9) 100%)',
        border: '1px solid rgba(22, 140, 255, 0.2)',
        overflow: 'hidden',
        boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      }}
      aria-label="CallMedex 3D Healthcare Orchestration System Visualizer"
    >
      {/* Top System Status Bar */}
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
              backgroundColor: '#00e5ff',
              boxShadow: '0 0 10px #00e5ff',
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
            CallMedex // Healthcare Orchestration Core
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
          PostGIS + ABDM/FHIR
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
          <SceneContent
            activeNodeId={currentId}
            onHover={setHoveredId}
            onClick={setSelectedId}
          />
        </Canvas>
      </div>

      {/* Interactive Active Node Info Panel */}
      <div
        style={{
          padding: 'var(--space-4) var(--space-5)',
          background: 'rgba(7, 12, 20, 0.85)',
          backdropFilter: 'blur(12px)',
          borderTop: '1px solid rgba(22, 140, 255, 0.15)',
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
                backgroundColor: activeNode.color,
              }}
            />
            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-0)' }}>
              {activeNode.name}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                color: activeNode.color,
                background: 'rgba(22, 140, 255, 0.1)',
                padding: '1px 6px',
                borderRadius: '3px',
              }}
            >
              {activeNode.category}
            </span>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-2)' }}>
            Status: <strong style={{ color: '#54d59a' }}>Verified Active</strong>
          </span>
        </div>

        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-2)', margin: 0, lineHeight: 1.5 }}>
          {activeNode.description}
        </p>

        {/* Quick Node Selector Pills */}
        <div
          style={{
            display: 'flex',
            gap: '6px',
            overflowX: 'auto',
            paddingTop: 'var(--space-2)',
            scrollbarWidth: 'none',
          }}
          role="tablist"
          aria-label="Healthcare System Nodes"
        >
          {HEALTHCARE_NODES.map((node) => (
            <button
              key={node.id}
              onClick={() => setSelectedId(node.id)}
              style={{
                fontSize: '10px',
                fontFamily: 'var(--font-mono)',
                padding: '3px 8px',
                borderRadius: '4px',
                border: node.id === currentId ? `1px solid ${node.color}` : '1px solid var(--line)',
                background: node.id === currentId ? 'rgba(22, 140, 255, 0.15)' : 'rgba(255, 255, 255, 0.02)',
                color: node.id === currentId ? 'var(--text-0)' : 'var(--text-3)',
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
              role="tab"
              aria-selected={node.id === currentId}
            >
              {node.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
