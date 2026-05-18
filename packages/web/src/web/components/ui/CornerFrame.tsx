import { useSiteStore } from '../../store/useSiteStore';

export function CornerFrame() {
  const theme = useSiteStore((s) => s.theme);
  const accent = theme === 'dark' ? '#00e5ff' : '#0066cc';

  const cornerStyle = {
    position: 'fixed' as const,
    zIndex: 150,
    opacity: 0.4,
    pointerEvents: 'none' as const,
  };

  const lineProps = {
    stroke: accent,
    strokeWidth: 1,
    fill: 'none',
  };

  return (
    <>
      {/* Top-left */}
      <svg style={{ ...cornerStyle, top: '16px', left: '16px' }} width="20" height="20">
        <line x1="0" y1="0" x2="20" y2="0" {...lineProps} />
        <line x1="0" y1="0" x2="0" y2="20" {...lineProps} />
      </svg>

      {/* Top-right */}
      <svg style={{ ...cornerStyle, top: '16px', right: '16px' }} width="20" height="20">
        <line x1="0" y1="0" x2="20" y2="0" {...lineProps} />
        <line x1="20" y1="0" x2="20" y2="20" {...lineProps} />
      </svg>

      {/* Bottom-left */}
      <svg style={{ ...cornerStyle, bottom: '16px', left: '16px' }} width="20" height="20">
        <line x1="0" y1="20" x2="20" y2="20" {...lineProps} />
        <line x1="0" y1="0" x2="0" y2="20" {...lineProps} />
      </svg>

      {/* Bottom-right */}
      <svg style={{ ...cornerStyle, bottom: '16px', right: '16px' }} width="20" height="20">
        <line x1="0" y1="20" x2="20" y2="20" {...lineProps} />
        <line x1="20" y1="0" x2="20" y2="20" {...lineProps} />
      </svg>
    </>
  );
}
