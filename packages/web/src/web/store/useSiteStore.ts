import { create } from 'zustand';

interface SiteStore {
  scrollProgress: number;
  activePortal: null | 'work' | 'projects';
  theme: 'dark' | 'light';
  isLoaded: boolean;
  loadProgress: number;
  pointer: { x: number; y: number };
  hasScrolled: boolean;

  setScrollProgress: (v: number) => void;
  setActivePortal: (v: SiteStore['activePortal']) => void;
  setTheme: (v: SiteStore['theme']) => void;
  setLoaded: () => void;
  setLoadProgress: (v: number) => void;
  setPointer: (x: number, y: number) => void;
  setHasScrolled: () => void;
}

const getInitialTheme = (): 'dark' | 'light' => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('pawan-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  }
  return 'dark';
};

export const useSiteStore = create<SiteStore>((set) => ({
  scrollProgress: 0,
  activePortal: null,
  theme: getInitialTheme(),
  isLoaded: false,
  loadProgress: 0,
  pointer: { x: 0, y: 0 },
  hasScrolled: false,

  setScrollProgress: (v) => set({ scrollProgress: v }),
  setActivePortal: (v) => set({ activePortal: v }),
  setTheme: (v) => {
    localStorage.setItem('pawan-theme', v);
    set({ theme: v });
  },
  setLoaded: () => set({ isLoaded: true }),
  setLoadProgress: (v) => set({ loadProgress: v }),
  setPointer: (x, y) => set({ pointer: { x, y } }),
  setHasScrolled: () => set({ hasScrolled: true }),
}));
