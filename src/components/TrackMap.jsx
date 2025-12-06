import React, { useRef, useEffect, useState } from 'react';
import { useTrack } from '../context/TrackContext';
import { usePlayback } from '../hooks/usePlayback';

export default function TrackMap() {
    const { svgContent, sectorsVisible, trackData } = useTrack();
    const containerRef = useRef(null);
    const [tooltip, setTooltip] = useState(null); // { x, y, data, sector }

    // Playback Hook
    const { isPlaying, play, stop, playbackState } = usePlayback(trackData, containerRef);

    // Inject SVG
    useEffect(() => {
        if (containerRef.current && svgContent) {
            containerRef.current.innerHTML = svgContent;
            // Re-attach visual state if needed
        }
    }, [svgContent]);

    // Handle Sector Visibility
    useEffect(() => {
        const sectorsGroup = containerRef.current?.querySelector('#sectors');
        if (sectorsGroup) {
            sectorsGroup.style.visibility = sectorsVisible ? 'visible' : 'hidden';
        }
    }, [sectorsVisible, svgContent]);

    // Handle Playback Dot Rendering
    // Note: We render the dot via React Portal or just direct DOM manipulation for performance?
    // Since we have the point from the hook, let's render a React absolute div on top

    // Event Delegation for Tooltips
    const handlePointerOver = (e) => {
        const target = e.target.closest('.track-path');
        if (target && trackData) {
            target.classList.add('hover');

            const cornerId = target.dataset.corner;
            const cData = trackData.corners.find(c => c.id === cornerId);

            if (cData) {
                // Position
                // Simple client rect approach + offset
                const rect = target.getBoundingClientRect();
                const stageRect = containerRef.current.getBoundingClientRect();

                setTooltip({
                    x: rect.left - stageRect.left + rect.width / 2,
                    y: rect.top - stageRect.top,
                    data: cData,
                    sector: target.dataset.sector
                });
            }
        }
    };

    const handlePointerOut = (e) => {
        const target = e.target.closest('.track-path');
        if (target) {
            target.classList.remove('hover');
            setTooltip(null);
        }
    };

    if (!svgContent) return <div className="loader">Loading Track...</div>;

    return (
        <div className="visualizer-stage" role="application">
            {/* SVG Container */}
            <div
                ref={containerRef}
                className="svg-wrapper"
                onPointerOver={handlePointerOver}
                onPointerOut={handlePointerOut}
            />

            {/* Telemetry Dot Overlay */}
            {isPlaying && playbackState.point && (
                <div
                    className="telemetry-dot"
                    style={{
                        transform: `translate(${playbackState.point.x}px, ${playbackState.point.y}px)`,
                        backgroundColor: playbackState.isFastest ? 'var(--fastest)' :
                            playbackState.isPersonalBest ? 'var(--personal-best)' : '#fff',
                        boxShadow: `0 0 10px ${playbackState.isFastest ? 'var(--fastest)' : 'var(--personal-best)'}`
                    }}
                />
            )}

            {/* Tooltip Overlay */}
            {tooltip && (
                <div
                    className="tooltip show"
                    style={{ left: tooltip.x, top: tooltip.y - 20 }}
                >
                    <div className="tooltip-header">
                        <span className="tt-title">{tooltip.data.id}: {tooltip.data.name}</span>
                        <span className="tt-tag" style={{ background: `var(--sector-${tooltip.sector})` }}>
                            S{tooltip.sector}
                        </span>
                    </div>
                    <div className="tooltip-body">
                        <div className="stat"><span>Speed</span> <span>{tooltip.data.speed_kph} km/h</span></div>
                        <div className="stat"><span>Gear</span> <span>{tooltip.data.gear}</span></div>
                    </div>
                </div>
            )}

            {/* Controls Overlay (Floating) */}
            <div className="playback-controls">
                {!isPlaying ? (
                    <button onClick={play} className="btn btn-primary">▶ Simulate Lap</button>
                ) : (
                    <button onClick={stop} className="btn">⏹ Stop</button>
                )}
            </div>
        </div>
    );
}
