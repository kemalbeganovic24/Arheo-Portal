import React, { useEffect, useRef, useState } from 'react';
import * as maptalks from 'maptalks';
import 'maptalks/dist/maptalks.css';
import { Layers, Maximize2, LocateFixed, Loader2 } from 'lucide-react';
import { periodOf } from '../data/sites';

// Centar Viteza (lng, lat)
const VITEZ_CENTER = [17.79, 44.158];

// Napomena: neslužbeni Google tile URL (mt1.google.com) krši Googleove uslove korištenja,
// pa koristimo Esri satelit i OpenStreetMap, uz obavezne atribucije.
const BASE_LAYERS = {
    satelit: {
        label: 'Satelit',
        urlTemplate: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        attribution: 'Snimci &copy; Esri, Maxar, Earthstar Geographics',
    },
    karta: {
        label: 'Karta',
        urlTemplate: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> saradnici',
    },
};

const makeBaseLayer = (key) =>
    new maptalks.TileLayer('base', {
        urlTemplate: BASE_LAYERS[key].urlTemplate,
        attribution: BASE_LAYERS[key].attribution,
        crossOrigin: 'anonymous',
    });

const pinSymbol = (site, state) => {
    const color = periodOf(site)?.color || '#b8860b';
    const big = state !== 'normal';
    const pin = {
        markerType: 'pin',
        markerFill: color,
        markerFillOpacity: state === 'dimmed' ? 0.45 : 1,
        markerLineColor: '#ffffff',
        markerLineWidth: big ? 3 : 2,
        markerWidth: big ? 34 : 24,
        markerHeight: big ? 44 : 31,
    };
    if (!big) return pin;
    return [
        pin,
        {
            textName: site.name,
            textSize: 13,
            textWeight: 'bold',
            textFill: '#ffffff',
            textHaloFill: '#1a1612',
            textHaloRadius: 2.5,
            textDy: -56,
        },
    ];
};

