import React from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { Logo } from './Navbar';
import { CONTACT_EMAIL, SOCIAL } from '../config';
import { SITES } from '../data/sites';

const Footer = () => {
    return (
        <footer className="bg-ink text-white/70 pt-24 pb-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-grain opacity-20 pointer-events-none" />
            <div className="relative max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="md:col-span-2">
                        <div className="mb-6">
                            <Logo dark />
                        </div>
                        <p className="leading-relaxed mb-6 max-w-md">
                            Očuvanje prošlosti putem digitalnih inovacija. Pridružite nam se u otkrivanju skrivenih
                            priča ljudske civilizacije na području općine Vitez i okoline.
                        </p>
                        <div className="flex items-center gap-4">
                            {CONTACT_EMAIL && (
                                <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2 hover:text-gold transition-colors">
                                    <Mail className="w-4 h-4" /> {CONTACT_EMAIL}
                                </a>
                            )}
                            {SOCIAL.instagram && (
                                <a href={SOCIAL.instagram} target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">Instagram</a>
                            )}
                            {SOCIAL.facebook && (
                                <a href={SOCIAL.facebook} target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">Facebook</a>
                            )}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-white">Istraži</h4>
                        <ul className="space-y-4">
                            <li><Link to="/explore" className="hover:text-gold transition-colors">Interaktivna mapa</Link></li>
                            <li><Link to="/explore?modeli=1" className="hover:text-gold transition-colors">3D modeli nalaza</Link></li>
                            <li><Link to="/explore" className="hover:text-gold transition-colors">Sva nalazišta ({SITES.length})</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-white">Projekat</h4>
                        <ul className="space-y-4">
                            <li><Link to="/about" className="hover:text-gold transition-colors">Naša misija</Link></li>
                            <li><Link to="/about#tim" className="hover:text-gold transition-colors">Tim</Link></li>
                            <li><Link to="/support#prijava" className="hover:text-gold transition-colors">Prijavi nalaz</Link></li>
                            <li><Link to="/support" className="hover:text-gold transition-colors">Volontiraj</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
                    <p>© {new Date().getFullYear()} Arheo Portal · Suana Hurem & Kemal Beganović</p>
                    <p className="text-white/40">
                        Podaci o nalazištima prema objavljenoj literaturi (Korošec, Bešlagić, Mandić, Truhelka i dr.)
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
