import React from 'react';
import { Link } from 'react-router-dom';
import { Shovel, ArrowLeft, Map as MapIcon } from 'lucide-react';

// Presjek "stratigrafije": 404 kao sloj koji još nije iskopan
const layers = [
    { label: 'Humus', cls: 'bg-[#3b2f24]' },
    { label: 'Srednji vijek', cls: 'bg-[#0f766e]/70' },
    { label: 'Antika', cls: 'bg-[#c2410c]/70' },
    { label: 'Prahistorija', cls: 'bg-[#7c5cbf]/70' },
];

const NotFound = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ink text-white px-6">
            <div className="absolute inset-0 bg-grain opacity-30" />
            <div className="relative z-10 w-full max-w-xl text-center">
                <div className="font-serif font-bold text-[9rem] md:text-[12rem] leading-none text-gold/90 select-none">404</div>

                <div className="mx-auto my-8 w-full max-w-sm rounded-xl overflow-hidden border border-white/10 text-left text-[11px] font-mono">
                    {layers.map((l) => (
                        <div key={l.label} className={`${l.cls} px-4 py-2 text-white/80`}>
                            {l.label}
                        </div>
                    ))}
                    <div className="px-4 py-3 bg-black/60 text-gold flex items-center gap-2">
                        <Shovel className="w-4 h-4" /> Ova stranica — još nije iskopana
                    </div>
                </div>

                <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Stranica nije pronađena</h1>
                <p className="mb-10 text-white/60">
                    Kopali smo duboko, ali na ovoj adresi nema ničega. Možda je link pogrešan ili je stranica premještena.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link
                        to="/"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-ink hover:scale-105 transition-transform"
                    >
                        <ArrowLeft className="w-4 h-4" /> Na početnu
                    </Link>
                    <Link
                        to="/explore"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold hover:bg-white/10 transition"
                    >
                        <MapIcon className="w-4 h-4" /> Otvori mapu
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default NotFound;
