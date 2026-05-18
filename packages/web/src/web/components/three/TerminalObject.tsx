import { useRef } from 'react';
import { Float, Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useSiteStore } from '../../store/useSiteStore';
import * as THREE from 'three';

export function TerminalObject() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const { scrollProgress } = useSiteStore.getState();
    if (!groupRef.current) return;

    const d = Math.min(delta, 0.05);

    // Scroll range 0.35 to 0.50
    const t = Math.max(0, Math.min(1, (scrollProgress - 0.35) / 0.15));

    const targetRotY = t * Math.PI;
    const targetZ = -2 + t * 2;

    groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 4, d);
    groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, targetZ, 4, d);
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={groupRef} position={[2, -18, -2]}>
        {/* Bezel */}
        <mesh castShadow>
          <boxGeometry args={[2.5, 1.5, 0.06]} />
          <meshPhysicalMaterial
            color="#1a2a3e"
            roughness={0.3}
            metalness={0.9}
          />
        </mesh>

        {/* Screen */}
        <mesh position={[0, 0, 0.04]} castShadow>
          <boxGeometry args={[2.4, 1.4, 0.08]} />
          <meshPhysicalMaterial
            color="#0a1a2e"
            roughness={0.1}
            metalness={0.8}
            emissive="#001a24"
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Screen content */}
        <Html
          transform
          occlude
          position={[0, 0, 0.1]}
          style={{
            width: '220px',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              background: '#000a10',
              padding: '8px',
              fontFamily: '"Geist Mono", monospace',
              fontSize: '9px',
              color: '#00e5ff',
              lineHeight: '1.6',
              borderRadius: '2px',
              whiteSpace: 'pre',
            }}
          >
            {`$ ./pawan --mode founding-engineer\n> systems: online\n> voice-ai: online\n> eBPF: loaded\n> latency: sub-20ms ✓`}
            <span
              style={{
                animation: 'blink 1s infinite',
                marginLeft: '2px',
              }}
            >
              _
            </span>
          </div>
        </Html>
      </group>
    </Float>
  );
}
