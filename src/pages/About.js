import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { History, Target, Award, BookMarked, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const team = [
    {
        name: 'Suana Hurem',
        role: 'Arheologija',
        bio: 'Studentica završne godine arheologije na Filozofskom fakultetu Univerziteta u Sarajevu. Istraživanje, terenski rad i stručni sadržaj portala.',
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/portfolio/suana.jpg',
    },
    {
        name: 'Kemal Beganović',
        role: 'Softversko inženjerstvo',
        bio: 'Student završne godine softverskog inženjerstva na Politehničkom fakultetu Univerziteta u Zenici. Razvoj portala, interaktivna mapa i 3D prikaz.',
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/portfolio/0kemal.JPG',
    },
];

const pillars = [
    {
        icon: Target,
        title: 'Naša vizija',
        text: 'Stvoriti sveobuhvatan digitalni arhiv arheoloških nalazišta na području općine Vitez, Grada Travnika i Novog Travnika te ga sačuvati za buduće generacije.',
    },
    {
        icon: History,
        title: 'Kako smo počeli',
        text: 'Ovo je naš prvi zajednički projekat. Pokrećemo ga s velikom energijom i željom da u budućnosti sarađujemo s muzejima, istraživačkim institucijama i naučnom zajednicom.',
    },
    {
        icon: Award,
        title: 'Naš utjecaj',
        text: 'Tek smo na početku priče: prve korake pravimo mapiranjem i digitalizacijom lokaliteta u Vitezu i bližoj okolini fotografijama, 3D modelima i pristupačnim opisima.',
    },
];

const sources = [
    'J. Korošec (1950)',
    'Š. Bešlagić (1971)',
    'M. Mandić (1926)',
    'Ć. Truhelka (1913)',
    'D. Sergejevski (1951)',
    'C. Patsch (1902)',
    'P. A. Hoffer (1895)',
    'S. Sielski (1931)',
    'V. Nikolić (1962)',
];

const About = () => {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <section className="pt-40 pb-24 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-serif font-bold mb-8 text-balance"
                    >
                        Čuvamo <span className="text-primary italic">odjeke</span> historije
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-muted-foreground leading-relaxed"
                    >
                        Arheo Portal nastao je 2026. godine kao spoj arheologije i softverskog inženjerstva. Pokrenulo ga
                        je dvoje studenata i entuzijasta koji žele da priče naših predaka predstave na nov, pristupačan
                        način kroz interaktivnu mapu, fotografije i 3D modele.
                    </motion.p>
                </div>
            </section>

            <section className="py-24 bg-card border-y border-border">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
                    {pillars.map((p, i) => (
                        <motion.div
                            key={p.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="space-y-4"
                        >
                            <div className="p-3 bg-primary/10 rounded-2xl w-fit">
                                <p.icon className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-2xl font-serif font-bold">{p.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{p.text}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            <section id="tim" className="py-32 px-6 scroll-mt-24">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Upoznajte tim</h2>
                        <p className="text-muted-foreground text-lg">Arheologinja i programer — jedna mapa.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                        {team.map((member) => (
                            <motion.div key={member.name} whileHover={{ y: -8 }} className="text-center">
                                <div className="aspect-square rounded-[2rem] overflow-hidden mb-6 border-4 border-card shadow-xl bg-muted">
                                    <img src={member.image} alt={member.name} loading="lazy" className="w-full h-full object-cover" />
                                </div>
                                <p className="text-xs text-primary font-bold uppercase tracking-[0.2em] mb-2">{member.role}</p>
                                <h4 className="text-2xl font-serif font-bold mb-3">{member.name}</h4>
                                <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="pb-32 px-6">
                <div className="max-w-4xl mx-auto p-10 md:p-14 rounded-[2rem] bg-card border border-border">
                    <div className="flex items-center gap-3 mb-6">
                        <BookMarked className="w-6 h-6 text-primary" />
                        <h2 className="text-2xl font-serif font-bold">Izvori podataka</h2>
                    </div>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                        Opisi nalazišta zasnivaju se na objavljenoj arheološkoj literaturi, uz terenski obilazak. Citati
                        su preneseni u izvornom obliku.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                        {sources.map((s) => (
                            <span key={s} className="px-3 py-1.5 rounded-full bg-secondary text-sm font-medium">
                                {s}
                            </span>
                        ))}
                    </div>
                    <Link to="/explore" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                        Pogledaj nalazišta na mapi <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default About;
