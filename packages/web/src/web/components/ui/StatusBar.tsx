import { useSiteStore } from '../../store/useSiteStore';

export function StatusBar() {
  const isLoaded = useSiteStore((s) => s.isLoaded);

  return (
    <div
      className="site-status-bar"
      style={{
        position: 'fixed',
        top: '20px',
        left: isLoaded ? '24px' : '-200px',
        zIndex: 100,
        fontFamily: '"Geist Mono", monospace',
        fontSize: '10px',
        color: '#4a5568',
        transition: 'left 1s ease',
        pointerEvents: 'none',
      }}
    >
      pawann.dev &middot; founding engineer &middot; {new Date().getFullYear()}
    </div>
  );
}