const MapComponent = ({ sites = [], selectedId, hoveredId, onSelectSite, onHoverSite, userLocation, onLocate, locating }) => {
    const containerRef = useRef(null);
    const mapRef = useRef(null);
    const layerRef = useRef(null);
    const markersRef = useRef(new Map());
    const userMarkerRef = useRef(null);
    const fitRef = useRef(() => {});
    const [base, setBase] = useState('satelit');

    // uvijek najnoviji callback-ovi, bez ponovnog kreiranja markera
    const onSelectRef = useRef(onSelectSite);
    const onHoverRef = useRef(onHoverSite);
    onSelectRef.current = onSelectSite;
    onHoverRef.current = onHoverSite;

    // Kreiranje mape samo jednom
    useEffect(() => {
        if (!containerRef.current || mapRef.current) return;

        const map = new maptalks.Map(containerRef.current, {
            center: VITEZ_CENTER,
            zoom: 12,
            minZoom: 9,
            maxZoom: 19,
            baseLayer: makeBaseLayer('satelit'),
            zoomControl: { position: 'top-right', slider: false, zoomLevel: false },
            scaleControl: { position: 'bottom-left', metric: true, imperial: false },
        });
        mapRef.current = map;
        layerRef.current = new maptalks.VectorLayer('sites', { enableAltitude: false }).addTo(map);

        // Na mobitelu je mapa skrivena dok se ne odabere tab "Mapa" — kad postane vidljiva, ponovo uklopi markere.
        let wasHidden = containerRef.current.clientWidth === 0;
        const ro = new ResizeObserver(() => {
            if (!mapRef.current) return;
            mapRef.current.checkSize();
            const hidden = containerRef.current?.clientWidth === 0;
            if (wasHidden && !hidden) fitRef.current();
            wasHidden = hidden;
        });
        ro.observe(containerRef.current);

        return () => {
            ro.disconnect();
            markersRef.current.clear();
            map.remove();
            mapRef.current = null;
            layerRef.current = null;
        };
    }, []);

    // Promjena podloge
    useEffect(() => {
        if (mapRef.current) mapRef.current.setBaseLayer(makeBaseLayer(base));
    }, [base]);

    const fitToSites = () => {
        const map = mapRef.current;
        const layer = layerRef.current;
        if (!map || !layer || markersRef.current.size === 0) return;
        if (markersRef.current.size === 1) {
            const [m] = markersRef.current.values();
            map.animateTo({ center: m.getCoordinates(), zoom: 15 }, { duration: 700 });
            return;
        }
        map.fitExtent(layer.getExtent(), -1);
    };
    fitRef.current = fitToSites;

    // Markeri — ponovo se crtaju samo kad se promijeni lista (filter)
    useEffect(() => {
        const layer = layerRef.current;
        if (!layer) return;
        layer.clear();
        markersRef.current.clear();

        sites.forEach((site) => {
            if (!site.coords) return;
            const marker = new maptalks.Marker([site.coords[1], site.coords[0]], {
                id: `site-${site.id}`,
                cursor: 'pointer',
                symbol: pinSymbol(site, 'normal'),
            });
            marker.on('click', () => onSelectRef.current && onSelectRef.current(site));
            marker.on('mouseenter', () => onHoverRef.current && onHoverRef.current(site.id));
            marker.on('mouseout', () => onHoverRef.current && onHoverRef.current(null));
            layer.addGeometry(marker);
            markersRef.current.set(site.id, marker);
        });

        fitToSites();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sites]);

    // Isticanje (hover iz liste ili s mape + odabrano nalazište)
    useEffect(() => {
        const active = hoveredId ?? selectedId;
        markersRef.current.forEach((marker, id) => {
            const site = sites.find((s) => s.id === id);
            if (!site) return;
            const state = id === active ? 'active' : 'normal';
            marker.setSymbol(pinSymbol(site, state));
            if (state === 'active') marker.bringToFront();
        });
    }, [hoveredId, selectedId, sites]);

    // Let do odabranog nalazišta
    useEffect(() => {
        const map = mapRef.current;
        const marker = selectedId != null && markersRef.current.get(selectedId);
        if (!map || !marker) return;
        map.animateTo({ center: marker.getCoordinates(), zoom: Math.max(map.getZoom(), 15) }, { duration: 900 });
    }, [selectedId]);

    // Lokacija korisnika
    useEffect(() => {
        const layer = layerRef.current;
        if (!layer) return;
        if (userMarkerRef.current) {
            userMarkerRef.current.remove();
            userMarkerRef.current = null;
        }
        if (!userLocation) return;
        userMarkerRef.current = new maptalks.Marker([userLocation.lng, userLocation.lat], {
            symbol: [
                { markerType: 'ellipse', markerWidth: 34, markerHeight: 34, markerFill: '#2563eb', markerFillOpacity: 0.18, markerLineWidth: 0 },
                { markerType: 'ellipse', markerWidth: 14, markerHeight: 14, markerFill: '#2563eb', markerLineColor: '#fff', markerLineWidth: 3 },
            ],
            zIndex: 1000,
        }).addTo(layer);
        mapRef.current.animateTo({ center: [userLocation.lng, userLocation.lat], zoom: 14 }, { duration: 900 });
    }, [userLocation]);

    const btn =
        'flex items-center gap-2 bg-white/95 backdrop-blur text-[13px] font-semibold text-stone-800 px-3 py-2 rounded-xl shadow-lg border border-black/5 hover:bg-white transition';

    return (
        <div className="relative w-full h-full min-h-[400px]">
            <div ref={containerRef} className="absolute inset-0" />

            <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                <button
                    type="button"
                    className={btn}
                    onClick={() => setBase(base === 'satelit' ? 'karta' : 'satelit')}
                    title="Promijeni podlogu"
                >
                    <Layers className="w-4 h-4" />
                    {BASE_LAYERS[base === 'satelit' ? 'karta' : 'satelit'].label}
                </button>
                <button type="button" className={btn} onClick={fitToSites} title="Prikaži sva nalazišta">
                    <Maximize2 className="w-4 h-4" />
                    Sva nalazišta
                </button>
                {onLocate && (
                    <button type="button" className={btn} onClick={onLocate} disabled={locating} title="Pronađi najbliža nalazišta">
                        {locating ? <Loader2 className="w-4 h-4 animate-spin" /> : <LocateFixed className="w-4 h-4" />}
                        Blizu mene
                    </button>
                )}
            </div>
        </div>
    );
};

export default MapComponent;
