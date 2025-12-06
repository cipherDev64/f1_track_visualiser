# F1 Track Visualizer - Monaco Demo

An interactive, broadcast-style Formula 1 track visualizer using SVG and vanilla JavaScript.

## 🚀 Getting Started

Due to browser security policies regarding loading local files (CORS/`file://` protocol), **you must run this demo using a local web server**.

### Quick Start (Python)
If you have Python installed:

```bash
cd demo
python3 -m http.server
# Open http://localhost:8000
```

### Quick Start (Node.js)
If you have Node/NPM:

```bash
cd demo
npx serve .
```

## ⚠️ Licensing & Legal

> [!IMPORTANT]
> **Formula 1® Fonts & Trademarks**
> This demo uses `Titillium Web` (Google Fonts) as a visual fallback. The official F1 fonts (`Formula1 Display`, `Formula1 Regular`) are proprietary and **copyrighted**.
> - Do not use official F1 fonts in commercial projects without a license.
> - This project is a technical demonstration and is not affiliated with Formula One World Championship Limited.

## ✨ Features

- **Vector Graphics**: High-performance SVG assets.
- **Broadcast Aesthetics**: Dark mode default, neon sector colors.
- **Interactions**:
  - Hover corners for telemetry (Speed, Gear).
  - "Show Sectors" toggle for track segmentation.
  - "Simulate Lap" to visualize car position.
- **Accessibility**:
  - Keyboard focusable track segments (Tab navigation).
  - ARIA labels and roles.
  - Colorblind-safe palette variables (`--sector-1`, etc).

## 📂 Project Structure

- `assets/monaco.svg`: The simplified vector geometry of the track.
- `assets/monaco.json`: Metadata, corner names, and configuration.
- `styles.css`: CSS variables and animation definitions.
- `app.js`: Logic for fetching assets and handling SVG DOM events.

## ♿ Accessibility Info

- **Contrast**: The Default Dark theme passes WCAG AA for text contrast.
- **Keyboard**: Interactive corners `<path>` elements have `tabindex="0"` for keyboard reachability.
- **Reduced Motion**: Animations rely on CSS transitions which can be disabled via `@media (prefers-reduced-motion)`.
