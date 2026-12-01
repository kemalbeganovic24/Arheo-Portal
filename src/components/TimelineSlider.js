import React from 'react';
import * as Slider from '@radix-ui/react-slider';
import { formatYear } from '../data/sites';

export const TIMELINE_MIN = -3000;
export const TIMELINE_MAX = 1500;

const MARKS = [
    { year: -3000, label: '3000. pr. n. e.' },
    { year: -1500, label: '1500. pr. n. e.' },
    { year: 0, label: 'n. e.' },
    { year: 1500, label: '1500.' },
];

const PRESETS = [
    { label: 'Sve', range: [TIMELINE_MIN, TIMELINE_MAX] },
    { label: 'Bronza i željezo', range: [-2300, -50] },
    { label: 'Rim', range: [-50, 500] },
    { label: 'Srednji vijek', range: [500, 1500] },
];

const pct = (y) => ((y - TIMELINE_MIN) / (TIMELINE_MAX - TIMELINE_MIN)) * 100;

/** Raspon godina: prikazuju se nalazišta čije se datiranje preklapa s odabranim rasponom. */
const TimelineSlider = ({ value, onChange }) => {
    const [from, to] = value;
    const isAll = from === TIMELINE_MIN && to === TIMELINE_MAX;

    return (
        <div className="w-full px-4 py-5 bg-background border border-border rounded-xl">
            <div className="flex justify-between items-baseline mb-5 gap-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Vremenski raspon</h3>
                <span className="text-primary font-serif font-bold text-sm text-right">
                    {isAll ? 'Svi periodi' : `${formatYear(from)} – ${formatYear(to)}`}
                </span>
            </div>

            <Slider.Root
                className="relative flex items-center select-none touch-none w-full h-5"
                value={value}
                onValueChange={onChange}
                min={TIMELINE_MIN}
                max={TIMELINE_MAX}
                step={50}
                minStepsBetweenThumbs={1}
            >
                <Slider.Track className="bg-secondary relative grow rounded-full h-1.5">
                    <Slider.Range className="absolute bg-primary rounded-full h-full" />
                </Slider.Track>
                {['Početak raspona', 'Kraj raspona'].map((label) => (
                    <Slider.Thumb
                        key={label}
                        aria-label={label}
                        className="block w-5 h-5 bg-card border-2 border-primary shadow-md rounded-full hover:scale-110 focus:outline-none focus:ring-4 focus:ring-primary/20 transition-transform cursor-grab active:cursor-grabbing"
                    />
                ))}
            </Slider.Root>

            <div className="relative h-6 mt-2">
                {MARKS.map((m) => (
                    <div
                        key={m.year}
                        className="absolute flex flex-col items-center -translate-x-1/2 first:translate-x-0 first:items-start last:-translate-x-full last:items-end"
                        style={{ left: `${pct(m.year)}%` }}
                    >
                        <div className="w-px h-1.5 bg-border mb-1" />
                        <span className="text-[10px] font-medium text-muted-foreground whitespace-nowrap">{m.label}</span>
                    </div>
                ))}
            </div>

            <div className="flex flex-wrap gap-1.5 mt-3">
                {PRESETS.map((p) => {
                    const active = p.range[0] === from && p.range[1] === to;
                    return (
                        <button
                            key={p.label}
                            type="button"
                            onClick={() => onChange(p.range)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                                active ? 'bg-ink text-gold border-ink' : 'border-border text-muted-foreground hover:border-primary/50'
                            }`}
                        >
                            {p.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default TimelineSlider;
