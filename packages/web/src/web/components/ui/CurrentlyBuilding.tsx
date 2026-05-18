import { useSiteStore } from '../../store/useSiteStore';

export function CurrentlyBuilding() {
  const isLoaded = useSiteStore((s) => s.isLoaded);

  return (
    <div
      className="currently-building"
      style={{
        position: 'fixed',
        top: isLoaded ? '20px' : '-50px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 100,
        fontFamily: '"Geist Mono", monospace',
        fontSize: '9px',
        color: '#00e5ff',
        border: '1px solid rgba(0, 229, 255, 0.3)',
        background: 'rgba(0, 10, 16, 0.8)',
        backdropFilter: 'blur(12px)',
        padding: '5px 12px',
        borderRadius: '2px',
        transition: 'top 1s ease',
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
      }}
    >
      <span style={{ animation: 'blink 1.5s infinite' }}>•</span>
      {' '}CORTEX AI — VOICE AI INFRASTRUCTURE
    </div>
  );
}
