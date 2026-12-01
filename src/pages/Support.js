import React from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { Users, Camera, Share2, Ban, MapPin, PhoneCall, ArrowRight, Box } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { mailto } from '../config';

// Napomena: lažne kampanje i "Nastavi na plaćanje" bez stvarnog plaćanja su uklonjeni.
// Kad budete imali pravi način doniranja (npr. račun udruženja), dodajte ga ovdje.

const ways = [
    {
        icon: Camera,
        title: 'Prijavite nalazište ili nalaz',
        text: 'Znate za zidine, gomile kamenja, stećke ili ste pronašli ulomak keramike? Pošaljite fotografiju i lokaciju.',
        cta: 'Pošalji prijavu',
        subject: 'Prijava nalazišta',
        body: 'Mjesto / selo:\nGPS koordinate ili link na mapu:\nKratak opis:\n\n(Priložite fotografije)',
    },
    {
        icon: Users,
        title: 'Volontirajte',
        text: 'Pridružite se terenskim obilascima, fotografisanju za 3D modele ili digitalnoj obradi literature od kuće.',
        cta: 'Prijavi se kao volonter',
        subject: 'Volontiranje — Arheo Portal',
        body: 'Ime i prezime:\nČime biste voljeli pomoći (teren, fotografija, pisanje, programiranje):\n',
    },
    {
        icon: Box,
        title: 'Saradnja i oprema',
        text: 'Škole, muzeji, općine i firme: zajedničke edukativne radionice, info-table s QR kodovima na lokalitetima, oprema za snimanje.',
        cta: 'Kontaktirajte nas',
        subject: 'Saradnja — Arheo Portal',
        body: '',
    },
];

const rules = [
    { icon: Ban, text: 'Ne kopajte i ne pomjerajte predmete — nalaz izvan konteksta gubi naučnu vrijednost.' },
    { icon: Camera, text: 'Fotografišite nalaz na mjestu gdje ste ga vidjeli, uz neki predmet za razmjeru.' },
    { icon: MapPin, text: 'Zabilježite tačnu lokaciju (GPS sa telefona ili oznaka na mapi).' },
    { icon: PhoneCall, text: 'Javite nama ili nadležnoj ustanovi za zaštitu kulturno-historijskog naslijeđa.' },
];

const Support = () => {
    const shareSite = async () => {
        const url = window.location.origin;
        if (navigator.share) {
            try {
                await navigator.share({ title: 'Arheo Portal', text: 'Arheološka nalazišta Viteza na interaktivnoj mapi', url });
                return;
            } catch {
                /* odustao */
            }
        }
        await navigator.clipboard?.writeText(url);
        toast.success('Link je kopiran — podijelite ga!');
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <section className="pt-40 pb-20 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-serif font-bold mb-8 text-balance"
                    >
                        Podržite <span className="text-primary italic">budućnost</span> prošlosti
                    </motion.h1>
                    <p className="text-xl text-muted-foreground leading-relaxed">
                        Arheologija je utrka s vremenom: oranje, gradnja i divlji kopači svake godine unište dio
                        nalazišta. Svaka prijava, fotografija i podijeljeni link pomažu da ih zabilježimo na vrijeme.
                    </p>
                </div>
            </section>

            <section className="pb-24 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                    {ways.map((w, i) => {
                        const href = mailto(w.subject, w.body);
                        return (
                            <motion.div
                                key={w.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex flex-col p-8 bg-card border border-border rounded-3xl hover:border-primary/40 hover:shadow-xl transition-all"
                            >
                                <div className="p-4 bg-primary/10 rounded-2xl w-fit mb-6">
                                    <w.icon className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-2xl font-serif font-bold mb-3">{w.title}</h3>
                                <p className="text-muted-foreground mb-6 flex-1">{w.text}</p>
                                {href && (
                                    <a href={href} className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
                                        {w.cta} <ArrowRight className="w-4 h-4" />
                                    </a>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            <section id="prijava" className="py-24 px-6 bg-ink text-white scroll-mt-20">
                <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
                    <div>
                        <span className="text-gold text-xs font-bold uppercase tracking-[0.25em]">Pronašli ste nešto?</span>
                        <h2 className="text-4xl font-serif font-bold mt-4 mb-6">Kako pravilno prijaviti nalaz</h2>
                        <p className="text-white/70 leading-relaxed">
                            Arheološki nalazi su zaštićeno kulturno naslijeđe. Najveća pomoć koju možete pružiti je da
                            nalaz ostavite gdje jeste i javite ga stručnjacima.
                        </p>
                    </div>
                    <ol className="space-y-4">
                        {rules.map((r, i) => (
                            <li key={i} className="flex gap-4 p-5 rounded-2xl bg-white/[0.04] border border-white/10">
                                <span className="font-mono text-gold text-sm pt-0.5">0{i + 1}</span>
                                <r.icon className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                                <span className="text-white/85">{r.text}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="py-24 px-6">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Najlakši način da pomognete</h2>
                    <p className="text-muted-foreground mb-8">Podijelite portal s nekim ko voli historiju svog kraja.</p>
                    <button
                        type="button"
                        onClick={shareSite}
                        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-primary/20"
                    >
                        <Share2 className="w-5 h-5" /> Podijeli Arheo Portal
                    </button>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Support;
