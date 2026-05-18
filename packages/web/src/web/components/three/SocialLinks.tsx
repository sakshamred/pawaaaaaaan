import { useRef, useState } from 'react';
import { Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useSiteStore } from '../../store/useSiteStore';
import { SOCIAL_LINKS } from '../../lib/constants';
import * as THREE from 'three';

function SocialLink({
  link,
  index,
}: {
  link: (typeof SOCIAL_LINKS)[0];
  index: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const colorRef = useRef(new THREE.Color('#4a5568'));

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    const targetScale = hovered ? 1.15 : 1;
    meshRef.current.scale.x = THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.1);
    meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, targetScale, 0.1);

    const mat = meshRef.current.material as THREE.MeshStandardMaterial;
    const targetColor = hovered ? link.hoverColor : '#4a5568';
    colorRef.current.lerp(new THREE.Color(targetColor), 0.1);
    mat.color.copy(colorRef.current);
    mat.emissive.copy(colorRef.current);
    mat.emissiveIntensity = hovered ? 0.3 : 0;
  });

  const xPos = (index - 2) * 1.2;

  return (
    <group position={[xPos, 0, 0]}>
      <mesh
        ref={meshRef}
        onClick={() => {
          if (link.url && link.url !== '#') {
            window.open(link.url, '_blank');
          }
        }}
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = 'pointer';
          useSiteStore.setState({ _hoveredSocial: link.name } as any);
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
          useSiteStore.setState({ _hoveredSocial: null } as any);
        }}
      >
        <planeGeometry args={[0.8, 0.8]} />
        <meshStandardMaterial color="#4a5568" transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>

      <Text
        font="/fonts/GeistMono.ttf"
        fontSize={0.18}
        color={hovered ? link.hoverColor : '#4a5568'}
        anchorX="center"
        anchorY="middle"
        position={[0, 0, 0.01]}
      >
        {link.label}
      </Text>

      <Text
        font="/fonts/GeistMono.ttf"
        fontSize={0.07}
        color="#4a5568"
        anchorX="center"
        anchorY="middle"
        position={[0, -0.55, 0]}
      >
        {link.name}
      </Text>
    </group>
  );
}

export function SocialLinks() {
  return (
    <group position={[0, -44, 18]}>
      {SOCIAL_LINKS.map((link, i) => (
        <SocialLink key={i} link={link} index={i} />
      ))}
    </group>
  );
}
