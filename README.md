# Drone_pickup

This is the all actions and need to do this type of service.

## DroneDrop Crystal Architect

Interactive React + Vite blueprint visualizer for an autonomous drone e-commerce delivery startup, covering four core pillars:
- **E-Commerce & Order Brain** (checkout validation, geo-zone filtering, auto-dispatch, API gateway)
- **Warehouse Auto-Collection** (smart racks, automated picking/AGV, vision & weight verification, drone dock)
- **Autonomous Drone System** (airframe & power, Pixhawk flight controller, RPi/Jetson companion, obstacle avoidance, AprilTag precision landing, payload drop)
- **Cloud Fleet, Safety & Law** (4G/LTE telemetry, hardware failsafes, DGCA Digital Sky compliance)

## Project Structure

```text
src/
├── components/
│   ├── canvas/       # Interactive tree canvas, edges, nodes, toolbar, legend
│   ├── inspector/    # Right-hand detail panel (Overview, Code & Stack, Action Plan)
│   └── layout/       # Header, search ribbon, simulation ticker, aurora background
├── data/             # Node definitions, simulation steps, theme styles, icon map
├── hooks/            # State management hooks (tree, checklist, drag, simulation)
└── utils/            # Tree layout algorithm and global CSS animations
```

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
