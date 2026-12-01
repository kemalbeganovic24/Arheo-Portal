import React, { Suspense, lazy, useState, useRef } from 'react';
import { Box, RotateCw, Pause, Maximize, Loader2 } from 'lucide-react';

const ModelCanvas = lazy(() => import('./ModelCanvas'));

/**
 * 3D preglednik. Model se NE učitava automatski (neki .glb fajlovi imaju i 7 MB) —
 * korisnik klikne "Učitaj 3D model", pa tek tada stižu three.js i model.
 */
const ArtifactViewer = ({ models = [] }) => {
    const [active, setActive] = useState(0);
    const [loaded, setLoaded] = useState(false);
    const [autoRotate, setAutoRotate] = useState(true);
    const boxRef = useRef(null);

    if (!models.length) return null;
    const model = models[active];

    const goFullscreen = () => {
        const el = boxRef.current;
        if (!el) return;
        if (document.fullscreenElement) document.exitFullscreen();
        else el.requestFullscreen?.();
    };

    return (
        <div>
            {models.length > 1 && (
                <div className="flex flex-wrap gap-2 mb-3">
                    {models.map((m, i) => (
                        <button
                            key={m.path}
                            type="button"
                            onClick={() => setActive(i)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                                i === active ? 'bg-amber-400 text-stone-900 border-amber-400' : 'border-stone-700 text-stone-300 hover:border-stone-500'
                            }`}
                        >
                            {m.label}
                        </button>
                    ))}
                </div>
            )}

            <div
                ref={boxRef}
                className="w-full h-[55vh] min-h-[340px] max-h-[600px] bg-[radial-gradient(ellipse_at_center,_#2a2520_0%,_#0d0b09_75%)] rounded-2xl overflow-hidden relative border border-stone-800"
            >
                {loaded ? (
                    <Suspense
                        fallback={
                            <div className="absolute inset-0 flex items-center justify-center text-stone-400">
                                <Loader2 className="w-6 h-6 animate-spin" />
                            </div>
                        }
                    >
                        <ModelCanvas key={model.path} modelPath={model.path} autoRotate={autoRotate} />
                    </Suspense>
                ) : (
                    <button
                        type="button"
                        onClick={() => setLoaded(true)}
                        className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-stone-300 hover:text-white group"
                    >
                        <span className="p-5 rounded-full border border-amber-400/40 bg-amber-400/10 group-hover:scale-110 transition-transform">
                            <Box className="w-8 h-8 text-amber-400" />
                        </span>
                        <span className="font-semibold">Učitaj 3D model</span>
                        <span className="text-xs text-stone-500">{model.label}</span>
                    </button>
                )}

                {loaded && (
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-[11px] text-stone-300">
                            Povuci za rotaciju · Scroll/pinch za zum
                        </span>
                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={() => setAutoRotate(!autoRotate)}
                                className="p-2 bg-black/60 hover:bg-black/80 rounded-lg text-stone-200"
                                aria-label={autoRotate ? 'Zaustavi rotaciju' : 'Pokreni rotaciju'}
                            >
                                {autoRotate ? <Pause className="w-4 h-4" /> : <RotateCw className="w-4 h-4" />}
                            </button>
                            <button
                                type="button"
                                onClick={goFullscreen}
                                className="p-2 bg-black/60 hover:bg-black/80 rounded-lg text-stone-200"
                                aria-label="Preko cijelog ekrana"
                            >
                                <Maximize className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ArtifactViewer;
