# SmartFlow AI

**AI-Powered Autonomous Transportation & Smart Traffic Management System**

An interactive educational simulation platform demonstrating how Deep Learning, Computer Vision, autonomous vehicle technologies, and intelligent traffic management converge to transform urban transportation. Built as a university deep-learning capstone project (Part B).

---

## Table of Contents

- [Overview](#overview)
- [Features & Modules](#features--modules)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Application Pages](#application-pages)
- [Architecture](#architecture)
- [Design System](#design-system)
- [Academic Disclaimers](#academic-disclaimers)
- [Future Roadmap](#future-roadmap)

---

## Overview

SmartFlow AI simulates an end-to-end intelligent transportation pipeline:

```
Road Cameras & Sensors
       ↓
Computer Vision (CNN feature extraction)
       ↓
Object Detection (YOLO bounding boxes & classification)
       ↓
Traffic Analysis (queue length & density estimation)
       ↓
Intelligent Decisions (adaptive Webster optimization & green waves)
       ↓
Control Actions (signal actuation & AV throttle/steering)
```

The platform is fully browser-based — no backend, no external APIs, no hardware required. All simulation physics run client-side at 60 FPS using HTML5 Canvas 2D.

---

## Features & Modules

The application is organized into **8 integrated modules**, all accessible from the persistent sidebar:

| # | Module | Route | Description |
|---|--------|--------|-------------|
| 1 | **Overview** | `/` | Command centre dashboard with live telemetry, 6-step pipeline navigator, and all module cards |
| 2 | **Live Simulation** | `/simulation` | 60 FPS top-down physics simulation of a 4-way Indian (LHT) urban intersection |
| 3 | **Object Detection** | `/detection` | YOLO-style bounding box visualizer with confidence filtering, NMS, and telemetry charts |
| 4 | **Traffic Intelligence** | `/traffic` | Demand-responsive adaptive signal optimization with Webster delay model and emergency preemption |
| 5 | **Deep Learning Lab** | `/deep-learning` | 8-module interactive curriculum covering CNNs, YOLO, sensor fusion, and model training |
| 6 | **Autonomous Vehicles** | `/autonomous` | Ego-vehicle cockpit with 7-stage AV pipeline, path planning, PID/MPC control, and safety analytics |
| 7 | **Case Studies** | `/case-studies` | Comparative analysis of Tesla, Waymo, and NVIDIA DRIVE Thor with an 8-dimension evaluation matrix |
| 8 | **Project Information** | `/project-info` | Academic report, verified tech stack, 5-layer architecture diagram, and future roadmap |

Additionally, a standalone **Academic Presentation** (`/presentation`) provides a full-screen 17-slide defense deck navigable with arrow keys.

A **Guided Demo** (5-step interactive tour) is accessible globally via the topbar.

### Key Capabilities by Module

**Live Simulation**
- Multi-category vehicle spawning: cars, buses, trucks, motorcycles, auto-rickshaws, emergency vehicles
- Pedestrian zebra crossing dynamics
- Emergency vehicle preemption (all-red corridor clearance)
- Fixed-time and adaptive signal controller modes
- Configurable traffic density (low / medium / high / critical)
- Adjustable simulation speed (0.5× – 4×)
- Real-time event log (capped at 50 events)

**Object Detection**
- Simulation viewport mode with live bounding box overlays
- Image upload mode for static inference demonstration
- Per-class confidence filtering and NMS overlap suppression
- Detection timeline chart, object distribution chart, confidence distribution panel
- Interactive YOLO architecture pipeline visualization
- CNN feature extraction & activation hierarchy visualization

**Traffic Intelligence**
- 4-directional approach queue monitoring (North / South / East / West)
- Adaptive green-split allocation via Webster delay minimization
- Priority scoring engine with configurable weighting
- AI decision explanation panel with phase transition history
- Fixed-time vs. adaptive benchmark comparison
- ITS performance scorecard (waiting time index, queue efficiency, throughput, signal utilization, congestion index)

**Deep Learning Lab** (8 interactive sub-modules)
- CNN Explorer — convolutional layer visualizer with activation maps
- YOLO Pipeline Explorer — anchor box regression and grid detection
- Detection Fundamentals — IoU, NMS, and precision-recall concepts
- Lane Detection Lab — polynomial curve fitting and camera projection
- Pedestrian Recognition Lab — human pose and feature descriptors
- Traffic Sign Recognition Lab — classification and augmentation demo
- Sensor Fusion Lab — LiDAR + Radar + Camera fusion matrices
- Model Training Lifecycle — loss curves, epochs, and hyperparameter effects

**Autonomous Vehicles**
- Shared live simulation engine (same state as `/simulation`)
- Ego-vehicle selection and manual vehicle spawning
- 7-stage autonomous driving pipeline bar: Perception → Localization → Prediction → Path Planning → Decision Engine → Vehicle Control → Analytics
- Perception panel with synthetic sensor horizon projection
- Localization panel with odometry and heading
- Prediction panel with road-user trajectory forecasting
- Path planning with selectable turn routes (left / straight / right)
- Decision Engine with rule-based behavior state machine
- Manual control override (throttle, brake, steering)
- Autonomous vs. manual driver benchmark comparison
- Virtual obstacle placement on the canvas

**Case Studies**
- Tesla — pure vision FSD architecture deep-dive
- Waymo — LiDAR + sensor fusion stack analysis
- NVIDIA — DRIVE Thor platform and in-vehicle compute
- 8-dimension cross-company evaluation matrix (safety, scalability, cost, sensor redundancy, etc.)
- Smart city ITS municipal deployment case study
- Architecture comparison: AV stack vs. smart city ITS
- Benefits & challenges societal analysis
- 9-question interactive knowledge quiz
- Peer-reviewed academic references

---

## Tech Stack

### Runtime Dependencies

| Package | Version | Role |
|---------|---------|------|
| `react` + `react-dom` | 18.3.1 | UI framework (functional components & hooks) |
| `react-router-dom` | 6.28.0 | Client-side routing (BrowserRouter) |
| `zustand` | 5.0.2 | Global state management (7 stores) |
| `framer-motion` | 11.15.0 | Page transitions and animated module switches |
| `recharts` | 2.15.0 | Time-series and distribution charts |
| `lucide-react` | 0.468.0 | Semantic vector icon library |

### Dev & Build Tooling

| Tool | Version | Role |
|------|---------|------|
| `vite` | 6.0.3 | Build tool and dev server (ESM, fast HMR) |
| `@vitejs/plugin-react` | 4.3.4 | React fast-refresh plugin |
| `typescript` | 5.7.2 | Strict-mode type checking |
| `tailwindcss` | 3.4.16 | Utility-first CSS |
| `postcss` + `autoprefixer` | 8.4.49 / 10.4.20 | CSS processing |

### Rendering

The simulation viewport uses the **HTML5 Canvas 2D API** with a custom 60 FPS game loop — no WebGL, no Three.js, no external physics engine. All vehicle kinematics, pedestrian dynamics, signal logic, and rendering are written in TypeScript.

---

## Project Structure

```
SmartFlow AI/
├── index.html                        # HTML entry point (Inter + JetBrains Mono fonts via Google Fonts)
├── vite.config.ts                    # Vite config — @/ alias, port 5173, host: true
├── tailwind.config.js                # Custom dark "cyber HUD" design system
├── postcss.config.js                 # Tailwind + autoprefixer
├── tsconfig.json                     # Strict TypeScript, ES2020, @/* path alias
├── package.json
└── src/
    ├── main.tsx                      # ReactDOM.createRoot entry
    ├── App.tsx                       # BrowserRouter + all 9 routes
    ├── index.css                     # Tailwind directives + custom glass/glow/HUD utilities
    │
    ├── layouts/
    │   └── MainLayout.tsx            # Sidebar + Topbar shell with Framer Motion page transitions
    │
    ├── pages/                        # One component per route
    │   ├── Overview.tsx
    │   ├── LiveSimulation.tsx
    │   ├── ObjectDetection.tsx
    │   ├── TrafficIntelligence.tsx
    │   ├── DeepLearningLab.tsx
    │   ├── AutonomousVehicles.tsx
    │   ├── CaseStudies.tsx
    │   ├── ProjectInfo.tsx
    │   └── Presentation.tsx          # Standalone (outside MainLayout, no sidebar)
    │
    ├── components/
    │   ├── (12 shared UI atoms)      # Sidebar, Topbar, MetricCard, ChartCard, PageHeader, etc.
    │   ├── architecture/             # SystemArchitectureDiagram
    │   ├── autonomous/               # 12 AV panels (perception, localization, path planning…)
    │   ├── case-studies/             # 10 components (company deep-dives, comparison matrix, quiz…)
    │   ├── demo/                     # GuidedDemoModal
    │   ├── detection/                # 9 components (canvas overlay, event stream, charts…)
    │   ├── lab/                      # 8 sub-module lab components
    │   ├── presentation/             # PresentationViewer
    │   ├── scenarios/                # ScenarioDemonstrations
    │   ├── simulation/               # 10 components + 4 canvas renderers
    │   ├── traffic/                  # 7 components (signal panel, priority score, comparison…)
    │   └── visualization/            # CNNFeatureVisualization, YOLOPipeline
    │
    ├── engine/                       # All simulation and AI logic
    │   ├── SimulationEngine.ts       # Core 60 FPS game loop + global singleton
    │   ├── TrafficSignalController.ts
    │   ├── VehicleManager.ts
    │   ├── PedestrianManager.ts
    │   ├── autonomous/               # AV controller, path planner, decision engine, localization, perception adapter
    │   ├── detection/                # Image inference engine, NMS, object tracker, simulation adapter
    │   └── traffic/                  # Adaptive optimizer, metrics collector, monitor, priority calculator
    │
    ├── stores/                       # 7 Zustand stores
    │   ├── simulationStore.ts        # Run/pause/reset status, speed
    │   ├── detectionStore.ts         # Mode, filter config, class toggles
    │   ├── autonomousStore.ts        # Driving mode, overlay toggles, manual controls
    │   ├── trafficIntelligenceStore.ts
    │   ├── labStore.ts               # Active lab module ID
    │   ├── sidebarStore.ts           # Collapsed/mobile state
    │   └── guidedDemoStore.ts        # Demo open/step state
    │
    ├── data/                         # Static data files
    │   ├── navigation.ts             # Sidebar nav items
    │   ├── demoSteps.ts              # Guided tour step definitions
    │   ├── presentationSlides.ts     # 17-slide deck content
    │   ├── labModules.ts             # Lab curriculum config
    │   └── (case study content)
    │
    ├── types/                        # TypeScript type definitions per domain
    │   ├── simulation.ts
    │   ├── detection.ts
    │   ├── trafficIntelligence.ts
    │   ├── caseStudies.ts
    │   └── index.ts
    │
    └── utils/                        # Helper utilities
        ├── cn.ts                     # Tailwind class merging
        ├── detectionColors.ts
        ├── format.ts
        └── roadGeometry.ts
```

---

## Getting Started

### Prerequisites

- **Node.js** 18 or later
- **npm** 9 or later (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd "SmartFlow AI"

# Install dependencies
npm install
```

### Running the Development Server

```bash
npm run dev
```

Opens at **http://localhost:5173**. The server is also accessible on your local network (useful for mobile testing) because `host: true` is set in `vite.config.ts`.

Hot Module Replacement (HMR) is enabled — file changes reflect instantly without a full page reload.

### Building for Production

```bash
npm run build
```

This runs `tsc -b` (type-check) followed by `vite build`. Output is written to the `dist/` folder. The build will fail if there are TypeScript errors.

### Previewing the Production Build

```bash
npm run preview
```

Serves the contents of `dist/` locally so you can verify the production bundle before deploying.

### Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Dev server | `npm run dev` | Start Vite dev server with HMR on port 5173 |
| Build | `npm run build` | Type-check + production bundle to `dist/` |
| Preview | `npm run preview` | Serve the production build locally |

---

## Application Pages

### `/` — Overview (Command Centre)
The landing page. Displays live telemetry pulled from the shared simulation engine (vehicle count, detection bounding boxes, traffic level, average wait time, signal phase, AV status). Contains the clickable 6-stage pipeline stepper, scenario demonstrations, and cards for all 8 modules.

### `/simulation` — Live Simulation
An auto-starting 60 FPS physics simulation of a four-way urban intersection modelled on Indian left-hand-traffic (LHT) conventions. Controls include play/pause/reset, speed multiplier, traffic density selector, signal mode toggle (fixed/adaptive), pedestrian enable/disable, manual vehicle spawn, and emergency vehicle dispatch. The right panel shows a real-time event log.

### `/detection` — Object Detection
Two modes selectable from the toolbar:
- **Simulation mode** — overlays YOLO-style bounding boxes, class labels, and confidence scores on the live simulation canvas.
- **Image upload mode** — demonstrates object detection on a user-supplied static image.

Below the viewport: detection metrics grid, confidence distribution, object class distribution, detection timeline chart, event stream, interactive YOLO pipeline diagram, and CNN feature extraction visualization.

### `/traffic` — Traffic Intelligence
Connects to the shared simulation engine and runs a 10 Hz monitoring loop. Displays 4-directional approach cards (queue depth, density %, priority score), signal phase timing panel, adaptive AI decision explanation, 6 Recharts analytics panels, and a fixed-time vs. adaptive performance benchmark.

### `/deep-learning` — Deep Learning Lab
Eight interactive educational sub-modules navigated via a tab bar:
1. CNN Explorer
2. YOLO Pipeline Explorer
3. Detection Fundamentals
4. Lane Detection Lab
5. Pedestrian Recognition Lab
6. Traffic Sign Recognition Lab
7. Sensor Fusion Lab
8. Model Training Lifecycle

### `/autonomous` — Autonomous Vehicles
Uses the same global `SimulationEngine` singleton as `/simulation` and `/traffic`. Runs a 10 Hz telemetry loop. Panels include: pipeline progress bar, simulation viewport with perception overlays, vehicle telemetry, perception, localization, prediction, path planning with turn selection, decision engine with explanation, vehicle control (autonomous + manual override), driving analytics, and an autonomous-vs-manual comparison card.

### `/case-studies` — Case Studies
Company selector (Tesla / Waymo / NVIDIA) renders a dedicated deep-dive component below the overview cards. Followed by cross-company 8-dimension comparison matrix, smart city ITS case study, architecture comparison, benefits & challenges, 9-question interactive quiz, and references.

### `/project-info` — Project Information
Full academic documentation: problem statement, 6 project objectives, 4 expected outcomes, verified technology stack table, 5-layer system architecture diagram, 7 core technical concepts, system modules audit table, 4 academic disclaimers, and 3-item future roadmap.

### `/presentation` — Academic Presentation
Standalone full-screen slide deck (bypasses the sidebar/topbar layout). Navigate with **← →** arrow keys or on-screen buttons. 17 slides covering the full university defense curriculum.

---

## Architecture

### Simulation Engine Singleton

`SimulationEngine` runs a `requestAnimationFrame` game loop. A global singleton is exported via `getSharedSimulationEngine()` so that `/traffic` and `/autonomous` share the exact live physics state with `/simulation` — navigating between pages does not reset the intersection.

The engine coordinates four subsystems:
- **TrafficSignalController** — fixed-time and demand-responsive adaptive phase logic, yellow buffer, all-red clearance, emergency preemption
- **VehicleManager** — spawn rates by density level, car-following kinematics, intersection queuing, collision headway prevention
- **PedestrianManager** — zebra crossing state machine, pedestrian spawning, signal phase coordination
- **Renderers** — stateless static classes (`RoadRenderer`, `VehicleRenderer`, `TrafficSignalRenderer`, `PedestrianRenderer`) that draw to the Canvas 2D context each frame

Stats are broadcast to subscribers at 10 Hz (throttled inside the 60 FPS loop) to prevent React over-rendering.

### State Management

Seven Zustand stores handle global UI and engine state:

| Store | Manages |
|-------|---------|
| `simulationStore` | Run/pause/reset status, speed multiplier |
| `detectionStore` | Viewport mode, class filter config |
| `autonomousStore` | Driving mode, selected ego vehicle, manual controls |
| `trafficIntelligenceStore` | Priority weights, analytics time window |
| `labStore` | Active deep learning lab sub-module |
| `sidebarStore` | Sidebar collapsed/expanded, mobile overlay |
| `guidedDemoStore` | Demo modal open state and current step |

### Routing

React Router v6 `BrowserRouter`. All pages except `/presentation` render inside `MainLayout` (sidebar + topbar + animated `<Outlet>`). Page transitions use Framer Motion (`opacity` + `y` slide, 200 ms).

---

## Design System

The Tailwind configuration defines a custom dark "cyber HUD" palette:

| Token | Value | Usage |
|-------|-------|-------|
| `background` | `#080D18` | App background |
| `surface-dark` | `#101827` | Secondary surfaces, inset panels |
| `surface-card` | `#131F30` | Card backgrounds |
| `surface-card-hover` | `#18273E` | Card hover state |
| `border-subtle` | `#1E2D42` | Default borders |
| `cyan` | `#00D9FF` | Primary accent, glows |
| `primary` | `#4770FE` | Buttons, highlights |
| `traffic.green` | `#22C55E` | Signal green |
| `traffic.amber` | `#F59E0B` | Signal amber / warnings |
| `traffic.red` | `#EF4444` | Signal red / alerts |
| `text.primary` | `#F8FAFC` | Headings, values |
| `text.secondary` | `#94A3B8` | Body text |
| `text.muted` | `#64748B` | Labels, captions |

**Fonts:** `Inter` (UI sans-serif), `JetBrains Mono` (telemetry, code, labels).

**Custom shadows:** `glow-cyan`, `glow-cyan-sm`, `glow-blue`, `card-subtle`.

**Custom animations:** `pulse-slow` (3 s pulse), `radar-sweep` (4 s full rotation).

---

## Academic Disclaimers

SmartFlow AI is an educational prototype. Four distinctions are important:

1. **Simulation vs. real inference** — The main viewport runs on deterministic 2D physics. Object detection overlays come from simulated ground-truth positions, not a live neural network inference. A client-side TensorFlow.js model is optionally demonstrated on uploaded static images in the detection module.

2. **Rule-based safety logic** — Traffic signal transitions, yellow/all-red intervals, emergency preemption, and vehicle headway prevention use deterministic rule-based algorithms, not unconstrained ML models, to guarantee fail-safe behavior.

3. **Conceptual visualizations** — CNN activation heatmaps, feature filters, and synthetic LiDAR/Radar range rings in the Deep Learning Lab and Case Studies are pedagogical models, not physical hardware captures.

4. **Academic scope** — SmartFlow AI is not connected to physical municipal actuators, certified automotive ECUs, or any public safety networks.

---

## Future Roadmap

Three post-capstone directions identified in the project documentation:

**1. 5G V2X Telemetry Integration**
Connect vehicle-to-infrastructure (V2I) communication protocols to stream real-time phase change timers into vehicle dashboards.

**2. Multi-Agent Reinforcement Learning**
Replace single-junction Webster optimization with cooperative multi-agent deep Q-networks (MADQN) coordinating green waves across consecutive intersections.

**3. Edge Hardware In-The-Loop**
Deploy lightweight quantized TensorRT models onto embedded NVIDIA Jetson platforms running inside traffic signal cabinet enclosures.

---

*SmartFlow AI — University Deep Learning Curriculum · Part B · v1.0 Academic Prototype*
