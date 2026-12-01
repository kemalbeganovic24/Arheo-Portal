import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Stage, useProgress } from '@react-three/drei';

function Model({ modelPath }) {
    const { scene } = useGLTF(modelPath);
    return <primitive object={scene} />;
}

// Indikator učitavanja je običan DOM element IZVAN <Canvas>.
// (drei <Html> unutar Suspense-a izaziva "removeChild" grešku kad se model prvi put učita.)
function LoadingOverlay() {
    const { active, progress } = useProgress();
    if (!active) return null;
    return (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-stone-300 text-xs font-mono pointer-events-none">
            <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 transition-all" style={{ width: `${progress}%` }} />
            </div>
            {Math.round(progress)}%
        </div>
    );
}

// Odvojen fajl da se three.js (~600 KB) učita tek kad korisnik zatraži 3D prikaz.
const ModelCanvas = ({ modelPath, autoRotate }) => (
    <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
            <Suspense fallback={null}>
                <Stage environment="city" intensity={0.6} adjustCamera>
                    <Model modelPath={modelPath} />
                </Stage>
            </Suspense>
            <OrbitControls makeDefault autoRotate={autoRotate} autoRotateSpeed={1.5} enableDamping />
        </Canvas>
        <LoadingOverlay />
    </div>
);

export default ModelCanvas;