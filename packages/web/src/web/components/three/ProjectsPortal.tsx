import { useRef, useState, useCallback } from 'react';
import { Text, RoundedBox, Html } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useSiteStore } from '../../store/useSiteStore';
import { PROJECTS } from '../../lib/constants';
import * as THREE from 'three';

function ProjectCard({
  project,
  index,
  total,
  visible,
}: {
  project: (typeof PROJECTS)[0];
  index: number;
  total: number;
  visible: boolean;
}) {
  const angle = (Math.PI / (total - 1)) * index;
  const x = Math.cos(angle) * 5;
  const y = Math.sin(angle) * 2 - 1;
  const z = -Math.sin(angle) * 2;

  if (!visible) return null;

  return (
    <group position={[x, y - 38, z]}>
      <RoundedBox args={[2.2, 2.8, 0.06]} radius={0.08} smoothness={6}>
        <meshPhysicalMaterial
          color="#0a1a2e"
          metalness={0.8}
          roughness={0.1}
          clearcoat={1}
          emissive={project.color}
          emissiveIntensity={0.05}
        />
      </RoundedBox>

      <Html transform occlude position={[0, 0, 0.05]} style={{ width: '180px', pointerEvents: 'auto' }}>
        <div
          style={{
            fontFamily: '"Geist Mono", monospace',
            padding: '12px',
            color: '#e8e8e8',
          }}
        >
          <div style={{ fontSize: '14px', fontWeight: 'bold', color: project.color, marginBottom: '4px' }}>
            {project.name}
          </div>
          <span
            style={{
              fontSize: '8px',
              padding: '1px 6px',
              background: `${project.color}22`,
              color: project.color,
              border: `1px solid ${project.color}`,
              borderRadius: '8px',
            }}
          >
            {project.lang}
          </span>
          <div style={{ fontSize: '10px', color: '#a0aec0', marginTop: '8px', lineHeight: '1.4' }}>
            {project.desc}
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              marginTop: '8px',
              fontSize: '9px',
              color: project.color,
              textDecoration: 'none',
              border: `1px solid ${project.color}40`,
              padding: '2px 8px',
              borderRadius: '2px',
            }}
          >
            GitHub →
          </a>
        </div>
      </Html>
    </group>
  );
}

export function ProjectsPortal() {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const { camera } = useThree();
  const activePortal = useSiteStore((s) => s.activePortal);
  const setActivePortal = useSiteStore((s) => s.setActivePortal);

  const handleClick = useCallback(() => {
    if (activePortal === 'projects') {
      setActivePortal(null);
    } else if (!activePortal) {
      setActivePortal('projects');
    }
  }, [activePortal, setActivePortal]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const d = Math.min(delta, 0.05);

    if (activePortal === 'projects') {
      camera.position.x = THREE.MathUtils.damp(camera.position.x, 2.5, 2, d);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, -38, 2, d);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, 10, 2, d);
      camera.rotation.x = THREE.MathUtils.damp(camera.rotation.x, 0, 2, d);
      camera.rotation.y = THREE.MathUtils.damp(camera.rotation.y, 0, 2, d);
    }

    const targetScale = hovered && !activePortal ? 1.05 : 1;
    groupRef.current.scale.x = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 8, d);
    groupRef.current.scale.y = THREE.MathUtils.damp(groupRef.current.scale.y, targetScale, 8, d);
    groupRef.current.scale.z = THREE.MathUtils.damp(groupRef.current.scale.z, targetScale, 8, d);
  });

  return (
    <group ref={groupRef} position={[2.5, -38, 2]}>
      {/* Glowing border */}
      <RoundedBox args={[2.6, 3.6, 0.08]} radius={0.1} smoothness={4} position={[0, 0, -0.02]}>
        <meshPhysicalMaterial
          color="#7fff00"
          emissive="#7fff00"
          emissiveIntensity={hovered ? 0.5 : 0.25}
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
          color="#0d1a2e"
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
        color="#7fff00"
        letterSpacing={0.15}
        anchorX="center"
        anchorY="middle"
        position={[0, 2, 0.1]}
      >
        PROJECTS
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
          <div style={{ fontSize: '24px', marginBottom: '8px', color: '#7fff00' }}>{ '{ }' }</div>
          <div style={{ fontSize: '10px', color: '#4a5568' }}>CLICK TO ENTER</div>
        </div>
      </Html>

      {/* Project cards */}
      {PROJECTS.map((project, i) => (
        <ProjectCard
          key={i}
          project={project}
          index={i}
          total={PROJECTS.length}
          visible={activePortal === 'projects'}
        />
      ))}
    </group>
  );
}
