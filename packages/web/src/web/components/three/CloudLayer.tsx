import { Cloud, Clouds } from '@react-three/drei';

export function CloudLayer() {
  return (
    <Clouds material={undefined}>
      <Cloud
        seed={1}
        bounds={[10, 2, 2]}
        volume={8}
        color="#0a2a3a"
        speed={0.2}
        growth={4}
        fade={50}
        position={[0, -5, -8]}
        opacity={0.6}
      />
      <Cloud
        seed={3}
        bounds={[12, 3, 3]}
        volume={6}
        color="#051520"
        speed={0.15}
        growth={3}
        fade={40}
        position={[4, -6, -12]}
        opacity={0.6}
      />
      <Cloud
        seed={7}
        bounds={[8, 2, 2]}
        volume={5}
        color="#071c2a"
        speed={0.25}
        growth={5}
        fade={60}
        position={[-5, -5.5, -10]}
        opacity={0.6}
      />
    </Clouds>
  );
}
