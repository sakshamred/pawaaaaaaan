import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { useSiteStore } from '../store/useSiteStore';

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const setScrollProgress = useSiteStore((s) => s.setScrollProgress);
  const setHasScrolled = useSiteStore((s) => s.setHasScrolled);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    let scrolledOnce = false;
    lenis.on('scroll', () => {
      if (!scrolledOnce) {
        scrolledOnce = true;
        setHasScrolled();
      }
    });

    function raf(time: number) {
      lenis.raf(time);
      const progress = lenis.limit > 0 ? lenis.scroll / lenis.limit : 0;
      setScrollProgress(Math.max(0, Math.min(1, progress)));
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [setScrollProgress, setHasScrolled]);

  useEffect(() => {
    const handlePointer = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      useSiteStore.getState().setPointer(x, y);
    };
    window.addEventListener('mousemove', handlePointer);
    return () => window.removeEventListener('mousemove', handlePointer);
  }, []);

  return <>{children}</>;
}
