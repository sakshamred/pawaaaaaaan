import { useEffect, useState, useRef } from 'react';
import { useSiteStore } from '../../store/useSiteStore';

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [opacity, setOpacity] = useState(1);
  const setLoaded = useSiteStore((s) => s.setLoaded);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    // Simulate loading progress
    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(intervalRef.current);
          return 100;
        }
        const increment = Math.random() * 8 + 2;
        return Math.min(100, prev + increment);
      });
    }, 40);

    return () => clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => {
        setOpacity(0);
        setTimeout(() => {
          setVisible(false);
          setLoaded();
        }, 500);
      }, 300);
    }
  }, [progress, setLoaded]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: '#020c10',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        opacity,
        transition: 'opacity 0.5s ease',
      }}
    >
      {/* SVG Border Animation */}
      <svg
        width="120"
        height="80"
        viewBox="0 0 120 80"
        style={{ position: 'absolute' }}
      >
        <rect
          x="1"
          y="1"
          width="118"
          height="78"
          fill="none"
          stroke="#00e5ff"
          strokeWidth="1"
          strokeDasharray="392"
          strokeDashoffset={392 - (progress / 100) * 392}
          style={{ transition: 'stroke-dashoffset 0.1s ease' }}
        />
      </svg>

      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            fontFamily: '"Geist Mono", monospace',
            fontSize: '13px',
            color: '#00e5ff',
            letterSpacing: '0.2em',
          }}
        >
          {String(Math.floor(progress)).padStart(2, '0')}%
        </div>
        <div
          style={{
            fontFamily: '"Geist Mono", monospace',
            fontSize: '13px',
            color: '#00e5ff',
            animation: 'blink 1s infinite',
            marginTop: '4px',
          }}
        >
          _
        </div>
      </div>
    </div>
  );
}
