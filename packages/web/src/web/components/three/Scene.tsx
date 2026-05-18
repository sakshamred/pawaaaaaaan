import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { CameraController } from './CameraController';
import { HeroText } from './HeroText';
import { IdentityRing } from './IdentityRing';
import { TerminalObject } from './TerminalObject';
import { WorkPortal } from './WorkPortal';
import { ProjectsPortal } from './ProjectsPortal';
import { SocialLinks } from './SocialLinks';
import { FooterLabels } from './FooterLabels';
import { Lights } from './Lights';
import { CloudLayer } from './CloudLayer';
import { useSiteStore } from '../../store/useSiteStore';

export function Scene() {
  const isLoaded = useSiteStore((s) => s.isLoaded);
  const theme = useSiteStore((s) => s.theme);

  const bgColor = theme === 'dark' ? '#020c10' : '#eef5f8';
  const fogColor = theme === 'dark' ? '#06161c' : '#d9edf4';

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        opacity: isLoaded ? 1 : 0,
        transition: 'opacity 3s ease-in',
      }}
    >
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.35, 6], fov: 44, near: 0.1, far: 200 }}
        gl={{ antialias: true, alpha: false }}
        onCreated={({ gl }) => {
          gl.setClearColor(bgColor);
          gl.toneMapping = 4;
          gl.toneMappingExposure = theme === 'dark' ? 1.25 : 1.05;
        }}
      >
        <color attach="background" args={[bgColor]} />
        <fog attach="fog" args={[fogColor, 10, 58]} />

        <Suspense fallback={null}>
          <CameraController />
          <Lights />
          <CloudLayer />
          <HeroText />
          <IdentityRing />
          <TerminalObject />
          <WorkPortal />
          <ProjectsPortal />
          <FooterLabels />
          <SocialLinks />
        </Suspense>
      </Canvas>
    </div>
  );
}
