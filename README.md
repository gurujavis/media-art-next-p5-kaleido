# Kaleidoscopic 3D Ribbon Art

A mesmerizing generative art project featuring a 3D ribbon/particle sculpture with feedback trails, built with Next.js, React, TypeScript, and p5.js WEBGL.

![Kaleidoscope Preview](https://img.shields.io/badge/p5.js-WEBGL-ED225D?style=flat-square) ![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square)

## Features

- **3D WEBGL Rendering**: Advanced p5.js WEBGL mode for smooth 3D graphics
- **Feedback Trail Effect**: Offscreen graphics buffer creates glowing persistence trails
- **Additive Blending**: Beautiful glow effects with HSB color mode
- **Camera Controls**: Orbit camera with mouse drag, zoom with mouse wheel
- **Three Visual Presets**:
  - **Ribbon** (1): Single smooth ribbon with gentle curves
  - **Swarm** (2): Multiple chaotic ribbons in motion
  - **Lattice** (3): Geometric grid-based structure
- **Interactive Controls**: Keyboard and mouse interactions
- **Minimal HUD**: Toggle-able overlay with controls and preset switcher

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the visualization.

## Build

```bash
npm run build
```

Build the project for production.

## Production

```bash
npm run start
```

Run the production build locally.

## Controls

| Key/Action | Function |
|------------|----------|
| **Space** | Pause/Resume animation |
| **R** | Randomize noise seed |
| **H** | Toggle HUD visibility |
| **1** | Switch to Ribbon preset |
| **2** | Switch to Swarm preset |
| **3** | Switch to Lattice preset |
| **Mouse Drag** | Rotate camera (orbit control) |
| **Mouse Wheel** | Zoom in/out |
| **? Button** | Toggle HUD (top-right corner) |

## How It Works

### WEBGL 3D Rendering

The visualization uses p5.js in WEBGL mode to render a looping 3D ribbon made of hundreds of connected points. Each point moves through 3D space guided by Perlin noise, creating smooth, organic motion.

### Feedback Trail Effect

An offscreen graphics buffer captures each frame and redraws it with 90% opacity, creating beautiful persistence trails. Combined with additive blending, this produces a glowing, ethereal effect.

### Morphing Algorithm

```javascript
// Each point position is computed using:
x = cos(angle) * radius + noise(x, time) * displacement
y = sin(angle) * radius + noise(y, time) * displacement
z = noise(z, time) * zScale

// Additional spiral motion:
x += cos(spiralAngle) * amplitude
y += sin(spiralAngle) * amplitude
```

### Visual Presets

Each preset modifies multiple parameters:
- **Number of points**: Ribbon complexity
- **Number of ribbons**: Multiple overlapping structures
- **Noise scale/speed**: Movement smoothness and speed
- **Radius & Z-scale**: 3D spatial distribution
- **Color speed**: Hue shift rate
- **Stroke weight**: Line thickness

### Technical Stack

- **Next.js 16**: App Router for modern React
- **React 19**: Latest React with hooks
- **TypeScript 5**: Type-safe development
- **p5.js 2.2**: Creative coding library with WEBGL
- **Tailwind CSS 4**: Utility-first styling
- **Dynamic Imports**: Client-side only rendering (`ssr: false`)

## Project Structure

```
media-art-next-p5-kaleido/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── ClientSketch.tsx    # Dynamic import wrapper
│   └── KaleidoSketch.tsx   # Main p5 WEBGL sketch
├── public/                 # Static assets
└── package.json            # Dependencies
```

## Performance

- Runs at 60 FPS with smooth camera controls
- Handles 200-500 points per ribbon
- Efficient feedback buffer implementation
- Responsive canvas resizing

## License

MIT

## Credits

Built with [p5.js](https://p5js.org/) and [Next.js](https://nextjs.org/)
