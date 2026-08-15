'use client';

import { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export interface HospitalNode {
  id: string;
  name: string;
  category: string;
  position: [number, number, number];
  color: string;
  description: string;
  statusText: string;
}

export const HOSPITAL_NODES: HospitalNode[] = [
  {
    id: 'patient_chat',
    name: 'Patient WhatsApp',
    category: 'Conversational Front-End',
    position: [-2.2, 0.7, 0.3],
    color: '#54d59a',
    description: 'Multilingual interactive booking, doctor discovery, reminders, and report queries over WhatsApp.',
    statusText: 'WhatsApp Cloud API',
  },
  {
    id: 'safety_firewall',
    name: 'Clinical Safety Firewall',
    category: 'Zero-LLM Deterministic Guard',
    position: [0, 0.95, 0.4],
    color: '#00e5ff',
    description: 'Deterministic rule engine validating clinical triage and red-flagging medical emergencies with zero hallucination.',
    statusText: 'Deterministic Zero-LLM',
  },
  {
    id: 'appointments',
    name: 'Doctor & Slot Engine',
    category: 'Scheduling Intelligence',
    position: [2.2, 0.7, -0.3],
    color: '#168cff',
    description: 'Real-time doctor calendar sync, automated leave slot cancellation, and digital queue token generation.',
    statusText: 'Automated Rescheduling',
  },
  {
    id: 'payments',
    name: 'Payment & Deposit Gating',
    category: 'Financial Control',
    position: [2.4, -0.5, 0.3],
    color: '#38bdf8',
    description: 'Razorpay payment links and mandatory deposit gating before slot reservation to eliminate no-shows.',
    statusText: 'Razorpay Verified',
  },
  {
    id: 'emr_sync',
    name: 'Non-Invasive EMR Sync',
    category: 'Legacy Integration',
    position: [-2.4, -0.5, -0.3],
    color: '#818cf8',
    description: 'Automated browser and API orchestration bridging legacy hospital EMR databases without vendor changes.',
    statusText: 'Non-Invasive Robotic Sync',
  },
  {
    id: 'admin_dashboard',
    name: 'Hospital Operations Hub',
    category: 'Executive Control',
    position: [0, -0.95, -0.4],
    color: '#34d399',
    description: 'Multi-branch administrative visibility, patient flow telemetry, and DPDP consent lifecycle governance.',
    statusText: 'Multi-Tenant Live Telemetry',
  },
];

function ConnectionWire({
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
            opacity: active ? 0.9 : 0.25,
            linewidth: active ? 2 : 1,
          })
        )
      }
    />
  );
}

function WorkflowPulse({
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
    const t = (clock.getElapsedTime() * speed * (active ? 1.6 : 1)) % 1;
    pulseRef.current.position.lerpVectors(startVec, endVec, t);
    const scale = active ? 1.3 : 1.0;
    pulseRef.current.scale.set(scale, scale, scale);
  });

  return (
    <mesh ref={pulseRef}>
      <boxGeometry args={[0.06, 0.06, 0.06]} />
      <meshBasicMaterial color={active ? '#ffffff' : color} transparent opacity={active ? 0.95 : 0.6} />
    </mesh>
  );
}

function HospitalNodeMesh({
  node,
  isActive,
  onHover,
  onClick,
}: {
  node: HospitalNode;
  isActive: boolean;
  onHover: (id: string | null) => void;
  onClick: (id: string) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ringRef.current) {
      ringRef.current.rotation.y = clock.getElapsedTime() * 0.4;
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

      {/* Node Cube / Hex Structure */}
      <mesh ref={meshRef} scale={isActive ? 1.25 : 1.0}>
        <boxGeometry args={[0.26, 0.26, 0.26]} />
        <meshStandardMaterial
          color={node.color}
          emissive={node.color}
          emissiveIntensity={isActive ? 0.85 : 0.4}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Structured Security Ring */}
      <mesh ref={ringRef} rotation={[0, Math.PI / 4, 0]}>
        <torusGeometry args={[0.28, 0.012, 8, 24]} />
        <meshBasicMaterial
          color={isActive ? '#ffffff' : node.color}
          transparent
          opacity={isActive ? 0.8 : 0.3}
        />
      </mesh>

      <ConnectionWire start={node.position} end={[0, 0, 0]} color={node.color} active={isActive} />
      <WorkflowPulse start={node.position} end={[0, 0, 0]} color={node.color} active={isActive} speed={0.65} />
    </group>
  );
}

