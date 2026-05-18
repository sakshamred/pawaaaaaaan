import { useRef, useState, useCallback } from 'react';
import { Text, RoundedBox, Float, Html } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useSiteStore } from '../../store/useSiteStore';
import { EXPERIENCES } from '../../lib/constants';
import * as THREE from 'three';

function ExperienceCard({
  entry,
  index,
  total,
}: {
  entry: (typeof EXPERIENCES)[0];
  index: number;
  total: number;
}) {
  const yPos = -38 + index * -2.5;
  const xPos = index % 2 === 0 ? -1.5 : 1.5;

  return (
    <group position={[xPos, yPos, -2 - index * 0.5]}>
      <RoundedBox args={[3, 1.8, 0.04]} radius={0.06} smoothness={4}>
        <meshPhysicalMaterial
          color="#0a1a2e"
          metalness={0.7}
          roughness={0.15}
          emissive={entry.color}
          emissiveIntensity={0.08}
        />
      </RoundedBox>

      <Html transform occlude position={[0, 0, 0.04]} style={{ width: '260px', pointerEvents: 'none' }}>
        <div
          style={{
            fontFamily: '"Geist Mono", monospace',
            padding: '12px',
            color: '#e8e8e8',
          }}
        >
          <div style={{ fontSize: '18px', fontWeight: 'bold', color: entry.color, marginBottom: '4px' }}>
            {entry.year}
          </div>
          <div style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '2px' }}>{entry.title}</div>
          <div style={{ fontSize: '10px', color: '#a0aec0', marginBottom: '4px' }}>{entry.role}</div>
          {entry.dates && (
            <div style={{ fontSize: '9px', color: '#4a5568', marginBottom: '6px' }}>{entry.dates}</div>
          )}
          {entry.highlights.length > 0 && (
            <ul style={{ fontSize: '8px', color: '#a0aec0', margin: 0, paddingLeft: '12px' }}>
              {entry.highlights.map((h, i) => (
                <li key={i} style={{ marginBottom: '2px' }}>
                  {h}
                </li>
              ))}
            </ul>
          )}
          {entry.tags.length > 0 && (
            <div style={{ marginTop: '6px', display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
              {entry.tags.map((tag, i) => (
                <span
                  key={i}
                  style={{
                    fontSize: '7px',
                    padding: '1px 5px',
                    border: `1px solid ${entry.color}`,
                    color: entry.color,
                    borderRadius: '2px',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}

export function WorkPortal() {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [active, setActive] = useState(false);
  const { camera } = useThree();
  const activePortal = useSiteStore((s) => s.activePortal);
  const setActivePortal = useSiteStore((s) => s.setActivePortal);
  const savedCamPos = useRef(new THREE.Vector3());
  const savedCamRot = useRef(new THREE.Euler());

  const handleClick = useCallback(() => {
    if (activePortal === 'work') {
      // Exit portal
      setActivePortal(null);
      setActive(false);
    } else if (!activePortal) {
      // Enter portal
      savedCamPos.current.copy(camera.position);
      savedCamRot.current.copy(camera.rotation);
      setActivePortal('work');
      setActive(true);
    }
  }, [activePortal, camera, setActivePortal]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const d = Math.min(delta, 0.05);

    if (activePortal === 'work') {
      camera.position.x = THREE.MathUtils.damp(camera.position.x, -2, 2, d);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, -38, 2, d);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, 8, 2, d);
      camera.rotation.x = THREE.MathUtils.damp(camera.rotation.x, 0, 2, d);
      camera.rotation.y = THREE.MathUtils.damp(camera.rotation.y, 0, 2, d);
    }

    // Scale on hover
    const targetScale = hovered && !activePortal ? 1.05 : 1;
    groupRef.current.scale.x = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 8, d);
    groupRef.current.scale.y = THREE.MathUtils.damp(groupRef.current.scale.y, targetScale, 8, d);
    groupRef.current.scale.z = THREE.MathUtils.damp(groupRef.current.scale.z, targetScale, 8, d);
  });

  return (
    <group ref={groupRef} position={[-2, -38, 2]}>
      {/* Glowing border */}
      <RoundedBox args={[2.6, 3.6, 0.08]} radius={0.1} smoothness={4} position={[0, 0, -0.02]}>
        <meshPhysicalMaterial
          color="#00e5ff"
          emissive="#00e5ff"
          emissiveIntensity={hovered ? 0.5 : 0.3}
          transparent
          opacity={0.4}
        />
      </RoundedBox>

      {/* Card */}
      <RoundedBox
        args={[2.5, 3.5, 0.1]}
        radius={0.1}
        smoothness={8}
        onClick={handleClick}
        onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
      >
        <meshPhysicalMaterial
          color="#0a1a2e"
          roughness={0.05}
          metalness={0.9}
          clearcoat={1}
          clearcoatRoughness={0}
        />
      </RoundedBox>

      {/* Label */}
      <Text
        font="/fonts/GeistMono.ttf"
        fontSize={0.13}
        color="#00e5ff"
        letterSpacing={0.15}
        anchorX="center"
        anchorY="middle"
        position={[0, 2, 0.1]}
      >
        EXPERIENCE
      </Text>

      {/* Portal content hint */}
      <Html transform occlude position={[0, 0, 0.08]} style={{ width: '200px', pointerEvents: 'none' }}>
        <div
          style={{
            fontFamily: '"Geist Mono", monospace',
            textAlign: 'center',
            color: '#e8e8e8',
            fontSize: '11px',
          }}
        >
          <div style={{ fontSize: '24px', marginBottom: '8px', color: '#00e5ff' }}>⟨ ⟩</div>
          <div style={{ fontSize: '10px', color: '#4a5568' }}>CLICK TO ENTER</div>
        </div>
      </Html>

      {/* Experience cards visible when portal is active */}
      {activePortal === 'work' &&
        EXPERIENCES.map((entry, i) => (
          <ExperienceCard key={i} entry={entry} index={i} total={EXPERIENCES.length} />
        ))}

      {/* Floating objects in portal space */}
      {activePortal === 'work' && (
        <>
          <Float speed={0.8} rotationIntensity={0.5} floatIntensity={0.3}>
            <group position={[4, -39, -2]}>
              <mesh>
                <icosahedronGeometry args={[0.5, 0]} />
                <meshPhysicalMaterial
                  color="#00e5ff"
                  emissive="#00e5ff"
                  emissiveIntensity={0.5}
                  wireframe
                />
              </mesh>
              <Text
                font="/fonts/GeistMono.ttf"
                fontSize={0.08}
                color="#00e5ff"
                position={[0, -0.7, 0]}
                anchorX="center"
              >
                STYX — distributed membership
              </Text>
            </group>
          </Float>

          <Float speed={0.6} rotationIntensity={0.4} floatIntensity={0.2}>
            <group position={[-4, -40, -3]}>
              <mesh>
                <torusKnotGeometry args={[0.4, 0.12, 128, 32]} />
                <meshPhysicalMaterial
                  color="#020c10"
                  emissive="#00e5ff"
                  emissiveIntensity={0.5}
                  metalness={1}
                  roughness={0}
                />
              </mesh>
              <Text
                font="/fonts/GeistMono.ttf"
                fontSize={0.08}
                color="#00e5ff"
                position={[0, -0.7, 0]}
                anchorX="center"
              >
                KREN — zero-copy IPC
              </Text>
            </group>
          </Float>
        </>
      )}
    </group>
  );
}
