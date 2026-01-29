import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-cream/95 shadow-md py-2' : 'bg-transparent py-4 md:py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <img src={logo} alt="Ilse Pérez Vázquez" className="h-10 md:h-16 w-auto object-contain" />
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-8 items-center text-primary font-sans text-sm tracking-wide uppercase">
                    <a href="#about" className="hover:text-accent transition-colors">Sobre Mí</a>
                    <a href="#services" className="hover:text-accent transition-colors">Servicios</a>
                    <a href="#process" className="hover:text-accent transition-colors">Tu Sesión</a>
                    <a href="#contact" className="hover:text-accent transition-colors">Ubicación</a>
                    <button className="border border-primary px-5 py-2 hover:bg-primary hover:text-white transition-all rounded-sm uppercase text-xs cursor-pointer">
                        Agendar Cita
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-primary hover:text-accent transition-colors cursor-pointer p-2">
                        {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Modal - "Ilse Style" */}
            {isOpen && (
                <div className="fixed inset-0 z-[60] bg-cream flex flex-col justify-center items-center gap-8 animate-fade-in">
                    {/* Close Button at top right */}
                    <button onClick={() => setIsOpen(false)} className="absolute top-6 right-6 text-primary hover:text-accent transition-colors cursor-pointer p-2">
                        <X className="w-10 h-10" />
                    </button>

                    <div className="flex flex-col items-center gap-8 animate-fade-in-up">
                        <img src={logo} alt="Logo" className="h-20 mb-4 object-contain opacity-80" />

                        <a href="#about" onClick={() => setIsOpen(false)} className="text-primary text-3xl font-serif hover:text-accent transition-colors">Sobre Mí</a>
                        <a href="#services" onClick={() => setIsOpen(false)} className="text-primary text-3xl font-serif hover:text-accent transition-colors">Servicios</a>
                        <a href="#process" onClick={() => setIsOpen(false)} className="text-primary text-3xl font-serif hover:text-accent transition-colors">Tu Sesión</a>
                        <a href="#contact" onClick={() => setIsOpen(false)} className="text-primary text-3xl font-serif hover:text-accent transition-colors">Ubicación</a>

                        <button onClick={() => setIsOpen(false)} className="mt-4 bg-accent text-white px-10 py-4 rounded-sm font-sans uppercase tracking-widest text-base shadow-lg hover:bg-[#b08d65] transition-all">
                            Agendar Cita
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
}
