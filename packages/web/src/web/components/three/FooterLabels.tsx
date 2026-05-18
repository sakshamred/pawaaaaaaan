import { useRef, useState } from 'react';
import { Text, Float, RoundedBox, Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useSiteStore } from '../../store/useSiteStore';

export function FooterLabels() {
  const [visible, setVisible] = useState(false);
  const [opacity, setOpacity] = useState(0);
  const triggeredRef = useRef(false);
  const theme = useSiteStore((s) => s.theme);

  const textColor = theme === 'dark' ? '#e8e8e8' : '#0a0a0a';
  const accentColor = theme === 'dark' ? '#00e5ff' : '#0066cc';

  useFrame(() => {
    const { scrollProgress } = useSiteStore.getState();

    if (scrollProgress > 0.82 && !triggeredRef.current) {
      triggeredRef.current = true;
      setVisible(true);
    }

    if (visible && opacity < 1) {
      setOpacity((prev) => Math.min(1, prev + 0.01));
    }
  });

  return (
    <group position={[0, -41.5, 10]}>
      <Text
        font="/fonts/GeistMono.ttf"
        fontSize={0.6}
        color={textColor}
        letterSpacing={0.25}
        anchorX="center"
        anchorY="middle"
        fillOpacity={opacity}
      >
        PAWAN
      </Text>

      <Text
        font="/fonts/GeistMono.ttf"
        fontSize={0.16}
        color={accentColor}
        letterSpacing={0.1}
        anchorX="center"
        anchorY="middle"
        position={[0, -0.5, 0]}
        fillOpacity={opacity}
      >
        Founding Engineer
      </Text>

      <Text
        font="/fonts/GeistMono.ttf"
        fontSize={0.1}
        color="#4a5568"
        letterSpacing={0.08}
        anchorX="center"
        anchorY="middle"
        position={[0, -0.85, 0]}
        fillOpacity={opacity}
      >
        {'Andhra Pradesh, India  ·  Open to new roles'}
      </Text>

      {/* phimemory callout */}
      <Float speed={1} floatIntensity={0.15}>
        <group position={[3, -0.5, -2]}>
          <RoundedBox args={[1.8, 0.7, 0.04]} radius={0.04} smoothness={4}>
            <meshPhysicalMaterial
              color="#020c10"
              emissive="#00e5ff"
              emissiveIntensity={0.15}
            />
          </RoundedBox>
          <Html
            transform
            occlude
            position={[0, 0, 0.03]}
            style={{ width: '140px', pointerEvents: 'auto' }}
          >
            <a
              href="https://github.com/phimemory"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: '"Geist Mono", monospace',
                fontSize: '10px',
                color: '#00e5ff',
                textDecoration: 'none',
                textAlign: 'center',
                display: 'block',
              }}
            >
              phimemory — the memory layer for AI
            </a>
          </Html>
        </group>
      </Float>
    </group>
  );
}
