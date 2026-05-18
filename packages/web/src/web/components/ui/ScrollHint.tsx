import { useSiteStore } from '../../store/useSiteStore';

export function ScrollHint() {
  const hasScrolled = useSiteStore((s) => s.hasScrolled);
  const activePortal = useSiteStore((s) => s.activePortal);
  const isLoaded = useSiteStore((s) => s.isLoaded);

  if (!isLoaded) return null;

  const text = activePortal ? 'PAN →' : 'SCROLL ↓';

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '28px',
        left: '50%',
        transform: 'translateX(-50%)',
        fontFamily: '"Geist Mono", monospace',
        fontSize: '10px',
        letterSpacing: '0.3em',
        color: '#4a5568',
        zIndex: 100,
        opacity: hasScrolled && !activePortal ? 0 : activePortal ? 0.7 : 1,
        animation: !hasScrolled ? 'pulse 2s infinite' : 'none',
        transition: 'opacity 0.5s ease',
        pointerEvents: 'none',
      }}
    >
      {text}
    </div>
  );
}
