import { useState, useRef, useEffect, useCallback } from 'react';

export function usePlayback(trackData, svgRef) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [playbackState, setPlaybackState] = useState({
        progress: 0,
        sector: 1,
        isFastest: false,
        isPersonalBest: false
    });

    const reqId = useRef();
    const startTime = useRef();

    const stop = useCallback(() => {
        if (reqId.current) cancelAnimationFrame(reqId.current);
        setIsPlaying(false);
        setPlaybackState(s => ({ ...s, progress: 0 }));
    }, []);

    const play = useCallback(() => {
        if (isPlaying || !trackData) return;
        setIsPlaying(true);

        // Calculate total duration based on sector times or fixed default
        // Using mockTelemetry totalTime (ms)
        const duration = trackData.mockTelemetry?.totalTime || 60000;
        startTime.current = performance.now();

        // Helper to get total path length
        const trackPath = svgRef.current?.querySelector('#track-outline');
        const totalLength = trackPath?.getTotalLength() || 0;

        const animate = (now) => {
            const elapsed = now - startTime.current;
            const progress = (elapsed % duration) / duration; // Loop

            // Determine Sector
            const sectors = trackData.sectors;
            let activeSector = sectors.find(s => progress >= s.startRatio && progress < s.endRatio);
            if (!activeSector) activeSector = sectors[sectors.length - 1]; // Fallback

            const secIdx = activeSector.id - 1;
            const tData = trackData.mockTelemetry;

            setPlaybackState({
                progress,
                sector: activeSector.id,
                isFastest: tData?.fastestSectors[secIdx],
                isPersonalBest: tData?.personalBestSectors[secIdx],
                point: trackPath ? trackPath.getPointAtLength(progress * totalLength) : null
            });

            reqId.current = requestAnimationFrame(animate);
        };

        reqId.current = requestAnimationFrame(animate);
    }, [isPlaying, trackData, svgRef]);

    useEffect(() => {
        return () => cancelAnimationFrame(reqId.current);
    }, []);

    return { isPlaying, play, stop, playbackState };
}
