import React from 'react';
import { useTrack } from '../context/TrackContext';

export default function Dashboard() {
    const {
        currentTrackId, setCurrentTrackId,
        toggleTheme, theme,
        sectorsVisible, setSectorsVisible,
        trackData
    } = useTrack();

    const handleTrackChange = (e) => {
        setCurrentTrackId(e.target.value);
    };

    return (
        <header className="track-header">
            <div className="header-content">
                <h1 id="track-name">
                    {trackData ? trackData.name : 'Loading...'}
                </h1>
                <div className="track-selector">
                    <select value={currentTrackId} onChange={handleTrackChange} className="select-input">
                        <option value="monaco">Monaco GP</option>
                        <option value="monza">Italian GP (Monza)</option>
                    </select>
                </div>
                <div className="track-meta">
                    {trackData && (
                        <>
                            <span className="meta-item">📏 {trackData.length_m}m</span>
                            <span className="meta-item">↻ {trackData.direction}</span>
                        </>
                    )}
                </div>
            </div>

            <div className="controls">
                <button onClick={toggleTheme} className="btn" aria-label="Toggle Theme">
                    <span className="icon">{theme === 'dark' ? '☀' : '◐'}</span> Theme
                </button>
                <div className="control-group">
                    <label className="toggle-switch">
                        <input
                            type="checkbox"
                            checked={sectorsVisible}
                            onChange={(e) => setSectorsVisible(e.target.checked)}
                        />
                        <span className="slider"></span>
                        <span className="label-text">Sectors</span>
                    </label>
                </div>
            </div>
        </header>
    );
}
