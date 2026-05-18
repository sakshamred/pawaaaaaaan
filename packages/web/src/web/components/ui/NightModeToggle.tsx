import { useSiteStore } from '../../store/useSiteStore';

export function NightModeToggle() {
  const theme = useSiteStore((s) => s.theme);
  const setTheme = useSiteStore((s) => s.setTheme);
  const activePortal = useSiteStore((s) => s.activePortal);
  const isLoaded = useSiteStore((s) => s.isLoaded);

  const accent = theme === 'dark' ? '#00e5ff' : '#0066cc';

  return (
    <button
      className="theme-toggle"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      style={{
        position: 'fixed',
        top: '20px',
        right: '24px',
        zIndex: 100,
        fontFamily: '"Geist Mono", monospace',
        fontSize: '11px',
        color: accent,
        border: `1px solid ${accent}`,
        padding: '6px 10px',
        background: 'transparent',
        backdropFilter: 'blur(8px)',
        cursor: 'pointer',
        opacity: activePortal ? 0 : isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateX(0)' : 'translateX(80px)',
        transition: 'all 0.8s ease, opacity 0.4s ease',
        letterSpacing: '0.05em',
      }}
    >
      {theme === 'dark' ? 'DARK' : 'LIGHT'}
    </button>
  );
}
