import React, { useState, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Search, MapPin, ChevronRight, Box, List, Map as MapIcon, X, SearchX, Navigation } from 'lucide-react';
import Navbar from '../components/Navbar';
import TimelineSlider, { TIMELINE_MIN, TIMELINE_MAX } from '../components/TimelineSlider';
import SiteDetailModal from '../components/SiteDetailModal';
import MapComponent from '../components/MapComponent';
import { SITES, PERIODS, getPeriod, periodOf, formatRange, coverOf } from '../data/sites';

// "cecevina" pronalazi "Čečevina": bez dijakritika i velikih slova
const norm = (s = '') =>
    s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'dj');

const SEARCH_INDEX = new Map(
    SITES.map((s) => [s.id, norm([s.name, s.location, s.era, s.type, s.description].join(' '))])
);

const TYPES = [...new Set(SITES.map((s) => s.type))].sort((a, b) => a.localeCompare(b, 'bs'));

// udaljenost u km (haversine)
const distanceKm = (a, b) => {
    const R = 6371;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
};

const FULL_RANGE = [TIMELINE_MIN, TIMELINE_MAX];

function Explore() {
    const [params, setParams] = useSearchParams();
    const [search, setSearch] = useState('');
    const [range, setRange] = useState(FULL_RANGE);
    // prazno = svi; može se zadati iz URL-a, npr. /explore?period=antika
    const [periods, setPeriods] = useState(() => {
        const p = params.get('period');
        return p && PERIODS.some((x) => x.key === p) ? [p] : [];
    });
    const [type, setType] = useState('');
    const [hoveredId, setHoveredId] = useState(null);
    const [mobileView, setMobileView] = useState('lista');
    const [userLocation, setUserLocation] = useState(null);
    const [locating, setLocating] = useState(false);

    const only3d = params.get('modeli') === '1';
    const selectedId = Number(params.get('site')) || null;
    const selectedSite = SITES.find((s) => s.id === selectedId) || null;

    const updateParam = useCallback(
        (key, value) => {
            const next = new URLSearchParams(params);
            if (value == null || value === '') next.delete(key);
            else next.set(key, value);
            // otvaranje nalazišta ide u historiju (dugme Nazad zatvara modal), ostalo ne
            setParams(next, { replace: !(key === 'site' && value) });
        },
        [params, setParams]
    );

    const selectSite = useCallback((site) => updateParam('site', site ? String(site.id) : null), [updateParam]);

    const distances = useMemo(() => {
        if (!userLocation) return null;
        return new Map(SITES.map((s) => [s.id, distanceKm(userLocation, { lat: s.coords[0], lng: s.coords[1] })]));
    }, [userLocation]);

    const filteredSites = useMemo(() => {
        const q = norm(search.trim());
        const list = SITES.filter((site) => {
            if (q && !SEARCH_INDEX.get(site.id).includes(q)) return false;
            if (site.yearTo < range[0] || site.yearFrom > range[1]) return false; // preklapanje raspona
            if (periods.length && !periods.includes(getPeriod(site))) return false;
            if (type && site.type !== type) return false;
            if (only3d && !site.models?.length) return false;
            return true;
        });
        if (distances) list.sort((a, b) => distances.get(a.id) - distances.get(b.id));
        return list;
    }, [search, range, periods, type, only3d, distances]);

    const periodCounts = useMemo(() => {
        const c = {};
        SITES.forEach((s) => {
            const p = getPeriod(s);
            c[p] = (c[p] || 0) + 1;
        });
        return c;
    }, []);

    const togglePeriod = (key) =>
        setPeriods((prev) => (prev.includes(key) ? prev.filter((p) => p !== key) : [...prev, key]));

    const hasFilters =
        search || periods.length || type || only3d || range[0] !== FULL_RANGE[0] || range[1] !== FULL_RANGE[1];

    const resetFilters = () => {
        setSearch('');
        setPeriods([]);
        setType('');
        setRange(FULL_RANGE);
        updateParam('modeli', null);
    };

    const locate = () => {
        if (!navigator.geolocation) {
            toast.error('Vaš preglednik ne podržava lokaciju');
            return;
        }
        setLocating(true);
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
                setLocating(false);
                setMobileView('mapa');
                toast.success('Nalazišta su poredana po udaljenosti od vas');
            },
            () => {
                setLocating(false);
                toast.error('Lokacija nije dostupna — provjerite dozvole preglednika');
            },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    };

    // prethodno / sljedeće unutar trenutno filtrirane liste
    const idx = selectedSite ? filteredSites.findIndex((s) => s.id === selectedSite.id) : -1;
    const prevSite = idx > 0 ? filteredSites[idx - 1] : null;
    const nextSite = idx >= 0 && idx < filteredSites.length - 1 ? filteredSites[idx + 1] : null;

    return (
        <div className="h-[100dvh] flex flex-col bg-background overflow-hidden">
            <Navbar solid />

            {/* Mobilni prekidač Lista / Mapa */}
            <div className="md:hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex bg-ink text-white rounded-full p-1 shadow-2xl">
                {[
                    { key: 'lista', label: 'Lista', icon: List },
                    { key: 'mapa', label: 'Mapa', icon: MapIcon },
                ].map((v) => (
                    <button
                        key={v.key}
                        type="button"
                        onClick={() => setMobileView(v.key)}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition ${
                            mobileView === v.key ? 'bg-gold text-ink' : 'text-white/70'
                        }`}
                    >
                        <v.icon className="w-4 h-4" /> {v.label}
                    </button>
                ))}
            </div>

            <div className="flex-1 flex flex-col md:flex-row pt-[68px] min-h-0">
                {/* Sidebar */}
                <aside
                    className={`${mobileView === 'lista' ? 'flex' : 'hidden'} md:flex w-full md:w-[420px] border-r border-border flex-col bg-card z-10 min-h-0`}
                >
                    <div className="p-5 space-y-4 border-b border-border overflow-y-auto max-h-[55%] md:max-h-none md:overflow-visible">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                type="search"
                                placeholder="Traži nalazište, mjesto, period…"
                                className="w-full pl-10 pr-10 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                aria-label="Pretraga nalazišta"
                            />
                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch('')}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
                                    aria-label="Obriši pretragu"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {PERIODS.map((p) => {
                                const active = periods.includes(p.key);
                                return (
                                    <button
                                        key={p.key}
                                        type="button"
                                        onClick={() => togglePeriod(p.key)}
                                        aria-pressed={active}
                                        title={p.range}
                                        className={`flex items-center gap-2 pl-2.5 pr-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                                            active ? 'text-white border-transparent shadow' : 'border-border text-muted-foreground hover:border-foreground/30'
                                        }`}
                                        style={active ? { background: p.color } : undefined}
                                    >
                                        <span className="w-2.5 h-2.5 rounded-full" style={{ background: active ? '#fff' : p.color }} />
                                        {p.label}
                                        <span className="opacity-70">{periodCounts[p.key] || 0}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="flex gap-2">
                            <select
                                value={type}
                                onChange={(e) => setType(e.target.value)}
                                className="flex-1 min-w-0 px-3 py-2 bg-background border border-border rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20"
                                aria-label="Tip nalazišta"
                            >
                                <option value="">Svi tipovi nalazišta</option>
                                {TYPES.map((t) => (
                                    <option key={t} value={t}>
                                        {t}
                                    </option>
                                ))}
                            </select>
                            <button
                                type="button"
                                onClick={() => updateParam('modeli', only3d ? null : '1')}
                                aria-pressed={only3d}
                                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold border transition ${
                                    only3d ? 'bg-ink text-gold border-ink' : 'border-border text-muted-foreground hover:border-primary/50'
                                }`}
                            >
                                <Box className="w-4 h-4" /> 3D
                            </button>
                        </div>

                        <TimelineSlider value={range} onChange={setRange} />
                    </div>

                    <div className="flex-1 overflow-y-auto p-5 space-y-3 pb-24 md:pb-5">
                        <div className="flex justify-between items-center mb-1">
                            <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                                {filteredSites.length} {filteredSites.length === 1 ? 'nalazište' : 'nalazišta'}
                                {userLocation && ' · po udaljenosti'}
                            </h2>
                            {hasFilters ? (
                                <button type="button" onClick={resetFilters} className="text-xs font-semibold text-primary hover:underline">
                                    Poništi filtere
                                </button>
                            ) : null}
                        </div>

                        {filteredSites.length === 0 && (
                            <div className="text-center py-16 text-muted-foreground">
                                <SearchX className="w-10 h-10 mx-auto mb-3 opacity-50" />
                                <p className="font-semibold text-foreground">Nema nalazišta za ove filtere</p>
                                <p className="text-sm mt-1">Pokušajte proširiti vremenski raspon ili obrisati pretragu.</p>
                            </div>
                        )}

                        {filteredSites.map((site) => {
                            const period = periodOf(site);
                            const isActive = hoveredId === site.id || selectedId === site.id;
                            return (
                                <button
                                    type="button"
                                    key={site.id}
                                    onClick={() => selectSite(site)}
                                    onMouseEnter={() => setHoveredId(site.id)}
                                    onMouseLeave={() => setHoveredId(null)}
                                    className={`w-full text-left group p-3 bg-background border rounded-2xl transition-all flex gap-4 ${
                                        isActive ? 'border-primary/60 shadow-lg' : 'border-border hover:border-primary/40 hover:shadow-md'
                                    }`}
                                >
                                    <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-muted">
                                        <img
                                            src={coverOf(site)}
                                            alt=""
                                            loading="lazy"
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        {site.models?.length > 0 && (
                                            <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-md bg-ink/80 text-gold text-[9px] font-bold">
                                                3D
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide mb-1" style={{ color: period?.color }}>
                                            <span className="w-2 h-2 rounded-full" style={{ background: period?.color }} />
                                            {site.type}
                                        </div>
                                        <h3 className="font-serif font-bold text-[17px] truncate">{site.name}</h3>
                                        <div className="flex items-center gap-1 text-xs text-muted-foreground truncate">
                                            <MapPin className="w-3 h-3 shrink-0" />
                                            {site.location}
                                        </div>
                                        <div className="flex items-center gap-2 text-[11px] text-muted-foreground mt-1">
                                            <span>{formatRange(site)}</span>
                                            {distances && (
                                                <span className="flex items-center gap-0.5 text-primary font-semibold">
                                                    <Navigation className="w-3 h-3" />
                                                    {distances.get(site.id).toFixed(1)} km
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition" />
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </aside>

                {/* Mapa */}
                <main className={`${mobileView === 'mapa' ? 'block' : 'hidden'} md:block flex-1 relative bg-stone-200 min-h-0`}>
                    <MapComponent
                        sites={filteredSites}
                        selectedId={selectedId}
                        hoveredId={hoveredId}
                        onSelectSite={selectSite}
                        onHoverSite={setHoveredId}
                        userLocation={userLocation}
                        onLocate={locate}
                        locating={locating}
                    />

                    {/* Legenda */}
                    <div className="absolute bottom-6 right-4 md:bottom-8 z-10 bg-white/95 backdrop-blur rounded-xl shadow-lg border border-black/5 px-3 py-2.5 text-xs space-y-1.5 hidden sm:block">
                        {PERIODS.map((p) => (
                            <div key={p.key} className="flex items-center gap-2 text-stone-700">
                                <span className="w-3 h-3 rounded-full border-2 border-white shadow" style={{ background: p.color }} />
                                {p.label}
                            </div>
                        ))}
                    </div>
                </main>
            </div>

            <SiteDetailModal
                site={selectedSite}
                isOpen={!!selectedSite}
                onClose={() => selectSite(null)}
                onPrev={prevSite ? () => selectSite(prevSite) : null}
                onNext={nextSite ? () => selectSite(nextSite) : null}
                distanceKm={distances && selectedSite ? distances.get(selectedSite.id) : null}
            />
        </div>
    );
}

export default Explore;
