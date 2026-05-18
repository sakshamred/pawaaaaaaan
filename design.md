# Pawan Portfolio — Design Direction

## Typography
- **Display (3D Hero):** Soria — serif, elegant, large (.ttf loaded for WebGL)
- **Body/UI/Labels:** Geist Mono — monospaced, technical, clean (woff2/ttf)
- Hierarchy: Hero text 0.9 Three.js units, subtitles 0.12, labels 0.13-0.18, body 9-11px

## Color Palette

### Dark Mode (primary)
- Background: `#020c10` (near-black with deep teal undertone)
- Primary Accent: `#00e5ff` (electric cyan)
- Secondary Accent: `#7fff00` (terminal chartreuse, used sparingly)
- Text: `#e8e8e8`
- Muted Text: `#4a5568`
- Portal Card: `#0a1a2e` (deep navy)

### Light Mode
- Background: `#f0f4f8`
- Primary Accent: `#0066cc` (deep blue)
- Text: `#0a0a0a`

## Aesthetic
- Cinematic, immersive 3D experience
- Film grain overlay for analog texture
- Corner frame brackets for contained, terminal feel
- Minimal DOM overlays — most content in WebGL
- Glassmorphism on UI controls (backdrop-filter: blur)

## Motion
- Lenis smooth scroll (single source of truth)
- GSAP for DOM transitions
- Three.js MathUtils.lerp/damp for 3D interpolation
- Loading: SVG border draw → percentage counter → canvas fade-in
- Hero words stagger-rise from below
- Identity ring rotation tied to scroll
- Terminal object flip animation on scroll
- Portal card hover glow + click-to-enter

## Layout
- Full-viewport fixed R3F Canvas
- Invisible 500vh scroll container
- Fixed DOM overlays (status bar, badges, controls)
- Scene depth: hero (y:0) → identity ring (y:-12) → terminal (y:-18) → portals (y:-38) → footer (y:-41.5) → social (y:-44)
