# F1 Track Visualizer (React)

A production-ready F1 Track Visualization web application built with **React** and **Vite**.

## 🏎️ Features
- **Multi-Track Support**: Switch instantly between Monaco GP and Italian GP (Monza).
- **Interactive Map**: 
  - Hover over corners for telemetry (Speed, Gear).
  - Toggle Sector visibility.
- **Simulation Mode**: Visual playback of a lap with "Fastest Lap" (Purple) and "Personal Best" (Green) indicators.
- **Architecture**:
  - `TrackContext`: Global state for theme and track data.
  - `usePlayback`: Custom hook for high-performance animation frames.

## 🛠️ Usage

### Install Dependencies
```bash
npm install
```

### Run Locally (Dev)
```bash
npm run dev
# Opens at http://localhost:5173
```

### Build for Production
```bash
npm run build
# Outputs to /dist
```

## ⚠️ Licensing
This project uses **Titillium Web** as a fallback font. Official Formula 1® fonts (`Formula1 Display`) are proprietary and not included. 
*Disclaimer: This is a fan project and is not affiliated with the Formula One World Championship Limited.*
