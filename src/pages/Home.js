import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Landmark, Box, Hourglass, Images, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SITES, PERIODS, getPeriod, periodOf, formatRange, galleryOf } from '../data/sites';

const HERO_IMG = 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/crkvinegradac.png';

// Sve brojke se računaju iz stvarnih podataka — nema izmišljenih statistika.
const modelCount = SITES.reduce((n, s) => n + (s.models?.length || 0), 0);
const photoCount = SITES.reduce((n, s) => n + galleryOf(s).length, 0);
const spanYears =
    Math.max(...SITES.map((s) => s.yearTo)) - Math.min(...SITES.map((s) => s.yearFrom));

const stats = [
    { label: 'Nalazišta na mapi', value: SITES.length, icon: Landmark },
    { label: 'Godina historije', value: `${Math.floor(spanYears / 100) * 100}+`, icon: Hourglass },
    { label: '3D modela nalaza', value: modelCount, icon: Box },
    { label: 'Fotografija', value: photoCount, icon: Images },
];

const FEATURED_IDS = [27, 23, 2];
const featured = FEATURED_IDS.map((id) => SITES.find((s) => s.id === id)).filter(Boolean);
const withModels = SITES.filter((s) => s.models?.length);

const fadeUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
};

const Home = () => {
    return (
        <div className="min-h-screen bg-background">
            <Navbar overDark />

            {/* Hero */}
            <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-ink">
                <div className="absolute inset-0">
                    <img src={HERO_IMG} className="w-full h-full object-cover opacity-50 animate-ken-burns" alt="" />
                    <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-background" />
                </div>

                <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <span className="inline-block px-4 py-1.5 bg-gold/15 text-gold rounded-full text-xs md:text-sm font-bold tracking-[0.25em] uppercase mb-8 border border-gold/30">
                            Arheološka baština Viteza
                        </span>
                        <h1 className="text-5xl sm:text-6xl md:text-8xl font-serif font-bold mb-8 leading-[1.05] text-white text-balance">
                            Otkrijte <span className="text-gold italic">tajne</span> pod našim nogama
                        </h1>
                        <p className="text-lg md:text-xl text-white/75 max-w-2xl mx-auto mb-12 leading-relaxed">
                            Od prahistorijskih gradina i ostave iz Velikog Mošunja, preko rimskih naselja u dolini Lašve,
                            do srednjovjekovnih stećaka — {SITES.length} nalazišta na jednoj interaktivnoj mapi, s
                            fotografijama i 3D modelima.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/explore"
                                className="bg-gold text-ink px-8 py-4 rounded-full text-lg font-bold hover:scale-105 transition-all flex items-center justify-center gap-2 shadow-xl shadow-gold/20"
                            >
                                Istraži mapu <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link
                                to="/about"
                                className="bg-white/10 backdrop-blur border border-white/20 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all"
                            >
                                Naša misija
                            </Link>
                        </div>
                    </motion.div>
                </div>

                <a href="#statistika" aria-label="Skrolaj dolje" className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                    <div className="w-6 h-10 border-2 border-foreground/40 rounded-full flex justify-center pt-2">
                        <div className="w-1 h-2 bg-foreground/50 rounded-full" />
                    </div>
                </a>
            </section>

            {/* Statistika */}
            <section id="statistika" className="py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
                        {stats.map((stat, i) => (
                            <motion.div key={stat.label} {...fadeUp} transition={{ delay: i * 0.1 }} className="text-center">
                                <div className="inline-flex p-3 bg-primary/10 rounded-2xl mb-4">
                                    <stat.icon className="w-6 h-6 text-primary" />
                                </div>
                                <div className="text-4xl md:text-5xl font-serif font-bold mb-1">{stat.value}</div>
                                <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-widest">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Kroz vrijeme */}
            <section className="py-24 bg-card border-y border-border bg-grain">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div {...fadeUp} className="max-w-2xl mb-16">
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Putovanje kroz vrijeme</h2>
                        <p className="text-muted-foreground text-lg">
                            Dolina Lašve naseljena je hiljadama godina. Odaberite period i pogledajte šta je iza sebe ostavio.
                        </p>
                    </motion.div>

                    <div className="relative grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="hidden md:block absolute top-[22px] left-0 right-0 h-px bg-border" />
                        {PERIODS.map((p, i) => {
                            const list = SITES.filter((s) => getPeriod(s) === p.key);
                            return (
                                <motion.div key={p.key} {...fadeUp} transition={{ delay: i * 0.12 }}>
                                    <Link to={`/explore?period=${p.key}`} className="group block">
                                        <div
                                            className="relative w-11 h-11 rounded-full border-4 border-card shadow-md mb-6 group-hover:scale-110 transition-transform"
                                            style={{ background: p.color }}
                                        />
                                        <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">{p.range}</div>
                                        <h3 className="text-2xl font-serif font-bold mb-2 group-hover:text-primary transition-colors">{p.label}</h3>
                                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                                            {list.slice(0, 4).map((s) => s.name).join(', ')}
                                            {list.length > 4 && '…'}
                                        </p>
                                        <span className="text-sm font-semibold flex items-center gap-1" style={{ color: p.color }}>
                                            {list.length} nalazišta <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </span>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Istaknuta nalazišta */}
            <section className="py-32">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-16">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Istaknuta nalazišta</h2>
                            <p className="text-muted-foreground text-lg">Mjesta koja priču o Vitezu pomjeraju hiljadama godina unazad.</p>
                        </div>
                        <Link to="/explore" className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
                            Sva nalazišta <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {featured.map((site, i) => {
                            const period = periodOf(site);
                            return (
                                <motion.div key={site.id} {...fadeUp} transition={{ delay: i * 0.1 }} whileHover={{ y: -10 }}>
                                    <Link to={`/explore?site=${site.id}`} className="group block">
                                        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-5 bg-muted">
                                            <img
                                                src={site.image}
                                                alt={site.name}
                                                loading="lazy"
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                                            {site.models?.length > 0 && (
                                                <span className="absolute top-5 right-5 flex items-center gap-1 px-2.5 py-1 rounded-full bg-ink/80 text-gold text-xs font-bold">
                                                    <Box className="w-3.5 h-3.5" /> 3D
                                                </span>
                                            )}
                                            <div className="absolute bottom-6 left-6 right-6 text-white">
                                                <span
                                                    className="inline-block text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-3"
                                                    style={{ background: period?.color }}
                                                >
                                                    {formatRange(site)}
                                                </span>
                                                <h3 className="text-3xl font-serif font-bold mb-1">{site.name}</h3>
                                                <p className="text-sm text-white/70 flex items-center gap-1">
                                                    <MapPin className="w-3.5 h-3.5" /> {site.type}
                                                </p>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 3D */}
            {withModels.length > 0 && (
                <section className="py-24 bg-ink text-white relative overflow-hidden">
                    <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-gold/10 blur-3xl" />
                    <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div {...fadeUp}>
                            <span className="text-gold text-xs font-bold uppercase tracking-[0.25em]">Digitalna zbirka</span>
                            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 mb-6">Nalazi koje možete okrenuti u ruci</h2>
                            <p className="text-white/70 text-lg leading-relaxed mb-8">
                                Fotogrametrijski 3D modeli omogućavaju da predmete i lokalitete pogledate iz svakog ugla —
                                bez vitrine i bez putovanja u muzej.
                            </p>
                            <Link
                                to="/explore?modeli=1"
                                className="inline-flex items-center gap-2 bg-gold text-ink px-7 py-3.5 rounded-full font-bold hover:scale-105 transition-transform"
                            >
                                Pogledaj 3D modele <ArrowRight className="w-5 h-5" />
                            </Link>
                        </motion.div>
                        <div className="grid grid-cols-2 gap-4">
                            {withModels.map((s, i) => (
                                <motion.div key={s.id} {...fadeUp} transition={{ delay: i * 0.08 }}>
                                    <Link
                                        to={`/explore?site=${s.id}`}
                                        className="group block p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:border-gold/40 transition"
                                    >
                                        <Box className="w-6 h-6 text-gold mb-4 group-hover:rotate-12 transition-transform" />
                                        <div className="font-serif font-bold text-lg">{s.name}</div>
                                        <div className="text-xs text-white/50 mt-1">
                                            {s.models.map((m) => m.label).join(' · ')}
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA */}
            <section className="py-32 px-6">
                <div className="max-w-7xl mx-auto bg-primary rounded-[3rem] p-12 md:p-24 text-center text-primary-foreground relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />

                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 text-balance">Spremni za putovanje kroz vrijeme?</h2>
                        <p className="text-xl text-primary-foreground/80 mb-12">
                            Znate za nalazište koje nije na mapi? Pomozite nam da ga zabilježimo.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/explore" className="bg-white text-primary px-10 py-4 rounded-full text-lg font-bold hover:scale-105 transition-all">
                                Otvori interaktivnu mapu
                            </Link>
                            <Link
                                to="/support#prijava"
                                className="bg-primary-foreground/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all"
                            >
                                Prijavi nalazište
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Home;
