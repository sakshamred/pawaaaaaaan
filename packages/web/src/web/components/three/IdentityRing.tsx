import { useRef } from 'react';
import { Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useSiteStore } from '../../store/useSiteStore';
import * as THREE from 'three';

const LABELS = [
  'FOUNDING ENGINEER',
  'SYSTEMS. ARCHITECT.',
  'KERNEL. HACKER.',
  'VOICE AI. BUILDER.',
  'CLOSE TO THE METAL.',
  'CLOSE TO THE MATH.',
];

const RADIUS = 4.5;

export function IdentityRing() {
  const groupRef = useRef<THREE.Group>(null);
  const labelRefs = useRef<any[]>([]);
  const theme = useSiteStore((s) => s.theme);
  const accentColor = theme === 'dark' ? '#00e5ff' : '#0066cc';
  const mutedColor = '#4a5568';

  useFrame(() => {
    const { scrollProgress } = useSiteStore.getState();

    if (!groupRef.current) return;

    // Rotation from 0.15 to 0.65
    const t = Math.max(0, Math.min(1, (scrollProgress - 0.15) / 0.50));
    const targetRotation = t * Math.PI * 2;
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      targetRotation,
      0.08
    );

    // Highlight the label nearest the top
    const currentRot = groupRef.current.rotation.z;
    LABELS.forEach((_, i) => {
      const labelRef = labelRefs.current[i];
      if (!labelRef) return;

      const angle = (Math.PI * 2 / 6) * i;
      const effectiveAngle = angle + currentRot;
      const normalizedAngle = ((effectiveAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const distFromTop = Math.abs(normalizedAngle - Math.PI / 2);
      const isActive = distFromTop < 0.5 || distFromTop > Math.PI * 2 - 0.5;

      labelRef.color = isActive ? accentColor : mutedColor;
    });
  });

  return (
    <group ref={groupRef} position={[0, -12, -2]}>
      {LABELS.map((label, i) => {
        const angle = (Math.PI * 2 / 6) * i;
        const x = Math.cos(angle) * RADIUS;
        const y = Math.sin(angle) * RADIUS;

        return (
          <Text
            key={i}
            ref={(el) => { labelRefs.current[i] = el; }}
            font="/fonts/GeistMono.ttf"
            fontSize={0.18}
            color={mutedColor}
            letterSpacing={0.12}
            anchorX="center"
            anchorY="middle"
            position={[x, y, 0]}
            rotation={[0, 0, angle]}
          >
            {label}
          </Text>
        );
      })}
    </group>
  );
}
