import React, { useState, useEffect, useCallback, useRef } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { toast } from 'react-toastify';
import {
    X, MapPin, BookOpen, Download, Layers, Image as ImageIcon, FileText, Navigation, Share2,
    Copy, ChevronLeft, ChevronRight, CalendarRange, Tag, Headphones, Footprints, Expand,
} from 'lucide-react';
import ArtifactViewer from './ArtifactViewer';
import { periodOf, formatRange, galleryOf } from '../data/sites';
import { mailto } from '../config';

const shareUrl = (site) => `${window.location.origin}/explore?site=${site.id}`;

const SiteDetailModal = ({ site, isOpen, onClose, onPrev, onNext, distanceKm }) => {
    const [imgIndex, setImgIndex] = useState(0);
    const [scrolled, setScrolled] = useState(false);
    const [lightbox, setLightbox] = useState(false);
    const scrollRef = useRef(null);

    // nova lokacija => prva slika i povratak na vrh
    useEffect(() => {
        setImgIndex(0);
        setScrolled(false);
        setLightbox(false);
        if (scrollRef.current) scrollRef.current.scrollTop = 0;
    }, [site?.id]);

    const images = site ? galleryOf(site) : [];
    const step = useCallback(
        (d) => setImgIndex((i) => (images.length ? (i + d + images.length) % images.length : 0)),
        [images.length]
    );

    // strelice na tastaturi listaju galeriju
    useEffect(() => {
        if (!isOpen || images.length < 2) return;
        const onKey = (e) => {
            if (e.key === 'ArrowRight') step(1);
            if (e.key === 'ArrowLeft') step(-1);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isOpen, images.length, step]);

    if (!site) return null;

    const period = periodOf(site);
    const [lat, lng] = site.coords;
    const directions = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    const tourMail = mailto(`Obilazak: ${site.name}`, `Pozdrav,\n\nželio/željela bih dogovoriti obilazak nalazišta ${site.name} (${site.location}).\n\nHvala!`);

    const share = async () => {
        const url = shareUrl(site);
        if (navigator.share) {
            try {
                await navigator.share({ title: `${site.name} — Arheo Portal`, text: site.type, url });
                return;
            } catch {
                /* korisnik je odustao */
            }
        }
        await navigator.clipboard?.writeText(url);
        toast.success('Link do nalazišta je kopiran');
    };

    const copyCoords = async () => {
        await navigator.clipboard?.writeText(`${lat}, ${lng}`);
        toast.success('Koordinate kopirane');
    };

    const action =
        'w-full flex items-center gap-3 p-3 bg-stone-950/60 hover:bg-stone-800 rounded-xl transition-colors border border-stone-800 text-left';

    return (
        <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] animate-fade-in" />
                <Dialog.Content
                    aria-describedby={undefined}
                    className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[96vw] max-w-5xl max-h-[92vh] bg-stone-900 border border-stone-800 text-white rounded-3xl shadow-2xl z-[101] overflow-hidden flex flex-col animate-zoom-in focus:outline-none"
                >
                    <Dialog.Close
                        className="absolute top-3 right-3 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-md transition-colors outline-none z-30"
                        aria-label="Zatvori"
                    >
                        <X className="w-6 h-6" />
                    </Dialog.Close>

                    {/* Kompaktna traka — pojavi se kad se velika slika odskrola */}
                    <div
                        aria-hidden={!scrolled}
                        className={`absolute top-0 inset-x-0 z-20 h-16 pl-6 pr-16 flex items-center gap-3 bg-stone-900/95 backdrop-blur border-b border-stone-800 transition-all duration-300 ${
                            scrolled ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
                        }`}
                    >
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: period?.color }} />
                        <span className="font-serif font-bold text-xl truncate">{site.name}</span>
                        <span className="hidden sm:inline text-sm text-stone-400 truncate">· {site.location}</span>
                    </div>

                    {/* Sve (slika + sadržaj) se skrola zajedno */}
                    <div
                        ref={scrollRef}
                        onScroll={(e) => setScrolled(e.currentTarget.scrollTop > (window.innerWidth >= 768 ? 300 : 200))}
                        className="flex-1 overflow-y-auto overscroll-contain"
                    >
                        {/* Slika / galerija */}
                        <div className="relative h-64 md:h-96 bg-black group">
                            <img
                                key={images[imgIndex]}
                                src={images[imgIndex]}
                                alt={`${site.name} — fotografija ${imgIndex + 1}`}
                                className="w-full h-full object-cover animate-fade-in cursor-zoom-in"
                                onClick={() => setLightbox(true)}
                            />
                            <button
                                type="button"
                                onClick={() => setLightbox(true)}
                                aria-label="Prikaži sliku preko cijelog ekrana"
                                className="absolute top-3 right-16 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-md transition z-10"
                            >
                                <Expand className="w-5 h-5" />
                            </button>
                            <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-black/10 to-black/50 pointer-events-none" />

                            {images.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => step(-1)}
                                        aria-label="Prethodna slika"
                                        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur md:opacity-0 group-hover:opacity-100 transition"
                                    >
                                        <ChevronLeft className="w-6 h-6" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => step(1)}
                                        aria-label="Sljedeća slika"
                                        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur md:opacity-0 group-hover:opacity-100 transition"
                                    >
                                        <ChevronRight className="w-6 h-6" />
                                    </button>
                                    <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-black/60 text-xs font-mono">
                                    {imgIndex + 1} / {images.length}
                                </span>
                                </>
                            )}

                            <div className="absolute bottom-6 left-6 right-6 md:left-8 md:right-8">
                                <div className="flex flex-wrap items-center gap-2 mb-3">
                                <span
                                    className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
                                    style={{ background: period?.color }}
                                >
                                    {period?.label}
                                </span>
                                    <span className="flex items-center gap-1.5 text-sm backdrop-blur-md bg-black/40 px-3 py-1 rounded-full border border-white/10">
                                    <MapPin className="w-4 h-4 text-amber-400" />
                                        {site.location}
                                        {distanceKm != null && <span className="text-stone-300">· {distanceKm.toFixed(1)} km od vas</span>}
                                </span>
                                </div>
                                <Dialog.Title className="text-3xl md:text-5xl font-serif font-bold text-white drop-shadow-lg">
                                    {site.name}
                                </Dialog.Title>
                            </div>
                        </div>

                        {/* Sadržaj */}
                        <div className="p-6 md:p-8">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10">
                                <div className="lg:col-span-2 space-y-8">
                                    {images.length > 1 && (
                                        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                                            {images.map((url, idx) => (
                                                <button
                                                    type="button"
                                                    key={url}
                                                    onClick={() => setImgIndex(idx)}
                                                    onDoubleClick={() => {
                                                        setImgIndex(idx);
                                                        setLightbox(true);
                                                    }}
                                                    aria-label={`Slika ${idx + 1}`}
                                                    className={`relative w-24 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                                                        imgIndex === idx ? 'border-amber-400 scale-105' : 'border-stone-700 opacity-60 hover:opacity-100'
                                                    }`}
                                                >
                                                    <img src={url} alt="" loading="lazy" className="w-full h-full object-cover" />
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                    <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        <Fact icon={CalendarRange} label="Datiranje" value={formatRange(site)} />
                                        <Fact icon={Tag} label="Tip" value={site.type} />
                                        <Fact icon={ImageIcon} label="Period" value={site.era} />
                                    </section>

                                    <section>
                                        <h3 className="text-xl font-serif font-bold mb-4 flex items-center gap-2">
                                            <BookOpen className="w-5 h-5 text-amber-400" />
                                            Historijski pregled
                                        </h3>
                                        <p className="text-stone-200 leading-relaxed text-base md:text-[17px] whitespace-pre-line">
                                            {site.description.trim()}
                                        </p>
                                        {site.discovered && (
                                            <p className="mt-4 text-sm text-stone-400">Otkriveno: {site.discovered}. godine</p>
                                        )}
                                    </section>

                                    {site.models?.length > 0 && (
                                        <section>
                                            <h3 className="text-xl font-serif font-bold mb-4 flex items-center gap-2">
                                                <Layers className="w-5 h-5 text-amber-400" />
                                                3D model
                                            </h3>
                                            <ArtifactViewer key={site.id} models={site.models} />
                                        </section>
                                    )}
                                </div>

                                {/* Desna kolona: akcije */}
                                <aside className="space-y-4">
                                    <div className="p-5 bg-stone-800/60 border border-stone-700/60 rounded-2xl space-y-3">
                                        <h4 className="font-bold text-sm uppercase tracking-widest text-stone-400 mb-1">Posjeta</h4>
                                        <a href={directions} target="_blank" rel="noopener noreferrer" className={action}>
                                            <Navigation className="w-4 h-4 text-amber-400" />
                                            <span className="text-sm font-semibold">Upute do lokaliteta</span>
                                        </a>
                                        <button type="button" onClick={share} className={action}>
                                            <Share2 className="w-4 h-4 text-amber-400" />
                                            <span className="text-sm font-semibold">Podijeli nalazište</span>
                                        </button>
                                        <button type="button" onClick={copyCoords} className={action}>
                                            <Copy className="w-4 h-4 text-amber-400" />
                                            <span className="text-sm">
                                            <span className="font-semibold block">Kopiraj koordinate</span>
                                            <span className="font-mono text-xs text-stone-400">
                                                {lat.toFixed(5)}, {lng.toFixed(5)}
                                            </span>
                                        </span>
                                        </button>
                                    </div>

                                    {(site.audioUrl || site.pdfUrl) && (
                                        <div className="p-5 bg-stone-800/60 border border-stone-700/60 rounded-2xl space-y-3">
                                            <h4 className="font-bold text-sm uppercase tracking-widest text-stone-400 mb-1">Digitalni resursi</h4>
                                            {site.audioUrl && (
                                                <div className="p-3 bg-stone-950/60 border border-stone-800 rounded-xl">
                                                    <div className="flex items-center gap-2 mb-2 text-sm font-semibold">
                                                        <Headphones className="w-4 h-4 text-amber-400" /> Audiovodič
                                                    </div>
                                                    <audio src={site.audioUrl} controls preload="none" className="w-full h-9" />
                                                </div>
                                            )}
                                            {site.pdfUrl && (
                                                <a href={site.pdfUrl} target="_blank" rel="noopener noreferrer" download className={action}>
                                                    <FileText className="w-4 h-4 text-amber-400" />
                                                    <span className="text-sm font-semibold flex-1">PDF dokumentacija</span>
                                                    <Download className="w-4 h-4 text-stone-400" />
                                                </a>
                                            )}
                                        </div>
                                    )}

                                    <div className="p-5 bg-amber-400/10 border border-amber-400/20 rounded-2xl">
                                        <h4 className="font-bold mb-2 flex items-center gap-2">
                                            <Footprints className="w-4 h-4 text-amber-400" /> Vođeni obilazak
                                        </h4>
                                        <p className="text-sm text-stone-300 mb-4">
                                            Obilasci su dostupni u dogovoru s arheologinjom Suanom Hurem.
                                        </p>
                                        {tourMail && (
                                            <a
                                                href={tourMail}
                                                className="block text-center w-full bg-amber-400 text-stone-900 py-3 rounded-xl font-bold hover:bg-amber-300 transition-all"
                                            >
                                                Rezerviši obilazak
                                            </a>
                                        )}
                                    </div>

                                    <p className="text-xs text-stone-500 leading-relaxed">
                                        Molimo ne kopajte i ne odnosite predmete s nalazišta — svaki pomjereni nalaz gubi
                                        svoj kontekst i naučnu vrijednost.
                                    </p>
                                </aside>
                            </div>
                        </div>

                    </div>

                    {(onPrev || onNext) && (
                        <div className="shrink-0 border-t border-stone-800 px-6 py-3 flex justify-between text-sm">
                            <button type="button" onClick={onPrev} disabled={!onPrev} className="flex items-center gap-1 text-stone-400 hover:text-white disabled:opacity-30">
                                <ChevronLeft className="w-4 h-4" /> Prethodno nalazište
                            </button>
                            <button type="button" onClick={onNext} disabled={!onNext} className="flex items-center gap-1 text-stone-400 hover:text-white disabled:opacity-30">
                                Sljedeće nalazište <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    )}

                    <Lightbox
                        open={lightbox}
                        onOpenChange={setLightbox}
                        images={images}
                        index={imgIndex}
                        onIndex={setImgIndex}
                        step={step}
                        title={site.name}
                    />
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

// Slika preko cijelog ekrana. Ugniježđeni Radix Dialog: Esc i klik pored slike
// zatvaraju samo uvećanu sliku, a detalji nalazišta ostaju otvoreni.
const Lightbox = ({ open, onOpenChange, images, index, onIndex, step, title }) => {
    const touchX = useRef(null);

    const onTouchStart = (e) => {
        touchX.current = e.touches[0].clientX;
    };
    const onTouchEnd = (e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        touchX.current = null;
    };

    const navBtn =
        'absolute top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur transition z-10';

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/95 z-[200] animate-fade-in" />
                <Dialog.Content
                    aria-describedby={undefined}
                    className="fixed inset-0 z-[201] flex flex-col focus:outline-none animate-fade-in"
                    onTouchStart={onTouchStart}
                    onTouchEnd={onTouchEnd}
                >
                    <div className="flex items-center justify-between px-4 md:px-6 h-14 shrink-0 text-white">
                        <Dialog.Title className="font-serif font-bold text-lg truncate">
                            {title}
                            {images.length > 1 && (
                                <span className="ml-3 font-mono text-sm text-white/50">
                                    {index + 1} / {images.length}
                                </span>
                            )}
                        </Dialog.Title>
                        <div className="flex items-center gap-2">
                            <a
                                href={images[index]}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-full hover:bg-white/10 text-white/80 hover:text-white"
                                aria-label="Otvori original u novom tabu"
                                title="Otvori original"
                            >
                                <Download className="w-5 h-5" />
                            </a>
                            <Dialog.Close className="p-2 rounded-full hover:bg-white/10 text-white" aria-label="Zatvori sliku">
                                <X className="w-6 h-6" />
                            </Dialog.Close>
                        </div>
                    </div>

                    {/* klik na tamnu pozadinu (ne na sliku) zatvara */}
                    <div
                        className="relative flex-1 min-h-0 flex items-center justify-center px-4 md:px-20"
                        onClick={(e) => e.target === e.currentTarget && onOpenChange(false)}
                    >
                        <img
                            key={images[index]}
                            src={images[index]}
                            alt={`${title} — fotografija ${index + 1}`}
                            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl select-none animate-fade-in"
                            draggable={false}
                        />
                        {images.length > 1 && (
                            <>
                                <button type="button" onClick={() => step(-1)} aria-label="Prethodna slika" className={`${navBtn} left-2 md:left-6`}>
                                    <ChevronLeft className="w-7 h-7" />
                                </button>
                                <button type="button" onClick={() => step(1)} aria-label="Sljedeća slika" className={`${navBtn} right-2 md:right-6`}>
                                    <ChevronRight className="w-7 h-7" />
                                </button>
                            </>
                        )}
                    </div>

                    {images.length > 1 && (
                        <div className="shrink-0 flex justify-center gap-2 p-4 overflow-x-auto no-scrollbar">
                            {images.map((url, i) => (
                                <button
                                    type="button"
                                    key={url}
                                    onClick={() => onIndex(i)}
                                    aria-label={`Slika ${i + 1}`}
                                    className={`w-16 h-12 rounded-lg overflow-hidden border-2 shrink-0 transition ${
                                        i === index ? 'border-amber-400' : 'border-transparent opacity-50 hover:opacity-100'
                                    }`}
                                >
                                    <img src={url} alt="" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

const Fact = ({ icon: Icon, label, value }) => (
    <div className="p-4 bg-stone-800/60 border border-stone-700/50 rounded-xl">
        <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-stone-400 mb-1">
            <Icon className="w-3.5 h-3.5" /> {label}
        </span>
        <span className="font-semibold text-white text-sm leading-snug">{value}</span>
    </div>
);

export default SiteDetailModal;