function KriyaCore({ activeNodeId }: { activeNodeId: string | null }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const shieldRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.09;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = t * 0.18;
      innerRef.current.rotation.z = -t * 0.12;
    }
    if (shieldRef.current) {
      shieldRef.current.rotation.y = -t * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.3}>
        {/* Core Hospital OS Processor */}
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.62, 1]} />
          <meshStandardMaterial
            color="#54d59a"
            emissive="#00e5ff"
            emissiveIntensity={activeNodeId ? 0.7 : 0.4}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Outer Safety Barrier / Cage */}
        <mesh ref={shieldRef}>
          <dodecahedronGeometry args={[0.95, 0]} />
          <meshStandardMaterial
            color="#00e5ff"
            wireframe
            transparent
            opacity={0.3}
            emissive="#54d59a"
            emissiveIntensity={0.2}
          />
        </mesh>
      </Float>
    </group>
  );
}

function KriyaSceneContent({
  activeNodeId,
  onHover,
  onClick,
}: {
  activeNodeId: string | null;
  onHover: (id: string | null) => void;
  onClick: (id: string) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ pointer }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, pointer.x * 0.25, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -pointer.y * 0.2, 0.05);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      <ambientLight intensity={0.35} />
      <pointLight position={[6, 6, 6]} intensity={1.3} color="#54d59a" />
      <pointLight position={[-6, -6, -6]} intensity={0.9} color="#00e5ff" />
      <pointLight position={[0, 5, -3]} intensity={0.6} color="#ffffff" />

      <KriyaCore activeNodeId={activeNodeId} />

      {HOSPITAL_NODES.map((node) => (
        <HospitalNodeMesh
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

export function KriyaHospitalScene() {
  const [selectedId, setSelectedId] = useState<string>('safety_firewall');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const currentId = hoveredId || selectedId;
  const activeNode = HOSPITAL_NODES.find((n) => n.id === currentId) || HOSPITAL_NODES[0];

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '480px',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 'var(--radius-xl)',
        background: 'linear-gradient(180deg, rgba(8, 20, 18, 0.7) 0%, rgba(5, 12, 11, 0.9) 100%)',
        border: '1px solid rgba(84, 213, 154, 0.25)',
        overflow: 'hidden',
        boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      }}
      aria-label="Kriya AI 3D Hospital Operating Layer Visualizer"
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
              backgroundColor: '#54d59a',
              boxShadow: '0 0 10px #54d59a',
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
            Kriya AI // WhatsApp Hospital Operating Layer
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
          Zero-LLM Safety Firewall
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
          <KriyaSceneContent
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
          background: 'rgba(6, 15, 13, 0.85)',
          backdropFilter: 'blur(12px)',
          borderTop: '1px solid rgba(84, 213, 154, 0.18)',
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
                background: 'rgba(84, 213, 154, 0.1)',
                padding: '1px 6px',
                borderRadius: '3px',
              }}
            >
              {activeNode.category}
            </span>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-2)' }}>
            Protocol: <strong style={{ color: '#00e5ff' }}>{activeNode.statusText}</strong>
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
          aria-label="Hospital Operating Layer Nodes"
        >
          {HOSPITAL_NODES.map((node) => (
            <button
              key={node.id}
              onClick={() => setSelectedId(node.id)}
              style={{
                fontSize: '10px',
                fontFamily: 'var(--font-mono)',
                padding: '3px 8px',
                borderRadius: '4px',
                border: node.id === currentId ? `1px solid ${node.color}` : '1px solid var(--line)',
                background: node.id === currentId ? 'rgba(84, 213, 154, 0.15)' : 'rgba(255, 255, 255, 0.02)',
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
