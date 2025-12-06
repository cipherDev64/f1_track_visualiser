/**
 * F1 Track Visualizer - Demo App
 * Handles loading, interaction, and simulation.
 */

const STATE = {
    theme: 'dark',
    sectorsVisible: false,
    simulating: false,
    trackData: null,
    svgDoc: null
};

// DOM Elements
const stage = document.getElementById('stage');
const tooltip = document.getElementById('tooltip');
const headerMeta = document.getElementById('track-meta');

async function init() {
    setupControls();

    try {
        // Load Data
        const metadataReq = await fetch('./assets/monaco.json');
        const svgReq = await fetch('./assets/monaco.svg');

        if (!metadataReq.ok || !svgReq.ok) throw new Error("Failed to load assets");

        const metadata = await metadataReq.json();
        const svgText = await svgReq.text();

        STATE.trackData = metadata;

        // Inject SVG
        stage.innerHTML = svgText;
        STATE.svgDoc = stage.querySelector('svg');

        // Setup Interactions
        setupTrackInteractions();
        updateMetaDisplay();

    } catch (e) {
        console.error(e);
        stage.innerHTML = `<div class="error">
            <h3>Error Loading Demo</h3>
            <p>Could not load assets. If you are running this locally, please use a local web server (e.g. <code>python -m http.server</code>) due to browser security restrictions on file:// access.</p>
        </div>`;
    }
}

function setupControls() {
    // Theme Toggle
    document.getElementById('btn-theme').addEventListener('click', () => {
        STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
        document.body.className = `theme-${STATE.theme}`;
    });

    // Sector Toggle
    document.getElementById('toggle-sectors').addEventListener('change', (e) => {
        STATE.sectorsVisible = e.target.checked;
        const sectorsGroup = document.getElementById('sectors');
        if (sectorsGroup) {
            sectorsGroup.style.visibility = STATE.sectorsVisible ? 'visible' : 'hidden';
        }
    });

    // Simulation
    document.getElementById('btn-simulate').addEventListener('click', startSimulation);
}

function updateMetaDisplay() {
    const d = STATE.trackData;
    headerMeta.innerHTML = `
        <span class="meta-item">📏 ${d.length_m}m</span>
        <span class="meta-item">↻ ${d.direction}</span>
    `;
}

function setupTrackInteractions() {
    // We attach listeners to the SVG root or specific container, event delegation
    const cornersLayer = document.getElementById('corners');

    if (!cornersLayer) return;

    // Pointer Over / Out
    cornersLayer.addEventListener('pointerover', (e) => {
        const target = e.target.closest('.track-path');
        if (target) {
            target.classList.add('hover');
            showTooltip(target);
        }
    });

    cornersLayer.addEventListener('pointerout', (e) => {
        const target = e.target.closest('.track-path');
        if (target) {
            target.classList.remove('hover');
            hideTooltip();
        }
    });

    // Keyboard Focus
    cornersLayer.addEventListener('focusin', (e) => {
        const target = e.target.closest('.track-path');
        if (target) {
            showTooltip(target);
        }
    });

    cornersLayer.addEventListener('focusout', () => hideTooltip());
}

function showTooltip(el) {
    const cornerId = el.dataset.corner; // e.g., "T1"
    const cornerData = STATE.trackData.corners.find(c => c.id === cornerId);

    if (!cornerData) return;

    // Update Content
    const title = tooltip.querySelector('.tt-title');
    const tag = tooltip.querySelector('.tt-tag');
    const body = tooltip.querySelector('.tooltip-body');

    title.textContent = `${cornerData.id}: ${cornerData.name}`;
    tag.textContent = `S${el.dataset.sector}`;
    tag.style.background = `var(--sector-${el.dataset.sector})`;

    body.innerHTML = `
        <div class="stat">
            <span class="label">Speed</span>
            <span class="value">${cornerData.speed_kph} km/h</span>
        </div>
        <div class="stat">
            <span class="label">Gear</span>
            <span class="value">${cornerData.gear}</span>
        </div>
    `;

    // Position
    // Ideally we use the anchor point from JSON, projected to screen coordinates
    // For this demo, we'll try to use the mouse event if available, or the element's bounding box
    // But since `showTooltip` might be called from Focus, let's use the element center or JSON anchor.

    // Use JSON anchor if valid
    if (cornerData.tooltipAnchor) {
        // These are SVG coordinates. Need to map to screen.
        const point = pointToScreen(cornerData.tooltipAnchor[0], cornerData.tooltipAnchor[1]);
        tooltip.style.left = `${point.x}px`;
        tooltip.style.top = `${point.y}px`;
    }

    tooltip.classList.add('show');
}

function hideTooltip() {
    tooltip.classList.remove('show');
}

function pointToScreen(svgX, svgY) {
    // Transform SVG coordinate to screen coordinate
    const svg = STATE.svgDoc;
    const pt = svg.createSVGPoint();
    pt.x = svgX;
    pt.y = svgY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };

    const globalPt = pt.matrixTransform(ctm);
    return { x: globalPt.x + 16, y: globalPt.y - 16 }; // Offset slightly
}

// ------ Playback & Simulation ------

let simFrameId;

function startSimulation() {
    if (STATE.simulating) return;
    STATE.simulating = true;

    const dot = document.getElementById('telemetry-dot');
    const trackLine = document.getElementById('track-outline');

    if (!dot || !trackLine) return;

    dot.style.display = 'block';

    const totalLength = trackLine.getTotalLength();
    const duration = 5000; // 5 seconds for a lap demo
    const startTime = performance.now();

    const sectors = STATE.trackData.sectors;

    function loop(now) {
        const elapsed = now - startTime;
        const progress = (elapsed % duration) / duration;

        // Move dot
        const point = trackLine.getPointAtLength(progress * totalLength);
        dot.setAttribute('cx', point.x);
        dot.setAttribute('cy', point.y);

        // Determine Sector Color
        // Simple ratio check
        let activeSector = sectors.find(s => progress >= s.startRatio && progress < s.endRatio);
        if (!activeSector) activeSector = sectors[sectors.length - 1]; // Fallback

        // Use Fastest / Personal Best colors from mock telemetry?
        // JSON: fastestSectors: [true, false, true]
        const isFastest = STATE.trackData.mockTelemetry.fastestSectors[activeSector.id - 1];

        if (isFastest) {
            dot.style.fill = 'var(--fastest)';
            dot.style.stroke = 'var(--fastest)';
        } else {
            dot.style.fill = 'var(--personal-best)'; // Mock
            dot.style.stroke = 'var(--personal-best)';
        }

        if (STATE.simulating) {
            simFrameId = requestAnimationFrame(loop);
        }
    }

    requestAnimationFrame(loop);
}

// Start
init();
