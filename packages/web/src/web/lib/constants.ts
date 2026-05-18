// Color Theme
export const DARK = {
  background: '#020c10',
  primary: '#00e5ff',
  secondary: '#7fff00',
  text: '#e8e8e8',
  muted: '#4a5568',
  portalCard: '#0a1a2e',
  grain: 'rgba(0, 229, 255, 0.03)',
};

export const LIGHT = {
  background: '#f0f4f8',
  primary: '#0066cc',
  secondary: '#005500',
  text: '#0a0a0a',
  muted: '#6b7280',
  portalCard: '#cfe0f0',
  grain: 'rgba(0, 102, 204, 0.03)',
};

// Scroll thresholds
export const SCROLL = {
  IDENTITY_START: 0.15,
  IDENTITY_END: 0.65,
  TERMINAL_START: 0.35,
  TERMINAL_END: 0.50,
  CAMERA_TILT_END: 0.30,
  CAMERA_DESCEND_START: 0.30,
  CAMERA_DESCEND_END: 0.55,
  CAMERA_FORWARD_START: 0.55,
  CAMERA_FORWARD_END: 0.85,
  CAMERA_FOOTER_START: 0.85,
  FOOTER_LABELS_APPEAR: 0.82,
  SOCIAL_APPEAR: 0.85,
};

// Scene positions
export const POSITIONS = {
  heroText: [-3, 0, 0] as [number, number, number],
  heroSubtitle: [-3, -0.7, 0] as [number, number, number],
  workPortal: [-2, -38, 2] as [number, number, number],
  projectsPortal: [2.5, -38, 2] as [number, number, number],
  footerLabels: [0, -41.5, 10] as [number, number, number],
  socialLinks: [0, -44, 18] as [number, number, number],
};

// Project Data
export const PROJECTS = [
  { name: 'VOID', color: '#00e5ff', lang: 'TypeScript', desc: 'Browser-native IDE. Full OS client-side via WASM.', github: 'https://github.com/Cintu07/void' },
  { name: 'TALOS', color: '#ff6b35', lang: 'Go + C', desc: 'eBPF/XDP Layer 4 firewall. Kernel-fast packet filtering.', github: 'https://github.com/Cintu07/talos' },
  { name: 'KREN', color: '#7fff00', lang: 'Rust', desc: 'Zero-copy shared memory IPC. Sub-200ns latency.', github: 'https://github.com/Cintu07/kren' },
  { name: 'STYX', color: '#9b59b6', lang: 'Go', desc: "Distributed membership system. Returns probabilities, not booleans. TLA+ formal spec.", github: 'https://github.com/Cintu07/styx' },
  { name: 'AEGIS', color: '#e74c3c', lang: 'Go', desc: 'PostgreSQL wire-protocol proxy. Query rewrite & routing.', github: 'https://github.com/Cintu07/aegis' },
  { name: 'ARES', color: '#f39c12', lang: 'Python', desc: 'Inference-time reasoning. 27% → 80%+ accuracy via MCTS.', github: 'https://github.com/Cintu07/ares' },
  { name: 'YARNIX', color: '#1abc9c', lang: 'Python', desc: '2M param LLM on CPU. Four timescale frequency bands.', github: 'https://github.com/Cintu07/yarnix' },
  { name: 'HELIX', color: '#e91e8c', lang: 'Python', desc: 'Rotation-based memory that never decays. phimemory core.', github: 'https://github.com/Cintu07/helix' },
];

// Experience Data
export const EXPERIENCES = [
  {
    year: '2022',
    title: 'Amrita Sai Institute of Science & Technology',
    role: 'B.Tech — Electronics & Communication Engineering',
    dates: 'Aug 2022 – Mar 2026',
    highlights: [],
    tags: ['Aug 2022', 'Mar 2026'],
    color: '#4a5568',
  },
  {
    year: '2025',
    title: 'CodexIntern',
    role: 'Python Developer Intern',
    dates: 'Aug 2025 – Oct 2025',
    highlights: ['Built automated data processing pipelines', 'ML methodologies exploration', 'Matrix optimization challenges'],
    tags: ['Python', 'ML', 'NumPy'],
    color: '#1a3a2e',
  },
  {
    year: '2025',
    title: 'DxLander',
    role: 'Core Contributor (Open Source)',
    dates: 'Oct 2025 – Dec 2025',
    highlights: ['Accelerated CI/CD pipeline by 40%', 'Built 90+ E2E test paths with Playwright', 'Engineered deployment state machines'],
    tags: ['TypeScript', 'Next.js', 'Docker', 'AI'],
    color: '#1a2a3e',
  },
  {
    year: '2025',
    title: 'Freelance',
    role: 'Full Stack Engineer',
    dates: 'Jan 2025 – Present',
    highlights: ['Production-grade apps for local businesses', 'Voice agents & chatbots', 'Custom AI automation workflows'],
    tags: ['Next.js', 'React', 'TypeScript'],
    color: '#1a1a3e',
  },
  {
    year: '2025 →',
    title: 'Cortex AI',
    role: 'Founding Engineer',
    dates: 'Dec 2025 – Present',
    highlights: ['Sub-20ms audio DSP pipelines', 'Telephony stack: Twilio + OpenAI Realtime + ElevenLabs', 'Redis-backed call routing with Lua atomic slot reservation', '8000+ lines production backend'],
    tags: ['Go', 'TypeScript', 'WebRTC', 'Twilio', 'DSP'],
    color: '#00e5ff',
  },
  {
    year: '???',
    title: 'Next Chapter',
    role: 'Open to new roles.',
    dates: '',
    highlights: ['Getting closer to the metal. Closer to the math.'],
    tags: [],
    color: '#7fff00',
  },
];

// Social Links
export const SOCIAL_LINKS = [
  { name: 'GitHub', label: 'GH', url: 'https://github.com/Cintu07', hoverColor: '#e8e8e8' },
  { name: 'Twitter / X', label: 'TW', url: 'https://twitter.com/pawankalyandev', hoverColor: '#1da1f2' },
  { name: 'LinkedIn', label: 'LI', url: 'https://www.linkedin.com/in/pavankalyan-kolagani/', hoverColor: '#0a66c2' },
  { name: 'Discord', label: 'DC', url: '#', hoverColor: '#5865f2' },
  { name: 'Resume', label: 'PDF ↓', url: 'https://pawann.dev/pavankalyan.pdf', hoverColor: '#00e5ff' },
];
