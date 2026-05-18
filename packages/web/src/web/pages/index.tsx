import { useEffect } from 'react';
import { Scene } from '../components/three/Scene';
import { LoadingScreen } from '../components/ui/LoadingScreen';
import { NightModeToggle } from '../components/ui/NightModeToggle';
import { ScrollHint } from '../components/ui/ScrollHint';
import { StatusBar } from '../components/ui/StatusBar';
import { CurrentlyBuilding } from '../components/ui/CurrentlyBuilding';
import { FilmGrain } from '../components/ui/FilmGrain';
import { CornerFrame } from '../components/ui/CornerFrame';
import { LenisProvider } from '../providers/LenisProvider';
import { useSiteStore } from '../store/useSiteStore';

export default function Index() {
  const activePortal = useSiteStore((s) => s.activePortal);
  const setActivePortal = useSiteStore((s) => s.setActivePortal);

  // Handle Escape key to exit portals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activePortal) {
        setActivePortal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePortal, setActivePortal]);

  return (
    <LenisProvider>
      {/* Invisible scroll container */}
      <div style={{ height: '500vh', position: 'relative' }} />

      {/* Fixed 3D Canvas */}
      <Scene />

      {/* DOM Overlays */}
      <LoadingScreen />
      <StatusBar />
      <CurrentlyBuilding />
      <NightModeToggle />
      <ScrollHint />
      <CornerFrame />
      <FilmGrain />
    </LenisProvider>
  );
}
