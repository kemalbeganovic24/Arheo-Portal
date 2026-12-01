import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Landmark, Map as MapIcon, Heart, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { name: 'Početna', path: '/', icon: Landmark },
    { name: 'Istraži', path: '/explore', icon: MapIcon },
    { name: 'O nama', path: '/about', icon: Info },
    { name: 'Podrži nas', path: '/support', icon: Heart },
];

export const Logo = ({ dark = false }) => (
    <Link to="/" className="flex items-center gap-2.5 group" aria-label="Arheo Portal — početna">
        <img
            src="/logoarheo.png"
            alt=""
            className="w-10 h-10 rounded-full group-hover:rotate-6 transition-transform"
        />
        <span className={`text-xl font-serif font-bold tracking-tight ${dark ? 'text-white' : 'text-foreground'}`}>
            ARHEO <span className={dark ? 'text-gold' : 'text-primary'}>PORTAL</span>
        </span>
    </Link>
);

const Navbar = ({ solid = false, overDark = false }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // zatvori mobilni meni pri promjeni rute
    useEffect(() => setIsOpen(false), [location.pathname]);

    const isSolid = solid || scrolled || isOpen;
    const light = overDark && !isSolid; // bijeli tekst preko tamne hero slike

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${
                isSolid ? 'bg-background/85 backdrop-blur-md border-b border-border py-3' : 'bg-transparent py-6'
            }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <Logo dark={light} />

                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => {
                        const active = location.pathname === link.path;
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                aria-current={active ? 'page' : undefined}
                                className={`relative text-sm font-medium transition-colors hover:text-primary flex items-center gap-2 ${
                                    active ? (light ? 'text-gold' : 'text-primary') : light ? 'text-white/80 hover:text-white' : 'text-muted-foreground'
                                }`}
                            >
                                <link.icon className="w-4 h-4" />
                                {link.name}
                                {active && (
                                    <motion.span
                                        layoutId="nav-underline"
                                        className={`absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full ${light ? 'bg-gold' : 'bg-primary'}`}
                                    />
                                )}
                            </Link>
                        );
                    })}
                    <Link
                        to="/explore"
                        className={`${light ? 'bg-gold text-ink' : 'bg-ink text-gold'} px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide hover:scale-105 transition-all shadow-lg shadow-ink/20`}
                    >
                        INTERAKTIVNA MAPA
                    </Link>
                </div>

                <button
                    className={`md:hidden p-2 ${light ? 'text-white' : 'text-foreground'}`}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? 'Zatvori meni' : 'Otvori meni'}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background border-b border-border overflow-hidden"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`flex items-center gap-3 text-lg font-medium hover:text-primary ${
                                        location.pathname === link.path ? 'text-primary' : 'text-muted-foreground'
                                    }`}
                                >
                                    <link.icon className="w-5 h-5" />
                                    {link.name}
                                </Link>
                            ))}
                            <Link to="/explore" className="bg-ink text-gold p-4 rounded-xl text-center font-bold mt-2">
                                INTERAKTIVNA MAPA
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
