import React, { createContext, useContext, useState, useEffect } from 'react';

const TrackContext = createContext();

export const TrackProvider = ({ children }) => {
    const [theme, setTheme] = useState('dark'); // 'dark' | 'light'
    const [currentTrackId, setCurrentTrackId] = useState('monaco'); // 'monaco' | 'monza'
    const [trackData, setTrackData] = useState(null);
    const [svgContent, setSvgContent] = useState(null);
    const [sectorsVisible, setSectorsVisible] = useState(false);
    const [loading, setLoading] = useState(false);

    // Load Track Data
    useEffect(() => {
        async function loadTrack() {
            setLoading(true);
            try {
                // In a real app, these might come from an API. 
                // For Vite, we can import them dynamically or fetch from public/assets.
                // We'll use dynamic import for JSON and fetch for SVG ease.

                // Note: Dynamic imports of JSON in Vite
                const module = await import(`../assets/tracks/${currentTrackId}.json`);
                setTrackData(module.default);

                const svgResponse = await fetch(`/src/assets/tracks/${currentTrackId}.svg`);
                // Note: In production build, we might need to handle assets differently (import as string).
                // For this generated codespace, raw fetch from src during dev works, but standard practice
                // is often importing the SVG as a React component (SVGR) or raw string.
                // Let's stick to fetch for the "raw string" approach to inject into DOM.
                const svgText = await svgResponse.text();
                setSvgContent(svgText);

            } catch (e) {
                console.error("Failed to load track:", e);
            } finally {
                setLoading(false);
            }
        }
        loadTrack();
    }, [currentTrackId]);

    // Apply Theme to Body
    useEffect(() => {
        document.body.className = `theme-${theme}`;
    }, [theme]);

    const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

    return (
        <TrackContext.Provider value={{
            theme, toggleTheme,
            currentTrackId, setCurrentTrackId,
            trackData, svgContent,
            sectorsVisible, setSectorsVisible,
            loading
        }}>
            {children}
        </TrackContext.Provider>
    );
};

export const useTrack = () => useContext(TrackContext);
