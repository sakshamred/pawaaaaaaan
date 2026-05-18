import { useRef, useEffect, useState } from 'react';
import { Text } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useSiteStore } from '../../store/useSiteStore';
import * as THREE from 'three';

const WORDS = ['Hi,', ' I', ' am', ' Pawan.'];

function HeroWord({
  word,
  index,
  isLoaded,
  fontSize,
  target,
}: {
  word: string;
  index: number;
  isLoaded: boolean;
  fontSize: number;
  target: [number, number, number];
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const animStart = useRef(0);
  const theme = useSiteStore((s) => s.theme);
  const textColor = theme === 'dark' ? '#e8e8e8' : '#0a0a0a';

  useEffect(() => {
    if (isLoaded) {
      animStart.current = performance.now();
    }
  }, [isLoaded]);

  useFrame(() => {
    if (!meshRef.current || !isLoaded || animStart.current === 0) return;

    const elapsed = (performance.now() - animStart.current) / 1000;
    const wordDelay = index * 0.15;
    const wordElapsed = Math.max(0, elapsed - wordDelay);
    const progress = Math.min(1, wordElapsed / 2.5);
    // power3.out easing
    const eased = 1 - Math.pow(1 - progress, 3);
    meshRef.current.position.y = -10 + eased * (10 + target[1]);
  });

  return (
    <Text
      ref={meshRef}
      font="/fonts/Soria.ttf"
      fontSize={fontSize}
      color={textColor}
      anchorX="left"
      anchorY="middle"
      position={[target[0], -10, target[2]]}
      castShadow
    >
      {word}
    </Text>
  );
}

export function HeroText() {
  const isLoaded = useSiteStore((s) => s.isLoaded);
  const theme = useSiteStore((s) => s.theme);
  const subtitleRef = useRef<any>(null);
  const animStart = useRef(0);
  const { size } = useThree();
  const isNarrow = size.width < 640;

  const accentColor = theme === 'dark' ? '#00e5ff' : '#0066cc';
  const fontSize = isNarrow ? 0.62 : 0.9;
  const heroWords = isNarrow
    ? [
        { word: 'Hi,', target: [-0.65, 0.55, 0] as [number, number, number] },
        { word: 'I am', target: [-0.65, -0.15, 0] as [number, number, number] },
        { word: 'Pawan.', target: [-0.65, -0.85, 0] as [number, number, number] },
      ]
    : WORDS.map((word, index) => ({
        word,
        target: [
          -3 + WORDS.slice(0, index).reduce((acc, w) => acc + w.length * 0.42, 0),
          0,
          0,
        ] as [number, number, number],
      }));

  useEffect(() => {
    if (isLoaded) {
      animStart.current = performance.now();
    }
  }, [isLoaded]);

  useFrame(() => {
    if (!subtitleRef.current || !isLoaded || animStart.current === 0) return;

    const elapsed = (performance.now() - animStart.current) / 1000;
    const subtitleDelay = 2.5 + WORDS.length * 0.15;
    if (elapsed > subtitleDelay) {
      const fadeProgress = Math.min(1, (elapsed - subtitleDelay) / 1.2);
      subtitleRef.current.fillOpacity = fadeProgress;
    }
  });

  return (
    <group>
      {/* Hero words */}
      {heroWords.map(({ word, target }, i) => (
        <HeroWord
          key={i}
          word={word}
          index={i}
          isLoaded={isLoaded}
          fontSize={fontSize}
          target={target}
        />
      ))}

      {/* Subtitle */}
      <Text
        ref={subtitleRef}
        font="/fonts/GeistMono.ttf"
        fontSize={isNarrow ? 0.07 : 0.12}
        color={accentColor}
        letterSpacing={isNarrow ? 0.02 : 0.05}
        anchorX="left"
        anchorY="middle"
        position={isNarrow ? [-0.65, -1.42, 0] : [-3, -0.7, 0]}
        maxWidth={isNarrow ? 2.45 : undefined}
        fillOpacity={0}
      >
        Founding engineer. Close to the metal.
      </Text>
    </group>
  );
}
