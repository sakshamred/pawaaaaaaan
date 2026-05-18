export function Lights() {
  return (
    <>
      <hemisphereLight
        args={['#bdf7ff', '#031016', 1.15]}
      />

      <directionalLight
        position={[-4, 6, 6]}
        intensity={2.8}
        color="#dffcff"
        castShadow
      />

      {/* Main hero light */}
      <pointLight
        position={[1.5, 2.5, 3]}
        intensity={85}
        distance={16}
        castShadow
        color="#ffffff"
      />

      {/* Ambient */}
      <ambientLight intensity={0.35} color="#10242d" />

      {/* Accent from below */}
      <pointLight
        position={[-5, -20, 5]}
        intensity={45}
        distance={38}
        color="#00e5ff"
      />

      {/* Warm fill */}
      <pointLight
        position={[5, -15, 4]}
        intensity={24}
        distance={28}
        color="#ff7a3d"
      />
    </>
  );
}
